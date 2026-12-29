// The scan's two gatekeepers: which tiles can carry a claim, and which tiles can
// carry a city. Both turn on relation, which is the part easy to state backwards
// — sovereignty is never shared, but settling distance is a courtesy that
// friendly towns are owed less of.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  tileKey, indexPayload, isClaimable, isCandidateSite, meetsSurroundings, terrainId,
  extractTowns, onScreen,
} from '../src/payload.js';
import { DEFAULT_SETTINGS, WORLD_MAX_X } from '../src/constants.js';

/** Plain claimable, settleable ground, as the live payload sends it. */
const LAND = { sov: 1, hos: 1, b: 5, l: 2, rs: '5|5|5|5|5', i: 1 };

const claimAt = (key, rd) => indexPayload({ data: {}, t: {}, s: { [key]: { rd, sl: 3, ss: 0 } } });

const EMPTY = indexPayload({ data: {}, t: {}, s: {} });

/** One town of the given relation, at absolute x|y, as extractTowns reports it. */
const townsAt = (rd, x, y) => extractTowns({
  t: { [tileKey(y, x)]: { t: { TownName: 'Labore Keep', X: String(x), Y: String(y) }, rd } },
});

// --- claimability -----------------------------------------------------------

test('nobody else’s claim is claimable, and no setting makes it one', () => {
  const key = tileKey(101, 102);
  // Every relation the blocks are known to write, plus a stranger, who carries
  // none at all. The one option there is runs on, so nothing here is failing for
  // want of being asked.
  for (const rd of ['Alliance', 'Confed ', 'Enemy', undefined]) {
    const settings = { ...DEFAULT_SETTINGS, ownClaimsAvailable: true };
    assert.equal(isClaimable(LAND, key, claimAt(key, rd), settings), false, `rd ${String(rd)}`);
  }
});

test('your own claim is offered back only when you ask for it', () => {
  const key = tileKey(101, 102);
  const idx = claimAt(key, 'Yours');
  const on = { ...DEFAULT_SETTINGS, ownClaimsAvailable: true };
  const off = { ...DEFAULT_SETTINGS, ownClaimsAvailable: false };
  assert.equal(isClaimable(LAND, key, idx, off), false);
  assert.equal(isClaimable(LAND, key, idx, on), true);
});

test('an unclaimed tile is claimable, and eligibility is still required', () => {
  const key = tileKey(101, 102);
  assert.equal(isClaimable(LAND, key, EMPTY, DEFAULT_SETTINGS), true);
  assert.equal(isClaimable({ ...LAND, sov: undefined }, key, EMPTY, DEFAULT_SETTINGS), false);
  assert.equal(isClaimable({ ...LAND, imp: 1 }, key, EMPTY, DEFAULT_SETTINGS), false);
  assert.equal(isClaimable({ ...LAND, brg: 1 }, key, EMPTY, DEFAULT_SETTINGS), false);
});

// --- settling distance ------------------------------------------------------

const SITE = tileKey(100, 100);

test('an alliance town is held at its own distance, not a stranger’s', () => {
  const settings = { ...DEFAULT_SETTINGS, dOther: 10, dAlliance: 3 };
  // Five squares east: inside the convention, outside what an ally asks.
  assert.deepEqual(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt('Alliance', 105, 100)),
    { ok: true },
  );
  assert.equal(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt(undefined, 105, 100)).reason,
    'too-close-other',
  );
});

test('the alliance distance is its own knob, not your own cities’', () => {
  const settings = { ...DEFAULT_SETTINGS, dOwn: 3, dAlliance: 6 };
  assert.equal(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt('Alliance', 105, 100)).reason,
    'too-close-alliance',
  );
});

test('a confederate is a stranger for settling distance', () => {
  // The block writes the relation with a trailing space, which must not be
  // tidied into alliance treatment.
  const settings = { ...DEFAULT_SETTINGS, dOther: 10, dAlliance: 3 };
  assert.equal(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt('Confed ', 105, 100)).reason,
    'too-close-other',
  );
});

test('your own cities keep their own, closer, distance', () => {
  const settings = { ...DEFAULT_SETTINGS, dOwn: 3, dOther: 10 };
  assert.deepEqual(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt('Yours', 104, 100)),
    { ok: true },
  );
  assert.equal(
    isCandidateSite(LAND, SITE, EMPTY, settings, townsAt('Yours', 102, 100)).reason,
    'too-close-own',
  );
});

