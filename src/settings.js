// The City Configuration's settings: one entry per setting in SETTINGS_FIELDS,
// and the validators that read each one, whether typed into the panel or
// loaded from storage. No DOM.

import {
  ALLEMBINE_RP,
  BASIC_RESOURCES,
  CRAFTED_ITEMS,
  DEFAULT_CITY_CONSUMPTION,
  FLOUR_MILL_L20,
  GNOME_BREW_FOOD,
  IMPORT_KEYS,
  MILSOV_STRUCTURES,
  MINIMUM_KEYS,
  NATURES_BOUNTY_BY_RETREATS,
  OVERFLOWING_INSIGHT_RP,
  PLOT_KEYS,
  PLOT_TOTAL,
  PRESTIGE_KEYS,
  SETTLE_TERRAINS,
  UPKEEP_BUILDINGS,
} from './constants.js';

/** Read one number out of a form field. Blank or unparseable gives `fallback`. */
export function clampNumber(raw, { min = -Infinity, max = Infinity, integer = false, fallback = 0 } = {}) {
  const n = typeof raw === 'number' ? raw : Number(String(raw ?? '').trim());
  if (String(raw ?? '').trim() === '' || !Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, integer ? Math.round(n) : n));
}

/**
 * Validate a settle plot allocation: each entry clamped to an integer 0..25,
 * and the total reported rather than corrected.
 *
 * @param {object} raw the five plot values, as typed
 * @returns {{plots: object, total: number, ok: boolean, message: string}}
 *   message reads like "2 short" or "5 over", and is empty when ok
 */
export function validatePlots(raw) {
  const plots = {};
  let total = 0;
  for (const key of PLOT_KEYS) {
    plots[key] = clampNumber(raw?.[key], { min: 0, max: PLOT_TOTAL, integer: true, fallback: 0 });
    total += plots[key];
  }
  const diff = total - PLOT_TOTAL;
  return {
    plots,
    total,
    ok: diff === 0,
    message: diff === 0 ? '' : diff > 0 ? `${diff} over` : `${-diff} short`,
  };
}

/** A town's profile key, "x|y", as stored. */
export const TOWN_KEY = /^-?\d+\|-?\d+$/;

/** Read the Nature's Bounty caster: a town's profile key, or null to set the retreats by hand. */
export function parseCaster(raw) {
  return typeof raw === 'string' && TOWN_KEY.test(raw) ? raw : null;
}

/** Read the military structure choice: null for none or for an unknown key. */
export function parseMilsovStructure(raw) {
  const key = String(raw ?? '').trim();
  return MILSOV_STRUCTURES.some((s) => s.key === key) ? key : null;
}

/**
 * Read the research reading override; null when blank or zero. `prestige` is
 * whether the boost was running when the reading was taken, so it can be
 * divided out. Allembine and Overflowing Insight still apply alongside it.
 */
export function parseRpCalibration(observed, atTax, prestige) {
  const rp = clampNumber(observed, { min: 0, fallback: 0 });
  if (rp <= 0) return null;
  return {
    observedRpPerHour: rp,
    atTax: clampNumber(atTax, { min: 0, max: 100, fallback: 0 }),
    prestige: !!prestige,
  };
}

export function parseResourceBoosters(raw) {
  const out = {};
  for (const res of BASIC_RESOURCES) out[res] = !!raw?.[res];
  return out;
}

export function parseUpkeepBuildings(raw) {
  const out = {};
  for (const b of UPKEEP_BUILDINGS) {
    out[b.key] = clampNumber(raw?.[b.key], { min: 0, max: 99, integer: true, fallback: 0 });
  }
  return out;
}

/** Read the minimum-surplus fields. Negative counts as zero. */
export function parseResourceMinimums(raw) {
  const out = {};
  for (const key of MINIMUM_KEYS) {
    out[key] = clampNumber(raw?.[key], { min: 0, max: 1e7, integer: true, fallback: 0 });
  }
  return out;
}

/** Read which items are in constant production, no more than one from each building. */
export function parseCraftedItems(raw) {
  const out = {};
  const busy = new Set();
  for (const { key, building } of CRAFTED_ITEMS) {
    out[key] = !!raw?.[key] && !busy.has(building);
    if (out[key]) busy.add(building);
  }
  return out;
}

/** Read the extra kept on top of crafting, whose two readings are held side by side. */
export function parseCraftingExtra(raw) {
  return { amount: parseResourceMinimums(raw?.amount), percent: parseResourceMinimums(raw?.percent) };
}

export function parseResourceImports(raw) {
  const out = {};
  for (const key of IMPORT_KEYS) {
    out[key] = clampNumber(raw?.[key], { min: 0, max: 1e7, integer: true, fallback: 0 });
  }
  return out;
}

export function parsePrestige(raw) {
  const out = {};
  for (const key of PRESTIGE_KEYS) out[key] = !!raw?.[key];
  return out;
}

