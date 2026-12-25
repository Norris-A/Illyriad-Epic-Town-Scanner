// Your towns as the game client has them loaded, in `dt[PlayerId].towns`, and
// what reading them in does to the town profiles. Each town lists its
// buildings by name in `plots.resource` and `plots.internal`, as
// `[name, level]`. Levels are ignored: a sovereignty plan is for the city once
// developed, when every building is at level 20. The population a town has now is
// not in `dt`; it is read from the text of the game's own town pages. No DOM.

import {
  BASIC_RESOURCES, BUILDING_POPULATION, DEFAULT_SETTINGS, NATURES_BOUNTY_BY_RETREATS, PLOT_KEYS,
  RESOURCE_BOOSTERS, UPKEEP_BUILDINGS,
} from './constants.js';
import { TOWN_BONUSES } from './settings.js';
import { profileKey, profileSettings, townPart } from './profiles.js';

const PLOT_BUILDINGS = {
  Lumberjack: 'wood', 'Clay Pit': 'clay', 'Iron Mine': 'iron', Quarry: 'stone', Farmyard: 'food',
};
const FLOUR_MILL = 'Flourmill';

const buildingNames = (slots) => Object.values(slots ?? {}).map((slot) => slot?.[0]);

/**
 * The named towns in `towns`, by name, each as `{ key, x, y, name, settings,
 * population, uncounted, built }`. `settings` holds what the import fills: plots,
 * resourceBoosters, flourMill and upkeepBuildings. `population` is what the
 * buildings come to at level 20, and `uncounted` names each slot it leaves out:
 * 'Empty', or a building with no known figure. `built` names what stands off the
 * resource plots.
 */
