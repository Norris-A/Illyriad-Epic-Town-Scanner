// Persistence. Most of these are about the load path: a blob written by
// whatever build was installed last time has to load into the build installed
// now, including one whose fields have changed since.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  STORAGE_KEY,
  STORAGE_VERSION,
  MIGRATIONS,
  sanitizeSettings,
  encodeSettings,
  decodeSettings,
  createSettingsStore,
} from '../src/settings-store.js';
import { SETTINGS_FIELDS } from '../src/settings.js';
import { computeConsumption, resourceMinimum } from '../src/scoring.js';
import { DEFAULT_SETTINGS } from '../src/constants.js';

test('a round trip returns exactly what went in', () => {
  const s = sanitizeSettings({
    ...DEFAULT_SETTINGS,
    tMin: 62,
    plots: { wood: 3, clay: 3, iron: 3, stone: 3, food: 13 },
    cityConsumption: 27500,
    milsovStructure: 'joustingYard',
    milsovMinBonus: 40,
    upkeepBuildings: { ...DEFAULT_SETTINGS.upkeepBuildings, cavalryParadeGround: 3, chanceryOfEstates: 2 },
    resourceBoosters: { wood: true, clay: false, iron: true, stone: false },
    rpCalibration: { observedRpPerHour: 820, atTax: 30 },
    resourceMinimums: { ...DEFAULT_SETTINGS.resourceMinimums, gold: 1500 },
    resourceImports: { ...DEFAULT_SETTINGS.resourceImports, food: 4000, stone: 250 },
    craftedItems: { bows: true, chainmail: true },
    gnomeBrew: true,
    keepFromCrafting: true,
    craftingExtraAs: 'percent',
    craftingExtra: { amount: { wood: 1000 }, percent: { wood: 25 } },
  });
  assert.equal(s.craftedItems.chainmail, true);
  assert.equal(s.craftingExtra.amount.wood, 1000);
  assert.equal(s.craftingExtra.percent.wood, 25);
  assert.deepEqual(decodeSettings(encodeSettings(s)).settings, s);
});

test('only food and the basic resources can be brought in', () => {
  const s = sanitizeSettings({ resourceImports: { food: '1200', gold: 50, research: 9, wood: -3 } });
  assert.deepEqual(s.resourceImports, { wood: 0, clay: 0, iron: 0, stone: 0, food: 1200 });
});

test('a blob from before crafting keeps the minimums typed into it', () => {
  const { settings } = decodeSettings(JSON.stringify({ resourceMinimums: { wood: 700 } }));
  assert.equal(resourceMinimum(settings, 'wood'), 700);
});

test('the defaults survive a round trip untouched', () => {
  // If this drifts, every user gets silently re-defaulted on their next visit.
  assert.deepEqual(decodeSettings(encodeSettings(DEFAULT_SETTINGS)).settings,
    sanitizeSettings(DEFAULT_SETTINGS));
  assert.deepEqual(sanitizeSettings(DEFAULT_SETTINGS), DEFAULT_SETTINGS);
});

test('the envelope carries a version, so a future shape can be told apart', () => {
  const parsed = JSON.parse(encodeSettings(DEFAULT_SETTINGS));
  assert.equal(parsed.version, STORAGE_VERSION);
  assert.ok(parsed.settings, 'the settings live under their own key');
  assert.ok(Date.parse(parsed.savedAt), 'savedAt should be a real timestamp');
});

// --- the load path has to survive anything ---

test('nothing stored is a first run, not a recovery', () => {
  for (const empty of [null, undefined, '']) {
    const r = decodeSettings(empty);
    assert.equal(r.settings, null, 'nothing to restore');
    assert.equal(r.note, '', 'and nothing to say about it');
  }
});

test('an unreadable blob loads the defaults and says so', () => {
  for (const junk of ['{', 'null', '[]', '"a string"', '42']) {
    const r = decodeSettings(junk);
    assert.deepEqual(r.settings, DEFAULT_SETTINGS, `${junk} should fall back whole`);
    assert.match(r.note, /defaults restored/);
  }
});

