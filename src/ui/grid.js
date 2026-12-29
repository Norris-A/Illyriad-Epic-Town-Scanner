// The claim grid: a plan drawn as the square of tiles around its town. No DOM.

import { descriptorFor, PRODUCTION_LABEL } from '../constants.js';
import { ICONS, STRUCTURE_ICONS } from '../game-icons.js';
import { sovStructure, structurePoints, structureUpkeep } from '../scoring.js';
import { cellKey, roman } from '../map-view.js';
import { brushesFor, brushPoints, brushText, canBrush, isClaimBrush } from './brushes.js';
import { attr, count, escapeHtml } from './format.js';

const FOOD_ICON = `<img src="${ICONS.food}" alt="food">`;
const CROSS = '<span class="sov-x">✕</span>';

/**
 * One grid cell. `body` is markup; `pick` makes the cell clickable, carrying
 * the offsets the click handler reads.
 */
function gridCell({ cls, title, level, body, dx, dy, pick }) {
  return `<td class="sov-cell ${cls}${pick ? ' sov-pick' : ''}"${
    pick ? ` data-dx="${dx}" data-dy="${dy}" tabindex="-1"` : ''} title="${escapeHtml(title)}">${
    level ? `<span class="sov-lv">${level}</span>` : ''}${
    body ? `<span class="sov-cv">${body}</span>` : ''}</td>`;
}

/**
 * A tile's terrain, as the end of its hover text: its bonus, "no sovereignty
 * bonus", "bonus not read yet", or "unidentified".
 */
export function descriptorText(tile) {
  // A tile without `i` gets nothing; an unknown `i` is flagged.
  if (typeof tile?.i !== 'number' && !tile?.descriptor) return '';
  const d = tile?.descriptor ?? descriptorFor(tile.i);
  if (!d) return `Terrain ${tile.i} — unidentified`;
  const varies = d.nodeClass ? ' (rating varies; not a fixed terrain)' : '';
  if (d.bonusUnread) return `${d.name}${varies} — bonus not read yet`;
  if (d.nodeClass) return `${d.name}${varies}`;
  if (!d.building) return `${d.name} — no sovereignty bonus`;
  return `${d.name}: +${d.bonus}% ${d.product} per level of ${d.building}`;
}

/** A claim's hourly research, counting only the levels it adds to a kept claim. */
function claimCostText(t) {
  const held = t.held ?? 0;
  const rp = t.rp.toFixed(0);
  if (held > 0 && t.rp > 0) return `+${rp} RP/hr, raised from Sov ${roman(held)}`;
  if (held > 0) return 'Already held at this level, no extra RP';
  return `${rp} RP/hr`;
}

/** The brushes above a grid that takes clicks, the one in use marked. */
function brushBarHtml({ brush, settings, full }) {
  const buttons = brushesFor(settings).map((b) => `<button type="button" data-brush="${b.key}" class="sov-brush sov-brush-${
    b.kind}${b.key === brush ? ' on' : ''}"${attr('title', b.title)}>${
    b.icon ? `<img src="${b.icon}" alt="">` : b.key === 'out' ? CROSS : ''}${b.name}</button>`);
  return `<div class="sov-brushes">${buttons.join('')}</div>${
    full ? '<p class="sov-hint">Every building slot is taken.</p>' : ''}`;
}

/** A grid tooltip: the tile and what it is, then one fact per line. */
function tip(head, ...lines) {
  return [head, ...lines].filter(Boolean).join('\n');
}

/**
 * The plan as a map around the town, highest y in the top row as on the game
 * map. Tiles the plan cannot have, whether ruled out by the game or set to No Sov
 * by the user, are drawn crossed.
 *
 * @param {object} plan the plan to draw, as planSiteAt returns it
 * @param {{radius: number, x: number, y: number, excluded: Set<string>,
 *   painting: {brush: string, settings: object, full: boolean}}} geom the square
 *   to draw, its centre and the tiles set to No Sov. `painting` makes the cells take
 *   clicks: the brush in use, the plan's settings and whether every building slot
 *   is taken. Without coordinates, labels are offsets
 * @returns {string} the grid, with its legend under it
 */
