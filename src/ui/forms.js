// The panel's forms as markup: City Configuration, the gear menu, Site Search's
// filters, the optimiser's form, the folded sections' summaries and the
// changelog. No DOM.

import {
  BASIC_RESOURCES,
  CRAFTED_ITEMS,
  DEFAULT_SETTINGS,
  FAMINE_MANAGEMENT,
  FAMINE_MANAGEMENT_CITIES,
  FLOUR_MILL_L20,
  IMPORT_KEYS,
  MILSOV_STRUCTURES,
  MINIMUM_KEYS,
  PLOT_KEYS,
  PLOT_TOTAL,
  PRESTIGE_KEYS,
  PRESTIGE_PRODUCTION_BONUS,
  PRODUCTION_LABEL,
  RESOURCE_BOOSTER_BONUS,
  RESOURCE_BOOSTERS,
  SETTLE_TERRAINS,
  SOIL_ENRICHMENT,
  SOIL_ENRICHMENT_CITIES,
  UPKEEP_BUILDINGS,
} from '../constants.js';
import { GLYPHS } from '../app-icons.js';
import { ICONS, PRODUCTION_ICONS, UPKEEP_GROUP_ICONS } from '../game-icons.js';
import {
  computeBOther, computeResearch, craftingUse, itemUses, itemsPerHour, prestigeBonus, researchAt,
  resourceMinimum,
} from '../scoring.js';
import { DEFAULT_FOCUS } from '../focus.js';
import { SETTINGS_FIELDS, validatePlots } from '../settings.js';
import { casterRetreats, profileLabel, townAt } from '../profiles.js';
import {
  attr, count, escapeHtml, plural, productionLabel,
} from './format.js';

/**
 * One control and its label, as a row. The label is a separate element sized
 * to its text, so a click in the gap before the control does nothing.
 *
 * @param {object} o
 * @param {string} o.id unique in the document, and prefixed to avoid the game's
 * @param {string} o.label label HTML, already escaped by the caller
 * @param {string} o.control the input or select, carrying that same id
 * @param {string} [o.row] attributes for the row itself
 */
function fieldRowHtml({ id, label, control, row = '' }) {
  return `<div class="sov-f"${row}><label for="${id}">${label}</label>
    ${control}</div>`;
}

function checkboxRowHtml({ id, label, checked, hooks = '', row = '' }) {
  return fieldRowHtml({
    id,
    label,
    row,
    control: `<input type="checkbox"${hooks} id="${id}"${checked ? ' checked' : ''}>`,
  });
}

/** A number setting's input; `hook` is the attribute the panel finds it by. */
function numberInputHtml(f, hook, id, value) {
  return `<input type="number" ${hook}="${f.key}"${attr('min', f.min)}${attr('max', f.max)}
      step="${f.integer ? 1 : 'any'}"${attr('value', value)} id="${id}">`;
}

/** A select setting's control, `hook` as numberInputHtml's. */
function selectHtml(f, hook, id, value) {
  const opts = f.options.map((o) => optionHtml(o.value, o.label, String(o.value) === String(value)));
  return `<select ${hook}="${f.key}" id="${id}">${opts.join('')}</select>`;
}

function numberFieldHtml(f, value) {
  const id = `sov-in-${f.key}`;
  return fieldRowHtml({
    id,
    label: escapeHtml(f.label),
    row: ` data-key="${f.key}"${attr('title', f.hint)}`,
    control: numberInputHtml(f, 'data-key', id, value),
  });
}

function selectFieldHtml(f, value) {
  const id = `sov-in-${f.key}`;
  return fieldRowHtml({
    id,
    label: escapeHtml(f.label),
    row: ` data-key="${f.key}"${attr('title', f.hint)}`,
    control: selectHtml(f, 'data-key', id, value),
  });
}