export function readGameTowns(towns) {
  return Object.values(towns ?? {})
    .filter((t) => t?.name)
    .map((t) => {
      const [x, y] = [Number(t.x), Number(t.y)];
      const plots = Object.fromEntries(PLOT_KEYS.map((p) => [p, 0]));
      const onPlots = buildingNames(t.plots?.resource);
      for (const name of onPlots) {
        if (PLOT_BUILDINGS[name]) plots[PLOT_BUILDINGS[name]]++;
      }
      const built = buildingNames(t.plots?.internal);
      const copies = (name) => built.filter((n) => n === name).length;
      const all = [...onPlots, ...built];
      return {
        key: profileKey(x, y),
        x,
        y,
        name: t.name,
        population: all.reduce((sum, n) => sum + (BUILDING_POPULATION[n] ?? 0), 0),
        uncounted: all.filter((n) => !(n in BUILDING_POPULATION)),
        built,
        settings: {
          plots,
          resourceBoosters: Object.fromEntries(
            BASIC_RESOURCES.map((res) => [res, copies(RESOURCE_BOOSTERS[res]) > 0]),
          ),
          flourMill: copies(FLOUR_MILL) > 0,
          upkeepBuildings: Object.fromEntries(UPKEEP_BUILDINGS.map((b) => [b.key, copies(b.name)])),
        },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * What reading `town` in would change in its profile, one line each, such as
 * "Kiln 0 → 1". Null when it has no profile yet.
 */
export function importChanges(profiles, town) {
  if (!profiles.towns?.[town.key]) return null;
  const now = profileSettings(profiles, town.key);
  const next = town.settings;
  const out = [];
  const plots = (p) => PLOT_KEYS.map((k) => p[k]).join('/');
  if (plots(now.plots) !== plots(next.plots)) out.push(`plots ${plots(now.plots)} → ${plots(next.plots)}`);
  // A tick-box counts as 0 or 1 of its building.
  const compare = (name, a, b) => {
    if (Number(a) !== Number(b)) out.push(`${name} ${Number(a)} → ${Number(b)}`);
  };
  for (const res of BASIC_RESOURCES) {
    compare(RESOURCE_BOOSTERS[res], now.resourceBoosters?.[res], next.resourceBoosters[res]);
  }
  compare('Flourmill', now.flourMill, next.flourMill);
  for (const b of UPKEEP_BUILDINGS) {
    compare(b.name, now.upkeepBuildings?.[b.key] ?? 0, next.upkeepBuildings[b.key]);
  }
  return out;
}

/** What reading the towns in `picked` in, before it is done, will have done, as a sentence. */
export function importSummary(profiles, towns, picked) {
  const tally = { added: 0, updated: 0, 'already matched': 0, 'left out': 0 };
  for (const t of towns) {
    const changes = importChanges(profiles, t);
    if (!picked.has(t.key)) tally['left out']++;
    else if (changes === null) tally.added++;
    else if (changes.length) tally.updated++;
    else tally['already matched']++;
  }
  const parts = Object.entries(tally).filter(([, n]) => n).map(([what, n]) => `${n} ${what}`);
  return `Read ${towns.length} ${towns.length === 1 ? 'town' : 'towns'} from the game: ${parts.join(', ')}.`;
}

const POPULATION_PAGE =/^#\/Town\/(?:Taxation|Resources|Castle)\b/;
const POPULATION = /(?:City Population|Total Food Consumed)\s+([\d,]+)/;

/** Whether the page at `hash` shows the viewed town's population. */
export function isPopulationPage(hash) {
  return POPULATION_PAGE.test(hash ?? '');
}

/** The population such a page's text shows, or null. */
export function readPopulation(text) {
  const m = POPULATION.exec(text ?? '');
  return m ? Number(m[1].replaceAll(',', '')) : null;
}

/**
 * The military structure for the units `buildings`, upkeepBuildings' counts, cut
 * the upkeep of most. Null for none, or for a tie.
 */
function structureFor(buildings) {
  const [first, second] = UPKEEP_BUILDINGS.filter((b) => b.milsov)
    .sort((a, b) => buildings[b.key] - buildings[a.key]);
  return buildings[first.key] > buildings[second.key] ? first.milsov : null;
}

/**
 * A first profile for `town`, one of readGameTowns'. Its buildings pick the
 * military structure, and a town with a Geomancers' Retreat casts Nature's Bounty
 * on itself. What the game does not give is at its default.
 */
function newProfile(town) {
  const { upkeepBuildings } = town.settings;
  const retreats = upkeepBuildings.geomancersRetreat;
  return {
    name: town.name,
    settings: {
      ...townPart(DEFAULT_SETTINGS),
      cityConsumption: town.population,
      milsovStructure: structureFor(upkeepBuildings),
      ...(retreats > 0 && {
        natureFrom: town.key,
        geomancerRetreats: Math.min(retreats, NATURES_BOUNTY_BY_RETREATS.length - 1),
      }),
      ...town.settings,
    },
    toCheck: TOWN_BONUSES,
  };
}

/**
 * `profiles` with the towns whose keys are in `picked` read in. A town without a
 * profile gets a new one; in one that exists, only what readGameTowns fills is
 * replaced. A town left out is marked `skipImport`, so it starts unticked next
 * time. Number of Cities becomes the number of towns.
 */
export function withGameTowns(profiles, towns, picked) {
  const next = { ...profiles.towns };
  for (const t of towns) {
    const had = next[t.key];
    if (!picked.has(t.key)) {
      if (had) next[t.key] = { ...had, skipImport: true };
      continue;
    }
    next[t.key] = had
      ? { ...had, name: t.name, settings: { ...had.settings, ...t.settings }, skipImport: false }
      : newProfile(t);
  }
  return { ...profiles, settings: { ...profiles.settings, cityCount: towns.length }, towns: next };
}

/**
 * `profiles` with town `key`'s active: its own, or a draft read afresh from
 * `towns`. Site Search's is active where `key` is not one of your towns.
 */
export function withProfileAt(profiles, towns, key) {
  if (profiles.towns?.[key]) return { ...profiles, active: key };
  const town = towns.find((t) => t.key === key);
  return town
    ? { ...profiles, active: key, draft: { key, town: newProfile(town) } }
    : { ...profiles, active: null };
}