test('a claimed or occupied tile is no site, whoever holds it', () => {
  assert.equal(
    isCandidateSite(LAND, SITE, claimAt(SITE, 'Yours'), DEFAULT_SETTINGS, []).reason,
    'already-claimed',
  );
  const idx = indexPayload({ data: {}, s: {}, t: { [SITE]: { rd: 'Alliance' } } });
  assert.equal(isCandidateSite(LAND, SITE, idx, DEFAULT_SETTINGS, []).reason, 'town-tile');
});

test('a site must stand on a ticked terrain, and none ticked allows any', () => {
  const hill = { ...LAND, i: 8 };   // Exposed Clay, a Small Hill
  const on = (...siteTerrains) => ({ ...DEFAULT_SETTINGS, siteTerrains });
  assert.deepEqual(isCandidateSite(hill, SITE, EMPTY, on(), []), { ok: true });
  assert.deepEqual(isCandidateSite(hill, SITE, EMPTY, on('Plains', 'Small Hill'), []), { ok: true });
  assert.equal(isCandidateSite(hill, SITE, EMPTY, on('Large Hill'), []).reason, 'terrain');
});

test('a site must have the plots it is asked to match', () => {
  const site = (rs, plotMatch) =>
    isCandidateSite({ ...LAND, rs }, SITE, EMPTY, { ...DEFAULT_SETTINGS, plotMatch }, []);
  // The default allocation is 5|5|5|3|7.
  assert.deepEqual(site('5|5|5|5|5', 'none'), { ok: true });
  assert.deepEqual(site('5|5|5|3|7', 'all'), { ok: true });
  assert.equal(site('5|5|3|5|7', 'all').reason, 'plots');
  assert.deepEqual(site('5|5|3|5|7', 'food'), { ok: true });
  assert.equal(site('5|5|5|2|8', 'food').reason, 'plots', 'more food is not a match');
});

// As the live payload sends them: claimable and unflagged, though the server's
// data marks both impassable.
test('a lake or loch is no site', () => {
  for (const i of [18, 19]) {
    const lake = { b: 5, l: 1, rs: '0|0|0|0|6', i, sov: 1, hos: 1 };
    const site = isCandidateSite(lake, SITE, EMPTY, DEFAULT_SETTINGS, []);
    assert.equal(site.reason, 'not-settleable', `i:${i}`);
    assert.equal(isClaimable(lake, SITE, EMPTY, DEFAULT_SETTINGS), true, `i:${i} claimable`);
  }
});

// Icefield and Playa carry the same flags as a settleable Nunatak.
test('a tile with no food is no site, whatever else it has', () => {
  const tile = (i, rs) => ({ b: 0, l: 1, i, rs, sov: 1, hos: 1 });
  for (const t of [tile(73, '0|0|0|0|0'), tile(95, '0|3|3|3|0')]) {
    assert.equal(isCandidateSite(t, SITE, EMPTY, DEFAULT_SETTINGS, []).reason, 'not-settleable', `i:${t.i}`);
  }
  assert.deepEqual(isCandidateSite(tile(71, '0|1|3|7|1'), SITE, EMPTY, DEFAULT_SETTINGS, []), { ok: true });
});

// Tarn and Ice Holes, flagged as the live payload flags a lake.
test('a tile with nothing but food is no site', () => {
  for (const i of [76, 82]) {
    const t = { b: 5, l: 1, i, rs: '0|0|0|0|7', sov: 1, hos: 1 };
    assert.equal(isCandidateSite(t, SITE, EMPTY, DEFAULT_SETTINGS, []).reason, 'not-settleable', `i:${i}`);
  }
});

const RIVER_BANK = { b: 20, l: 0, rs: '0|0|0|0|8', i: 59, sov: 1, hos: 1 };
const RIVER = { b: 20, l: 0, rs: '0|0|0|0|0', i: 59 };

test('a river bank comes as Fresh Water, and its food gives it away', () => {
  assert.equal(terrainId(RIVER_BANK), 172);
  assert.equal(terrainId(RIVER), 59);
  assert.equal(terrainId(LAND), 1);
});

/** A site at x|y with its eight surrounding tiles on terrain `i`, bar `others`. */
function ringed(x, y, i, others = {}) {
  const data = {};
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const key = tileKey(y + dy, x + dx);
      data[key] = { ...LAND, i: others[key] ?? i };
    }
  }
  return { data };
}

