// Settings form. The field spec, the validators and the form markup use no
// DOM, so they are testable here without a browser.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  SETTINGS_FIELDS,
  clampNumber,
  validatePlots,
  parseMilsovStructure,
  parseRpCalibration,
  parseResourceBoosters,
  parseUpkeepBuildings,
  parseCraftedItems,
  parseTerrains,
  scanSettingsDiffer,
  sitePlanSettings,
} from '../src/settings.js';
import { milsovBlockedText, productionLabel } from '../src/ui/format.js';
import { surplusRows } from '../src/ui/plan.js';
import {
  settingsFormHtml,
  settingsMenuHtml,
  sectionSummaryHtml,
  plotBarHtml,
  focusFormHtml,
  scanFormHtml,
  craftingShortText,
  itemUsesHtml,
} from '../src/ui/forms.js';
import { clampPanelPosition } from '../src/ui/layout.js';
import { isWorldMapHash } from '../src/map-view.js';
import { DEFAULT_FOCUS } from '../src/focus.js';
import { PRODUCTION_ICONS, UPKEEP_GROUP_ICONS } from '../src/game-icons.js';
import {
  DEFAULT_SETTINGS,
  BASIC_RESOURCES,
  CRAFTED_ITEMS,
  MINIMUM_KEYS,
  PLOT_KEYS,
  PLOT_TOTAL,
  PRESTIGE_KEYS,
  MILSOV_STRUCTURES,
  BUILDING_POPULATION,
  UPKEEP_BUILDINGS,
  SETTLE_TERRAINS,
  TERRAIN_NAMES,
} from '../src/constants.js';
import { computeResearch } from '../src/scoring.js';

const close = (a, b, eps = 0.05) =>
  assert.ok(Math.abs(a - b) < eps, `expected ${a} ≈ ${b}`);

test('panel positions stay inside the viewport', () => {
  assert.deepEqual(clampPanelPosition(700, -20, 300, 200, 800, 600), { x: 500, y: 0 });
  assert.deepEqual(clampPanelPosition(-10, 500, 300, 200, 800, 600), { x: 0, y: 400 });
  assert.deepEqual(clampPanelPosition(NaN, Infinity, 900, 700, 800, 600), { x: 0, y: 0 });
});

test('auto-minimise reads the World Map route, sub-paths included', () => {
  // Prefix-matched so a tile deep-link still counts as the map; everything else
  // is where the scanner has no data and folds itself away.
  assert.equal(isWorldMapHash('#/World/Map'), true);
  assert.equal(isWorldMapHash('#/World/Map/500/500'), true);
  assert.equal(isWorldMapHash('#/Town/1/Overview'), false);
  assert.equal(isWorldMapHash(''), false);
  assert.equal(isWorldMapHash(undefined), false);
  assert.equal(DEFAULT_SETTINGS.autoMinimizeOffMap, true, 'the folding is on by default');
});

test('the map markers are on by default, behind the gear', () => {
  assert.equal(DEFAULT_SETTINGS.mapOverlay, true);
  const field = SETTINGS_FIELDS.find((f) => f.key === 'mapOverlay');
  assert.equal(field.type, 'checkbox');
  assert.equal(field.menu, true);
});

// --- the spec is driven by DEFAULT_SETTINGS, not a second copy of the table ---

test('every setting has exactly one control, and every control a setting', () => {
  const declared = SETTINGS_FIELDS.map((f) => f.key);
  assert.equal(new Set(declared).size, declared.length, 'a key is declared twice');
  assert.deepEqual(
    [...declared].sort(),
    Object.keys(DEFAULT_SETTINGS).sort(),
    'SETTINGS_FIELDS and DEFAULT_SETTINGS have drifted apart',
  );
});

