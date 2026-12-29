// The side panel's controller: it builds the panel in a shadow root, wires the
// three tabs, the gear menu and the changelog to their renderers, and reports
// to main.js. It never touches the game's map; main.js relays between it and
// overlay.js.
//
// Coordinates are shown as "x|y", as in game, though payload keys are "y|x".

import {
  BASIC_RESOURCES,
  CRAFTED_ITEMS,
  DEFAULT_SETTINGS,
  IMPORT_KEYS,
  MINIMUM_KEYS,
  PLOT_KEYS,
  PLOT_TOTAL,
  PRESTIGE_KEYS,
  SOV_STRUCTURE_BY_KEY,
} from '../constants.js';
import { APP_ICON_SVG, GLYPHS } from '../app-icons.js';
import { CHANGELOG } from '../changelog.js';
import { computeBOther, craftingKeep } from '../scoring.js';
import { DEFAULT_FOCUS } from '../focus.js';
import {
  bonusesToCheck, profileKey, profileLabel, profileSettings, townAt, townPart, withChecked, withEdit,
  withoutTown, withoutTowns,
} from '../profiles.js';
import { importChanges, importSummary, withGameTowns, withProfileAt } from '../game-towns.js';
import {
  SETTINGS_FIELDS,
  TOWN_BONUSES,
  clampNumber,
  validatePlots,
  parseMilsovStructure,
  parseRpCalibration,
  parseResourceBoosters,
  parseUpkeepBuildings,
  parseCraftedItems,
  parseCraftingExtra,
  parseResourceImports,
  parseResourceMinimums,
  parsePrestige,
  parseTerrains,
  parseCaster,
  scanSettingsDiffer,
} from '../settings.js';
import { isWorldMapHash } from '../map-view.js';
import { CSS } from './css.js';
import { FONT_FACES } from './fonts.js';
import {
  installDrag, loadOpenSections, saveOpenSections, loadPanelCollapsed, savePanelCollapsed,
} from './layout.js';
import { innerTarget, installTooltips } from './tooltips.js';
import {
  calculatedFoodText,
  capitalDerivedHtml,
  casterOptionsHtml,
  changelogHtml,
  craftingNoteHtml,
  craftingShortText,
  focusFormHtml,
  importListHtml,
  itemUsesHtml,
  plotBarHtml,
  profileBarHtml,
  profileHintText,
  profileOptionsHtml,
  researchInUse,
  scanFormHtml,
  sectionSummaryHtml,
  settingsFormHtml,
  settingsMenuHtml,
  toCheckText,
} from './forms.js';
import { resultsHtml, scanSummaryText, skippedHtml } from './results.js';
import { count } from './format.js';
import { toggleDetail } from './plan-block.js';
import { createFocusPane } from './focus-pane.js';

/* global __BUILD_VERSION__ */

const ABOUT_TIP = 'Unofficial fan tool. Illyriad, its game data and the game’s icon art are '
  + 'the intellectual property of Illyriad Games Limited — click for the licence and full '
  + 'copyright notice.';
const SCAN_TIP = 'Rank every tile on screen you could settle';

/**
 * @param {object} o
 * @param {object} [o.initialSettings] Site Search's profile, already sanitized;
 *   defaults on first run
 * @param {object} [o.initialTowns] the town profiles, already sanitized
 * @param {string|null} [o.initialActive] the profile to open on, null for Site Search
 * @param {(profiles: object) => void} [o.onSettingsChange] every committed edit,
 *   with the profiles as profiles.js describes them, the active one as read from
 *   the form, invalid settings included
 * @param {() => object|null} [o.getPayload] the map payload on screen, read
 *   afresh for each Optimise and town picker rebuild
 * @param {() => object[]} [o.getGameTowns] your towns as the game has them
 *   loaded, as readGameTowns gives them
 * @param {(view: object, onLoaded: () => void) => (() => void)|null}
 *   [o.whenViewLoaded] call `onLoaded` once the client has loaded `view`;
 *   returns what stops the wait, or null where it cannot wait
 * @param {(result: object) => void} [o.onSelect] a result row was selected
 * @param {(pane: string|null) => void} [o.onPaneShown] the pane on screen
 *   changed, null when folded; called once at the start
 * @param {(plans: {plan, geom, colour, moved?}[]|null) => void} [o.onFocusPlan]
 *   the optimiser's plans were drawn, one per town; null when there are none
 * @param {() => void} [o.onPickOnMap] Pick on map was pressed
 * @param {(request: object, on: {onProgress, onDone, onError}) => (() => void)}
 *   [o.planTowns] run planTogether on `request` off the page and return what
 *   stops it. `onProgress` gets `{ tried, holders }`: how many splits have been
 *   tried, and planTogether's `onTry` argument
 */
