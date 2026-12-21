// Reading your towns from the game client: what is read out of `dt`, what it
// changes in the town profiles, and the population on the game's own pages.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { DEFAULT_SETTINGS } from '../src/constants.js';
import {
  importChanges, importSummary, isPopulationPage, readGameTowns, readPopulation, withGameTowns,
} from '../src/game-towns.js';
import { profileSettings, withEdit, withTown } from '../src/profiles.js';
import { importListHtml } from '../src/ui/forms.js';

const slots = (names, from = 1) => Object.fromEntries(names.map((n, i) => [i + from, [n, i % 3]]));
const resource = (wood, clay, iron, stone, food) => slots([
  ...Array(wood).fill('Lumberjack'), ...Array(clay).fill('Clay Pit'),
  ...Array(iron).fill('Iron Mine'), ...Array(stone).fill('Quarry'), ...Array(food).fill('Farmyard'),
]);

// Shaped like dt[PlayerId].towns: coordinates as strings, and entries with no name.
const DT = {
  101: {
    name: 'Ullamco Vale',
    x: '363',
    y: '-3176',
    plots: {
      resource: resource(5, 5, 5, 3, 7),
      internal: slots(['Wall', 'Kiln', 'Flourmill', "Archers' Field", "Archers' Field",
        "Geomancers' Retreat", 'Empty', 'Chancery of Estates'], 0),
    },
  },
  102: {
    name: 'Loremhold',
    x: '360',
    y: '-3178',
    plots: { resource: resource(5, 5, 5, 5, 5), internal: slots(['Wall', 'Carpentry'], 0) },
  },
  103: { x: undefined, y: undefined },
};

const fresh = () => ({ settings: { ...DEFAULT_SETTINGS }, towns: {}, active: null });

test('each named town is read by name, its buildings counted whatever their level', () => {
  const towns = readGameTowns(DT);
  assert.deepEqual(towns.map((t) => [t.key, t.x, t.y, t.name]),
    [['360|-3178', 360, -3178, 'Loremhold'], ['363|-3176', 363, -3176, 'Ullamco Vale']]);
  const ullamcoVale = towns[1].settings;
  assert.deepEqual(ullamcoVale.plots, { wood: 5, clay: 5, iron: 5, stone: 3, food: 7 });
  assert.deepEqual(ullamcoVale.resourceBoosters, { wood: false, clay: true, iron: false, stone: false });
  assert.equal(ullamcoVale.flourMill, true);
  assert.equal(ullamcoVale.upkeepBuildings.archersField, 2);
  assert.equal(ullamcoVale.upkeepBuildings.geomancersRetreat, 1);
  assert.equal(ullamcoVale.upkeepBuildings.chanceryOfEstates, 1);
  assert.equal(ullamcoVale.upkeepBuildings.tradeOffice, 0);
  assert.equal(towns[0].settings.flourMill, false);
  assert.deepEqual(readGameTowns(undefined), []);
});

test('reading in replaces only the buildings, and leaves the rest of a profile as it was', () => {
  const towns = readGameTowns(DT);
  const own = withEdit(withTown(fresh(), { x: 363, y: -3176, name: 'Old name' }), {
    ...DEFAULT_SETTINGS, isCapital: true, cityConsumption: 41000, resourceBoosters: { wood: true },
  });
  const p = withGameTowns({ ...own, active: null }, towns, new Set(['363|-3176', '360|-3178']));
  const ullamcoVale = profileSettings(p, '363|-3176');
  assert.equal(ullamcoVale.isCapital, true);
  assert.equal(ullamcoVale.cityConsumption, 41000, 'Food Consumed per Hour is never read in');
  assert.deepEqual(ullamcoVale.resourceBoosters, towns[1].settings.resourceBoosters);
  assert.equal(p.towns['363|-3176'].name, 'Ullamco Vale');
  assert.deepEqual(profileSettings(p, '360|-3178').plots, { wood: 5, clay: 5, iron: 5, stone: 5, food: 5 },
    'a town without a profile gets one');
  assert.equal(profileSettings(p, '360|-3178').cityConsumption, DEFAULT_SETTINGS.cityConsumption);
  assert.equal(p.settings.cityCount, 2, 'Number of Cities counts the named towns');
  assert.deepEqual(p.settings.plots, DEFAULT_SETTINGS.plots, 'Site Search keeps its own');
});

