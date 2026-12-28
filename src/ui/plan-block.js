// A live plan block: the plan's read-out under a tax slider, re-planned as the
// slider moves or a grid tile is crossed out. Shared by a result row's detail
// and the optimiser.

import { GLYPHS } from '../app-icons.js';
import { prepareSite } from '../scoring.js';
import { bestPlanAt, gainFromClaims, scoreTown, taxesThatRun } from '../resource-claims.js';
import { cellKey } from '../map-view.js';
import { sitePlanSettings } from '../settings.js';
import { detailBodyHtml, planBlockHtml } from './plan.js';
import { planGridHtml } from './grid.js';

/** Make a rendered plan block's slider live. `onPlan(tax, plan)` hears each re-plan. */
function bindPlanBlock(scope, ctx, base, geom, onPlan) {
  const range = scope.querySelector('.sov-tax-range');
  if (!range) return;
  const bar = scope.querySelector('.sov-tax');
  const at = scope.querySelector('.sov-tax-at');
  const body = scope.querySelector('.sov-body-at');
  const replan = () => {
    const tax = Number(range.value);
    const plan = bestPlanAt(ctx, tax);
    bar.classList.toggle('sov-tax-loss', !plan.runs);
    body.innerHTML = detailBodyHtml(plan, base, geom, gainFromClaims(ctx, plan, base.tMax));
    onPlan(tax, plan);
  };
  // One plan a frame at most: a drag can move the slider faster than plans are made.
  let frame = 0;
  range.addEventListener('input', () => {
    at.textContent = `${range.value}%`;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (range.isConnected) replan();
    });
  });
}

/**
 * Render the plan block into `scope` and keep it live: the slider re-plans at a
 * new tax, and clicking a grid cell crosses that tile out and re-plans without
 * it. Closing the block clears the cross-outs.
 *
 * @param {Element} scope the element to own the block
 * @param {object} state `{neighbours, settings, ctx, base, geom, tax, onPlan}`.
 *   `ctx` and `base` are used while nothing is crossed out. Without
 *   `neighbours` the block cannot re-plan, so it takes no clicks. `onPlan(plan,
 *   geom)` hears each grid drawn
 */
export function mountPlanBlock(scope, state) {
  const excluded = new Set();
  let tax = state.tax;
  // The grid is one Tab stop, on the tile last focused.
  let home = null;
  const keyOf = (cell) => cellKey(Number(cell.dataset.dx), Number(cell.dataset.dy));
  const picks = () => [...scope.querySelectorAll('.sov-pick')];
  const rove = () => {
    const cells = picks();
    (cells.find((c) => keyOf(c) === home) ?? cells[0])?.setAttribute('tabindex', '0');
  };

  const render = () => {
    // Only re-prepare (the expensive part) when tiles are crossed out.
    let ctx = state.ctx;
    let base = state.base;
    if (excluded.size) {
      const usable = state.neighbours.filter((n) => !excluded.has(cellKey(n.dx, n.dy)));
      ctx = usable.length ? prepareSite({ neighbours: usable, settings: state.settings }) : null;
      base = ctx ? scoreTown(ctx) : null;
    }
    const geom = { ...state.geom, excluded, pickable: !!state.neighbours };

    if (!base) {
      const none = { tiles: [], free: [], resources: [], milsov: [] };
      scope.innerHTML = `<p class="sov-flag">No plan holds with those tiles crossed out.</p>${
        planGridHtml(none, geom)}`;
      state.onPlan?.(none, geom);
      return;
    }
    let plan = base;
    let runs = null;
    let gain = null;
    if (ctx) {
      plan = bestPlanAt(ctx, tax);
      runs = taxesThatRun(ctx);
      gain = gainFromClaims(ctx, plan, base.tMax);
    }
    scope.innerHTML = planBlockHtml({ base, plan, runs, geom, gain });
    bindPlanBlock(scope, ctx, base, geom, (t, p) => {
      tax = t;
      rove();
      state.onPlan?.(p, geom);
    });
    state.onPlan?.(plan, geom);
  };
  const draw = () => {
    render();
    rove();
  };

  /** Cross a tile out, or back in, and keep focus on it through the redraw. */
  const toggle = (cell) => {
    home = keyOf(cell);
    if (!excluded.delete(home)) excluded.add(home);
    draw();
    picks().find((c) => keyOf(c) === home)?.focus({ preventScroll: true });
  };

  // Delegated, since every redraw replaces the grid.
  scope.addEventListener('click', (e) => {
    const cell = e.target.closest('.sov-pick');
    if (cell && scope.contains(cell)) toggle(cell);
  });
  scope.addEventListener('focusin', (e) => {
    if (!e.target.classList.contains('sov-pick')) return;
    home = keyOf(e.target);
    for (const c of picks()) c.tabIndex = c === e.target ? 0 : -1;
  });
  // The arrow keys move between tiles, skipping those that take no clicks;
  // Enter or Space crosses one out.
  scope.addEventListener('keydown', (e) => {
    const cell = e.target;
    if (!cell.classList.contains('sov-pick')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(cell);
      return;
    }
    // The top row is the highest y, as on the game map.
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step) return;
    e.preventDefault();
    const cells = picks();
    const span = Math.max(...cells.map((c) => Math.max(Math.abs(c.dataset.dx), Math.abs(c.dataset.dy))));
    let dx = Number(cell.dataset.dx);
    let dy = Number(cell.dataset.dy);
    while (Math.abs(dx) <= span && Math.abs(dy) <= span) {
      dx += step[0];
      dy += step[1];
      const to = cells.find((c) => keyOf(c) === cellKey(dx, dy));
      if (to) {
        to.focus();
        return;
      }
    }
  });
  draw();
}

export function toggleDetail(row, result, scanSettings, onOptimise) {
  const next = row.nextElementSibling;
  if (next && next.classList.contains('sov-detail')) {
    next.remove();
    return;
  }
  const tr = document.createElement('tr');
  tr.className = 'sov-detail';
  const settings = sitePlanSettings(scanSettings, result.rs);

  // Prepared once and reused for every tax the slider visits; preparing per
  // drag is far too slow.
  const ctx = result.neighbours ? prepareSite({ neighbours: result.neighbours, settings }) : null;

  const cell = document.createElement('td');
  cell.colSpan = 6;
  // Outside the plan block, which replaces its own contents on every redraw.
  const actions = document.createElement('p');
  actions.className = 'sov-detail-actions';
  actions.innerHTML = `<button type="button" class="sov-optimise sec">${GLYPHS.target}Optimise ${
    result.x}|${result.y} →</button>`;
  actions.querySelector('.sov-optimise').addEventListener('click', () => onOptimise?.(result));
  const block = document.createElement('div');
  cell.append(actions, block);
  tr.append(cell);
  row.after(tr);
  mountPlanBlock(block, {
    neighbours: result.neighbours ?? null,
    settings,
    ctx,
    base: result,
    geom: { radius: Math.round(settings.rClaim), x: result.x, y: result.y },
    tax: result.tax,
  });
}