test('the defaults render into the form without throwing', () => {
  const html = settingsFormHtml(DEFAULT_SETTINGS);
  const menuHtml = settingsMenuHtml(DEFAULT_SETTINGS);
  const menuKeys = new Set(SETTINGS_FIELDS.filter((f) => f.menu).map((f) => f.key));
  // Every setting has a control somewhere: form settings in the form, menu
  // settings behind the gear — and neither leaks into the other's markup.
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    const where = menuKeys.has(key) ? menuHtml : html;
    const other = menuKeys.has(key) ? html : menuHtml;
    assert.ok(where.includes(`data-key="${key}"`), `${key} has no control in its markup`);
    assert.ok(!other.includes(`data-key="${key}"`), `${key} rendered into the wrong markup`);
  }
  assert.ok(menuKeys.size, 'no setting is behind the gear');
  assert.ok(html.includes('Prefill from Selected Tile'), 'the prefill button is missing');
  assert.ok(!/undefined|\[object Object\]/.test(html), 'a field rendered a stray value');
  assert.ok(!/undefined|\[object Object\]/.test(menuHtml), 'a menu field rendered a stray value');
});

// The red frame is the whole point of the block: it warns that what is typed in
// it beats the settings above, so it must be in the markup before anything is.
test('the research reading is drawn as an override', () => {
  const html = settingsFormHtml(DEFAULT_SETTINGS);
  assert.ok(
    /<fieldset class="sov-f-block sov-override" data-key="rpCalibration"[\s>]/.test(html),
    'the research reading is not framed as an override',
  );
  assert.equal((html.match(/<legend>Override — /g) ?? []).length, 1);
});

test('the markup carries every hook createPanel reads back out of it', () => {
  // createPanel is the only DOM code here and cannot run under Node, so what is
  // checkable is its contract with the markup: a typo'd selector on either side
  // shows up as a missing hook rather than as a null dereference in the game.
  const html = settingsFormHtml({ ...DEFAULT_SETTINGS, milsovStructure: 'targetRange' });
  const hooks = [
    'class="sov-form"',
    'class="sov-plot-total"', 'sov-prefill sec', 'sov-prefill-src',
    'class="sov-reset sec"', 'class="sov-derived"', 'sov-derived-food', 'sov-store-note',
    'data-cal="observedRpPerHour"', 'data-cal="atTax"', 'data-cal="prestige"', 'sov-rp-read',
    ...BASIC_RESOURCES.map((r) => `data-booster="${r}"`),
    ...BASIC_RESOURCES.map((r) => `data-minimum="${r}"`),
    ...UPKEEP_BUILDINGS.map((b) => `data-upkeep="${b.key}"`),
    ...new Set(CRAFTED_ITEMS.map((i) => `data-building="${i.building}"`)),
    ...MINIMUM_KEYS.flatMap((k) => [`data-extra="${k}"`, `data-craft-use="${k}"`,
      `data-craft-keep="${k}"`, `data-auto-keep="${k}"`]),
    'data-craft-pick', 'sov-unbuilt', 'sov-craft-short', 'sov-craft-off', 'sov-craft-on',
    'sov-craft-note', 'sov-to-crafting', 'data-sec="Crafting"',
    ...PRESTIGE_KEYS.map((k) => `data-prestige="${k}"`),
    'select data-key="milsovStructure"',
    ...PLOT_KEYS.map((p) => `data-plot="${p}"`),
    ...SETTLE_TERRAINS.map((t) => `data-terrain="${t}"`),
    'class="sov-heading">Terrain<',
  ];
  for (const hook of hooks) assert.ok(html.includes(hook), `markup is missing ${hook}`);

  // readSettings/writeSettings qualify by tag name, so the tag has to match the
  // declared type: a checkbox read as `input[data-key]`, a select as `select[…]`.
  // A menu field is read the same way, just out of the gear's markup instead.
  const menuHtml = settingsMenuHtml(DEFAULT_SETTINGS);
  for (const f of SETTINGS_FIELDS) {
    const where = f.menu ? menuHtml : html;
    if (f.type === 'checkbox') {
      assert.ok(where.includes(`<input type="checkbox" data-key="${f.key}"`), `${f.key} is not a checkbox input`);
    } else if (f.type === 'select' || f.type === 'caster') {
      assert.ok(where.includes(`<select data-key="${f.key}"`), `${f.key} is not a select`);
    } else if (!['plots', 'milsov', 'calibration', 'boosters', 'upkeepBuildings', 'prestige',
      'minimums', 'imports', 'terrains', 'craftedItems', 'craftingExtra'].includes(f.type)) {
      assert.ok(where.includes(`<input type="number" data-key="${f.key}"`), `${f.key} is not a number input`);
    }
  }
});