test('a town left out keeps its profile, and stays left out until it is ticked again', () => {
  const towns = readGameTowns(DT);
  const own = withEdit(withTown(fresh(), { x: 363, y: -3176, name: 'Ullamco Vale' }), {
    ...DEFAULT_SETTINGS, upkeepBuildings: { ...DEFAULT_SETTINGS.upkeepBuildings, tradeOffice: 3 },
  });
  const out = withGameTowns(own, towns, new Set(['360|-3178']));
  assert.equal(out.towns['363|-3176'].skipImport, true);
  assert.equal(out.towns['363|-3176'].settings.upkeepBuildings.tradeOffice, 3);
  assert.equal(out.settings.cityCount, 2, 'it is still one of your towns');
  const back = withGameTowns(out, towns, new Set(['363|-3176']));
  assert.equal(back.towns['363|-3176'].skipImport, undefined);
});

test('the list says what reading each town in would change', () => {
  const towns = readGameTowns(DT);
  const p = withTown(fresh(), { x: 363, y: -3176, name: 'Ullamco Vale' });
  const changes = importChanges(p, towns[1]);
  assert.ok(!changes.some((c) => c.startsWith('plots')), 'matching plots are not listed');
  assert.ok(changes.includes('Kiln 0 → 1'));
  assert.ok(changes.includes("Archers' Field 0 → 2"));
  assert.ok(!changes.some((c) => c.startsWith('Flourmill')), 'the default has the Flourmill already');
  assert.equal(importChanges(p, towns[0]), null, 'no profile yet');
  const read = withGameTowns(p, towns, new Set([towns[1].key]));
  assert.deepEqual(importChanges(read, towns[1]), []);
  assert.equal(importSummary(read, towns, new Set(towns.map((t) => t.key))),
    'Read 2 towns from the game: 1 added, 1 already matched.');
  assert.equal(importSummary(p, towns, new Set()), 'Read 2 towns from the game: 2 left out.');
});

test('the import list carries every hook createPanel reads back out of it', () => {
  const html = importListHtml([
    { key: '363|-3176', label: 'Ullamco Vale <b> (363|-3176)', ticked: false, changes: ['Kiln 0 → 1'] },
    { key: '360|-3178', label: 'Loremhold (360|-3178)', ticked: true, changes: null },
  ]);
  for (const hook of ['data-import="363|-3176"', 'sov-import-go', 'sov-import-cancel', 'Ullamco Vale &lt;b&gt;',
    'new profile']) {
    assert.ok(html.includes(hook), `markup is missing ${hook}`);
  }
  assert.match(html, /Number of Cities becomes\s+2\./);
  assert.match(html, /data-import="360\|-3178" id="[^"]+" checked/);
  assert.doesNotMatch(html, /data-import="363\|-3176" id="[^"]+" checked/);
});

test("the population is read off the game's Taxation, Resources and Castle pages", () => {
  assert.equal(readPopulation('Gold\t100\nCity Population\t27570\n'), 27570);
  assert.equal(readPopulation('Total Food Consumed\t\t\t27570'), 27570);
  assert.equal(readPopulation('City Population\t27,570'), 27570);
  assert.equal(readPopulation('Nothing here'), null);
  assert.ok(isPopulationPage('#/Town/Taxation'));
  assert.ok(isPopulationPage('#/Town/Castle/1'));
  assert.ok(!isPopulationPage('#/World/Map/360/-3178/9'));
  assert.ok(!isPopulationPage('#/Town/TaxationX'));
});