function optionHtml(value, label, selected) {
  return `<option value="${escapeHtml(value)}"${selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
}

/**
 * The Nature's Bounty caster, holding only "Set by hand" and the chosen town
 * until the panel fills it with casterOptionsHtml.
 */
function casterFieldHtml(f, value) {
  const id = `sov-in-${f.key}`;
  const chosen = value ? optionHtml(value, value, true) : '';
  return fieldRowHtml({
    id,
    label: escapeHtml(f.label),
    row: ` data-key="${f.key}"${attr('title', f.hint)}`,
    control: `<select data-key="${f.key}" id="${id}"><option value="">Set by hand</option>${chosen}</select>`,
  });
}

/**
 * The caster's options: "Set by hand", then each town profile with a
 * Geomancers' Retreat, and `chosen` whatever it has.
 */
export function casterOptionsHtml(profiles, chosen) {
  // A town not saved yet is offered only to itself.
  const keys = new Set(Object.keys(profiles.towns ?? {}));
  if (townAt(profiles, chosen)) keys.add(chosen);
  const towns = [...keys]
    .filter((key) => key === chosen || casterRetreats(profiles, key) > 0)
    .map((key) => [key, profileLabel(profiles, key)])
    .sort((a, b) => a[1].localeCompare(b[1]));
  const option = (value, label) => optionHtml(value, label, value === (chosen ?? ''));
  return option('', 'Set by hand') + towns.map(([key, label]) => {
    const n = casterRetreats(profiles, key);
    return option(key, `${label}: ${n} ${n === 1 ? 'retreat' : 'retreats'}`);
  }).join('');
}

function checkboxFieldHtml(f, value) {
  return checkboxRowHtml({
    id: `sov-cb-${f.key}`,
    label: escapeHtml(f.label),
    checked: value,
    hooks: ` data-key="${f.key}"`,
    row: ` data-key="${f.key}"${attr('title', f.hint)}`,
  });
}

const PLOTS_TITLE = `How the settle tile's ${PLOT_TOTAL} plots are split. `
  + 'Terraforming applies to the settle tile only.';

function plotInputsHtml(hook, idPrefix, plots) {
  const fields = PLOT_KEYS.map((p) => {
    const id = `${idPrefix}-${p}`;
    return `<div class="sov-plot"><label for="${id}">${productionLabel(p)}</label>
      <input type="number" ${hook}="${p}" min="0" max="${PLOT_TOTAL}"
        step="1" value="${plots?.[p] ?? 0}" id="${id}"></div>`;
  }).join('');
  return `<div class="sov-plot-fields">${fields}</div>`;
}

/** The allocation as one coloured cell per plot; cells past the 25th are red. */
export function plotBarHtml(plots) {
  const cells = PLOT_KEYS.flatMap((p) => Array(plots?.[p] ?? 0).fill(p))
    .map((p, i) => `<i class="sov-p-${i < PLOT_TOTAL ? p : 'over'}"></i>`);
  while (cells.length < PLOT_TOTAL) cells.push('<i></i>');
  return cells.join('');
}

function plotsFieldHtml(f, plots) {
  return `<div class="sov-f-block" data-key="${f.key}" title="${PLOTS_TITLE}">
      ${plotInputsHtml('data-plot', 'sov-in-plot', plots)}
      <div class="sov-plotbar"></div>
      <div class="sov-plot-sum">
        <span class="sov-plot-total"></span>
        <button type="button" class="sov-prefill sec">Prefill from Selected Tile</button>
      </div>
      <p class="sov-hint sov-prefill-src"></p>
    </div>`;
}

function calibrationFieldHtml(f, cal) {
  return `<fieldset class="sov-f-block sov-override" data-key="${f.key}"
      title="Your city's research per hour as the game shows it, and the tax it was read at. Replaces the Library’s estimate. Set the two tick-boxes above as your city has them: their bonuses are taken out of the reading.">
      <legend>Override — ${escapeHtml(f.label)}</legend>
      ${fieldRowHtml({
    id: 'sov-in-cal-observedRpPerHour',
    label: 'Observed research per hour',
    control: `<input type="number" data-cal="observedRpPerHour" min="0" step="any"
          placeholder="blank = off"${attr('value', cal?.observedRpPerHour)} id="sov-in-cal-observedRpPerHour">`,
  })}
      ${fieldRowHtml({
    id: 'sov-in-cal-atTax',
    label: '…at this tax rate (%)',
    control: `<input type="number" data-cal="atTax" min="0" max="100" step="any"
          value="${cal?.atTax ?? 0}" id="sov-in-cal-atTax">`,
  })}
      ${checkboxRowHtml({
    id: 'sov-cb-cal-prestige',
    label: '…with the Prestige boost running',
    checked: cal?.prestige,
    hooks: ' data-cal="prestige"',
  })}
      <p class="sov-hint sov-rp-read"></p>
    </fieldset>`;
}

/**
 * One count per upkeep building, grouped as the game groups them. What each
 * consumes shows as resource icons, with the amounts on hover.
 */
function upkeepBuildingsFieldHtml(f, buildings) {
  const rows = UPKEEP_BUILDINGS.map((b, i) => {
    const id = `sov-in-upkeep-${b.key}`;
    const uses = Object.entries(b.consumes);
    const usesTitle = `Consumes ${uses.map(([res, n]) =>
      `${count(n)} ${PRODUCTION_LABEL[res].toLowerCase()}`).join(', ')} an hour`;
    const icons = uses.map(([res]) => `<img src="${PRODUCTION_ICONS[res]}" alt="">`).join('');
    const heading = b.group !== UPKEEP_BUILDINGS[i - 1]?.group
      ? `<p class="sov-heading"><img src="${UPKEEP_GROUP_ICONS[b.group]}" alt="">${
        escapeHtml(b.group)}</p>`
      : '';
    return heading + fieldRowHtml({
      id,
      label: escapeHtml(b.name),
      row: ` data-upkeep-row="${b.key}"${attr('title', b.hint)}`,
      control: `<span class="sov-uses" title="${usesTitle}">${icons}</span>
        <input type="number" data-upkeep="${b.key}" min="0" step="1"
        value="${buildings?.[b.key] ?? 0}" id="${id}">`,
    });
  }).join('');
  return `<div class="sov-f-block" data-key="${f.key}"
      title="Each copy consumes as much as the first. Their upkeep is paid before sovereignty, so the plan never spends it.">
      ${rows}
    </div>`;
}

/** Production's pointer to Crafting, `on` when that sets Keep per hour. */
export function craftingNoteHtml(on) {
  return `${on ? 'Keep per hour is set from Crafting, so plans always leave enough for it.'
    : 'Want to keep crafting going? The Crafting section can set Keep per hour, so plans always leave enough for it.'}
    <button type="button" class="sov-link sov-to-crafting">Open Crafting</button>`;
}

/**
 * Boosters, prestige, minimum surplus and imports as one table: a row per
 * production, a column per setting. Each control carries its own aria-label, since no single
 * <label> can name both its row and column.
 */
function productionMatrixHtml(settings) {
  const {
    resourceBoosters: boosters, prestige, resourceMinimums: minimums, resourceImports: imports,
  } = settings;
  const none = '<span class="sov-none">—</span>';
  const rows = MINIMUM_KEYS.map((key) => {
    const name = PRODUCTION_LABEL[key];
    const boosterBox = (hook, building, bonus, on) => `<input type="checkbox" ${hook}${
      on ? ' checked' : ''} aria-label="${building}" title="${building} (+${bonus}% ${name})">`;
    let booster = none;
    if (BASIC_RESOURCES.includes(key)) {
      booster = boosterBox(`data-booster="${key}"`, RESOURCE_BOOSTERS[key], RESOURCE_BOOSTER_BONUS,
        boosters?.[key]);
    } else if (key === 'food') {
      booster = boosterBox('data-key="flourMill"', 'Flourmill', FLOUR_MILL_L20, settings.flourMill);
    }
    const onPrestige = PRESTIGE_KEYS.includes(key)
      ? `<input type="checkbox" data-prestige="${key}"${prestige?.[key] ? ' checked' : ''}
        aria-label="Prestige on ${name}">` : none;
    const brought = IMPORT_KEYS.includes(key)
      ? `<input type="number" data-import-of="${key}" min="0" step="1"
        value="${imports?.[key] ?? 0}" aria-label="${name} brought in per hour">` : none;
    return `<tr><td>${productionLabel(key)}</td><td>${booster}</td><td>${onPrestige}</td>
      <td><input type="number" data-minimum="${key}" min="0" step="1"
        value="${minimums?.[key] ?? 0}" aria-label="Keep at least this much ${name} per hour"><span
        class="sov-auto-keep" data-auto-keep="${key}" title="Set from Crafting" hidden></span></td>
      <td>${brought}</td></tr>`;
  }).join('');
  return `<p class="sov-note sov-craft-note">${craftingNoteHtml(settings.keepFromCrafting)}</p>
    <table class="sov-matrix"><thead><tr><th></th>
      <th data-key="resourceBoosters" title="A level 20 booster building (the Flourmill, for food) adds ${RESOURCE_BOOSTER_BONUS}% to its production.">Booster +${RESOURCE_BOOSTER_BONUS}%</th>
      <th data-key="prestige" title="The prestige boost adds ${PRESTIGE_PRODUCTION_BONUS}% to each production it runs on. Tick only what it is running on.">Prestige +${PRESTIGE_PRODUCTION_BONUS}%</th>
      <th data-key="resourceMinimums" title="What must stay free once the plan is paid for: resources after upkeep, food after the town eats, research after the claims, gold after upkeep. Zero spends it all.">Keep per hour</th>
      <th data-key="resourceImports" title="What reaches this city each hour by trade or from your other towns. It counts as production.">Brought in per hour</th>
    </tr></thead><tbody>${rows}</tbody></table>`;
}

/** A figure per hour, to two decimals at most. */
const rate = (n) => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });

