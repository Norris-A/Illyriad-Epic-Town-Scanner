// What the panel draws on the game's World Map: Site Search's numbered top ten
// and selected tile, and Optimal Sovereignty's plans. Clicks on a numbered tile
// select its row, and an armed pick names a tile to plan.
//
// The marks go on a canvas of our own over the game's tile canvases, with
// pointer events off, so the game handles every gesture as usual. Marks are
// kept when the map moves and drawn again on the new view once the client has
// loaded it; leaving the World Map drops them. Only the open pane's marks are
// painted.
//
// Everything above createOverlay is DOM-free and tested under Node.

import { isWorldMapHash, hashView, cellKey, roman } from './map-view.js';

// The first of these layers with a size is measured as the tile grid; the game
// can hide some of them.
const MAP_HOST_ID = 'mapDiv';
const MAP_LAYER_IDS = ['mapTerrain', 'mapGrid', 'mapSov', 'mapCities'];

const fail = (reason) => ({ ok: false, reason });

/**
 * Where the view's tile grid sits on screen, from measurements the caller took.
 * The grid is a square of `2 × zoom + 1` tiles a side, centred on the view.
 *
 * @param {object} o
 * @param {{x: number, y: number, zoom: number}} o.view the view the markers are for
 * @param {string} o.hash the page's location hash
 * @param {{left, top, right, bottom}} [o.hostRect] the map host's padding box, in
 *   client pixels — what an absolutely placed child is positioned against
 * @param {{left, top, right, bottom, width, height}} [o.layerRect] the grid layer
 * @returns {{ok: true, left, top, size, offsetX, offsetY, centreX, centreY, zoom, span, pitch}
 *         | {ok: false, reason: string}}
 */
export function mapGeometry({ view, hash, hostRect, layerRect }) {
  if (!isWorldMapHash(hash)) return fail('not-on-map');
  const { x, y, zoom } = view ?? {};
  if (!Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(zoom) || zoom < 1) {
    return fail('no-view');
  }
  // Every move writes the view into the hash; a bare #/World/Map has not moved.
  const named = hashView(hash);
  if (named && (named.x !== x || named.y !== y || named.zoom !== zoom)) {
    return fail('view-moved');
  }
  if (!hostRect) return fail('no-host');
  if (!layerRect) return fail('no-layer');
  const { width, height } = layerRect;
  if (width < 100) return fail('too-small');
  if (Math.abs(width - height) > Math.max(1, 0.005 * width)) return fail('not-square');
  if (layerRect.left < hostRect.left - 1 || layerRect.top < hostRect.top - 1
    || layerRect.right > hostRect.right + 1 || layerRect.bottom > hostRect.bottom + 1) {
    return fail('outside-host');
  }
  const span = 2 * zoom + 1;
  return {
    ok: true,
    left: layerRect.left,
    top: layerRect.top,
    size: width,
    offsetX: layerRect.left - hostRect.left,
    offsetY: layerRect.top - hostRect.top,
    centreX: x,
    centreY: y,
    zoom,
    span,
    pitch: width / span,
  };
}

/** The tile under a client point, or null off the grid. */
export function tileAt(geom, clientX, clientY) {
  const col = Math.floor((clientX - geom.left) / geom.pitch);
  const row = Math.floor((clientY - geom.top) / geom.pitch);
  if (col < 0 || row < 0 || col >= geom.span || row >= geom.span) return null;
  return { x: geom.centreX - geom.zoom + col, y: geom.centreY + geom.zoom - row };
}

/**
 * The square reaching `radius` tiles out from x|y, in the overlay canvas's own
 * CSS pixels, whether or not it is in view.
 */
export function squareBox(geom, x, y, radius) {
  return {
    left: (x - radius - geom.centreX + geom.zoom) * geom.pitch,
    top: (geom.centreY + geom.zoom - y - radius) * geom.pitch,
    size: (2 * radius + 1) * geom.pitch,
  };
}

/** A tile's square in the overlay canvas's own CSS pixels, or null out of view. */
export function tileBox(geom, x, y) {
  const col = x - geom.centreX + geom.zoom;
  const row = geom.centreY + geom.zoom - y;
  if (col < 0 || row < 0 || col >= geom.span || row >= geom.span) return null;
  return squareBox(geom, x, y, 0);
}

