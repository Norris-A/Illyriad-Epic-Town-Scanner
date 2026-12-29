// The Optimal Sovereignty tab's controller: its form, the town picker, the
// refusal for a tile off screen, and the plan it draws. Several Towns plans a
// list of towns together and draws each in its own colour.

import { focusRadius, focusSite, ownTowns, parseFocus } from '../focus.js';
import { centredView, hashView, mapHash } from '../map-view.js';
import { clampNumber } from '../settings.js';
import { escapeHtml } from './format.js';
import { focusRadiusTitle, togetherRunHtml, togetherTownsHtml } from './forms.js';
import {
  focusResultHtml, togetherProgressHtml, togetherProgressText, togetherResultHtml,
} from './plan.js';
import { mountPlanBlock } from './plan-block.js';

// Theme tokens; One Town's plan is drawn in the first.
const TOWN_COLOURS = Array.from({ length: 8 }, (_, i) => `--town-${i + 1}`);

/**
 * @param {object} o
 * @param {Element} o.pane the tab's section, already holding focusFormHtml
 * @param {() => {settings: object, errors: string[]}} o.readSettings the
 *   profile being edited
 * @param {(x: number, y: number) => {settings: object, errors: string[], label: string, toCheck: string}}
 *   o.settingsAt the profile to plan x|y on, its name, and the bonuses in it still
 *   to confirm, in words. The form switches to it.
 * @param {(x: number, y: number) => {settings: object, errors: string[], label: string, toCheck: string}}
 *   o.townSettings the same, leaving the form as it is
 * @param {() => object|null} [o.getPayload]
 * @param {Function} [o.whenViewLoaded]
 * @param {(plans: {plan, geom, colour}[]|null) => void} [o.onFocusPlan]
 *   the plans to draw on the map, or null for none
 * @param {() => void} [o.onPickOnMap]
 * @param {Function} [o.planTowns] as createPanel's
 */