/** The ticked terrains in SETTLE_TERRAINS order; anything else is dropped. */
export function parseTerrains(raw) {
  const ticked = Array.isArray(raw) ? raw : [];
  return SETTLE_TERRAINS.filter((t) => ticked.includes(t));
}

/**
 * One control per setting. The keys must match DEFAULT_SETTINGS', which a test
 * checks.
 *
 * `enabledWhen` disables a control whose precondition is off. `menu: true` puts
 * a setting in the gear menu instead of the City Configuration form.
 * `shared: true` marks a setting that is the same for every town. `short` names
 * it in a sentence, where the label does not read as one.
 */
export const SETTINGS_FIELDS = [
  { key: 'plots', group: 'Settle Tile', label: 'Settle Plot Allocation', type: 'plots' },

  {
    key: 'cityConsumption',
    group: 'City Food',
    label: 'Food Consumed per Hour',
    type: 'number',
    min: 1,
    max: 1e6,
    integer: true,
    fallback: DEFAULT_CITY_CONSUMPTION,
  },
  { key: 'naturesBounty', group: 'City Food', label: "Nature's Bounty", type: 'checkbox' },
  {
    key: 'natureFrom',
    group: 'City Food',
    label: 'Cast From',
    type: 'caster',
    hint: 'The town that casts Nature’s Bounty here; the Geomancers’ Retreats in its profile '
      + 'set the bonus. Lists towns with a profile and a retreat; at most '
      + `${NATURES_BOUNTY_BY_RETREATS.length - 1} retreats count.`,
    enabledWhen: (s) => !!s.naturesBounty,
  },
  {
    key: 'geomancerRetreats',
    group: 'City Food',
    label: 'Geomancer Retreats',
    type: 'select',
    parse: 'number',
    options: NATURES_BOUNTY_BY_RETREATS.map((bonus, n) => ({ value: n, label: `${n} (+${bonus}%)` })),
    enabledWhen: (s) => !!s.naturesBounty && !s.natureFrom,
  },
  {
    key: 'cityCount',
    group: 'City Food',
    label: 'Number of Cities',
    type: 'number',
    min: 1,
    max: 999,
    integer: true,
    fallback: 1,
    shared: true,
  },
  { key: 'isCapital', group: 'City Food', label: 'This City is the Capital', short: 'Capital', type: 'checkbox' },

  // Both are flat additions the research reading contains, so it does not
  // override them.
  {
    key: 'allembine',
    group: 'Research',
    label: `Allembine Research (+${ALLEMBINE_RP}/hr)`,
    type: 'checkbox',
  },
  {
    key: 'overflowingInsight',
    group: 'Research',
    label: `Overflowing Insight (+${OVERFLOWING_INSIGHT_RP}/hr)`,
    type: 'checkbox',
  },
  {
    key: 'rpCalibration',
    group: 'Research',
    label: 'Measured Research Output',
    type: 'calibration',
  },

  // Drawn as one table, a row per production. The Flourmill is food's booster.
  {
    key: 'resourceBoosters',
    group: 'Production',
    label: 'Booster Buildings at Level 20',
    type: 'boosters',
  },
  {
    key: 'flourMill',
    group: 'Production',
    label: `Flourmill at Level 20 (+${FLOUR_MILL_L20}%)`,
    type: 'checkbox',
  },
  {
    key: 'prestige',
    group: 'Production',
    label: 'Prestige Production Boost',
    type: 'prestige',
  },
  {
    key: 'resourceMinimums',
    group: 'Production',
    label: 'Minimum Surplus per Hour',
    type: 'minimums',
  },
  {
    key: 'resourceImports',
    group: 'Production',
    label: 'Brought In per Hour',
    type: 'imports',
  },

  { key: 'craftedItems', group: 'Crafting', label: 'In Constant Production', type: 'craftedItems' },
  {
    key: 'gnomeBrew',
    group: 'Crafting',
    label: `Gnome Brew (−${GNOME_BREW_FOOD} food per Beer)`,
    type: 'checkbox',
    hint: 'A discovery each city earns for itself.',
  },
  {
    key: 'keepFromCrafting',
    group: 'Crafting',
    label: 'Set from Crafting',
    type: 'checkbox',
    hint: 'Fills in Production’s Keep per hour from what you ticked above, plus any extra. '
      + 'Turn it off to type your own.',
  },
  {
    key: 'craftingExtraAs',
    group: 'Crafting',
    label: 'Extra As',
    type: 'select',
    options: [{ value: 'amount', label: 'Amount per hour' }, { value: 'percent', label: '% of crafting use' }],
    hint: 'Amount per hour adds a fixed number. % of crafting use adds a share of what crafting uses.',
  },
  { key: 'craftingExtra', group: 'Crafting', label: 'Extra', type: 'craftingExtra' },

  {
    key: 'upkeepBuildings',
    group: 'City Buildings',
    label: 'How many of each at level 20',
    type: 'upkeepBuildings',
  },

  { key: 'rClaim', group: 'Sovereignty', label: 'Claim Radius', type: 'number', min: 1, max: 6, integer: true, fallback: 3 },
  { key: 'milsovStructure', group: 'Sovereignty', label: 'Military Structure', type: 'milsov' },
  {
    key: 'ownClaimsAvailable',
    group: 'Sovereignty',
    label: 'Treat Your Own Claims as Available',
    type: 'checkbox',
    shared: true,
    hint: 'On: tiles you claim count as free ground. Off: only the town that holds them can use them. '
      + 'Site Search always leaves them alone.',
  },

  { key: 'tMin', group: 'Site Filters', label: 'Minimum Tax (%)', type: 'number', min: 0, max: 100 },
  {
    key: 'milsovMinBonus',
    group: 'Site Filters',
    label: 'Minimum Military Bonus (%)',
    type: 'number',
    min: 0,
    max: 1000,
    integer: true,
    fallback: 0,
    hint: 'Only sites that can reach this at your Minimum Tax or above. Needs a Military Structure '
      + 'in the Site Search profile.',
    enabledWhen: (s) => !!s.milsovStructure,
  },
  { key: 'dOther', group: 'Site Filters', label: 'Minimum Distance to Other Players', type: 'number', min: 0, max: 100 },
  { key: 'dOwn', group: 'Site Filters', label: 'Minimum Distance to Your Cities', type: 'number', min: 0, max: 100 },
  { key: 'dAlliance', group: 'Site Filters', label: 'Minimum Distance to Alliance Towns', type: 'number', min: 0, max: 100 },
  {
    key: 'plotMatch',
    group: 'Site Filters',
    label: 'Match Your Plot Allocation',
    type: 'select',
    options: [
      { value: 'none', label: 'None' },
      { value: 'all', label: 'All Plots' },
      { value: 'food', label: 'Food Only' },
    ],
    hint: 'Lists only sites that already have the plots in Site Search’s Settle Tile: all five, '
      + 'or just the food. Food Only plans each site on its own plots, not the allocation.',
  },
  {
    key: 'siteTerrains',
    group: 'Site Filters',
    subsection: 'Terrain',
    label: 'Site Tile',
    type: 'terrains',
    hint: 'Only sites on the ticked terrain. None ticked: any terrain.',
  },
  {
    key: 'surroundTerrains',
    group: 'Site Filters',
    label: 'Surrounding Tiles',
    type: 'terrains',
    hint: 'Only sites with enough of the 8 tiles around them on the ticked terrain. '
      + 'River banks count as Plains. None ticked: any site.',
  },
  {
    key: 'surroundMin',
    group: 'Site Filters',
    label: 'Minimum on Ticked Terrain (of 8)',
    type: 'number',
    min: 0,
    max: 8,
    integer: true,
    fallback: 8,
    hint: 'Tiles past the edge of the world don’t count.',
  },

  {
    key: 'theme',
    group: 'Display',
    label: 'Theme',
    type: 'select',
    menu: true,
    options: [{ value: 'ink', label: 'Ink' }, { value: 'parchment', label: 'Parchment' }],
  },
  {
    key: 'autoMinimizeOffMap',
    group: 'Display',
    label: 'Minimise when off the World Map',
    type: 'checkbox',
    menu: true,
    hint: 'Folds the panel to its icon off the World Map, the only page with map data.',
  },
  {
    key: 'mapOverlay',
    group: 'Display',
    label: 'Mark sites on the World Map',
    type: 'checkbox',
    menu: true,
    hint: 'Numbers the top ten after a Scan and draws the plan after Optimise, on the '
      + 'game’s own map.',
  },
];

/**
 * The settings each town has its own of. The rest — the `shared` ones, the
 * Site Filters and the gear menu's — are the same whichever town is being planned.
 */
export const TOWN_KEYS = SETTINGS_FIELDS
  .filter((f) => !f.menu && !f.shared && f.group !== 'Site Filters')
  .map((f) => f.key);

/** The bonuses a town may or may not have that the game's town data does not give. */
export const TOWN_BONUSES = ['naturesBounty', 'isCapital', 'allembine', 'overflowingInsight'];

/** Whether two sets of settings differ in anything a scan reads; the gear menu's do not count. */
export function scanSettingsDiffer(a, b) {
  return SETTINGS_FIELDS.some((f) => !f.menu && JSON.stringify(a[f.key]) !== JSON.stringify(b[f.key]));
}

/**
 * The settings to plan a scanned site on, `rs` being its own plots: those stand in
 * for the allocation when only the food was matched to it.
 */
export function sitePlanSettings(settings, rs) {
  return settings.plotMatch === 'food' ? { ...settings, plots: rs } : settings;
}