test('a bare settings object loads, envelope or not', () => {
  const bare = JSON.stringify({ ...DEFAULT_SETTINGS, tMin: 71 });
  assert.equal(decodeSettings(bare).settings.tMin, 71);
});

test('settings added since the blob was written take their defaults', () => {
  // The build that wrote this had two of today's settings and one since dropped.
  const old = JSON.stringify({ tMin: 55, cityConsumption: 27500, legacyKnob: 9 });
  const { settings, note } = decodeSettings(old);

  assert.equal(settings.tMin, 55, 'what was stored is kept');
  assert.equal(settings.cityConsumption, 27500);
  assert.equal(settings.maxBuildings, DEFAULT_SETTINGS.maxBuildings, 'the rest defaults');
  assert.deepEqual(settings.plots, DEFAULT_SETTINGS.plots);
  assert.deepEqual(Object.keys(settings).sort(), Object.keys(DEFAULT_SETTINGS).sort(),
    'the output is built from the spec, so it is always complete');
  assert.ok(!('legacyKnob' in settings), 'a dropped setting must not reach the form');
  assert.match(note, /older build/);
});

test('a blob written by this exact build says nothing', () => {
  assert.equal(decodeSettings(encodeSettings(DEFAULT_SETTINGS)).note, '');
});

// --- versions older and newer than this build's ---

/** Run `fn` with one migration step standing in for whatever is registered. */
function withMigration(from, step, fn) {
  const registered = MIGRATIONS[from];
  MIGRATIONS[from] = step;
  try {
    fn();
  } finally {
    if (registered) MIGRATIONS[from] = registered;
    else delete MIGRATIONS[from];
  }
}

// Dropping and defaulting handles a key that came or went. A key that changed
// name is the case it cannot handle — the old name is discarded and the new one
// defaults, so the value is lost — and this ladder is where that is repaired.
test('a blob from an older schema is walked up before it is read', () => {
  withMigration(STORAGE_VERSION - 1, (s) => ({ ...s, tMin: s.oldMinimumTax }), () => {
    const stored = JSON.stringify({
      version: STORAGE_VERSION - 1,
      settings: { oldMinimumTax: 44 },
    });
    assert.equal(decodeSettings(stored).settings.tMin, 44, 'the renamed value did not survive');
  });
});

test('a migration that throws costs the user nothing it was holding', () => {
  withMigration(STORAGE_VERSION - 1, () => { throw new Error('bad step'); }, () => {
    const stored = JSON.stringify({ version: STORAGE_VERSION - 1, settings: { tMin: 61 } });
    const { settings } = decodeSettings(stored);
    assert.equal(settings.tMin, 61, 'what was still readable should be read');
    assert.deepEqual(settings.plots, DEFAULT_SETTINGS.plots);
  });
});

test('a version with no step still loads field-for-field', () => {
  // No build wrote version 0, so no step leads from it.
  const stored = JSON.stringify({ version: 0, settings: { tMin: 33 } });
  assert.equal(decodeSettings(stored).settings.tMin, 33);
});

test('a ticked Chancery from version 1 arrives as one Chancery', () => {
  const at = (chancery) => decodeSettings(JSON.stringify({ version: 1, settings: { chancery } }))
    .settings.upkeepBuildings.chanceryOfEstates;
  assert.equal(at(true), 1);
  assert.equal(at(false), 0);
});

// Two builds on one machine: the older one must not silently strip what the
// newer one saved, and must say why it cannot honour all of it.
test('a blob from a newer build is read as far as it goes, not discarded', () => {
  const stored = JSON.stringify({
    version: STORAGE_VERSION + 1,
    settings: { ...DEFAULT_SETTINGS, tMin: 77, somethingFromTheFuture: true },
  });
  const { settings, note } = decodeSettings(stored);
  assert.equal(settings.tMin, 77, 'what this build understands is kept');
  assert.ok(!('somethingFromTheFuture' in settings));
  assert.match(note, /newer build/);
});

// --- every field type is re-validated, not trusted ---

