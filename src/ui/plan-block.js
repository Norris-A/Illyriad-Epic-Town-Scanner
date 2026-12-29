// A live plan block: the plan's read-out under a tax slider, re-planned as the
// slider moves or a tile is chosen for something. Shared by a result row's detail
// and the optimiser.

import { GLYPHS } from '../app-icons.js';
import { withoutKept } from '../focus.js';
import { prepareSite } from '../scoring.js';
import { bestPlanAt, gainFromClaims, scoreTown, taxesThatRun } from '../resource-claims.js';
import { cellKey } from '../map-view.js';
import { sitePlanSettings } from '../settings.js';
import { detailBodyHtml, planBlockHtml } from './plan.js';
import { planGridHtml } from './grid.js';
import { canBrush } from './brushes.js';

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
 * new tax, and clicking a grid cell puts the brush picked above the grid on that
 * tile and re-plans around it. Closing the block clears the choices.
 *
 * @param {Element} scope the element to own the block
 * @param {object} state `{neighbours, settings, ctx, base, geom, tax, onPlan}`.
 *   `ctx` and `base` are used while no choice is made. Without `neighbours` the
 *   block cannot re-plan, so it takes no clicks. `onPlan(plan, geom)` hears each
 *   grid drawn
 */
export function mountPlanBlock(scope, state) {
  // The brush put on each tile; one left to the plan has no entry.
  const choices = new Map();
  // The grid's `painting`, one object so that every grid drawn has the brush in use.
  const painting = state.neighbours && { brush: 'plan', settings: state.settings, full: false };
  // The grid on screen, as planGridHtml's arguments.
  let drawn = null;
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
    // Only re-prepare (the expensive part) when a choice is made.
    let ctx = state.ctx;
    let base = state.base;
    if (choices.size) {
      const tiles = state.neighbours.map((n) => ({ ...n, chosen: choices.get(cellKey(n.dx, n.dy)) }));
      const usable = tiles.filter((n) => n.chosen !== 'out');
      // A claim the town holds on a tile set to No Sov is given up, and its cost with it.
      const settings = withoutKept(state.settings, tiles.filter((n) => n.chosen === 'out'));
      ctx = usable.length ? prepareSite({ neighbours: usable, settings }) : null;
      base = ctx ? scoreTown(ctx) : null;
    }
    const excluded = new Set([...choices.keys()].filter((key) => choices.get(key) === 'out'));
    if (painting) painting.full = ctx?.slots <= 0;
    const geom = { ...state.geom, excluded, painting };

    if (!base) {
      const none = { tiles: [], free: [], resources: [], milsov: [] };
      scope.innerHTML = `<p class="sov-flag">No plan holds without the tiles you set to No Sov.</p>${
        planGridHtml(none, geom)}`;
      drawn = { plan: none, geom };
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
      drawn = { plan: p, geom };
      rove();
      state.onPlan?.(p, geom);
    });
    drawn = { plan, geom };
    state.onPlan?.(plan, geom);
  };
  const draw = () => {
    render();
    rove();
  };

  /** Put the brush on a tile, or take it off again, and keep focus there through the redraw. */
  const paint = (cell) => {
    const { brush } = painting;
    const key = keyOf(cell);
    const was = choices.get(key);
    const tile = state.neighbours.find((n) => cellKey(n.dx, n.dy) === key);
    if (brush === 'plan' || brush === was) {
      if (!choices.delete(key)) return;
    } else {
      const chosen = was === 'out' ? undefined : was;
      if (!canBrush({ ...tile, chosen }, painting)) return;
      choices.set(key, brush);
    }
    home = key;
    draw();
    picks().find((c) => keyOf(c) === home)?.focus({ preventScroll: true });
  };

  /** Pick a brush, which changes the ratings the grid shows but not the plan. */
  const pickBrush = (key) => {
    painting.brush = key;
    scope.querySelector('.sov-grid-block').outerHTML = planGridHtml(drawn.plan, drawn.geom);
    rove();
    scope.querySelector(`[data-brush="${key}"]`).focus({ preventScroll: true });
  };

  // Delegated, since every redraw replaces the grid.
  scope.addEventListener('click', (e) => {
    const button = e.target.closest('[data-brush]');
    if (button) pickBrush(button.dataset.brush);
    const cell = e.target.closest('.sov-pick');
    if (cell && scope.contains(cell)) paint(cell);
  });
  scope.addEventListener('focusin', (e) => {
    if (!e.target.classList.contains('sov-pick')) return;
    home = keyOf(e.target);
    for (const c of picks()) c.tabIndex = c === e.target ? 0 : -1;
  });
  // The arrow keys move between tiles, skipping those that take no clicks;
  // Enter or Space clicks one.
  scope.addEventListener('keydown', (e) => {
    const cell = e.target;
    if (!cell.classList.contains('sov-pick')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      paint(cell);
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