/**
 * The tiles to mark for a plan, matching the panel's claim grid. Empty tiles and
 * the centre get no mark.
 *
 * @param {object} plan the plan the grid is drawn from
 * @param {{x, y, radius, kept, excluded}} geom the grid's own
 * @returns {{x, y, kind: 'food'|'mil'|'basic'|'kept'|'out', level?: number}[]}
 */
export function planMarks(plan, geom) {
  // Military claims sit on free tiles, so they must be set after them.
  const claims = new Map();
  const claim = (t, kind, level) => claims.set(cellKey(t.dx, t.dy), kind && { kind, level });
  for (const t of plan.free ?? []) claim(t, t.held > 0 ? 'kept' : null, t.held);
  for (const t of plan.tiles ?? []) claim(t, 'food', t.level);
  for (const m of plan.milsov ?? []) claim(m, 'mil', m.sovLevel);
  for (const r of plan.resources ?? []) claim(r, 'basic', r.sovLevel);
  const kept = new Map();
  for (const k of geom.kept ?? []) kept.set(cellKey(k.dx, k.dy), { kind: 'kept', level: k.level });

  const marks = [];
  for (let dy = -geom.radius; dy <= geom.radius; dy++) {
    for (let dx = -geom.radius; dx <= geom.radius; dx++) {
      const key = cellKey(dx, dy);
      const mark = geom.excluded?.has(key) ? { kind: 'out' }
        : claims.has(key) ? claims.get(key) : kept.get(key);
      if (mark) marks.push({ x: geom.x + dx, y: geom.y + dy, ...mark });
    }
  }
  return marks;
}

/** The game's `x|y` tile readout as a tile, or null when it does not read as one. */
export function parseCoords(text) {
  const m = /^\s*(-?\d+)\s*\|\s*(-?\d+)\s*$/.exec(String(text ?? ''));
  return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
}

// --- On the page --------------------------------------------------------------

const CANVAS_ID = 'sov-map-overlay';
// The game's coordinate ruler, the topmost layer.
const RULER_ID = 'mapCoords';
// The game's readout of the tile under the pointer.
const READOUT_ID = 'coords';

const TOP_COUNT = 10;
// A release further than this from its press is a drag, which moves the map.
const CLICK_SLOP = 4;
// Tile size in pixels below which claim levels are not drawn.
const NUMERAL_PITCH = 20;
/** The theme's map colours, read through `colour`, which resolves a token. */
function mapPalette(colour) {
  const claim = (kind) => ({ shade: colour(`--map-${kind}`), text: colour(`--map-${kind}-text`) });
  return {
    pick: colour('--map-pick'),
    ring: colour('--map-ring'),
    disc: colour('--map-disc'),
    text: colour('--map-text'),
    cross: colour('--map-cross'),
    food: claim('food'),
    mil: claim('mil'),
    basic: claim('basic'),
    kept: claim('kept'),
  };
}
const CAPTURE_PASSIVE = { capture: true, passive: true };

// Refusals meaning the map shows another view, not an unknown layout.
const ELSEWHERE = new Set(['not-on-map', 'view-moved']);

const MOVED_TEXT = 'The map has moved; Scan again to number this view.';
const NONE_TEXT = 'None of the top ten is in the map’s current view.';
const PLAN_TEXT = 'On the map: the plan is drawn inside its radius.';
const PLANS_TEXT = 'On the map: each town’s plan is drawn inside its radius, its claims '
  + 'outlined in the town’s colour.';
const PLAN_MOVED_TEXT = 'The map has moved; Optimise again to draw the plan on this view.';
const OFF_TEXT = 'The map markers are off: the game’s map is not laid out the way this '
  + 'version expects. The results below are unaffected.';

/** The padding box, which absolute positioning is measured from. */
function paddingBox(el) {
  const b = el.getBoundingClientRect();
  const left = b.left + el.clientLeft;
  const top = b.top + el.clientTop;
  return { left, top, right: left + el.clientWidth, bottom: top + el.clientHeight };
}

function measureMap(view) {
  const host = document.getElementById(MAP_HOST_ID);
  const layer = host && MAP_LAYER_IDS.map((id) => document.getElementById(id))
    .find((el) => el?.parentElement === host && el.getBoundingClientRect().width > 0);
  return mapGeometry({
    view,
    hash: location.hash,
    hostRect: host ? paddingBox(host) : null,
    layerRect: layer?.getBoundingClientRect(),
  });
}