export function planGridHtml(plan, geom) {
  const r = Math.max(1, Math.round(geom?.radius ?? 0) || spanOf(plan));
  const cx = geom?.x;
  const cy = geom?.y;
  const excluded = geom?.excluded ?? new Set();
  const kept = new Map((geom?.kept ?? []).map((k) => [cellKey(k.dx, k.dy), k]));
  const painting = geom?.painting;
  const absolute = Number.isFinite(cx) && Number.isFinite(cy);
  // Real coordinates where known, since those are what the game shows.
  const xLabel = (dx) => (absolute ? String(cx + dx) : signed(dx));
  const yLabel = (dy) => (absolute ? String(cy + dy) : signed(dy));
  const name = (dx, dy) => (absolute ? `${cx + dx}|${cy + dy}` : `${signed(dx)},${signed(dy)}`);

  const specs = new Map();
  // Whether any square is drawn as kept, for the legend.
  let anyKept = false;
  const anyChosen = [...(plan.tiles ?? []), ...(plan.resources ?? []), ...(plan.milsov ?? [])]
    .some((t) => t.chosen);
  const chosenClass = (t) => (t.chosen ? ' sov-cell-chosen' : '');
  const chosenText = (t) => t.chosen && 'Your choice';
  const claimBrush = painting && isClaimBrush(painting.brush)
    && brushesFor(painting.settings).find((b) => b.key === painting.brush);
  // Set a tile's cell, dimmed where the claim brush in use cannot go.
  const put = (t, spec) => {
    const cell = { ...spec };
    if (claimBrush && !canBrush(t, painting)) cell.cls += ' sov-cell-cant';
    else if (claimBrush && t.chosen !== claimBrush.key) cell.title = tip(spec.title, brushText(t, painting));
    specs.set(cellKey(t.dx, t.dy), cell);
  };
  // An unclaimed tile's rating for the brush in use, food when it is no claim's.
  const rating = (t) => (claimBrush
    ? `<img src="${claimBrush.icon}" alt="${claimBrush.name}"> ${
      brushPoints(t, claimBrush.key, painting.settings)}`
    : `${FOOD_ICON} ${t.food}`);

  const place = (t) => `${t.water ? 'Water · food' : 'Food'} ${t.food} · distance ${t.d.toFixed(2)}`;

  // `free` goes first: military claims sit on free tiles and overwrite them.
  for (const t of plan.free ?? []) {
    // A free tile with a kept claim is one the town keeps paying for and builds nothing on.
    const held = t.held ?? 0;
    if (held > 0) anyKept = true;
    put(t, held > 0 ? {
      cls: 'sov-cell-kept',
      title: tip(`${name(t.dx, t.dy)} — Sov ${roman(held)} claim, kept as it is`, place(t),
        descriptorText(t)),
      level: roman(held),
      body: claimBrush ? rating(t) : 'kept',
    } : {
      cls: t.water ? 'sov-cell-free sov-cell-water' : 'sov-cell-free',
      title: tip(`${name(t.dx, t.dy)} — ${t.relaid ? 'Claimed, not used in this plan' : 'Unclaimed'}`,
        place(t), descriptorText(t)),
      body: rating(t),
    });
  }
  for (const t of plan.tiles ?? []) {
    put(t, {
      cls: `sov-cell-food${chosenClass(t)}`,
      title: tip(`${name(t.dx, t.dy)} — Sov ${roman(t.level)} food claim`, place(t),
        claimCostText(t), descriptorText(t), chosenText(t)),
      level: roman(t.level),
      body: `${FOOD_ICON} ${t.food}`,
    });
  }
  for (const c of plan.resources ?? []) {
    const structure = sovStructure(c);
    put(c, {
      cls: `sov-cell-basic${chosenClass(c)}`,
      title: tip(`${name(c.dx, c.dy)} — Sov ${roman(c.sovLevel)} ${structure.name} claim`,
        `Level ${c.buildingLevel} ${structure.name} · +${Number(structurePoints(c).toFixed(1))}% ${
          PRODUCTION_LABEL[structure.boosts].toLowerCase()}`,
        `Distance ${c.d.toFixed(2)} · ${claimCostText(c)}`, descriptorText(c), chosenText(c)),
      level: roman(c.sovLevel),
      body: `<img src="${ICONS[structure.boosts]}" alt="${structure.name}"> L${c.buildingLevel}`,
    });
  }
  for (const m of plan.milsov ?? []) {
    const structure = sovStructure(m);
    const icon = STRUCTURE_ICONS[structure.key];
    put(m, {
      cls: `sov-cell-mil${chosenClass(m)}`,
      title: tip(`${name(m.dx, m.dy)} — Sov ${roman(m.sovLevel)} ${
        structure.military ? 'military' : structure.name} claim`,
        `Level ${m.buildingLevel} ${structure.name} · ${
          count(structureUpkeep(m))}/hr upkeep`,
        `Distance ${m.d.toFixed(2)} · ${claimCostText(m)}`, descriptorText(m), chosenText(m)),
      level: roman(m.sovLevel),
      body: `${icon ? `<img src="${icon}" alt="${escapeHtml(structure.name)}">` : ''} L${
        m.buildingLevel}`,
    });
  }

  const cell = (dx, dy) => {
    if (dx === 0 && dy === 0) {
      return gridCell({ cls: 'sov-cell-town', title: `${name(0, 0)} — The town`, level: 'TOWN' });
    }
    if (excluded.has(cellKey(dx, dy))) {
      return gridCell({
        cls: 'sov-cell-out',
        title: `${name(dx, dy)} — No sovereignty, as you chose`,
        body: CROSS,
        dx,
        dy,
        pick: !!painting,
      });
    }
    const spec = specs.get(cellKey(dx, dy));
    if (!spec) {
      // A kept claim on a tile the planner was not offered is drawn from the record.
      const k = kept.get(cellKey(dx, dy));
      if (k) {
        anyKept = true;
        return gridCell({
          cls: 'sov-cell-kept',
          title: tip(`${name(dx, dy)} — Sov ${roman(k.level)} claim, kept as it is`,
            `Distance ${k.d.toFixed(2)} · ${k.rp.toFixed(0)} RP/hr`),
          level: roman(k.level),
          body: 'kept',
        });
      }
      return gridCell({ cls: 'sov-cell-none', title: `${name(dx, dy)} — Not claimable`, body: CROSS });
    }
    return gridCell({ ...spec, dx, dy, pick: !!painting });
  };

  const head = `<tr><th></th>${
    range(r).map((dx) => `<th>${xLabel(dx)}</th>`).join('')}</tr>`;
  // Descending, so the highest y is the top row.
  const body = range(r).slice().reverse().map((dy) =>
    `<tr><th>${yLabel(dy)}</th>${range(r).map((dx) => cell(dx, dy)).join('')}</tr>`).join('');

  return `<div class="sov-grid-block">${painting ? brushBarHtml(painting) : ''}<div class="sov-grid-wrap"><table class="sov-grid">
      <thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="sov-keys">
      <span><i class="sov-sw sov-sw-food"></i>Food claim</span>
      <span><i class="sov-sw sov-sw-mil"></i>Military claim</span>${
  plan.resources?.length ? '<span><i class="sov-sw sov-sw-basic"></i>Resource claim</span>' : ''}${
  anyKept ? '<span><i class="sov-sw sov-sw-kept"></i>Kept claim</span>' : ''}${
  anyChosen ? '<span><i class="sov-sw sov-sw-chosen"></i>Your choice</span>' : ''}
      <span><i class="sov-sw sov-sw-free"></i>Unclaimed</span>
      <span><i class="sov-sw sov-sw-out">✕</i>Unavailable</span>
    </div>
    <p class="sov-legend">I–V claim level · L building level.${
  painting ? ' Pick a claim above, then click tiles to put it on them. Click again to undo.' : ''} Hover a tile for its terrain bonus.</p></div>`;
}

function range(r) {
  return Array.from({ length: 2 * r + 1 }, (_, i) => i - r);
}

function signed(v) {
  return `${v >= 0 ? '+' : ''}${v}`;
}

/** How far out the plan reaches, for a caller with no radius. */
function spanOf(plan) {
  let span = 1;
  for (const t of [...(plan.free ?? []), ...(plan.tiles ?? []), ...(plan.resources ?? []),
    ...(plan.milsov ?? [])]) {
    span = Math.max(span, Math.abs(t.dx), Math.abs(t.dy));
  }
  return span;
}