/** What crafting `item` uses per hour, as icons and amounts, with the exact figures on hover. */
export function itemUsesHtml(s, item) {
  const uses = Object.entries(itemUses(s, item));
  const exact = uses.map(([res, n]) => `${rate(n)} ${res}`).join(', ');
  const icons = uses.filter(([res]) => PRODUCTION_ICONS[res])
    .map(([res, n]) => `<img src="${PRODUCTION_ICONS[res]}" alt="">${count(Math.round(n))}`).join('');
  return `<span class="sov-uses" title="Makes ${rate(itemsPerHour(item))} an hour from ${exact}">${icons}</span>`;
}

/** The livestock and books crafting uses beyond what it makes, as a sentence for each. */
export function craftingShortText(s) {
  return CRAFTED_ITEMS.map((item) => {
    const used = craftingUse(s, item.key);
    const made = s.craftedItems?.[item.key] ? itemsPerHour(item) : 0;
    if (used <= made) return '';
    return `Uses ${rate(used)} ${item.key} an hour${made
      ? ` and makes ${rate(made)}. Bring in the other ${rate(used - made)}.` : '. Bring them in.'}`;
  }).filter(Boolean).join(' ');
}

/**
 * One row per crafting building, a switch for whether it is in constant
 * production. The Blacksmith's has a choice of item, as it makes only one at a time.
 */
function craftedItemsHtml(settings) {
  const buildings = [...new Set(CRAFTED_ITEMS.map((i) => i.building))];
  const rows = buildings.map((building) => {
    const items = CRAFTED_ITEMS.filter((i) => i.building === building);
    const making = items.find((i) => settings.craftedItems?.[i.key]);
    const item = making ?? items[0];
    const id = `sov-cb-craft-${items[0].key}`;
    const by = `<span class="sov-by">${building}</span>`;
    const name = items.length > 1
      ? `<span class="sov-craft-pick"><select data-craft-pick aria-label="What the ${building} makes">${
        items.map((i) => optionHtml(i.key, i.name, i === item)).join('')}</select>
        <label for="${id}">${by}</label></span>`
      : `<label for="${id}">${item.name} ${by}</label>`;
    return `<div class="sov-f" data-craft-row="${item.key}" data-building="${building}">${name}
      ${itemUsesHtml(settings, item)}
      <input type="checkbox" data-craft id="${id}"${making ? ' checked' : ''}></div>${
  item.key === 'beer' ? fieldHtml(fieldOf('gnomeBrew'), settings) : ''}`;
  }).join('');
  return `<div class="sov-f-block" data-key="craftedItems">${rows}</div>
    <button type="button" class="sov-link sov-unbuilt" hidden></button>
    <p class="sov-hint sov-craft-short"></p>`;
}