export function createPanel({
  onScan, initialSettings, initialTowns, initialActive, onSettingsChange, getPayload,
  getGameTowns, whenViewLoaded, onSelect, onPaneShown, onFocusPlan, onPickOnMap,
  planTowns,
}) {
  // Everything the panel draws lives in a shadow root, where no rule from the
  // page can match it. `all` stops the host passing the page's inherited font
  // and colour in, and !important keeps it ahead of any page rule on the host.
  const fonts = document.createElement('style');
  fonts.textContent = FONT_FACES;
  document.head.appendChild(fonts);

  const host = document.createElement('sov-scanner');
  host.style.setProperty('all', 'initial', 'important');
  const shadow = host.attachShadow({ mode: 'open' });
  document.body.appendChild(host);
  const style = document.createElement('style');
  style.textContent = CSS;
  shadow.appendChild(style);

  const root = document.createElement('div');
  root.className = 'sov-panel';
  let profiles = {
    settings: initialSettings ?? DEFAULT_SETTINGS,
    towns: initialTowns ?? {},
    active: initialTowns?.[initialActive] ? initialActive : null,
  };
  const opening = profileSettings(profiles);
  root.innerHTML = `
    <h2 title="Sovereignty Site Scanner — drag to move, click to collapse"><span
        class="sov-h2-inner">${APP_ICON_SVG}<span
        class="sov-title">Sovereignty Site Scanner <span class="sov-build"></span></span><span
      class="sov-h2-actions"><span class="sov-changelog" role="button" tabindex="0"
      title="Changelog" aria-label="Changelog" aria-expanded="false">${GLYPHS.changelog}</span><span
      class="sov-gear" role="button" tabindex="0"
      title="Settings" aria-label="Settings" aria-expanded="false">⚙</span><a class="sov-about"
      href="https://github.com/Norris-A/Illyriad-Epic-Town-Scanner/blob/main/LICENSE"
      target="_blank" rel="noopener" title="${ABOUT_TIP}">ⓘ</a></span></span></h2>
    <nav class="sov-tabs">
      <button type="button" data-tab="scan" class="on">${GLYPHS.search}Site Search</button>
      <button type="button" data-tab="focus">${GLYPHS.target}Optimal Sovereignty</button>
      <button type="button" data-tab="config">${GLYPHS.city}City Configuration</button>
    </nav>
    <div class="sov-body">
      <section data-pane="scan">
        ${scanFormHtml()}
        <div class="sov-toolbar"><button class="sov-scan">${GLYPHS.search}Scan</button></div>
        <p class="sov-hint sov-scan-with">Scans with your <button type="button"
          class="sov-link sov-scan-settings">Site Search settings</button>.</p>
        <div class="sov-status"></div>
        <div class="sov-results"></div>
        <div class="sov-diagnostics"></div>
      </section>
      <section data-pane="focus" hidden>${focusFormHtml(DEFAULT_FOCUS, opening)}</section>
      <section data-pane="config" hidden>${profileBarHtml()}${settingsFormHtml(opening)}</section>
    </div>`;
  // Shows which build is running, since Tampermonkey keeps its own copy.
  root.querySelector('.sov-build').textContent =
    typeof __BUILD_VERSION__ === 'undefined' ? 'dev' : __BUILD_VERSION__;
  shadow.appendChild(root);

  const openSections = new Set(loadOpenSections());
  for (const sec of root.querySelectorAll('.sov-sec')) sec.open = openSections.has(sec.dataset.sec);
  // `toggle` does not bubble, so it is caught on the way down.
  root.addEventListener('toggle', (e) => {
    if (!e.target.classList?.contains('sov-sec')) return;
    if (e.target.open) openSections.add(e.target.dataset.sec);
    else openSections.delete(e.target.dataset.sec);
    saveOpenSections([...openSections]);
  }, true);

  // The title bar is both the collapse control and the drag handle.
  const header = root.querySelector('h2');
  const { placeAtAnchor, takeDrag } = installDrag(root, header);

  // --- collapse / auto-minimise ---

  // The saved collapse state, used on the map.
  let manualCollapsed = loadPanelCollapsed();
  // Set when the user opens the panel while it is auto-folded off the map;
  // cleared on the next route change.
  let offMapExpandOverride = false;
  // Undefined until the first report, so the opening state is reported too.
  let paneShown;

  const autoMinimizeOn = () => !!readSettings().settings.autoMinimizeOffMap;
  const currentlyOnMap = () => isWorldMapHash(globalThis.location?.hash);

  function shouldCollapse() {
    if (autoMinimizeOn() && !currentlyOnMap()) return !offMapExpandOverride;
    return manualCollapsed;
  }

  function applyCollapsed() {
    const collapsed = shouldCollapse();
    root.classList.toggle('sov-collapsed', collapsed);
    // The header's buttons are hidden when collapsed, so their popovers close.
    if (collapsed) closePopovers();
    placeAtAnchor();
    reportPane();
  }

  function reportPane() {
    const shown = root.classList.contains('sov-collapsed')
      ? null : root.querySelector('[data-pane]:not([hidden])').dataset.pane;
    if (shown === paneShown) return;
    paneShown = shown;
    onPaneShown?.(shown);
  }

  function toggleCollapsed() {
    const next = !root.classList.contains('sov-collapsed');
    if (autoMinimizeOn() && !currentlyOnMap()) {
      offMapExpandOverride = !next;
    } else {
      manualCollapsed = next;
      savePanelCollapsed(next);
    }
    applyCollapsed();
  }

  window.addEventListener('hashchange', () => {
    offMapExpandOverride = false;
    applyCollapsed();
  });

  const $ = (sel) => root.querySelector(sel);
  const form = $('.sov-form');
  // Each town's population as the game last showed it, by profile key. Never
  // saved, and never written into a setting.
  const populations = new Map();
  const scanBtn = $('.sov-scan');

  // The header's popovers sit beside the panel, not in it, so the panel's
  // overflow cannot clip them. The gear menu's fields are read and written like
  // the form's; containerFor picks which of the two holds a field.
  function addPopover(className, html) {
    const el = document.createElement('div');
    el.className = className;
    el.hidden = true;
    el.innerHTML = html;
    shadow.appendChild(el);
    return el;
  }
  const gear = $('.sov-gear');
  const menu = addPopover('sov-menu', settingsMenuHtml(opening));
  const removeTowns = menu.querySelector('.sov-remove-towns');
  const changelog = addPopover('sov-menu sov-changelog-menu', changelogHtml(CHANGELOG));
  const popovers = [[gear, menu], [$('.sov-changelog'), changelog]];
  installTooltips(shadow);
  const containerFor = (f) => (f.menu ? menu : form);
  let rendered = [];       // the results currently in the table
  let scanSettings = null; // the settings they were scanned with
  let selected = null;     // the row Prefill copies `rs` from

  // The ⓘ is the fansite kit's required copyright link; following it must not
  // also collapse the panel.
  header.addEventListener('click', (e) => {
    if (e.target.closest('.sov-about') || takeDrag()) return;
    toggleCollapsed();
  });
  scanBtn.addEventListener('click', onScan);

  // The results are one Tab stop: the arrow keys move between rows, Enter or
  // Space opens a row, and Escape closes the site it is in. The row last
  // focused is the stop.
  const resultsEl = $('.sov-results');
  resultsEl.addEventListener('focusin', (e) => {
    if (!e.target.classList.contains('sov-row')) return;
    for (const r of resultsEl.querySelectorAll('.sov-row')) r.tabIndex = r === e.target ? 0 : -1;
  });
  resultsEl.addEventListener('keydown', (e) => {
    const row = e.target;
    if (e.key === 'Escape') {
      const detail = row.closest('.sov-detail')
        ?? (row.nextElementSibling?.classList.contains('sov-detail') ? row.nextElementSibling : null);
      if (!detail) return;
      const owner = detail.previousElementSibling;
      detail.remove();
      owner.focus();
      return;
    }
    if (!row.classList.contains('sov-row')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      row.click();
      return;
    }
    const rows = [...resultsEl.querySelectorAll('.sov-row')];
    const i = rows.indexOf(row);
    const to = rows[{ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1 }[e.key]];
    if (!to) return;
    e.preventDefault();
    to.focus();
  });

  // Opening the optimiser re-reads the radius placeholder from the settings.
  function showTab(name) {
    root.querySelectorAll('.sov-tabs button').forEach((t) => {
      t.classList.toggle('on', t.dataset.tab === name);
    });
    root.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== name; });
    if (name === 'focus') focusPane.sync();
    reportPane();
  }
  root.querySelectorAll('.sov-tabs button').forEach((tab) => {
    tab.addEventListener('click', () => showTab(tab.dataset.tab));
  });

  // --- reading the form ---

  function plotInputs() {
    const raw = {};
    for (const p of PLOT_KEYS) raw[p] = form.querySelector(`[data-plot="${p}"]`).value;
    return raw;
  }

  function plotErrors(plots) {
    const r = validatePlots(plots);
    return r.ok ? [] : [`Settle plots total ${r.total}, must be ${PLOT_TOTAL} (${r.message}).`];
  }

  function readSettings() {
    const errors = [];
    const out = {};
    for (const f of SETTINGS_FIELDS) {
      switch (f.type) {
        case 'checkbox':
          out[f.key] = containerFor(f).querySelector(`input[data-key="${f.key}"]`).checked;
          break;
        case 'select': {
          const v = containerFor(f).querySelector(`select[data-key="${f.key}"]`).value;
          out[f.key] = f.parse === 'number' ? Number(v) : v;
          break;
        }
        case 'plots': {
          const raw = plotInputs();
          out.plots = validatePlots(raw).plots;
          errors.push(...plotErrors(raw));
          break;
        }
        case 'milsov':
          out.milsovStructure = parseMilsovStructure(
            form.querySelector(`select[data-key="${f.key}"]`).value,
          );
          break;
        case 'caster':
          out[f.key] = parseCaster(form.querySelector(`select[data-key="${f.key}"]`).value);
          break;
        case 'calibration':
          out.rpCalibration = parseRpCalibration(
            form.querySelector('[data-cal="observedRpPerHour"]').value,
            form.querySelector('[data-cal="atTax"]').value,
            form.querySelector('[data-cal="prestige"]').checked,
          );
          break;
        case 'boosters': {
          const raw = {};
          for (const res of BASIC_RESOURCES) {
            raw[res] = form.querySelector(`[data-booster="${res}"]`).checked;
          }
          out.resourceBoosters = parseResourceBoosters(raw);
          break;
        }
        case 'upkeepBuildings': {
          const raw = {};
          for (const el of form.querySelectorAll('[data-upkeep]')) {
            raw[el.dataset.upkeep] = el.value;
          }
          out.upkeepBuildings = parseUpkeepBuildings(raw);
          break;
        }
        case 'prestige': {
          const raw = {};
          for (const key of PRESTIGE_KEYS) {
            raw[key] = form.querySelector(`[data-prestige="${key}"]`).checked;
          }
          out.prestige = parsePrestige(raw);
          break;
        }
        case 'minimums': {
          const raw = {};
          for (const key of MINIMUM_KEYS) {
            raw[key] = form.querySelector(`[data-minimum="${key}"]`).value;
          }
          out.resourceMinimums = parseResourceMinimums(raw);
          break;
        }
        case 'craftedItems': {
          const raw = {};
          for (const row of craftRows()) raw[craftRowItem(row)] = row.querySelector('[data-craft]').checked;
          out.craftedItems = parseCraftedItems(raw);
          break;
        }
        case 'craftingExtra': {
          const raw = { amount: {}, percent: {} };
          for (const el of form.querySelectorAll('[data-extra]')) {
            raw[el.dataset.extraAs][el.dataset.extra] = el.value;
          }
          out.craftingExtra = parseCraftingExtra(raw);
          break;
        }
        case 'imports': {
          const raw = {};
          for (const key of IMPORT_KEYS) {
            raw[key] = form.querySelector(`[data-import-of="${key}"]`).value;
          }
          out.resourceImports = parseResourceImports(raw);
          break;
        }
        case 'terrains':
          out[f.key] = parseTerrains([...terrainInputs(f.key)]
            .filter((el) => el.checked).map((el) => el.dataset.terrain));
          break;
        default:
          out[f.key] = clampNumber(containerFor(f).querySelector(`input[data-key="${f.key}"]`).value, f);
      }
    }
    return { settings: out, errors };
  }

  // --- writing the form ---

  // `save` is off for settings loaded from storage, or two tabs would echo
  // each other's saves forever.
  function writeSettings(s, { save = true } = {}) {
    for (const f of SETTINGS_FIELDS) {
      const v = s[f.key];
      switch (f.type) {
        case 'checkbox':
          containerFor(f).querySelector(`input[data-key="${f.key}"]`).checked = !!v;
          break;
        case 'select':
          containerFor(f).querySelector(`select[data-key="${f.key}"]`).value = String(v);
          break;
        case 'plots':
          writePlots(v);
          break;
        case 'milsov':
          form.querySelector(`select[data-key="${f.key}"]`).value = v ?? '';
          break;
        case 'caster':
          syncCaster(v);
          break;
        case 'calibration':
          form.querySelector('[data-cal="observedRpPerHour"]').value = v?.observedRpPerHour ?? '';
          form.querySelector('[data-cal="atTax"]').value = v?.atTax ?? 0;
          form.querySelector('[data-cal="prestige"]').checked = !!v?.prestige;
          break;
        case 'boosters':
          for (const res of BASIC_RESOURCES) {
            form.querySelector(`[data-booster="${res}"]`).checked = !!v?.[res];
          }
          break;
        case 'upkeepBuildings':
          for (const el of form.querySelectorAll('[data-upkeep]')) {
            el.value = v?.[el.dataset.upkeep] ?? 0;
          }
          break;
        case 'prestige':
          for (const key of PRESTIGE_KEYS) {
            form.querySelector(`[data-prestige="${key}"]`).checked = !!v?.[key];
          }
          break;
        case 'minimums':
          for (const key of MINIMUM_KEYS) {
            form.querySelector(`[data-minimum="${key}"]`).value = v?.[key] ?? 0;
          }
          break;
        case 'craftedItems':
          for (const row of craftRows()) {
            const pick = row.querySelector('[data-craft-pick]');
            if (pick) ([...pick.options].find((o) => v?.[o.value]) ?? pick.options[0]).selected = true;
            row.querySelector('[data-craft]').checked = !!v?.[craftRowItem(row)];
          }
          break;
        case 'craftingExtra':
          for (const el of form.querySelectorAll('[data-extra]')) {
            el.value = v?.[el.dataset.extraAs]?.[el.dataset.extra] ?? 0;
          }
          break;
        case 'imports':
          for (const key of IMPORT_KEYS) {
            form.querySelector(`[data-import-of="${key}"]`).value = v?.[key] ?? 0;
          }
          break;
        case 'terrains':
          for (const el of terrainInputs(f.key)) {
            el.checked = !!v?.includes(el.dataset.terrain);
          }
          break;
        default:
          containerFor(f).querySelector(`input[data-key="${f.key}"]`).value = v ?? f.fallback ?? '';
      }
    }
    refresh({ save });
    applyCollapsed();
  }

  /** What the form's settings `s` made of the number typed in `el`. */
  function valueInUse(el, s) {
    const { key, plot, cal, upkeep, minimum, extra, extraAs, importOf } = el.dataset;
    if (key) return s[key];
    if (plot) return s.plots[plot];
    // A reading that is off keeps what is typed for when it is on.
    if (cal) return s.rpCalibration?.[cal] ?? el.value;
    if (upkeep) return s.upkeepBuildings[upkeep];
    if (minimum) return s.resourceMinimums[minimum];
    if (extra) return s.craftingExtra[extraAs][extra];
    return s.resourceImports[importOf];
  }

  function terrainInputs(key) {
    return form.querySelectorAll(`.sov-f-block[data-key="${key}"] [data-terrain]`);
  }

  const craftRows = () => form.querySelectorAll('[data-craft-row]');

  /** The key of the item a crafting row is set to make. */
  function craftRowItem(row) {
    return row.querySelector('[data-craft-pick]')?.value ?? row.dataset.craftRow;
  }

  // Whether the crafting buildings the town does not have are listed too.
  let showUnbuilt = false;

  /** Show what each crafting row uses, and only the rows in use or `built` unless asked for all. */
  function syncCraftedItems(s, built) {
    let unbuilt = 0;
    for (const row of craftRows()) {
      const item = CRAFTED_ITEMS.find((i) => i.key === craftRowItem(row));
      const making = s.craftedItems[item.key];
      const missing = !!built && !making && !built.includes(row.dataset.building);
      if (missing) unbuilt++;
      row.hidden = missing && !showUnbuilt;
      row.classList.toggle('sov-has', making);
      row.querySelector('.sov-uses').outerHTML = itemUsesHtml(s, item);
    }
    form.querySelector('.sov-f[data-key="gnomeBrew"]').hidden = !s.craftedItems.beer;
    const more = form.querySelector('.sov-unbuilt');
    more.hidden = !unbuilt;
    more.textContent = `${showUnbuilt ? 'Hide' : 'Show'} ${unbuilt} not built in this town`;
    form.querySelector('.sov-craft-short').textContent = craftingShortText(s);
  }

  /** Show what crafting keeps per hour, here and in Production when it is set from here. */
  function syncCraftingKeep(s) {
    const on = s.keepFromCrafting;
    form.querySelector('.sov-craft-off').hidden = on;
    form.querySelector('.sov-craft-on').hidden = !on;
    form.querySelector('.sov-craft-note').innerHTML = craftingNoteHtml(on);
    form.querySelector('th[data-key="craftingExtra"]').textContent =
      s.craftingExtraAs === 'percent' ? 'Extra %' : 'Extra';
    for (const el of form.querySelectorAll('[data-extra]')) {
      el.hidden = el.dataset.extraAs !== s.craftingExtraAs;
    }
    for (const key of MINIMUM_KEYS) {
      const { use, keep } = craftingKeep(s, key);
      form.querySelector(`[data-craft-use="${key}"]`).textContent = count(use);
      form.querySelector(`[data-craft-keep="${key}"]`).textContent = count(keep);
      form.querySelector(`[data-minimum="${key}"]`).hidden = on;
      const shown = form.querySelector(`[data-auto-keep="${key}"]`);
      shown.hidden = !on;
      shown.textContent = count(keep);
    }
  }

  /** Offer the towns Nature's Bounty can be cast from, with `chosen` picked. */
  function syncCaster(chosen) {
    form.querySelector('select[data-key="natureFrom"]').innerHTML = casterOptionsHtml(profiles, chosen);
  }

  function writePlots(plots) {
    for (const p of PLOT_KEYS) form.querySelector(`[data-plot="${p}"]`).value = plots?.[p] ?? 0;
  }

  // --- live dependencies and read-outs ---

  // `save` is off for the first layout, when nothing has been edited.
  function refresh({ save = true } = {}) {
    const { settings: edited } = readSettings();
    profiles = withEdit(profiles, edited);
    if (save) onSettingsChange?.(profiles);

    // A caster's retreats can have just changed, in this profile or its own.
    syncCaster(edited.natureFrom);
    const s = profileSettings(profiles);
    form.querySelector('select[data-key="geomancerRetreats"]').value = String(s.geomancerRetreats);
    const population = populations.get(profiles.active);
    const popNote = $('.sov-pop-note');
    popNote.hidden = population === undefined || population === s.cityConsumption;
    popNote.textContent = popNote.hidden ? '' : `Now ${count(population)} in the game.`;
    const gameTown = profiles.active && getGameTowns?.().find((t) => t.key === profiles.active);
    form.querySelector('.sov-calc-note').textContent = calculatedFoodText(gameTown, s.cityConsumption);
    form.querySelector('.sov-reset').textContent = gameTown ? 'Reset to Game Values' : 'Reset to Defaults';

    const pending = bonusesToCheck(profiles);
    const toCheck = toCheckText(pending);
    $('.sov-to-check').hidden = !toCheck;
    $('.sov-to-check>span').textContent = `Not in the game’s data: ${toCheck}. `
      + 'Check what this town has under City Food and Research.';
    for (const key of TOWN_BONUSES) {
      form.querySelector(`[data-key="${key}"]`)
        .classList.toggle('sov-unchecked', pending.includes(key));
    }
    // With no town casting it, the retreats behind Nature's Bounty are a guess too.
    form.querySelector('[data-key="natureFrom"]').classList.toggle('sov-unchecked',
      pending.includes('naturesBounty') && s.naturesBounty && !s.natureFrom);

    // A town already stands: only Site Search filters sites or copies one's plots.
    const isTown = !!townAt(profiles, profiles.active);
    for (const sel of ['[data-sec="Site Filters"]', '.sov-prefill', '.sov-prefill-src']) {
      form.querySelector(sel).hidden = isTown;
    }
    removeTowns.disabled = !Object.keys(profiles.towns).length;

    // Disable controls whose precondition is off. Disabled inputs still read
    // back, so nothing is lost.
    for (const f of SETTINGS_FIELDS) {
      if (!f.enabledWhen) continue;
      const on = f.enabledWhen(f.group === 'Site Filters' ? siteSettings() : s);
      const wrap = form.querySelector(`[data-key="${f.key}"]`);
      wrap.classList.toggle('sov-gated', !on);
      wrap.querySelectorAll('input,select').forEach((el) => { el.disabled = !on; });
    }

    form.querySelector('.sov-override[data-key="rpCalibration"]')
      .classList.toggle('sov-override-on', !!s.rpCalibration);

    const plots = validatePlots(plotInputs());
    for (const total of root.querySelectorAll('.sov-plot-total')) {
      total.className = `sov-plot-total ${plots.ok ? 'sov-ok' : 'sov-bad'}`;
      total.textContent = `${plots.total} / ${PLOT_TOTAL} plots${plots.ok ? '' : ` — ${plots.message}`}`;
    }
    for (const bar of root.querySelectorAll('.sov-plotbar')) bar.innerHTML = plotBarHtml(plots.plots);
    for (const sum of root.querySelectorAll('.sov-sum')) {
      // The Site Filters match plots against Site Search's, whichever profile is edited.
      sum.innerHTML = sectionSummaryHtml(sum.dataset.sum,
        sum.dataset.sum === 'Site Filters' ? siteSettings() : s);
    }
    const building = form.querySelector('.sov-milsov-building');
    const structure = SOV_STRUCTURE_BY_KEY[s.milsovStructure];
    building.hidden = !structure;
    building.textContent = structure ? `Uses the ${structure.name}.` : '';
    for (const el of form.querySelectorAll('[data-upkeep]')) {
      el.closest('.sov-f').classList.toggle('sov-has', Number(el.value) > 0);
    }

    syncCraftedItems(s, gameTown?.built);
    syncCraftingKeep(s);

    form.querySelector('.sov-derived').innerHTML = capitalDerivedHtml(s);
    const bOther = computeBOther(s);
    form.querySelector('.sov-derived-food').textContent =
      `Food production bonuses total ${bOther >= 0 ? '+' : ''}${bOther}%.`;

    // Shown as the override is typed, so an implausible reading is easy to spot.
    const rp = Math.round(researchInUse(s)).toLocaleString('en-GB');
    form.querySelector('.sov-rp-read').textContent = s.rpCalibration
      ? `In use: ${rp} research per hour at 0% tax, from your reading.`
      : `In use: ${rp} research per hour at 0% tax, from the settings above.`;

    // Site Search scans on its own profile, whichever is being edited.
    const sitePlots = validatePlots(profiles.settings.plots).ok;
    scanBtn.disabled = !sitePlots;
    scanBtn.title = sitePlots ? SCAN_TIP : `Site Search's settle plot allocation must sum to ${PLOT_TOTAL}`;
    profileRemove.hidden = !profiles.towns[profiles.active];
    $('.sov-profile-hint').textContent = profileHintText(profiles);

    root.classList.toggle('sov-no-map', !s.mapOverlay);
    host.dataset.theme = s.theme;
    markStale(siteSettings());
    for (const el of root.querySelectorAll('[data-mirror-key], [data-mirror-plot], [data-mirror-terrain]')) {
      const own = mirrored(el);
      if (el.type === 'checkbox') el.checked = own.checked;
      // Compare as typed, so a value part-way through being typed is left alone.
      else if (el.value !== own.value) el.value = own.value;
      el.disabled = own.disabled;
      el.closest('.sov-f')?.classList.toggle('sov-gated', own.disabled);
    }
  }

  /**
   * The profile Site Search scans on, with its Nature's Bounty caster's retreats.
   * Your own claims are never available to it: a new town leaves your others theirs.
   */
  function siteSettings() {
    return { ...profileSettings(profiles, null), ownClaimsAvailable: false };
  }

  /** Show the results' notice when the form no longer holds what they were scanned with. */
  function markStale(s) {
    const stale = $('.sov-stale');
    if (stale) stale.hidden = !scanSettingsDiffer(scanSettings, s);
  }

  /** The City Configuration control that a mirrored control on another tab stands for. */
  function mirrored(el) {
    const { mirrorKey, mirrorPlot, mirrorTerrain } = el.dataset;
    if (mirrorKey) return form.querySelector(`:is(input,select)[data-key="${mirrorKey}"]`);
    if (mirrorPlot) return form.querySelector(`input[data-plot="${mirrorPlot}"]`);
    if (!mirrorTerrain) return null;
    const { key } = el.closest('.sov-f-block').dataset;
    return [...terrainInputs(key)].find((own) => own.dataset.terrain === mirrorTerrain);
  }

  // A mirrored control hands each edit to City Configuration's own, whose
  // refresh brings it back in line.
  for (const type of ['input', 'change']) {
    root.addEventListener(type, (e) => {
      const own = mirrored(e.target);
      if (!own) return;
      if (own.type === 'checkbox') own.checked = e.target.checked;
      else own.value = e.target.value;
      own.dispatchEvent(new Event(type, { bubbles: true }));
    });
  }

  // Handlers are bound here, not inline, since the game's CSP may block inline
  // ones. The form never submits.
  form.addEventListener('submit', (e) => e.preventDefault());
  $('.sov-scan-form').addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', () => refresh());
  form.addEventListener('change', (e) => {
    // Clamp on commit, not per keystroke, which would turn "12" into "1" mid-typing.
    if (e.target.type === 'number') e.target.value = valueInUse(e.target, readSettings().settings);
    refresh();
  });

  // --- profiles ---

  const profilePick = $('.sov-profile');
  const profileRemove = $('.sov-profile-remove');

  /** Rebuild the profile picker, whose towns to add are the ones the game has loaded. */
  function syncProfilePicker() {
    profilePick.innerHTML = profileOptionsHtml(profiles, getGameTowns?.());
  }

  /** Switch to `next`'s active profile, showing it in the form. */
  function showProfile(next, { save = true } = {}) {
    profiles = next;
    writeSettings(profileSettings(profiles), { save });
    syncProfilePicker();
  }

  /**
   * The settings Optimal Sovereignty plans x|y on: the town's profile where it
   * is one of yours, else Site Search's. The form switches to that profile, so
   * the settings the optimiser mirrors are the ones it plans with.
   */
  function settingsAt(x, y) {
    const next = profilesAt(x, y);
    if (next.active !== profiles.active || next.draft !== profiles.draft) showProfile(next);
    return townSettings(x, y);
  }

  /** The profiles with x|y's active. */
  function profilesAt(x, y) {
    return withProfileAt(profiles, getGameTowns?.() ?? [], profileKey(x, y));
  }

  /** The settings Optimal Sovereignty plans x|y on, leaving the form and the saved profiles alone. */
  function townSettings(x, y) {
    const at = profilesAt(x, y);
    const settings = profileSettings(at);
    return {
      settings,
      errors: plotErrors(settings.plots),
      label: profileLabel(at, at.active),
      toCheck: toCheckText(bonusesToCheck(at)),
    };
  }

  profilePick.addEventListener('pointerdown', syncProfilePicker);
  profilePick.addEventListener('focus', syncProfilePicker);
  profilePick.addEventListener('change', () => {
    showProfile(withProfileAt(profiles, getGameTowns?.() ?? [], profilePick.value));
  });
  $('.sov-checked').addEventListener('click', () => showProfile(withChecked(profiles)));
  $('.sov-scan-settings').addEventListener('click', () => {
    showProfile({ ...profiles, active: null });
    showTab('config');
  });
  profileRemove.addEventListener('click', () => {
    const label = profileLabel(profiles, profiles.active);
    if (!window.confirm(`Remove the profile for ${label}? Its settings cannot be brought back.`)) return;
    showProfile(withoutTown(profiles, profiles.active));
  });

  removeTowns.addEventListener('click', () => {
    const n = Object.keys(profiles.towns).length;
    if (!window.confirm(`Remove ${n === 1 ? 'your town profile' : `all ${n} town profiles`}? Their settings cannot be brought back.`)) return;
    // An open list says what importing would change in the profiles going.
    importBox.hidden = true;
    importNote.textContent = '';
    showProfile(withoutTowns(profiles));
  });

  // --- reading towns from the game ---

  const importBox = $('.sov-import');
  const importNote = $('.sov-import-note');
  let gameTowns = [];   // the towns the open list offers

  $('.sov-import-open').addEventListener('click', () => {
    gameTowns = getGameTowns?.() ?? [];
    importBox.hidden = !gameTowns.length;
    importNote.textContent = gameTowns.length
      ? '' : 'The game has not loaded your towns yet. Open any Town page, then try again.';
    importBox.innerHTML = importListHtml(gameTowns.map((t) => ({
      key: t.key,
      label: `${t.name} (${t.key})`,
      ticked: !profiles.towns[t.key]?.skipImport,
      changes: importChanges(profiles, t),
    })));
  });
  importBox.addEventListener('click', (e) => {
    if (e.target.closest('.sov-import-cancel')) {
      importBox.hidden = true;
      return;
    }
    if (!e.target.closest('.sov-import-go')) return;
    const picked = new Set([...importBox.querySelectorAll('[data-import]:checked')]
      .map((el) => el.dataset.import));
    importNote.textContent = importSummary(profiles, gameTowns, picked);
    importBox.hidden = true;
    showProfile(withGameTowns(profiles, gameTowns, picked));
  });

  form.addEventListener('click', (e) => {
    if (e.target.closest('.sov-reset')) {
      const key = profiles.active;
      const reread = withProfileAt(withoutTown(profiles, key), getGameTowns?.() ?? [], key);
      if (reread.active) {
        showProfile(reread);
        return;
      }
      // A town the game no longer lists keeps its profile. What every profile
      // shares is left alone, and only Site Search's own reset clears its filters.
      const filters = SETTINGS_FIELDS.filter((f) => f.group === 'Site Filters')
        .map((f) => [f.key, DEFAULT_SETTINGS[f.key]]);
      writeSettings({
        ...profiles.settings,
        ...townPart(DEFAULT_SETTINGS),
        ...(!townAt(profiles, key) && Object.fromEntries(filters)),
      });
    } else if (e.target.closest('.sov-prefill')) {
      prefill();
    } else if (e.target.closest('.sov-to-crafting')) {
      const crafting = form.querySelector('[data-sec="Crafting"]');
      crafting.open = true;
      crafting.scrollIntoView({ block: 'start' });
      crafting.querySelector('summary').focus({ preventScroll: true });
    } else if (e.target.closest('.sov-unbuilt')) {
      showUnbuilt = !showUnbuilt;
      refresh({ save: false });
    }
  });

  // --- the header's popovers: the gear's settings and the changelog ---

  // Turning auto-minimise on while off the map must not fold the panel mid-edit,
  // so the current state is kept until the next route change.
  menu.addEventListener('change', () => {
    const wasCollapsed = root.classList.contains('sov-collapsed');
    refresh();
    if (!currentlyOnMap()) offMapExpandOverride = !wasCollapsed;
    applyCollapsed();
  });

  function setPopoverOpen(button, popover, open) {
    if (open) {
      // Placed each time, since the panel can have been dragged.
      const b = button.getBoundingClientRect();
      const p = root.getBoundingClientRect();
      popover.hidden = false;
      popover.style.top = `${b.bottom + 4}px`;
      popover.style.left = `${Math.max(4, p.right - popover.offsetWidth)}px`;
    } else {
      popover.hidden = true;
    }
    button.setAttribute('aria-expanded', String(open));
  }

  function closePopovers() {
    for (const [button, popover] of popovers) setPopoverOpen(button, popover, false);
  }

  for (const [button, popover] of popovers) {
    const toggle = (e) => {
      e.stopPropagation();   // the header click below would toggle the collapse
      const open = popover.hidden;
      closePopovers();
      setPopoverOpen(button, popover, open);
    };
    button.addEventListener('click', toggle);
    // A span with role=button is not activated by the keyboard on its own.
    button.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(e);
    });
  }

  document.addEventListener('pointerdown', (e) => {
    if (innerTarget(e).closest('.sov-menu,.sov-gear,.sov-changelog')) return;
    closePopovers();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopovers();
  });

  /** Copy the selected result's own plots into the allocation fields. */
  function prefill() {
    const src = $('.sov-prefill-src');
    if (!selected || !selected.rs) {
      src.textContent = 'Select a result first: Prefill copies its plot ratings.';
      return;
    }
    writePlots(selected.rs);
    refresh();
    src.textContent = `Prefilled from ${selected.x}|${selected.y} — ratings ${
      PLOT_KEYS.map((p) => selected.rs[p]).join('|')}.`;
  }

  function select(n) {
    selected = rendered[n] ?? null;
    root.querySelectorAll('.sov-row').forEach((r) => {
      r.classList.toggle('sov-selected', Number(r.dataset.n) === n);
    });
    if (selected) {
      $('.sov-prefill-src').textContent = selected.rs
        ? `Selected ${selected.x}|${selected.y} — ratings ${
          PLOT_KEYS.map((p) => selected.rs[p]).join('|')}.`
        : `Selected ${selected.x}|${selected.y} — no resource ratings in the payload for this tile.`;
      onSelect?.(selected);
    }
  }

  // --- Optimal Sovereignty ---

  const focusPane = createFocusPane({
    pane: $('[data-pane="focus"]'),
    readSettings,
    settingsAt,
    townSettings,
    getPayload,
    whenViewLoaded,
    onFocusPlan,
    onPickOnMap,
    planTowns,
  });

  /** Open a scanned site in the optimiser and plan it there. */
  function optimiseSite(result) {
    showTab('focus');
    focusPane.planAt(result.x, result.y, {
      takeFocus: true, ownPlots: scanSettings.plotMatch === 'food',
    });
    $('.sov-focus-status').scrollIntoView({ block: 'start' });
  }

  refresh({ save: false });
  syncProfilePicker();
  focusPane.sync();
  applyCollapsed();

  return {
    root,
    /** How the last load or save went; '' clears it. */
    setStoreNote(text) {
      $('.sov-store-note').textContent = text ?? '';
    },
    /** The profile being edited, as `{ settings, errors }`. */
    getSettings: readSettings,
    /** The colour a theme token holds in the theme showing now. */
    themeColour: (token) => getComputedStyle(host).getPropertyValue(token).trim(),
    setSettings: writeSettings,
    /** The profile Site Search scans on, as `{ settings, errors }`. */
    getSiteSettings() {
      const settings = siteSettings();
      return { settings, errors: plotErrors(settings.plots) };
    },
    /**
     * Load profiles saved elsewhere, keeping this panel on the profile it was
     * editing while that still exists.
     */
    setProfiles(next, { save = true } = {}) {
      const kept = { ...next, draft: profiles.draft };
      showProfile({ ...kept, active: townAt(kept, profiles.active) ? profiles.active : null }, { save });
    },
    setStatus(html) {
      root.querySelector('.sov-status').innerHTML = html;
    },
    /** Set a pane's line saying what the map shows; '' clears it. */
    setMapNote(pane, text, tooltip) {
      const note = $(`[data-pane="${pane}"] .sov-map-note`);
      if (!note) return;
      note.textContent = text;
      note.title = tooltip ?? '';
    },
    /**
     * @param {object[]} results ranked sites
     * @param {object} scan `{x, y, zoom, scanned, settings}`
     */
    renderResults(results, scan) {
      const el = root.querySelector('.sov-results');
      rendered = results;
      scanSettings = scan.settings;
      selected = null;
      const summary = { ...scan, candidates: results.length };
      $('.sov-prefill-src').textContent = '';   // the old selection is gone
      el.innerHTML = resultsHtml(results, scanSummaryText(summary), scan.settings.milsovStructure);
      markStale(siteSettings());

      el.querySelectorAll('.sov-row').forEach((row) => {
        row.addEventListener('click', () => {
          select(Number(row.dataset.n));
          toggleDetail(row, results[Number(row.dataset.n)], scanSettings, optimiseSite);
        });
      });
      // Only when Scan still has focus, so a scan never pulls focus from elsewhere.
      if (shadow.activeElement === scanBtn) el.querySelector('.sov-row')?.focus();
    },
    /**
     * Select the listed site at x|y and open its plan, as a row click does. False
     * when no row lists that tile.
     */
    selectSite(x, y) {
      const n = rendered.findIndex((r) => r.x === x && r.y === y);
      const row = n < 0 ? null : root.querySelector(`.sov-results .sov-row[data-n="${n}"]`);
      if (!row) return false;
      select(n);
      if (!row.nextElementSibling?.classList.contains('sov-detail')) {
        toggleDetail(row, rendered[n], scanSettings, optimiseSite);
      }
      row.scrollIntoView({ block: 'nearest' });
      return true;
    },
    /** Note the population the game shows for town `key`, beside its Food Consumed per Hour. */
    setPopulation(key, population) {
      populations.set(key, population);
      refresh({ save: false });
    },
    pickAt: focusPane.pickAt,
    setPicking: focusPane.setPicking,
    /** Say how many sites the last scan left out, `counts` being skippedHtml's. */
    renderSkipped(counts) {
      $('.sov-diagnostics').innerHTML = skippedHtml(counts, scanSettings);
    },
  };
}