/**
 * Our canvas fitted over the grid, cleared, with a context in CSS pixels. It is
 * placed just before the ruler, since the layers paint in document order and a
 * z-index would lift it above the ruler too.
 */
function canvasOver(geom) {
  let canvas = document.getElementById(CANVAS_ID);
  if (!canvas) {
    const host = document.getElementById(MAP_HOST_ID);
    canvas = document.createElement('canvas');
    canvas.id = CANVAS_ID;
    const ruler = document.getElementById(RULER_ID);
    if (ruler?.parentElement === host) ruler.before(canvas);
    else host.append(canvas);
  }
  canvas.style.cssText = `position:absolute;left:${geom.offsetX}px;top:${geom.offsetY}px;`
    + `width:${geom.size}px;height:${geom.size}px;pointer-events:none`;
  const ratio = window.devicePixelRatio || 1;
  const backing = Math.floor(geom.size * ratio);
  canvas.width = backing;
  canvas.height = backing;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

function paintOutline(ctx, box, colour) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = colour;
  ctx.strokeRect(box.left + 1, box.top + 1, box.size - 2, box.size - 2);
}

// The disc has a minimum size so its number stays readable at the deepest zoom.
function paintDisc(ctx, box, rank, picked, pal) {
  const d = Math.max(box.size - 2, 14);
  const cx = box.left + box.size / 2;
  const cy = box.top + box.size / 2;
  ctx.beginPath();
  ctx.arc(cx, cy, d / 2, 0, 2 * Math.PI);
  ctx.fillStyle = pal.disc;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = picked ? pal.pick : pal.ring;
  ctx.stroke();
  ctx.fillStyle = pal.text;
  ctx.font = `700 ${d >= 18 ? 11 : 10}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(rank), cx, cy);
}

function paintClaim(ctx, box, colours, numeral, outline, rim) {
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = colours.shade;
  ctx.fillRect(box.left, box.top, box.size, box.size);
  ctx.globalAlpha = 1;
  if (outline) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = outline;
    ctx.strokeRect(box.left + 1.5, box.top + 1.5, box.size - 3, box.size - 3);
  } else {
    ctx.lineWidth = 1;
    ctx.strokeStyle = colours.shade;
    ctx.strokeRect(box.left + 0.5, box.top + 0.5, box.size - 1, box.size - 1);
  }
  if (!numeral) return;
  const cx = box.left + box.size / 2;
  const cy = box.top + box.size / 2;
  ctx.font = '700 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // A dark rim keeps the numeral legible over any terrain.
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3;
  ctx.strokeStyle = rim;
  ctx.strokeText(numeral, cx, cy);
  ctx.fillStyle = colours.text;
  ctx.fillText(numeral, cx, cy);
}

function paintCross(ctx, box, colour) {
  const near = box.size / 4;
  const far = box.size - near;
  ctx.lineWidth = 2;
  ctx.strokeStyle = colour;
  ctx.beginPath();
  ctx.moveTo(box.left + near, box.top + near);
  ctx.lineTo(box.left + far, box.top + far);
  ctx.moveTo(box.left + far, box.top + near);
  ctx.lineTo(box.left + near, box.top + far);
  ctx.stroke();
}

/**
 * The radius as a dashed square in the plan's colour, then the claims, outlined
 * in that colour when `outlined`, and the centre on top.
 */
function paintPlan(ctx, geom, plan, boxOf, outlined, pal, own) {
  const square = squareBox(geom, plan.x, plan.y, plan.radius);
  ctx.setLineDash([4, 3]);
  ctx.lineWidth = 1;
  ctx.strokeStyle = own;
  ctx.strokeRect(square.left + 0.5, square.top + 0.5, square.size - 1, square.size - 1);
  ctx.setLineDash([]);
  const numbered = geom.pitch >= NUMERAL_PITCH;
  for (const mark of plan.marks) {
    const box = boxOf(mark);
    if (!box) continue;
    if (mark.kind === 'out') paintCross(ctx, box, pal.cross);
    else paintClaim(ctx, box, pal[mark.kind], numbered && roman(mark.level), outlined && own, pal.disc);
  }
  const centre = boxOf(plan);
  if (centre) paintOutline(ctx, centre, own);
}

/**
 * @param {object} o
 * @param {() => ({x, y, zoom}|null)} o.getView the view on screen now
 * @param {(x: number, y: number) => void} o.onPickSite a click on the map landed
 *   on tile x|y while Site Search is open
 * @param {(x: number, y: number) => void} o.onPickCentre the armed pick landed on
 *   tile x|y
 * @param {(armed: boolean) => void} o.onPicking a pick was armed or disarmed
 * @param {(pane: string, text: string, tooltip?: string) => void} o.onNote what
 *   a pane's map line should say; '' clears it
 * @param {(view: object, onLoaded: () => void) => (() => void)|null}
 *   o.whenViewLoaded call `onLoaded` once the client has loaded `view`;
 *   returns what stops the wait, or null where it cannot wait
 * @param {(token: string) => string} o.themeColour a theme token's colour, such as
 *   '--map-pick'
 */
export function createOverlay({
  getView, onPickSite, onPickCentre, onPicking, onNote, whenViewLoaded, themeColour,
}) {
  let top = [];          // the last Scan's first ten, until the map is left
  let selected = null;   // the result selected in the panel, until the map is left
  let moved = false;     // the top ten were dropped because the map was left
  let marked = false;    // Site Search has a marker in view
  let plans = [];        // the optimiser's plans, each {x, y, radius, colour, marks}
  let picking = false;   // the next click on the map names a tile to plan
  let pane = 'scan';     // the pane open in the panel; null while it is folded
  let press = null;      // a primary press on the map, until its release
  let stopWaiting = null; // stops waiting for the client to load the hash's view
  let enabled = true;    // the setting is on; off, marks are kept but not drawn

  function note(...args) {
    if (enabled) onNote(...args);
  }

  function unpaint() {
    document.getElementById(CANVAS_ID)?.remove();
  }

  function stopWait() {
    stopWaiting?.();
    stopWaiting = null;
  }

  /** Attach or detach the map listeners to match what is kept, drawn or armed. */
  function listen() {
    const set = (target, type, fn, on, options) => {
      if (on) target.addEventListener(type, fn, options);
      else target.removeEventListener(type, fn, options);
    };
    const clicks = (pane === 'scan' && marked) || picking;
    set(window, 'hashchange', onMove, top.length || selected || plans.length || picking);
    set(document, 'pointerdown', onPress, clicks, CAPTURE_PASSIVE);
    set(document, 'pointerup', onRelease, clicks, CAPTURE_PASSIVE);
    if (!clicks) press = null;
  }

  function dropTop() {
    top = [];
    selected = null;
    moved = false;
    marked = false;
  }

  function setPicking(next) {
    if (next === picking) return;
    picking = next;
    listen();
    onPicking(next);
  }

  function forget() {
    dropTop();
    plans = [];
    stopWait();
    unpaint();
    setPicking(false);
    listen();
  }

  function leave() {
    const hadTop = top.length || selected;
    const hadPlan = plans.length;
    forget();
    if (hadTop) {
      moved = true;
      note('scan', MOVED_TEXT);
    }
    if (hadPlan) note('focus', PLAN_MOVED_TEXT);
  }

  function refuse(reason) {
    forget();
    note('scan', OFF_TEXT, reason);
    note('focus', OFF_TEXT, reason);
  }

  function noteTop(numbered, outlined) {
    if (selected && !outlined) {
      note('scan', `${selected.x}|${selected.y} is not in the map’s current view.`);
    } else if (numbered) {
      note('scan', `On the map: the top ten are numbered — ${numbered} ${
        numbered === 1 ? 'is' : 'are'} in view. Click a numbered tile to open its row.`);
    } else {
      note('scan', top.length ? NONE_TEXT : moved ? MOVED_TEXT : '');
    }
  }

  /**
   * Redraw the open pane's marks on the view on screen. The other pane's are
   * measured too, for its map line, but not painted.
   */
  function draw() {
    stopWait();
    if (!enabled) {
      unpaint();
      marked = false;
      listen();
      return;
    }
    const geom = measureMap(getView());
    // The hash names a view the client is still loading.
    if (geom.reason === 'view-moved') {
      unpaint();
      marked = false;
      stopWaiting = whenViewLoaded(hashView(location.hash), draw);
      if (stopWaiting) listen();
      else leave();
      return;
    }
    if (!geom.ok && !ELSEWHERE.has(geom.reason)) {
      refuse(geom.reason);
      return;
    }
    const boxOf = (t) => (geom.ok ? tileBox(geom, t.x, t.y) : null);

    const discs = top.map((r, i) => ({ r, rank: i + 1, box: boxOf(r) })).filter((d) => d.box);
    const outline = selected && boxOf(selected);
    marked = !!(discs.length || outline);

    const planned = plans.some((p) => boxOf(p) || p.marks.some(boxOf));
    if (plans.length) {
      const away = plans.length === 1 ? `${plans[0].x}|${plans[0].y} is not`
        : 'None of the towns is';
      note('focus', planned ? (plans.length === 1 ? PLAN_TEXT : PLANS_TEXT)
        : `${away} in the map’s current view.`);
    }

    if (pane === 'scan' ? marked : pane === 'focus' && planned) {
      const ctx = canvasOver(geom);
      const pal = mapPalette(themeColour);
      if (pane === 'focus') {
        // One plan needs no telling apart.
        for (const p of plans) paintPlan(ctx, geom, p, boxOf, plans.length > 1, pal, themeColour(p.colour));
      } else {
        if (outline) paintOutline(ctx, outline, pal.pick);
        // Worst first, so where two overlap the better one is on top.
        for (const d of [...discs].reverse()) {
          paintDisc(ctx, d.box, d.rank, d.r.x === selected?.x && d.r.y === selected?.y, pal);
        }
      }
    } else {
      unpaint();
    }
    listen();
    noteTop(discs.length, !!outline);
  }

  function onMove() {
    setPicking(false);
    if (isWorldMapHash(location.hash)) draw();
    else leave();
  }

  function onPress(e) {
    const onMap = e.isPrimary && e.button === 0
      && e.target instanceof Element && e.target.closest(`#${MAP_HOST_ID}`);
    press = onMap ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
  }

  function onRelease(e) {
    if (!press || e.pointerId !== press.id) return;
    const far = Math.hypot(e.clientX - press.x, e.clientY - press.y) > CLICK_SLOP;
    press = null;
    if (far) return;
    const geom = measureMap(getView());
    if (!geom.ok) {
      if (!ELSEWHERE.has(geom.reason)) refuse(geom.reason);
      return;
    }
    const tile = tileAt(geom, e.clientX, e.clientY);
    if (!tile) return;
    // The game's own readout of the tile under the pointer checks our geometry.
    const readout = parseCoords(document.getElementById(READOUT_ID)?.textContent);
    if (readout && (readout.x !== tile.x || readout.y !== tile.y)) {
      refuse('coords-mismatch');
      return;
    }
    if (picking) {
      setPicking(false);
      onPickCentre(tile.x, tile.y);
    } else {
      onPickSite(tile.x, tile.y);
    }
  }

  function clearTop() {
    dropTop();
    if (pane === 'scan') unpaint();
    listen();
    note('scan', '');
  }

  return {
    /** Number the first ten results. */
    showTop(results) {
      if (!results.length) {
        clearTop();
        return;
      }
      top = results.slice(0, TOP_COUNT);
      selected = null;
      moved = false;
      draw();
    },
    outline(result) {
      selected = result;
      draw();
    },
    /**
     * Draw the optimiser's plans, each `{ plan, geom, colour, moved }` with
     * `colour` a theme token and `moved` the tiles to dot; null removes them.
     */
    showPlans(next) {
      if (next?.length) {
        plans = next.map(({ plan, geom, colour }) => ({
          x: geom.x, y: geom.y, radius: geom.radius, colour, marks: planMarks(plan, geom),
        }));
        draw();
        return;
      }
      plans = [];
      if (pane === 'focus') unpaint();
      listen();
      note('focus', '');
    },
    togglePick() {
      setPicking(!picking);
    },
    /** Show the open pane's marks; null shows none. Disarms a pick. */
    setPane(next) {
      pane = next;
      setPicking(false);
      if (top.length || selected || plans.length) draw();
    },
    clearTop,
    /** Follow the setting. Off hides the marks and disarms a pick; on shows them again. */
    setEnabled(on) {
      if (on === enabled) return;
      if (!on) {
        onNote('scan', '');
        onNote('focus', '');
        setPicking(false);
      }
      enabled = on;
      if (!on || top.length || selected || plans.length) draw();
    },
  };
}