/** What crafting uses, the extra on top and what that keeps, a row per production. */
function craftingKeepHtml({ craftingExtra: extra }) {
  const rows = MINIMUM_KEYS.map((key) => {
    const inputs = ['amount', 'percent'].map((as) => `<input type="number" data-extra-as="${as}"
        data-extra="${key}" min="0" step="1" value="${extra?.[as]?.[key] ?? 0}"
        aria-label="Extra ${PRODUCTION_LABEL[key]}, ${as}">`).join('');
    return `<tr><td>${productionLabel(key)}</td><td data-craft-use="${key}"></td><td>${inputs}</td>
      <td data-craft-keep="${key}"></td></tr>`;
  }).join('');
  return `<table class="sov-matrix sov-craft-keep"><thead><tr><th></th>
      <th title="What the ticked resources use per hour, rounded up.">Crafting uses</th>
      <th data-key="craftingExtra" title="Surplus to keep on top of what crafting uses.">Extra</th>
      <th title="What a sov plan must leave free per hour. Crafting is paid out of this, so only the extra builds up.">Keep</th>
    </tr></thead><tbody>${rows}</tbody></table>`;
}

function craftingHtml(settings) {
  return `<p class="sov-hint">Tick the resources in constant production. Costs are per hour at level 20.</p>
    ${craftedItemsHtml(settings)}
    <p class="sov-heading">Keep per Hour</p>
    ${fieldHtml(fieldOf('keepFromCrafting'), settings)}
    <p class="sov-hint sov-craft-off">Off: plans use Production’s Keep per hour as typed.</p>
    <div class="sov-craft-on">${fieldHtml(fieldOf('craftingExtraAs'), settings)}
      ${craftingKeepHtml(settings)}</div>`;
}

/**
 * Which military structure to place, offered by the units it trains faster.
 * Only the five military Production Structures are offered; the engine decides
 * how many, at what levels and where. The line below names the building.
 */
function milsovFieldHtml(f, structure) {
  const opts = MILSOV_STRUCTURES.map((s) =>
    `<option value="${s.key}"${s.key === structure ? ' selected' : ''}>${s.unit}</option>`).join('');
  return `<div class="sov-f-block" data-key="${f.key}">
      ${fieldRowHtml({
    id: `sov-in-${f.key}`,
    label: escapeHtml(f.label),
    control: `<select data-key="${f.key}" id="sov-in-${f.key}"
          title="Built on the tiles the food plan leaves free, from what food leaves over, so it never costs tax.">
          <option value=""${structure ? '' : ' selected'}>None — food only</option>${opts}</select>`,
  })}
      <p class="sov-hint sov-milsov-building"></p>
    </div>`;
}

/** One switch per settleable terrain, each carrying `hook` with its name. */
function terrainsFieldHtml(f, terrains, hook, idPrefix) {
  const rows = SETTLE_TERRAINS.map((t) => checkboxRowHtml({
    id: `${idPrefix}-${f.key}-${t.replaceAll(' ', '-')}`,
    label: escapeHtml(t),
    checked: terrains?.includes(t),
    hooks: ` ${hook}="${t}"`,
  })).join('');
  return `<div class="sov-f-block" data-key="${f.key}"${attr('title', f.hint)}>
      <p class="sov-subheading">${escapeHtml(f.label)}</p>
      <div class="sov-terrains">${rows}</div>
    </div>`;
}

/** The subsection heading drawn above a field, or nothing if it starts none. */
function subsectionHtml(f) {
  return f.subsection ? `<p class="sov-heading">${escapeHtml(f.subsection)}</p>` : '';
}

/**
 * Another tab's copy of a City Configuration number, checkbox or select. It has
 * no value of its own: the panel keeps it in step with the original.
 */
function mirrorFieldHtml(f, tab) {
  const id = `${f.type === 'checkbox' ? 'sov-cb' : 'sov-in'}-${tab}-${f.key}`;
  const hook = 'data-mirror-key';
  let control;
  if (f.type === 'checkbox') control = `<input type="checkbox" ${hook}="${f.key}" id="${id}">`;
  else if (f.type === 'select') control = selectHtml(f, hook, id);
  else control = numberInputHtml(f, hook, id);
  return fieldRowHtml({ id, label: escapeHtml(f.label), control, row: attr('title', f.hint) });
}

const fieldOf = (key) => SETTINGS_FIELDS.find((f) => f.key === key);

function fieldHtml(f, settings) {
  const v = settings[f.key];
  switch (f.type) {
    case 'checkbox': return checkboxFieldHtml(f, v);
    case 'select': return selectFieldHtml(f, v);
    case 'plots': return plotsFieldHtml(f, v);
    case 'calibration': return calibrationFieldHtml(f, v);
    case 'upkeepBuildings': return upkeepBuildingsFieldHtml(f, v);
    case 'milsov': return milsovFieldHtml(f, v);
    case 'caster': return casterFieldHtml(f, v);
    case 'terrains': return terrainsFieldHtml(f, v, 'data-terrain', 'sov-cb-terrain');
    default: return numberFieldHtml(f, v ?? f.fallback);
  }
}