// A folded section is read by its summary alone, so every one has to say
// something, and say when the allocation cannot be scanned.
test('every section of the form summarises what it holds', () => {
  for (const name of new Set(SETTINGS_FIELDS.filter((f) => !f.menu).map((f) => f.group))) {
    assert.ok(sectionSummaryHtml(name, DEFAULT_SETTINGS), `${name} has no summary`);
  }
  const short = { ...DEFAULT_SETTINGS, plots: { wood: 5, clay: 5, iron: 5, stone: 3, food: 5 } };
  assert.match(sectionSummaryHtml('Settle Tile', short), /<b class="sov-bad">2 short<\/b>$/);
  assert.equal(sectionSummaryHtml('Production', { ...DEFAULT_SETTINGS, flourMill: false }), 'none set');
  // The Flourmill is food's booster, so it counts as one.
  assert.equal(sectionSummaryHtml('Production', {
    ...DEFAULT_SETTINGS,
    flourMill: true,
    resourceBoosters: { wood: true, clay: true },
    resourceMinimums: { food: 100 },
    resourceImports: { wood: 50, food: 2000 },
  }), '3 boosters · 1 minimum · 2 imports');
});

test('the plot bar draws a cell per plot, and marks any past the 25th', () => {
  const cells = (plots) => plotBarHtml(plots).match(/<i[^>]*>/g);
  assert.equal(cells({ wood: 2, food: 1 }).length, PLOT_TOTAL, 'a short allocation still spans the bar');
  assert.deepEqual(cells({ wood: 2, food: 1 }).slice(0, 4),
    ['<i class="sov-p-wood">', '<i class="sov-p-wood">', '<i class="sov-p-food">', '<i>']);
  const over = cells({ wood: 20, food: 7 });
  assert.equal(over.length, 27);
  assert.deepEqual(over.slice(24), ['<i class="sov-p-food">', '<i class="sov-p-over">', '<i class="sov-p-over">']);
});

// --- what a click on a row is allowed to mean ---

// Every form the panel draws. A control in any of them is one an edit here
// saves, so the rules below hold for all of them.
const markups = () => [
  ['the settings form', settingsFormHtml(DEFAULT_SETTINGS)],
  ['the gear menu', settingsMenuHtml(DEFAULT_SETTINGS)],
  ['the optimiser form', focusFormHtml(DEFAULT_FOCUS, DEFAULT_SETTINGS)],
  ['the Site Search form', scanFormHtml()],
];

const controls = (html) => html.match(/<(?:input|select)\b[^>]*>/g) ?? [];

// A label's box is its activation area. One given a row's full width carries the
// empty gap between text and control with it, and a click there is saved as an
// edit: a toggled checkbox, or a focused number the wheel then changes.
test('a control sits beside its label, never inside it', () => {
  for (const [name, html] of markups()) {
    for (const row of html.match(/<label class="sov-f"[^>]*>[\s\S]*?<\/label>/g) ?? []) {
      assert.ok(!/<(input|select)\b/.test(row), `${name} wraps a control in a full-width label`);
    }
  }
});