test('a value that would be refused when typed is refused when restored', () => {
  const s = sanitizeSettings({
    tMin: 5000,                                        // out of range
    maxBuildings: 'twenty',                            // not a number
    cityCount: 2.6,                                    // not an integer
    flourMill: 'no',                                   // a truthy string
    cityConsumption: 'lots',                           // not a number
    geomancerRetreats: '3',                            // a numeric select
    plots: { wood: 9, clay: 9, iron: 9, stone: 9, food: 9 },   // sums to 45
    milsovStructure: 'farmstead',                      // not offered
    resourceBoosters: { wood: 1, nonsense: true },
    rpCalibration: { observedRpPerHour: 0, atTax: 25 },        // zero is "off"
  });

  assert.equal(s.tMin, 100, 'clamped, not taken as typed');
  assert.equal(s.maxBuildings, 20, 'unparseable falls back');
  assert.equal(s.cityCount, 3);
  assert.equal(s.flourMill, true);
  assert.equal(s.cityConsumption, DEFAULT_SETTINGS.cityConsumption, 'unparseable falls back');
  assert.equal(s.geomancerRetreats, 3, 'and a numeric select stays a number');
  assert.deepEqual(s.plots, DEFAULT_SETTINGS.plots, 'a bad allocation must not block the scan');
  assert.equal(s.milsovStructure, null);
  assert.deepEqual(s.resourceBoosters, { wood: true, clay: false, iron: false, stone: false });
  assert.equal(s.rpCalibration, null);
});

test('a select is checked against the options the build actually offers', () => {
  // A value no <select> contains shows as its first option instead, so the form
  // would disagree with what the scan runs.
  for (const f of SETTINGS_FIELDS.filter((x) => x.type === 'select')) {
    const s = sanitizeSettings({ [f.key]: '— gone —' });
    assert.ok(f.options.some((o) => String(o.value) === String(s[f.key])),
      `${f.key} restored to a value the picker does not offer`);
  }
});

test('the consumption a user typed is what the scan runs on', () => {
  // Nothing may sit between the field and computeConsumption: what the form
  // shows and what the scan scores have to be the same number.
  assert.equal(sanitizeSettings({ cityConsumption: 41000 }).cityConsumption, 41000);
  assert.equal(computeConsumption(sanitizeSettings({ cityConsumption: 41000 })), 41000);
  assert.equal(computeConsumption(sanitizeSettings({})), DEFAULT_SETTINGS.cityConsumption);
});

test('a hostile blob cannot inject anything into the settings', () => {
  const s = sanitizeSettings({
    __proto__: { polluted: true },
    plots: { wood: '5', clay: 5, iron: 5, stone: 3, food: 7, extra: 99 },
    somethingElse: () => {},
  });
  assert.ok(!('somethingElse' in s));
  assert.ok(!('extra' in s.plots), 'the allocation is rebuilt from PLOT_KEYS');
  assert.equal({}.polluted, undefined);
  for (const v of Object.values(s)) assert.notEqual(typeof v, 'function');
});

// --- the store around it ---

/** An in-memory stand-in for localStorage. */
function memoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

test('the store writes what it reads back', () => {
  const mem = memoryStorage();
  const store = createSettingsStore(mem);

  assert.equal(store.load().settings, null, 'nothing stored yet');
  assert.equal(store.save({ ...DEFAULT_SETTINGS, tMin: 44 }), '', 'a good write says nothing');
  assert.equal(store.load().settings.tMin, 44);
  assert.ok(mem.getItem(STORAGE_KEY), 'stored under the documented key');
});

test('a browser that refuses storage still hands back usable settings', () => {
  const store = createSettingsStore(null);
  const { settings, note } = store.load();
  assert.deepEqual(settings, DEFAULT_SETTINGS);
  assert.match(note, /this session only/);
  assert.equal(store.save(DEFAULT_SETTINGS), '', 'and saving is quietly a no-op');
});

test('a storage that throws is reported, never propagated', () => {
  const throwing = {
    getItem() { throw new Error('nope'); },
    setItem() { throw new Error('quota'); },
  };
  const store = createSettingsStore(throwing);
  const { settings, note } = store.load();
  assert.deepEqual(settings, DEFAULT_SETTINGS);
  assert.match(note, /could not be read/);
  assert.match(store.save(DEFAULT_SETTINGS), /could not be saved/);
});