const SECTION_ICONS = {
  'Settle Tile': [ICONS.caravan],
  'City Food': [ICONS.food],
  Research: [ICONS.research],
  Production: BASIC_RESOURCES.map((res) => ICONS[res]),
  Crafting: [ICONS.bows, ICONS.swords],
  'City Buildings': [ICONS.troops, ICONS.mana],
  Sovereignty: [ICONS.sovereignty],
  'Site Filters': [ICONS.diplomacy],
};

/** A section that folds to a header; the panel fills its `sum` summary from the settings. */
function sectionHtml({ name, icons, sum, body }) {
  return `<details class="sov-sec" data-sec="${escapeHtml(name)}"><summary>
      <span class="sov-sec-ico">${icons.map((src) => `<img src="${src}" alt="">`).join('')}</span>
      <span class="sov-sec-name">${escapeHtml(name)}</span>
      <span class="sov-sum" data-sum="${escapeHtml(sum)}"></span>
      <span class="sov-chev">${GLYPHS.chevron}</span>
    </summary><div class="sov-sec-body">${body}</div></details>`;
}

/** The research claims are bought out of: the output at 0% tax. */
export function researchInUse(s) {
  return researchAt({ research: computeResearch(s), rpBonus: prestigeBonus(s, 'research'), tax: 0 });
}

/** A section's one-line summary for its folded header, as markup. */
export function sectionSummaryHtml(name, s) {
  switch (name) {
    case 'Settle Tile': {
      const r = validatePlots(s.plots);
      return PLOT_KEYS.map((p) => `<img src="${PRODUCTION_ICONS[p]}" alt="">${r.plots[p]}`).join('')
        + (r.ok ? '' : ` <b class="sov-bad">${r.message}</b>`);
    }
    case 'City Food': {
      const b = computeBOther(s);
      return `${b >= 0 ? '+' : ''}${b}% · eats ${count(s.cityConsumption)}/hr`;
    }
    case 'Research':
      return `${count(Math.round(researchInUse(s)))}/hr${s.rpCalibration ? ' · measured' : ''}`;
    case 'Production': {
      const on = (o) => Object.values(o ?? {}).filter(Boolean).length;
      const [prestige, imports] = [s.prestige, s.resourceImports].map(on);
      const minimums = MINIMUM_KEYS.filter((k) => resourceMinimum(s, k)).length;
      const boosters = on(s.resourceBoosters) + (s.flourMill ? 1 : 0);
      return [
        boosters && plural(boosters, 'booster'),
        prestige && `prestige ×${prestige}`,
        minimums && plural(minimums, 'minimum'),
        imports && plural(imports, 'import'),
      ].filter(Boolean).join(' · ') || 'none set';
    }
    case 'City Buildings': {
      const n = Object.values(s.upkeepBuildings ?? {}).reduce((a, v) => a + v, 0);
      return n ? plural(n, 'building') : 'none';
    }
    case 'Crafting': {
      const names = CRAFTED_ITEMS.filter((i) => s.craftedItems?.[i.key]).map((i) => i.name);
      return names.length > 3 ? `${names.length} resources` : names.join(', ') || 'none';
    }
    case 'Sovereignty': {
      const structure = MILSOV_STRUCTURES.find((m) => m.key === s.milsovStructure);
      return [
        `radius ${s.rClaim}`,
        escapeHtml(structure?.name ?? 'food only'),
      ].filter(Boolean).join(' · ');
    }
    case 'Site Filters': {
      const terrains = (list) => (list.length > 1 ? `${list.length} terrains` : list[0]);
      const around = s.surroundTerrains ?? [];
      return [
        `tax ≥ ${s.tMin}%`,
        s.milsovStructure && s.milsovMinBonus > 0 && `military ≥ ${s.milsovMinBonus}%`,
        `apart ${s.dOther}/${s.dOwn}/${s.dAlliance}`,
        s.plotMatch === 'all' && `plots ${PLOT_KEYS.map((p) => s.plots[p]).join('|')}`,
        s.plotMatch === 'food' && plural(s.plots.food, 'food plot'),
        terrains(s.siteTerrains ?? []),
        around.length && s.surroundMin > 0 && `${s.surroundMin}/8 around ${terrains(around)}`,
      ].filter(Boolean).join(' · ');
    }
    default:
      return '';
  }
}

/** The City Configuration's profile picker, above its form, filled by profileOptionsHtml. */
export function profileBarHtml() {
  return `<div class="sov-profile-bar">
      ${fieldRowHtml({
    id: 'sov-in-profile',
    label: 'Configuring',
    control: '<select class="sov-profile" id="sov-in-profile"></select>',
  })}
      <button type="button" class="sov-profile-remove sec" hidden>Remove</button>
    </div>
    <p class="sov-hint sov-profile-hint"></p>
    <div class="sov-to-check" hidden><span></span>
      <button type="button" class="sov-checked sec">Looks Right</button></div>
    <button type="button" class="sov-import-open sec"
      title="Fill your towns’ profiles from what the game has loaded: settle plots, booster buildings, the Flourmill and City Buildings. Nothing else in a profile you already have changes.">Read Towns from the Game</button>
    <div class="sov-import" hidden></div>
    <p class="sov-hint sov-import-note"></p>`;
}

/**
 * The towns Read Towns from the Game offers, each `{ key, label, ticked,
 * changes }` with `changes` importChanges', and its two buttons.
 */