test('every control is driven by one label of its own', () => {
  const seen = new Set();
  for (const [name, html] of markups()) {
    for (const control of controls(html)) {
      const id = control.match(/ id="([^"]+)"/)?.[1];
      // Two inputs under one heading — the coordinate pair — cannot both be its
      // control, so they name themselves instead.
      if (!id) {
        assert.match(control, / aria-label="/, `${name} draws a control with neither id nor aria-label: ${control}`);
        continue;
      }
      assert.ok(id.startsWith('sov-'), `${id} is not namespaced away from the game page`);
      assert.ok(!seen.has(id), `${id} is used twice, so one label points at the wrong control`);
      seen.add(id);
      assert.ok(html.includes(`<label for="${id}">`), `${id} has no label pointing at it`);
    }
  }
  for (const f of SETTINGS_FIELDS) {
    // The Production table's controls name themselves, checked above.
    if (f.group === 'Production') continue;
    if (f.type === 'checkbox') assert.ok(seen.has(`sov-cb-${f.key}`), `${f.key} lost its label`);
    if (['number', 'select', 'milsov', 'caster'].includes(f.type)) {
      assert.ok(seen.has(`sov-in-${f.key}`), `${f.key} lost its label`);
    }
  }
  assert.ok(seen.size > SETTINGS_FIELDS.length, 'the controls went missing rather than getting labels');
});

// A value the browser restores of its own accord on reload is read back as the
// user's and saved over what they actually chose.
test('the forms opt out of having their controls restored by the browser', () => {
  for (const [name, html] of markups()) {
    assert.match(html, /<form class="sov-[a-z-]+" autocomplete="off">/, `${name} does not opt out`);
  }
});

// --- the settle plot allocation ---

test('the default allocation is 5/5/5/3/7 and sums to 25', () => {
  const r = validatePlots(DEFAULT_SETTINGS.plots);
  assert.equal(r.total, PLOT_TOTAL);
  assert.ok(r.ok);
  assert.equal(r.message, '');
  assert.deepEqual(r.plots, { wood: 5, clay: 5, iron: 5, stone: 3, food: 7 });
});

test('any split validates — 3-stone and 3-iron builds are legitimate', () => {
  for (const plots of [
    { wood: 5, clay: 5, iron: 3, stone: 5, food: 7 },
    { wood: 3, clay: 3, iron: 3, stone: 3, food: 13 },
    { wood: 0, clay: 0, iron: 0, stone: 0, food: 25 },
    { wood: 25, clay: 0, iron: 0, stone: 0, food: 0 },
  ]) {
    assert.ok(validatePlots(plots).ok, `${Object.values(plots).join('|')} should validate`);
  }
});

test('a total that is not 25 is rejected, and says by how much', () => {
  const short = validatePlots({ wood: 5, clay: 5, iron: 5, stone: 3, food: 5 });
  assert.equal(short.ok, false);
  assert.equal(short.total, 23);
  assert.equal(short.message, '2 short');

  const over = validatePlots({ wood: 6, clay: 6, iron: 6, stone: 6, food: 6 });
  assert.equal(over.ok, false);
  assert.equal(over.total, 30);
  assert.equal(over.message, '5 over');
});

test('individual entries are clamped to 0..25 integers', () => {
  const r = validatePlots({ wood: -4, clay: 40, iron: 'abc', stone: 2.6, food: '' });
  assert.deepEqual(r.plots, { wood: 0, clay: 25, iron: 0, stone: 3, food: 0 });
  assert.equal(r.total, 28);
  assert.equal(r.ok, false);
});

test('a missing field is 0, not NaN — the total stays a number', () => {
  const r = validatePlots({});
  assert.equal(r.total, 0);
  assert.equal(r.message, '25 short');
  assert.ok(PLOT_KEYS.every((p) => r.plots[p] === 0));
});

test('a prefilled water tile is flagged rather than silently scored', () => {
  // Water tiles carry food only, so prefilling from one cannot reach 25. The
  // form has to reject that, not scale it to fit.
  const r = validatePlots({ wood: 0, clay: 0, iron: 0, stone: 0, food: 9 });
  assert.equal(r.ok, false);
  assert.equal(r.message, '16 short');
});

// --- the military structure choice ------------------------------------------

test('the structure is the only thing the user still sets', () => {
  // Count, levels and squares are the engine's answer, so there is one control
  // and it names a building — never a number.
  for (const s of MILSOV_STRUCTURES) {
    assert.equal(parseMilsovStructure(s.key), s.key);
  }
  assert.equal(parseMilsovStructure(''), null, 'blank is a food-only scan');
  assert.equal(parseMilsovStructure(undefined), null);
  assert.equal(parseMilsovStructure(null), null);
});