test('enough of the surrounding tiles must be on a ticked terrain', () => {
  const around = (surroundTerrains, surroundMin) =>
    ({ ...DEFAULT_SETTINGS, surroundTerrains, surroundMin });
  // A river bank is Plains; the river itself and the Ocean are not.
  const payload = ringed(100, 100, 1, { [tileKey(99, 99)]: 62, [tileKey(99, 100)]: 8 });
  payload.data[tileKey(101, 101)] = RIVER;
  payload.data[tileKey(101, 99)] = RIVER_BANK;
  assert.equal(meetsSurroundings(payload, SITE, around([], 8)), true, 'none ticked allows any');
  assert.equal(meetsSurroundings(payload, SITE, around(['Plains'], 5)), true);
  assert.equal(meetsSurroundings(payload, SITE, around(['Plains'], 6)), false);
  assert.equal(meetsSurroundings(payload, SITE, around(['Plains', 'Small Hill'], 6)), true);
  assert.equal(meetsSurroundings(payload, SITE, around(['Plains'], 0)), true);
});

test('tiles past the edge of the world are not on any terrain', () => {
  const key = tileKey(0, WORLD_MAX_X);
  const payload = ringed(WORLD_MAX_X, 0, 1);
  for (const dy of [-1, 0, 1]) delete payload.data[tileKey(dy, WORLD_MAX_X + 1)];
  const settings = { ...DEFAULT_SETTINGS, surroundTerrains: ['Plains'] };
  assert.equal(meetsSurroundings(payload, key, { ...settings, surroundMin: 5 }), true);
  assert.equal(meetsSurroundings(payload, key, { ...settings, surroundMin: 6 }), false);
});

// --- the view on screen -----------------------------------------------------

/**
 * A view centred on 100|200 at zoom 2, with `data` holding the square on screen
 * and one tile past each edge.
 */
function viewWithBorder() {
  const data = {};
  for (let y = 197; y <= 203; y++) {
    for (let x = 97; x <= 103; x++) data[tileKey(y, x)] = { ...LAND };
  }
  return {
    x: 100, y: 200, zoom: 2, data,
    t: { [tileKey(210, 100)]: { rd: 'Enemy' } },
    s: { [tileKey(200, 90)]: { rd: 'Enemy', sl: 1, ss: 0 } },
  };
}

test('the whole square on screen is kept, edge to edge', () => {
  const kept = onScreen(viewWithBorder()).data;
  for (let y = 198; y <= 202; y++) {
    for (let x = 98; x <= 102; x++) assert.ok(kept[tileKey(y, x)], `${x}|${y}`);
  }
  assert.equal(Object.keys(kept).length, 25);
});

test('a tile one past any edge is dropped', () => {
  const kept = onScreen(viewWithBorder()).data;
  for (const [x, y] of [[97, 200], [103, 200], [100, 197], [100, 203]]) {
    assert.equal(kept[tileKey(y, x)], undefined, `${x}|${y}`);
  }
});

test('towns and claims off screen are kept, so they still rule sites out', () => {
  const view = viewWithBorder();
  const cut = onScreen(view);
  assert.equal(cut.t, view.t);
  assert.equal(cut.s, view.s);
});

test('no view without a whole-number centre and zoom', () => {
  for (const field of ['x', 'y', 'zoom']) {
    const missing = viewWithBorder();
    delete missing[field];
    assert.equal(onScreen(missing), null, `${field} missing`);
    assert.equal(onScreen({ ...viewWithBorder(), [field]: 2.5 }), null, `${field} fractional`);
    assert.equal(onScreen({ ...viewWithBorder(), [field]: '2' }), null, `${field} a string`);
  }
  assert.equal(onScreen(null), null);
});

test('only what the planners read is passed on, so it can always be copied to a worker', () => {
  const cut = onScreen({ ...viewWithBorder(), onMove: () => {} });
  assert.deepEqual(Object.keys(cut).sort(), ['data', 's', 't', 'x', 'y', 'zoom']);
  structuredClone(cut);
});

test('the payload it is given is left as it was', () => {
  const view = viewWithBorder();
  const before = JSON.stringify(view);
  onScreen(view);
  assert.equal(JSON.stringify(view), before);
});