export function importListHtml(rows) {
  const items = rows.map((r) => {
    const what = r.changes === null ? 'new profile'
      : r.changes.length ? r.changes.join(', ') : 'no change';
    const id = `sov-cb-import-${r.key.replace('|', '_')}`;
    return `<div class="sov-import-row">${checkboxRowHtml({
      id,
      label: escapeHtml(r.label),
      checked: r.ticked,
      hooks: ` data-import="${escapeHtml(r.key)}"`,
    })}<p class="sov-hint">${escapeHtml(what)}</p></div>`;
  }).join('');
  return `<p class="sov-heading">Read towns from the game</p>${items}
    <p class="sov-hint">Nothing else in a profile you already have changes. Number of Cities becomes ${rows.length}.</p>
    <div class="sov-toolbar"><button type="button" class="sov-import-go">Import Ticked Towns</button>
      <button type="button" class="sov-import-cancel sec">Cancel</button></div>`;
}

/**
 * The profile picker's options: Site Search, the towns with a profile, then the
 * towns in `gameTowns`, readGameTowns', that have none.
 */
export function profileOptionsHtml(profiles, gameTowns = []) {
  const option = (value, label) => optionHtml(value, label, value === (profiles.active ?? ''));
  const saved = Object.keys(profiles.towns ?? {})
    .map((key) => [key, profileLabel(profiles, key)])
    .sort((a, b) => a[1].localeCompare(b[1]));
  const unsaved = gameTowns.filter((t) => !profiles.towns?.[t.key]);
  return [
    option('', profileLabel(profiles, null)),
    saved.length
      ? `<optgroup label="Your towns">${saved.map(([key, label]) => option(key, label)).join('')}</optgroup>`
      : '',
    unsaved.length
      ? `<optgroup label="As the game has them">${
        unsaved.map((t) => option(t.key, `${t.name} (${t.key})`)).join('')}</optgroup>`
      : '',
  ].join('');
}

/** What the profile being edited is used for. */
export function profileHintText(profiles) {
  if (profiles.towns?.[profiles.active]) {
    return 'This town’s own settings. Number of Cities and Treat Your Own Claims as '
      + 'Available are shared.';
  }
  return townAt(profiles, profiles.active)
    ? 'Read from the game as the town is now. Nothing is saved for it until you change something here.'
    : 'Used by Site Search, and by Optimal Sovereignty for any tile that is not one '
      + 'of your towns. Pick a town above to configure it.';
}