test('a structure the picker does not offer is refused, not quietly charged', () => {
  // The only way to type one of these is for the picker and the table to have
  // drifted apart, and the engine would then place buildings the user cannot
  // have chosen. Nothing is safer than none.
  for (const key of ['nonsense', 'TRAININGGROUND', 'farmstead', 'fishery', 'mineshaft']) {
    assert.equal(parseMilsovStructure(key), null, `${key} should not be selectable`);
  }
});

test('the default is no military sovereignty, which keeps T_res non-binding', () => {
  assert.equal(DEFAULT_SETTINGS.milsovStructure, null);
  assert.equal(parseMilsovStructure(DEFAULT_SETTINGS.milsovStructure), null);
  assert.equal(DEFAULT_SETTINGS.milsovMinBonus, 0, 'and no site is filtered on military');
});

test('the minimum bonus is disabled until a structure is named', () => {
  // It filters on how much military a site fits, so with none asked for there
  // is nothing for it to read — leave it visibly off rather than silently
  // ignored.
  const field = SETTINGS_FIELDS.find((f) => f.key === 'milsovMinBonus');
  assert.ok(field.enabledWhen, 'the field must be gated');
  assert.equal(field.enabledWhen({ milsovStructure: null }), false);
  assert.equal(field.enabledWhen({ milsovStructure: 'trainingGround' }), true);
});

// --- the per-hour balance ---------------------------------------------------

test('the balance carries gold, and every row states what the plan spent', () => {
  const surplus = {
    food: 1000, rp: 200, gold: 5000, wood: 300, clay: 300, iron: 300, stone: 300,
    upkeep: 900,
    base: { food: 33200, rp: 1200, gold: 15000, wood: 1200, clay: 1200, iron: 1200, stone: 1200 },
  };
  const rows = surplusRows(surplus, null);
  assert.deepEqual(rows.map((r) => r.key),
    ['food', 'rp', 'gold', ...BASIC_RESOURCES], 'gold is a per-hour figure like the rest');
  for (const r of rows) assert.equal(r.spent, r.base - r.value, `${r.key} does not add up`);
  // A basic resource spends the sovereignty upkeep; gold spends the claim price.
  assert.equal(rows.find((r) => r.key === 'stone').spent, 900);
  assert.equal(rows.find((r) => r.key === 'gold').spent, 10000);
});

test('a resource ceiling marks the resource it binds on, whatever is left of it', () => {
  const rows = surplusRows({ wood: 300, stone: 500 }, 'res', 'stone');
  assert.deepEqual(rows.filter((r) => r.note).map((r) => [r.key, r.note]), [['stone', 'binds']]);
});

test('a row with no production figure reports no spend rather than NaN', () => {
  const rows = surplusRows({ food: 10, rp: 0, gold: 0 }, null);
  for (const r of rows) assert.equal(r.spent, undefined);
});

