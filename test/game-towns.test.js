// Reading your towns from the game client: what is read out of `dt`, what it
// changes in the town profiles, and the population on the game's own pages.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILDING_POPULATION, DEFAULT_SETTINGS, UPKEEP_BUILDINGS } from '../src/constants.js';
import {
  importChanges, importSummary, isPopulationPage, readGameTowns, readPopulation, withGameTowns,
  withProfileAt,
} from '../src/game-towns.js';
import { decodeSettings, encodeSettings, sanitizeSettings } from '../src/settings-store.js';
import { bonusesToCheck, profileSettings, townPart, withChecked, withEdit } from '../src/profiles.js';
import { calculatedFoodText, casterOptionsHtml, importListHtml, toCheckText } from '../src/ui/forms.js';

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
/** Profiles with one for Ullamco Vale, on the default settings, and active. */
const withUllamcoVale = (name = 'Ullamco Vale') => ({
  ...fresh(),
  towns: { '363|-3176': { name, settings: townPart(DEFAULT_SETTINGS) } },
  active: '363|-3176',
});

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
  assert.deepEqual(towns[0].built, ['Wall', 'Carpentry']);
  assert.deepEqual(readGameTowns(undefined), []);
});

test('reading in replaces only the buildings, and leaves the rest of a profile as it was', () => {
  const towns = readGameTowns(DT);
  const own = withEdit(withUllamcoVale('Old name'), {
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
  assert.equal(profileSettings(p, '360|-3178').cityConsumption, 25 * 37 + 1497, 'a new profile has it calculated');
  assert.equal(p.settings.cityCount, 2, 'Number of Cities counts the named towns');
  assert.deepEqual(p.settings.plots, DEFAULT_SETTINGS.plots, 'Site Search keeps its own');
});

test("a town's population is its buildings' at level 20, and says what it leaves out", () => {
  const herbalists = Array(4).fill("Herbalist's Guild");
  const archers = Array(3).fill("Archers' Field");
  const [grown] = readGameTowns({
    1: {
      name: 'Loremhold',
      x: '1',
      y: '1',
      plots: {
        resource: resource(5, 5, 5, 3, 7),
        internal: slots(['Wall', 'Consulate', 'Brewery', 'Mage Tower', 'Book Binder', 'Barracks', 'Fletcher',
          'Library', ...herbalists, 'Paddock', 'Warehouse', 'Common Ground', "Runemasters' Grounding",
          'Marketplace', ...archers, 'Storehouse', 'Foundry', 'Stonemason', 'Tannery', 'Carpentry', 'Flourmill']),
      },
    },
  });
  // The game shows 27,570 for this town with its Book Binder at 15 and Storehouse at 18: 333 and 28.
  assert.equal(grown.population, 27570 + (1497 - 333) + (37 - 28));
  assert.deepEqual(grown.uncounted, []);
  assert.equal(calculatedFoodText(grown, grown.population),
    'Calculated population with current buildings at level 20.');
  assert.equal(calculatedFoodText({ ...grown, uncounted: ['Empty', 'Pigsty', 'Empty'] }, 30000),
    'Calculated population with current buildings at level 20: 28,743. Slots not counted: 2 Empty, 1 Pigsty.');
  assert.equal(calculatedFoodText(undefined, 30000), '');
  const [cottages] = readGameTowns({
    1: { name: 'Loremhold', x: '1', y: '1', plots: { internal: slots(['Cottage', 'Cottage', 'Empty']) } },
  });
  assert.equal(cottages.population, 8);
  assert.deepEqual(cottages.uncounted, ['Empty']);
  for (const b of UPKEEP_BUILDINGS) assert.ok(b.name in BUILDING_POPULATION, b.name);
});

test('a town without a profile takes only the shared settings from Site Search', () => {
  const towns = readGameTowns(DT);
  const p = fresh();
  p.settings = {
    ...p.settings, isCapital: true, tMin: 12, upkeepBuildings: { ...p.settings.upkeepBuildings, archersField: 3 },
  };
  const at = withProfileAt(p, towns, '360|-3178');
  assert.equal(at.active, '360|-3178');
  assert.deepEqual(profileSettings(at), {
    ...DEFAULT_SETTINGS, ...towns[0].settings, tMin: 12, cityConsumption: towns[0].population,
  });
  assert.deepEqual(at.towns, {}, 'nothing is saved');
  assert.deepEqual(sanitizeSettings(profileSettings(at)), profileSettings(at),
    'the form reads back what it is shown, so showing it is not an edit');
});

test("a new profile takes its military structure from the town's upkeep buildings", () => {
  const structure = (...internal) => {
    const [t] = readGameTowns({ 1: { name: 'T', x: '1', y: '1', plots: { internal: slots(internal) } } });
    return profileSettings(withProfileAt(fresh(), [t], '1|1')).milsovStructure;
  };
  assert.equal(structure("Spearmens' Billets"), 'trainingGround');
  assert.equal(structure("Archers' Field"), 'targetRange');
  assert.equal(structure('Infantry Quarters'), 'militaryAcademy');
  assert.equal(structure("Archers' Field", 'Cavalry Parade Ground', 'Cavalry Parade Ground'), 'joustingYard');
  assert.equal(structure("Archers' Field", 'Cavalry Parade Ground'), null, 'a tie picks none');
  assert.equal(structure('Arctic Warfare College'), null);

  const chosen = withUllamcoVale();
  chosen.towns['363|-3176'].settings.milsovStructure = 'assemblyYard';
  const again = withGameTowns(chosen, readGameTowns(DT), new Set(['363|-3176']));
  assert.equal(profileSettings(again).milsovStructure, 'assemblyYard', 'a profile already there keeps its own');
});

test("a new profile with a retreat casts Nature's Bounty on itself", () => {
  const key = '363|-3176';
  const at = withProfileAt(fresh(), readGameTowns(DT), key);
  const shown = profileSettings(at);
  assert.equal(shown.natureFrom, key);
  assert.equal(shown.geomancerRetreats, 1);
  assert.deepEqual(withEdit(at, shown), at, 'showing it is not an edit');
  assert.match(casterOptionsHtml(at, key), /value="363\|-3176" selected>/);
  assert.doesNotMatch(casterOptionsHtml(at, null), /363/, 'an unsaved town is not offered to others');
});

test("a town is saved by the first change to its own settings, or by confirming its bonuses", () => {
  const key = '360|-3178';
  const at = withProfileAt(fresh(), readGameTowns(DT), key);
  const shown = profileSettings(at);
  assert.deepEqual(withEdit(at, shown), at, 'showing it changes nothing');
  assert.deepEqual(withEdit(at, { ...shown, tMin: 9 }).towns, {}, 'nor does a shared setting');

  const edited = withEdit(at, { ...shown, allembine: false });
  assert.equal(profileSettings(edited, key).allembine, false);
  assert.equal(toCheckText(bonusesToCheck(edited)), "Nature's Bounty and Overflowing Insight");
  assert.deepEqual(decodeSettings(encodeSettings(edited.settings, edited)).towns[key], edited.towns[key]);

  const checked = withChecked(at);
  assert.equal(toCheckText(bonusesToCheck(checked)), '');
  assert.deepEqual(checked.towns[key].settings, at.draft.town.settings);
});

test('a profile is used as it is, and a tile that is not your town plans on Site Search', () => {
  const towns = readGameTowns(DT);
  const p = withUllamcoVale();
  assert.deepEqual(withProfileAt({ ...p, active: null }, towns, '363|-3176'), p);
  assert.deepEqual(withProfileAt(p, towns, '1|1'), { ...p, active: null });
  assert.deepEqual(withProfileAt(p, [], '360|-3178'), { ...p, active: null });
});

test('a town left out keeps its profile, and stays left out until it is ticked again', () => {
  const towns = readGameTowns(DT);
  const own = withEdit(withUllamcoVale(), {
    ...DEFAULT_SETTINGS, upkeepBuildings: { ...DEFAULT_SETTINGS.upkeepBuildings, tradeOffice: 3 },
  });
  const out = withGameTowns(own, towns, new Set(['360|-3178']));
  assert.equal(out.towns['363|-3176'].skipImport, true);
  assert.equal(out.towns['363|-3176'].settings.upkeepBuildings.tradeOffice, 3);
  assert.equal(out.settings.cityCount, 2, 'it is still one of your towns');
  const back = withGameTowns(out, towns, new Set(['363|-3176']));
  assert.equal(back.towns['363|-3176'].skipImport, false);
});

test('the list says what reading each town in would change', () => {
  const towns = readGameTowns(DT);
  const p = withUllamcoVale();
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