/** The bonuses in `keys`, bonusesToCheck's, as a list in words; '' for none. */
export function toCheckText(keys) {
  const names = keys.map(fieldOf).map((f) => f.short ?? f.label.replace(/ \(.*/, ''));
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names.join('');
}

/** Where Food Consumed per Hour stands against what `town`, one of readGameTowns', comes to. */
export function calculatedFoodText(town, consumption) {
  if (!town) return '';
  const left = [...new Set(town.uncounted)]
    .map((name) => `${town.uncounted.filter((n) => n === name).length} ${name}`);
  return `Calculated population with current buildings at level 20${
    town.population === consumption ? '' : `: ${count(town.population)}`}.${
    left.length ? ` Slots not counted: ${left.join(', ')}.` : ''}`;
}

const POPULATION_NOTE = '<p class="sov-hint sov-calc-note"></p>'
  + '<p class="sov-hint sov-pop-note" hidden title="The population now, from '
  + 'the game’s Taxation, Resources or Castle page. Plans are for the grown city, so Food '
  + 'Consumed per Hour stays as you set it."></p>';

/** The sections laid out as a whole rather than a field at a time. */
const GROUP_HTML = { Production: productionMatrixHtml, Crafting: craftingHtml };

/** The City Configuration form; menu settings are not in it. */
export function settingsFormHtml(settings) {
  const groups = [];
  for (const f of SETTINGS_FIELDS) {
    if (f.menu) continue;
    if (!groups.length || groups.at(-1).name !== f.group) groups.push({ name: f.group, fields: [] });
    groups.at(-1).fields.push(f);
  }
  const body = groups.map((g) => {
    const fields = GROUP_HTML[g.name]?.(settings)
      ?? g.fields.map((f) => subsectionHtml(f) + fieldHtml(f, settings)
        + (f.key === 'cityConsumption' ? POPULATION_NOTE : '')).join('');
    const extra = g.fields.some((f) => f.key === 'isCapital')
      ? '<div class="sov-derived"></div><p class="sov-derived-food"></p>'
      : '';
    return sectionHtml({
      name: g.name, icons: SECTION_ICONS[g.name] ?? [], sum: g.name, body: fields + extra,
    });
  }).join('');
  // autocomplete="off" stops the browser restoring values on reload, which would
  // be read back and saved as the user's.
  return `<form class="sov-form" autocomplete="off">
      ${body}
      <div class="sov-form-foot"><button type="button" class="sov-reset sec">Reset to Defaults</button>
        <span class="sov-hint">Saved in this browser as you edit.</span></div>
      <p class="sov-hint sov-store-note"></p>
    </form>`;
}

/** The gear menu: the `menu: true` settings, which belong to the panel rather than the city. */
export function settingsMenuHtml(settings) {
  const fields = SETTINGS_FIELDS.filter((f) => f.menu);
  const rows = fields.map((f) =>
    fieldHtml(f, settings)).join('');
  return `<h3>Settings</h3><form class="sov-menu-form" autocomplete="off">${rows}</form>
    <button type="button" class="sov-remove-towns"
      title="Clears every town’s City Configuration, so you can read your towns from the game afresh. Site Search keeps its settings.">Remove All Town Profiles</button>`;
}

/** The changelog popover: each version's changes, newest first. */
export function changelogHtml(entries) {
  const versions = entries.map((v) => {
    const date = v.date ? `<span class="sov-changelog-date">${escapeHtml(v.date)}</span>` : '';
    const changes = v.changes.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
    return `<h4>${escapeHtml(v.version)}${date}</h4><ul>${changes}</ul>`;
  }).join('');
  return `<h3>Changelog</h3><div class="sov-changelog-body">${versions}</div>`;
}

export function focusRadiusTitle(rClaim) {
  return `How far out sovereignty may be placed. Blank follows City Configuration, currently ${rClaim}.`;
}

/** A minimum box for `goal`, and its unit. `hooks` names what it sets. */
function floorHtml({ goal, value, placeholder, hooks, label }) {
  const military = goal === 'military';
  return `<input type="number" ${hooks} min="0" max="${military ? 100 : 1000}" step="1"
        placeholder="${escapeHtml(placeholder ?? '—')}"${attr('value', value)} aria-label="Least ${
  military ? 'tax' : 'troop production bonus'} for ${escapeHtml(label)}">
      ${military ? '<span class="sov-together-unit">% tax</span>'
    : '<span class="sov-together-unit" title="The bonus military sovereignty gives the speed a town trains troops">% troop production</span>'}`;
}

/**
 * Several Towns' list, one row per town `{ key, label, colour, ticked, goal,
 * floor, added }`: `floor` is the least troop production bonus a tax town
 * keeps, or the least tax a military town does. `added` marks a tile picked
 * from the map, which can be taken off again. `defaults` holds each goal's
 * minimum for the towns whose box is blank.
 */
export function togetherTownsHtml(rows, defaults) {
  if (!rows.length) {
    return '<p class="sov-hint">None of your towns is on screen. Move the map, or add a tile from it.</p>';
  }
  const blanks = [['tax', 'Most Tax'], ['military', 'Most Military']].map(([goal, name], i) => `
    <div class="sov-together-row sov-together-default">
      <span class="sov-together-blank"${i ? '' : ' title="Each figure applies to the towns of that goal whose own box is blank."'}>${
  i ? '' : 'Blank boxes'}</span><span>${name}</span>
      ${floorHtml({
    goal, value: defaults[goal], hooks: `data-together-default="${goal}"`, label: `${name} towns left blank`,
  })}
    </div>`).join('');
  const items = rows.map((r) => {
    const id = `sov-cb-together-${r.key.replace('|', '_')}`;
    const goal = (value, label) => optionHtml(value, label, r.goal === value);
    return `<div class="sov-together-row" data-town="${escapeHtml(r.key)}">
      <input type="checkbox" data-together="ticked" id="${id}"${r.ticked ? ' checked' : ''}>
      <i class="sov-swatch" style="background:var(${r.colour})"></i>
      <label for="${id}" title="${escapeHtml(r.key)}">${escapeHtml(r.label)}</label>
      <select data-together="goal" aria-label="Goal for ${escapeHtml(r.label)}">${
  goal('tax', 'Most Tax')}${goal('military', 'Most Military')}</select>
      ${floorHtml({
    goal: r.goal, value: r.floor, placeholder: defaults[r.goal], hooks: 'data-together="floor"', label: r.label,
  })}
      ${r.added ? `<button type="button" class="sov-together-drop sec" aria-label="Take ${
    escapeHtml(r.label)} off the list">×</button>` : '<span class="sov-together-drop"></span>'}
    </div>`;
  }).join('');
  return `<div class="sov-together-row sov-together-head"><span></span><span></span>
      <span title="Your towns in the map's current view, then tiles added from the map. Untick a town to leave it out.">Towns</span>
      <span title="Where the town's ground goes once it keeps its minimum: to the most tax, or to the most troop production.">Goal</span>
      <span class="sov-together-keep" title="Kept before the goal takes the rest: a Most Tax town keeps this troop production bonus, a Most Military town this tax.">Keep at Least</span><span></span></div>${blanks}${items}`;
}

/** What the Plan Together button shows, `busy` while it plans. */
export function togetherRunHtml(busy) {
  return busy ? '<i class="sov-spinner"></i>Planning…' : `${GLYPHS.target}Plan Together`;
}

/**
 * The optimiser's form. Its own inputs are read by readFocus and parseFocus;
 * the City Configuration section's controls mirror that tab's and are read there.
 */
export function focusFormHtml(focus, settings) {
  const f = { ...DEFAULT_FOCUS, ...focus };
  const rClaim = Math.round(settings?.rClaim ?? DEFAULT_SETTINGS.rClaim);
  return `<form class="sov-focus-form" autocomplete="off">
      <div class="sov-seg" role="group" aria-label="What to plan">
        <button type="button" data-mode="one" class="on" aria-pressed="true">One Town</button>
        <button type="button" data-mode="several" aria-pressed="false"
          title="Plan towns close enough to share ground together, so no tile is planned twice.">Several Towns</button>
      </div>
      <div class="sov-card">
        <div data-only="one">
        ${fieldRowHtml({
    id: 'sov-in-town-pick',
    label: 'One of Your Towns',
    control: '<select class="sov-town-pick" id="sov-in-town-pick"><option value="">—</option></select>',
    row: ' title="Fills the coordinates from a town of yours on the map."',
  })}
        <div class="sov-f"><span>Coordinates</span>
          <span class="sov-xy">
            <input type="number" data-focus="x" step="1" placeholder="x" aria-label="x"${attr('value', f.x)}>
            <input type="number" data-focus="y" step="1" placeholder="y" aria-label="y"${attr('value', f.y)}>
            <span class="sov-or sov-map-only">or</span>
            <button type="button" class="sov-map-pick sov-map-only sec"
              title="Then click a tile on the World Map to fill these in and optimise it."
              data-label="Pick on map">Pick on map</button>
          </span></div>
        </div>
        <div data-only="several" hidden>
          <div class="sov-together-towns"></div>
          <p class="sov-hint">Each town plans on its own profile, keeps its minimum first, and
            gives the rest to its goal.</p>
          <p class="sov-map-only"><button type="button" class="sov-map-pick sec"
            title="Then click a tile on the World Map to plan a town there alongside yours."
            data-label="Add a Tile from the Map">Add a Tile from the Map</button></p>
        </div>
        ${fieldRowHtml({
    id: 'sov-in-focus-radius',
    label: 'Sovereignty Radius',
    control: `<input type="number" data-focus="radius" min="1" max="6" step="1"
            placeholder="${rClaim}"${attr('value', f.radius)} id="sov-in-focus-radius">`,
    row: ` data-radius-row title="${focusRadiusTitle(rClaim)}"`,
  })}
        ${checkboxRowHtml({
    id: 'sov-cb-focus-preserveSovereignty',
    label: 'Preserve Existing Sovereignty',
    checked: f.preserveSovereignty,
    hooks: ' data-focus="preserveSovereignty"',
    row: ' title="On: the town here keeps its claims, and the plan pays only to raise them. Off: they are laid out afresh at full price."',
  })}
        ${checkboxRowHtml({
    id: 'sov-cb-focus-claimResources',
    label: 'Claim Basic Resources When Short',
    checked: f.claimResources,
    hooks: ' data-focus="claimResources"',
    row: ' title="Adds Logging Camps, Earthworks, Mineshafts or Gravel Pits where wood, clay, iron or stone is what limits a town. They cost research and gold like any other claim."',
  })}
      </div>
      ${sectionHtml({
    name: 'City Configuration',
    icons: SECTION_ICONS['Settle Tile'],
    sum: 'Settle Tile',
    body: `${checkboxRowHtml({
      id: 'sov-cb-focus-useConfiguredPlots',
      label: 'Use the Plot Allocation from City Configuration',
      checked: f.useConfiguredPlots,
      hooks: ' data-focus="useConfiguredPlots"',
      row: ` title="On: plan on the allocation below, the tile as you will terraform it. Off: plan on the tile's ratings as they are today."`,
    })}
        <div data-only="one">
        <div class="sov-f-block" title="${PLOTS_TITLE}">
          ${plotInputsHtml('data-mirror-plot', 'sov-in-focus-plot', settings?.plots)}
          <div class="sov-plotbar"></div>
          <div class="sov-plot-sum"><span class="sov-plot-total"></span></div>
        </div>
        ${mirrorFieldHtml(SETTINGS_FIELDS.find((s) => s.key === 'ownClaimsAvailable'), 'focus')}
        <p class="sov-hint">Shared with City Configuration, like everything else the plan uses.</p>
        </div>`,
  })}
      <div class="sov-run"><button type="button" class="sov-focus-run" data-only="one">${
  GLYPHS.target}Optimise</button><button type="button" class="sov-together-run" data-only="several"
        hidden>${togetherRunHtml(false)}</button></div>
    </form>
    <p class="sov-legend sov-map-note"></p>
    <div class="sov-focus-status"></div>
    <div class="sov-focus-out"></div>`;
}

/** Site Search's form: City Configuration's Site Filters, mirrored. */
export function scanFormHtml() {
  const body = SETTINGS_FIELDS.filter((f) => f.group === 'Site Filters')
    .map((f) => subsectionHtml(f) + (f.type === 'terrains'
      ? terrainsFieldHtml(f, [], 'data-mirror-terrain', 'sov-cb-scan-terrain')
      : mirrorFieldHtml(f, 'scan'))).join('');
  return `<form class="sov-scan-form" autocomplete="off">${sectionHtml({
    name: 'Site Filters',
    icons: SECTION_ICONS['Site Filters'],
    sum: 'Site Filters',
    body: `${body}<p class="sov-hint">Shared with City Configuration.</p>`,
  })}</form>`;
}

/** The two capital bonuses, which follow from other settings, as on/off chips. */
export function capitalDerivedHtml(s) {
  return [
    ['Famine Management', FAMINE_MANAGEMENT, FAMINE_MANAGEMENT_CITIES],
    ['Soil Enrichment', SOIL_ENRICHMENT, SOIL_ENRICHMENT_CITIES],
  ].map(([name, bonus, need]) => {
    const active = s.isCapital && (s.cityCount ?? 1) >= need;
    const why = !s.isCapital ? 'capital only' : `needs ${need} cities`;
    return `<span class="sov-chip ${active ? 'sov-on' : 'sov-off'}" title="${
      active ? 'Active' : `Inactive: ${why}`}">${name} +${bonus}%</span>`;
  }).join('');
}