// Icons are decoration over a name that is already there, so the row keeps a
// plain-text label for anything that is not rendering markup, these tests
// included.
test('every production wears its icon, and the label stays plain text', () => {
  for (const r of surplusRows({ food: 1, rp: 1, gold: 1 }, null)) {
    assert.ok(PRODUCTION_ICONS[r.icon], `${r.key} has no icon`);
    assert.doesNotMatch(r.label, /[<>]/, `${r.key} label carries markup`);
  }
  // The surplus calls research "rp"; everything the user sees calls it Research.
  assert.equal(surplusRows({ rp: 1 }, null).find((r) => r.key === 'rp').icon, 'research');

  const marked = productionLabel('stone');
  assert.match(marked, /^<img class="sov-ico" src="data:image\/png;base64,/);
  assert.match(marked, /alt="">Stone$/, 'the icon repeats the word beside it, so alt is empty');
  // A key with no art still names itself rather than rendering a broken image.
  assert.equal(productionLabel('mystery'), 'mystery');
});

// --- the military structure picker ------------------------------------------

test('the picker offers the military structures and a way to ask for none', () => {
  const html = settingsFormHtml({ ...DEFAULT_SETTINGS, milsovStructure: 'joustingYard' });
  assert.ok(html.includes('<option value="joustingYard" selected>'), 'the choice is not selected');
  assert.ok(/<option value=""[^>]*>None/.test(html), 'there must be a way to ask for none');
  for (const s of MILSOV_STRUCTURES) {
    assert.ok(html.includes(`value="${s.key}"`), `${s.key} is missing from the picker`);
  }
  // The plan claims for basic resources by itself, so they are not offered.
  assert.ok(!/<option value="(farmstead|fishery|mineshaft|loggingCamp|earthworks|gravelPit)"/i.test(html),
    'a Resource Structure must not be pickable');
  // Nothing in the form asks for a count or a level.
  assert.ok(!/data-milsov=/.test(html), 'no control should ask for a count or a level');

  const blank = settingsFormHtml(DEFAULT_SETTINGS);
  assert.ok(/<option value="" selected>None/.test(blank), 'the default should select None');
});

test('every reason the engine can block a plan has wording waiting for it', () => {
  for (const reason of ['tiles', 'water', 'slots', 'upkeep', 'rp']) {
    assert.notEqual(milsovBlockedText({ milsovBlocked: reason }), milsovBlockedText({}), `no wording for "${reason}"`);
  }
});

// --- basic resource boosters ---

test('the four boosters read back as booleans, defaulting to off', () => {
  assert.deepEqual(parseResourceBoosters({}), { wood: false, clay: false, iron: false, stone: false });
  assert.deepEqual(parseResourceBoosters({ stone: true, iron: 'yes' }),
    { wood: false, clay: false, iron: true, stone: true });
  assert.deepEqual(parseResourceBoosters(undefined), parseResourceBoosters({}));
  assert.deepEqual(DEFAULT_SETTINGS.resourceBoosters, parseResourceBoosters({}),
    'the default city has none of them');
});

// --- RP calibration override ---

test('a calibration reads back whole, and blank is null so the base falls back to the measured figure', () => {
  assert.deepEqual(parseRpCalibration('800', '25'), { observedRpPerHour: 800, atTax: 25, prestige: false });
  assert.equal(parseRpCalibration('', ''), null);
  assert.equal(parseRpCalibration('0', '25'), null);
  assert.equal(parseRpCalibration('nonsense', '25'), null);
  const r = computeResearch({ ...DEFAULT_SETTINGS, rpCalibration: parseRpCalibration('', '') });
  close(r.base, 1013);
  close(r.flat, 100);  // Allembine defaults on
});

test('a reading smaller than the flat bonuses floors at zero rather than going negative', () => {
  const cal = parseRpCalibration('50', '25');
  close(computeResearch({ ...DEFAULT_SETTINGS, rpCalibration: cal }).base, 0);
});

test('the calibration tax is clamped, since the back-solve divides by (125 - tax)', () => {
  assert.equal(parseRpCalibration('800', '900').atTax, 100);
  assert.equal(parseRpCalibration('800', '-5').atTax, 0);
  assert.ok(Number.isFinite(computeResearch({
    ...DEFAULT_SETTINGS, rpCalibration: parseRpCalibration('800', '900'),
  }).base));
});

// --- the shared number reader ---

test('a blank field means the default, not the minimum', () => {
  assert.equal(clampNumber('', { min: 1, max: 20, fallback: 20 }), 20);
  assert.equal(clampNumber(null, { fallback: 2 }), 2);
  assert.equal(clampNumber('12', { min: 0, max: 100 }), 12);
  assert.equal(clampNumber('101', { min: 0, max: 100 }), 100);
  assert.equal(clampNumber('2.6', { integer: true }), 3);
  assert.equal(clampNumber('2.6', { integer: false }), 2.6);
});

// --- city buildings with resource upkeep ---

test('every upkeep building consumes basic resources only, and has a count and an icon', () => {
  // Their food is population, which the city's consumption figure already holds.
  for (const b of UPKEEP_BUILDINGS) {
    assert.ok(Object.keys(b.consumes).every((res) => BASIC_RESOURCES.includes(res)), b.name);
    assert.ok(Object.values(b.consumes).every((v) => v > 0), b.name);
    assert.equal(DEFAULT_SETTINGS.upkeepBuildings[b.key], 0, `${b.key} has no default count`);
    assert.match(UPKEEP_GROUP_ICONS[b.group] ?? '', /^data:image\/png;base64,/, `${b.group} has no icon`);
  }
});

test('an upkeep building count reads back as a whole number, blank as none', () => {
  const parsed = parseUpkeepBuildings({ cavalryParadeGround: '3', archersField: '-2', spearmensBillets: '1.6' });
  assert.equal(parsed.cavalryParadeGround, 3);
  assert.equal(parsed.archersField, 0, 'clamped, not taken as typed');
  assert.equal(parsed.spearmensBillets, 2);
  assert.equal(parsed.infantryQuarters, 0, 'a missing row is none built');
  assert.deepEqual(parseUpkeepBuildings(DEFAULT_SETTINGS.upkeepBuildings), DEFAULT_SETTINGS.upkeepBuildings);
});

// --- crafting ---

test('a building makes one item at a time', () => {
  const parsed = parseCraftedItems({ swords: true, chainmail: true, bows: 1, nonsense: true });
  assert.deepEqual(Object.keys(parsed).filter((k) => parsed[k]), ['swords', 'bows']);
  assert.equal(parseCraftedItems({ chainmail: true }).chainmail, true);
});

test('every crafted item names a building the game does and uses known resources', () => {
  const known = new Set([...MINIMUM_KEYS, ...CRAFTED_ITEMS.map((i) => i.key)]);
  for (const i of CRAFTED_ITEMS) {
    assert.ok(i.building in BUILDING_POPULATION, i.building);
    assert.deepEqual(Object.keys(i.uses).filter((res) => !known.has(res)), [], i.name);
  }
});

test('the form opens on the item the Blacksmith is making', () => {
  const html = settingsFormHtml({ ...DEFAULT_SETTINGS, craftedItems: { chainmail: true } });
  assert.match(html, /<option value="chainmail" selected>/);
  assert.match(html, /data-craft id="sov-cb-craft-swords" checked/);
});

test("a crafting row's tooltip gives the exact rate, livestock included", () => {
  const leather = CRAFTED_ITEMS.find((i) => i.key === 'leatherArmour');
  assert.match(itemUsesHtml(DEFAULT_SETTINGS, leather),
    /title="Makes 10\.91 an hour from 109\.09 wood, .*10\.91 livestock"/);
});

test('what crafting is short of is only what the town does not make itself', () => {
  const text = (...keys) => craftingShortText({ craftedItems: Object.fromEntries(keys.map((k) => [k, true])) });
  assert.equal(text('bows', 'livestock'), '');
  assert.equal(text('leatherArmour'), 'Uses 10.91 livestock an hour. Bring them in.');
  assert.equal(text('leatherArmour', 'livestock'),
    'Uses 10.91 livestock an hour and makes 8.57. Bring in the other 2.34.');
  assert.equal(text('siegeBlocks', 'livestock', 'books'), '');
});

test('the summaries count what crafting sets', () => {
  const s = { ...DEFAULT_SETTINGS, flourMill: false, craftedItems: { bows: true, beer: true }, keepFromCrafting: true };
  assert.equal(sectionSummaryHtml('Crafting', s), 'Beer, Bows');
  assert.equal(sectionSummaryHtml('Production', s), '5 minimums');
});

// --- the terrain filter ---

test('every terrain offered is a terrain class the terrain table uses', () => {
  const classes = new Set(TERRAIN_NAMES.slice(1).map(([, terrainClass]) => terrainClass));
  for (const t of SETTLE_TERRAINS) assert.ok(classes.has(t), `${t} is no terrain class`);
});

test('ticked terrains read back in table order, and anything else is dropped', () => {
  assert.deepEqual(DEFAULT_SETTINGS.siteTerrains, [], 'a fresh install filters nothing');
  assert.deepEqual(DEFAULT_SETTINGS.surroundTerrains, [], 'a fresh install filters nothing');
  assert.deepEqual(
    parseTerrains(['Large Hill', 'Obsidian Mountains', 'Plains']),
    ['Plains', 'Large Hill'],
  );
  assert.deepEqual(parseTerrains('Plains'), []);
});

test('the Site Filters summary names one terrain and counts several', () => {
  const sum = (siteTerrains) => sectionSummaryHtml('Site Filters', { ...DEFAULT_SETTINGS, siteTerrains });
  assert.doesNotMatch(sum([]), /terrain|Plains/);
  assert.match(sum(['Small Hill']), / · Small Hill$/);
  assert.match(sum(['Plains', 'Small Hill']), / · 2 terrains$/);
});

test('the Site Filters summary gives the surroundings only when they filter', () => {
  const sum = (surroundTerrains, surroundMin) =>
    sectionSummaryHtml('Site Filters', { ...DEFAULT_SETTINGS, surroundTerrains, surroundMin });
  assert.doesNotMatch(sum([], 8), /around/);
  assert.doesNotMatch(sum(['Plains'], 0), /around/);
  assert.match(sum(['Plains'], 8), / · 8\/8 around Plains$/);
  assert.match(sum(['Plains', 'Small Hill'], 6), / · 6\/8 around 2 terrains$/);
});

test('the Site Filters summary gives the minimum military bonus only when it applies', () => {
  const sum = (milsovStructure, milsovMinBonus) =>
    sectionSummaryHtml('Site Filters', { ...DEFAULT_SETTINGS, milsovStructure, milsovMinBonus });
  assert.match(sum('targetRange', 300), / · military ≥ 300% · /);
  assert.doesNotMatch(sum('targetRange', 0), /military/);
  assert.doesNotMatch(sum(null, 300), /military/);
});

test('the Site Filters summary gives the plots a site must have', () => {
  const sum = (plotMatch) => sectionSummaryHtml('Site Filters', { ...DEFAULT_SETTINGS, plotMatch });
  assert.doesNotMatch(sum('none'), /plot/);
  assert.match(sum('all'), / · plots 5\|5\|5\|3\|7$/);
  assert.match(sum('food'), / · 7 food plots$/);
});

test('a site matched on food alone is planned on its own plots', () => {
  const rs = { wood: 3, clay: 5, iron: 5, stone: 5, food: 7 };
  const plots = (plotMatch) => sitePlanSettings({ ...DEFAULT_SETTINGS, plotMatch }, rs).plots;
  assert.deepEqual(plots('food'), rs);
  assert.deepEqual(plots('none'), DEFAULT_SETTINGS.plots);
});

test('Site Search mirrors every Site Filters control', () => {
  const html = scanFormHtml();
  for (const f of SETTINGS_FIELDS.filter((s) => s.group === 'Site Filters')) {
    const hooks = f.type === 'terrains'
      ? SETTLE_TERRAINS.map((t) => `data-mirror-terrain="${t}"`)
      : [`data-mirror-key="${f.key}"`];
    for (const hook of hooks) assert.ok(html.includes(hook), `Site Search is missing ${hook}`);
  }
});

test('only a setting the scan reads makes its results stale', () => {
  const scanned = { ...DEFAULT_SETTINGS, siteTerrains: ['Plains'] };
  assert.equal(scanSettingsDiffer(scanned, { ...scanned, siteTerrains: ['Plains'] }), false);
  assert.equal(scanSettingsDiffer(scanned, { ...scanned, mapOverlay: !scanned.mapOverlay }), false);
  assert.equal(scanSettingsDiffer(scanned, { ...scanned, tMin: scanned.tMin + 1 }), true);
  assert.equal(scanSettingsDiffer(scanned, { ...scanned, plots: { ...scanned.plots, food: 6 } }), true);
});