export function createFocusPane({
  pane, readSettings, settingsAt, townSettings, getPayload, whenViewLoaded, onFocusPlan,
  onPickOnMap, planTowns,
}) {
  const focusForm = pane.querySelector('.sov-focus-form');
  const status = pane.querySelector('.sov-focus-status');
  const out = pane.querySelector('.sov-focus-out');
  const townPick = focusForm.querySelector('.sov-town-pick');
  const townList = focusForm.querySelector('.sov-together-towns');
  const togetherRun = focusForm.querySelector('.sov-together-run');
  let refusedView = null;  // the view centring an off-screen refusal's tile
  let refusedRun = null;   // what that run was asked for, as planAt's options
  let stopWaiting = null;  // ends a wait for that view to load
  let stopFollowing = null; // ends Several Towns' wait for a panned view to load
  let stopPlanning = null;  // ends Several Towns' planning while it runs
  let mode = 'one';
  // Several Towns' list by x|y: your towns on screen, and tiles added from the
  // map. What is set on a row outlives the row while the map moves.
  const together = new Map();
  // Each goal's minimum for the towns whose own box is blank.
  const defaults = { tax: null, military: null };

  function syncFocusRadiusHint() {
    const { settings: s } = readSettings();
    const rClaim = Math.round(s.rClaim);
    focusForm.querySelector('[data-focus="radius"]').placeholder = String(rClaim);
    focusForm.querySelector('[data-radius-row]').title = focusRadiusTitle(rClaim);
    syncTownPicker();
  }

  /**
   * Rebuild the list of your towns on screen. Called as the picker is opened,
   * since the map may have moved.
   */
  function syncTownPicker() {
    const was = townPick.value;
    const payload = getPayload?.();
    const towns = payload ? ownTowns(payload) : [];
    townPick.innerHTML = towns.length
      ? `<option value="">—</option>${towns.map((t) =>
        `<option value="${t.x}|${t.y}">${escapeHtml(t.label)}</option>`).join('')}`
      : `<option value="">${payload ? 'none on screen' : 'no map data yet'}</option>`;
    if (was && towns.some((t) => `${t.x}|${t.y}` === was)) townPick.value = was;
  }

  function readFocus() {
    const raw = {};
    for (const key of ['x', 'y', 'radius']) {
      raw[key] = focusForm.querySelector(`[data-focus="${key}"]`).value;
    }
    for (const key of ['useConfiguredPlots', 'preserveSovereignty', 'claimResources']) {
      raw[key] = focusForm.querySelector(`[data-focus="${key}"]`).checked;
    }
    return raw;
  }

  /**
   * After a refusal for a tile off screen, any move of the map retires it. A move
   * to the view its "Centre the map" link names plans the tile again once the
   * view has loaded.
   */
  function onRefusedMove() {
    const { x, y } = refusedView;
    stopWaiting?.();
    stopWaiting = location.hash === mapHash(refusedView)
      ? whenViewLoaded?.(refusedView, () => planAt(x, y, refusedRun))
      : null;
    if (!stopWaiting) window.removeEventListener('hashchange', onRefusedMove);
    status.textContent = stopWaiting
      ? `Centring the map on ${x}|${y}; it is optimised once the map has loaded.`
      : `The map has moved. Optimise again to check ${x}|${y} on this view.`;
  }

  /** Stop following an earlier refusal's tile as the map moves. */
  function stopRefusal() {
    window.removeEventListener('hashchange', onRefusedMove);
    stopWaiting?.();
    stopWaiting = null;
  }

  /** Say `message` in place of a plan. */
  function fail(message) {
    status.textContent = message;
    out.innerHTML = '';
    onFocusPlan?.(null);
  }

  const geomOf = (r) => ({ radius: r.radius, x: r.x, y: r.y, kept: r.kept?.claims });

  /** Mount the live plan block for `r`, a focusSite result, into `block`. */
  function mountResult(block, r, onPlan) {
    mountPlanBlock(block, {
      neighbours: r.neighbours,
      // The settings the plan was made with, which can differ from the form's.
      settings: r.settings,
      ctx: r.ctx,
      base: r.base,
      geom: geomOf(r),
      // Several Towns shows a town no tax runs at the ceiling it falls short of.
      tax: Math.max(0, r.plan.tax),
      onPlan,
    });
  }

  /**
   * Plan One Town; `takeFocus` moves focus to the plan's tax slider. `ownPlots`
   * plans the tile on its plots as they are, whatever the form says.
   */
  function runFocus({ takeFocus = false, ownPlots = false } = {}) {
    stopRefusal();
    const { focus, errors } = parseFocus(readFocus());
    if (errors.length) {
      fail(errors.join(' '));
      return;
    }
    if (ownPlots) focus.useConfiguredPlots = false;
    const read = settingsAt(focus.x, focus.y);
    if (read.errors.length) {
      fail(read.errors.join(' '));
      return;
    }

    const payload = getPayload?.();
    const result = focusSite({ payload, focus, settings: read.settings });
    if (!result.ok) {
      fail(result.message);
      if (result.reason === 'centre-missing' || result.reason === 'incomplete') {
        const radius = focusRadius(focus, read.settings);
        refusedView = centredView(focus.x, focus.y, payload.zoom, radius);
        refusedRun = { ownPlots };
        window.addEventListener('hashchange', onRefusedMove);
        // Relative, so it stays on whichever of the game's hosts this is.
        status.insertAdjacentHTML('beforeend', `<p class="sov-map-only"><a class="sov-map-centre"
          href="${mapHash(refusedView)}">Centre the map on ${focus.x}|${focus.y}</a></p>`);
      }
      return;
    }
    status.textContent = `Planned on the ${read.label} profile.${
      read.toCheck ? ` Check its ${read.toCheck} in City Configuration.` : ''}`;
    out.innerHTML = focusResultHtml(result);
    mountResult(out.querySelector('.sov-plan-block'), result,
      (plan, geom) => onFocusPlan?.([{ plan, geom, colour: TOWN_COLOURS[0] }]));
    if (takeFocus) out.querySelector('.sov-tax-range')?.focus();
  }

  /** Put x|y on Several Towns' list, ticked, unless it is there already. */
  function list(x, y, label, added = false) {
    const key = `${x}|${y}`;
    if (!together.has(key)) {
      together.set(key, { key, x, y, label, ticked: true, goal: 'tax', floor: null, added });
    }
  }

  /** Several Towns' rows in list order: your towns on screen by name, then added tiles. */
  function togetherRows() {
    const payload = getPayload?.();
    const onScreen = new Set();
    for (const t of payload ? ownTowns(payload) : []) {
      onScreen.add(`${t.x}|${t.y}`);
      list(t.x, t.y, t.name || `${t.x}|${t.y}`);
    }
    const rows = [...together.values()].filter((r) => r.added || onScreen.has(r.key));
    const own = rows.filter((r) => !r.added).sort((a, b) => a.label.localeCompare(b.label));
    return [...own, ...rows.filter((r) => r.added)]
      .map((r, i) => ({ ...r, colour: TOWN_COLOURS[i % TOWN_COLOURS.length] }));
  }

  function syncTogetherTowns() {
    townList.innerHTML = togetherTownsHtml(togetherRows(), defaults);
  }

  // Several Towns' list follows the map, once the client has loaded the view
  // it moved to.
  window.addEventListener('hashchange', () => {
    stopFollowing?.();
    stopFollowing = null;
    const view = hashView(location.hash);
    if (mode !== 'several' || !view) return;
    const shown = getPayload?.();
    if (shown?.x === view.x && shown.y === view.y && shown.zoom === view.zoom) {
      syncTogetherTowns();
      return;
    }
    stopFollowing = whenViewLoaded?.(view, () => {
      stopFollowing = null;
      syncTogetherTowns();
    }) ?? null;
  });

  /** A number box's value, clamped to its range and shown as read; null when blank. */
  function readNumber(el) {
    const v = clampNumber(el.value, { min: Number(el.min), max: Number(el.max), integer: true, fallback: null });
    el.value = v ?? '';
    return v;
  }

  function setMode(next) {
    mode = next;
    for (const b of focusForm.querySelectorAll('[data-mode]')) {
      const on = b.dataset.mode === next;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    for (const el of focusForm.querySelectorAll('[data-only]')) el.hidden = el.dataset.only !== next;
    if (next === 'several') syncTogetherTowns();
    stopRefusal();
    endPlanning();
    fail('');
  }

  /** Show the Plan Together button as busy, or ready for another run. */
  function setPlanning(busy) {
    // Not `disabled`, which would drop the keyboard focus while it plans.
    togetherRun.setAttribute('aria-disabled', String(busy));
    togetherRun.innerHTML = togetherRunHtml(busy);
  }

  /** Stop any planning under way. */
  function endPlanning() {
    if (!stopPlanning) return;
    stopPlanning();
    stopPlanning = null;
    setPlanning(false);
  }

  /** Show how far the planning has got. `holders` indexes `rows`, one per shared tile. */
  function showProgress({ tried, holders }, rows) {
    out.querySelector('.sov-planning-text').textContent = togetherProgressText(tried, holders.length);
    const strip = out.querySelector('.sov-planning-tiles');
    while (strip.childElementCount < holders.length) strip.append(document.createElement('i'));
    holders.forEach((i, n) => { strip.children[n].style.background = `var(${rows[i].colour})`; });
  }

  /** Plan Several Towns off the page, showing its progress until the result is in. */
  function runTogether() {
    if (stopPlanning) return;
    // Each town's own coordinates stand in for these.
    const { focus } = parseFocus({ ...readFocus(), x: 0, y: 0 });
    const rows = togetherRows().filter((r) => r.ticked);
    if (rows.length < 2) {
      fail('Tick at least two towns to plan together.');
      return;
    }
    const towns = [];
    const toCheck = [];
    for (const r of rows) {
      const read = townSettings(r.x, r.y);
      if (read.errors.length) {
        fail(`${r.label} (${read.label} profile): ${read.errors.join(' ')}`);
        return;
      }
      const floor = r.floor ?? defaults[r.goal];
      if ((r.goal === 'military' || floor) && !read.settings.milsovStructure) {
        fail(`${r.label} needs a troop production bonus, but the ${read.label} profile places no `
          + 'military structure. Choose one under Sovereignty in City Configuration.');
        return;
      }
      if (read.toCheck) toCheck.push(r.label);
      towns.push({ x: r.x, y: r.y, goal: r.goal, floor, settings: read.settings });
    }
    fail('');
    out.innerHTML = togetherProgressHtml(rows.length);
    setPlanning(true);
    const onDone = (result) => {
      // Someone still on the button is waiting for the result.
      const takeFocus = togetherRun.matches(':focus');
      endPlanning();
      if (!result.ok) {
        fail(result.message);
        return;
      }
      status.textContent = `Each town is planned on its own profile.${toCheck.length
        ? ` Bonuses to check in City Configuration: ${toCheck.join(', ')}.` : ''}`;
      out.innerHTML = togetherResultHtml(result, rows);
      const drawn = result.towns.map((t, i) => ({
        plan: t.plan, geom: geomOf(t), colour: rows[i].colour,
      }));
      onFocusPlan?.(drawn);
      // Each town's block is mounted when first opened, and redraws its town.
      for (const fold of out.querySelectorAll('.sov-together-plan')) {
        fold.addEventListener('toggle', () => {
          const i = Number(fold.dataset.i);
          const block = fold.querySelector('.sov-plan-block');
          if (!fold.open || block.childElementCount) return;
          mountResult(block, result.towns[i], (plan, geom) => {
            drawn[i] = { ...drawn[i], plan, geom };
            onFocusPlan?.(drawn);
          });
        });
      }
      if (takeFocus) out.querySelector('.sov-together-plan summary')?.focus();
    };
    stopPlanning = planTowns({ payload: getPayload?.(), towns, focus }, {
      onProgress: (progress) => showProgress(progress, rows),
      onDone,
      onError: () => {
        endPlanning();
        fail('The planning failed. The browser console has the error.');
      },
    });
  }

  out.addEventListener('click', (e) => {
    if (!e.target.closest('.sov-planning-cancel')) return;
    endPlanning();
    fail('Planning cancelled.');
    togetherRun.focus();
  });

  /** Plan x|y in One Town, with runFocus' options. */
  function planAt(x, y, options) {
    if (mode !== 'one') setMode('one');
    focusForm.querySelector('[data-focus="x"]').value = x;
    focusForm.querySelector('[data-focus="y"]').value = y;
    // Clear the town picker: this tile came from elsewhere.
    townPick.value = '';
    runFocus(options);
  }

  // Rebuild the town list as the picker is reached for: pointerdown fires before
  // its popup opens, focus before keyboard selection.
  townPick.addEventListener('pointerdown', syncTownPicker);
  townPick.addEventListener('focus', syncTownPicker);

  focusForm.addEventListener('change', (e) => {
    const el = e.target;
    const blank = el.dataset.togetherDefault;
    if (blank) {
      defaults[blank] = readNumber(el);
      // Not redrawn: that would pull the focus back here as Tab leaves.
      for (const r of townList.querySelectorAll('[data-town]')) {
        if (together.get(r.dataset.town).goal !== blank) continue;
        r.querySelector('[data-together="floor"]').placeholder = defaults[blank] ?? '—';
      }
      return;
    }
    const row = el.closest('[data-town]');
    if (row) {
      const town = together.get(row.dataset.town);
      const field = el.dataset.together;
      if (field === 'ticked') town.ticked = el.checked;
      else if (field === 'goal') {
        town.goal = el.value;
        // The floor is of the other goal's measure, so it means nothing after a switch.
        town.floor = null;
        syncTogetherTowns();
        // The redraw replaced the select the focus was on.
        townList.querySelector(`[data-town="${town.key}"] [data-together="goal"]`).focus();
      } else if (field === 'floor') {
        town.floor = readNumber(el);
      }
      return;
    }
    if (el.dataset.focus === 'radius') {
      readNumber(el);
      return;
    }
    if (el.dataset.focus === 'x' || el.dataset.focus === 'y') {
      // Typed coordinates no longer match the town in the picker.
      townPick.value = '';
      return;
    }
    if (!el.closest('.sov-town-pick') || !el.value) return;
    const [x, y] = el.value.split('|');
    focusForm.querySelector('[data-focus="x"]').value = x;
    focusForm.querySelector('[data-focus="y"]').value = y;
  });

  // Enter steps down the minimums, as in a spreadsheet.
  townList.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.type !== 'number') return;
    e.preventDefault();
    const boxes = [...townList.querySelectorAll('input[type=number]')];
    const next = boxes[boxes.indexOf(e.target) + 1];
    if (next) {
      next.focus();
      next.select();
    } else {
      e.target.blur();
    }
  });

  focusForm.addEventListener('submit', (e) => e.preventDefault());
  focusForm.addEventListener('click', (e) => {
    const modeButton = e.target.closest('[data-mode]');
    const drop = e.target.closest('button.sov-together-drop');
    if (modeButton) {
      if (modeButton.dataset.mode !== mode) setMode(modeButton.dataset.mode);
    } else if (drop) {
      together.delete(drop.closest('[data-town]').dataset.town);
      syncTogetherTowns();
    } else if (e.target.closest('.sov-focus-run')) runFocus({ takeFocus: true });
    else if (e.target.closest('.sov-together-run')) runTogether();
    else if (e.target.closest('.sov-map-pick')) onPickOnMap?.();
  });

  return {
    /** Bring the pane up to date as it is opened. */
    sync() {
      syncFocusRadiusHint();
      if (mode === 'several') syncTogetherTowns();
    },
    planAt,
    /** A tile picked on the map: planned in One Town, added to the list in Several Towns. */
    pickAt(x, y) {
      if (mode === 'one') {
        planAt(x, y);
        return;
      }
      list(x, y, `${x}|${y}`, true);
      syncTogetherTowns();
    },
    /** While a pick is armed, the pick buttons become its cancel button. */
    setPicking(armed) {
      for (const button of focusForm.querySelectorAll('.sov-map-pick')) {
        button.classList.toggle('sov-picking', armed);
        button.textContent = armed ? 'Click a tile · Cancel' : button.dataset.label;
      }
    },
  };
}
