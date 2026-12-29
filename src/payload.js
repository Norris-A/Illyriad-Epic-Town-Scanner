// Reading the map payload. Tiles are classified by their flags, `rs` and `i`
// (through terrainId), never by the `t` sprite name.

import {
  descriptorFor, IMPASSABLE_TERRAIN, PLOT_KEYS, SOV_STRUCTURES, TERRAIN_NAMES,
  WORLD_MIN_X, WORLD_MAX_X, WORLD_MIN_Y, WORLD_MAX_Y,
} from './constants.js';

/** Tile keys are "y|x" — y first. Town strings in `t` are "x|y". Don't mix them up. */
export function tileKey(y, x) {
  return `${y}|${x}`;
}

export function parseKey(key) {
  const [y, x] = key.split('|').map(Number);
  return { x, y };
}

/**
 * The payload cut to the tiles on screen: `zoom` tiles either side of its
 * centre. Null when it does not say where the screen is. Only `data` is cut:
 * towns and claims just off screen still rule out sites on it. Holds only what the
 * planners read, since it is copied to a worker, which fails on a function.
 */
export function onScreen(payload) {
  const { x, y, zoom } = payload ?? {};
  if (!Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(zoom)) return null;
  const data = {};
  for (const [key, tile] of Object.entries(payload.data ?? {})) {
    const t = parseKey(key);
    if (Math.abs(t.x - x) <= zoom && Math.abs(t.y - y) <= zoom) data[key] = tile;
  }
  return { x, y, zoom, data, s: payload.s, t: payload.t };
}

/** rs is "wood|clay|iron|stone|food". Food is index 4. */
export function parseRs(tile) {
  if (!tile || typeof tile.rs !== 'string') return null;
  const parts = tile.rs.split('|').map(Number);
  if (parts.length !== 5 || parts.some(Number.isNaN)) return null;
  return { wood: parts[0], clay: parts[1], iron: parts[2], stone: parts[3], food: parts[4] };
}

function foodOf(tile) {
  const rs = parseRs(tile);
  return rs ? rs.food : 0;
}

/** The plots an `rs` has besides food. */
function basicPlots(rs) {
  return rs.wood + rs.clay + rs.iron + rs.stone;
}

const FRESH_WATER = 59;
const BANKSIDE = 172;

/**
 * A tile's terrain `i`. The payload sends river banks as Fresh Water when they
 * are Bankside, and real Fresh Water never has food, so a Fresh Water tile with
 * food is read as Bankside.
 */
export function terrainId(tile) {
  return tile?.i === FRESH_WATER && foodOf(tile) > 0 ? BANKSIDE : tile?.i;
}

/** Water is a biome group of its own; every other value of `b` is land. */
const WATER_BIOME = 20;

/**
 * Water, from the biome. Zero basic resources does not mean water — Barren
 * Wastes, Marsh and Bog rate the same — so that test is only a fallback for a
 * tile with no biome.
 */
export function isWaterTile(tile) {
  if (Number.isFinite(tile?.b)) return tile.b === WATER_BIOME;
  const rs = parseRs(tile);
  return !!rs && basicPlots(rs) === 0;
}

/**
 * Index the claim and town blocks by "y|x". They can reference tiles outside
 * `data`, so presence in one block says nothing about another.
 */
export function indexPayload(payload) {
  const claims = new Map();  // "y|x" -> claim record from `s`
  const towns = new Map();   // "y|x" -> town record from `t`

  for (const [key, claim] of Object.entries(payload.s ?? {})) {
    claims.set(key, claim);
  }

  for (const [key, town] of Object.entries(payload.t ?? {})) {
    towns.set(key, town);
  }

  return { claims, towns };
}

/** A claim's sovereignty level, its `sl`; null if unreadable. Its `ss` is the building's. */
export function claimLevel(claim) {
  const n = Number(claim?.sl);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
}

/**
 * The name and id a town answers to, for matching a claim's `t` field, which
 * usually holds the name.
 */
export function townIdentity(town) {
  const rec = townRecord(town);
  return rec ? [rec.TownName, rec.TownId].map((v) => String(v ?? '').trim()).filter(Boolean) : [];
}

/** The name of the player who owns a town, blank when its record does not say. */
function townPlayer(town) {
  return String(townRecord(town)?.Player ?? '').trim();
}

/**
 * Whether a claim is held by `town`, a `t` block entry: the claim must name both
 * the town's player and the town itself, since town names are not unique across
 * players. A claim missing either is attributed to none.
 */
export function isTownsClaim(claim, town) {
  if (!claim || !town) return false;
  const player = townPlayer(town);
  if (!player || String(claim.pn ?? '').trim() !== player) return false;
  const own = townIdentity(town);
  const names = claim.t && typeof claim.t === 'object'
    ? townIdentity(claim.t)
    : [String(claim.t ?? '').trim()].filter(Boolean);
  return names.some((n) => own.includes(n));
}

export function isClaimable(tile, key, idx, settings) {
  if (!tile || tile.sov !== 1) return false;
  if (tile.imp || tile.brg) return false;

  const claim = idx.claims.get(key);
  if (claim) {
    // sov:1 means eligible, not free. Sovereignty is never shared, so the only
    // claims that can be used are the planning town's, whoever owns it, and any
    // of yours when ownClaimsAvailable says you would give them up.
    return isTownsClaim(claim, settings?.homeTown)
      || (claim.rd === 'Yours' && !!settings.ownClaimsAvailable);
  }
  return true;
}

const STRUCTURE_KEY_BY_NAME = new Map(SOV_STRUCTURES.map((s) => [s.name, s.key]));

/**
 * The claim the planning town already holds and keeps on a tile: its
 * sovereignty level, which the plan pays for only above, and the structure
 * standing on it with that building's level. Level zero when there is none or
 * it does not read; structure null when no known building stands there.
 */
function heldClaim(key, idx, settings) {
  const claim = idx.claims.get(key);
  if (!isTownsClaim(claim, settings?.preserveTown)) return { level: 0, structure: null, building: 0 };
  const level = claimLevel(claim) ?? 0;
  const building = Number(claim.ss);
  return {
    level,
    structure: level > 0 ? (STRUCTURE_KEY_BY_NAME.get(claim.b) ?? null) : null,
    // An unreadable building level is taken to match the claim's.
    building: Number.isInteger(building) && building >= 1 && building <= 5 ? building : level,
  };
}

/**
 * Can a city sit on this tile? `set` decides where present; the live payload
 * omits it, so otherwise the tile must not be impassable, dead water, an NPC
 * lair or water, and must have both food and some other plot: the game refuses
 * a tile without either, whatever its flags. `hos` is also set on water and
 * lairs, so it cannot decide alone.
 */
export function isSettleable(tile) {
  if (!tile) return false;
  if (tile.set !== undefined) return tile.set === 1;
  if (tile.imp || tile.brg || tile.npc || IMPASSABLE_TERRAIN.has(tile.i)) return false;
  const rs = parseRs(tile);
  if (isWaterTile(tile) || !rs?.food || !basicPlots(rs)) return false;
  return tile.sov === 1 && tile.hos === 1;
}

/** Whether a tile's own plots match the allocation as far as `plotMatch` asks. */
function matchesPlots(tile, { plotMatch, plots }) {
  if (plotMatch === 'none') return true;
  const rs = parseRs(tile);
  const keys = plotMatch === 'food' ? ['food'] : PLOT_KEYS;
  return !!rs && keys.every((p) => rs[p] === plots[p]);
}

export function isCandidateSite(tile, key, idx, settings, towns) {
  if (!isSettleable(tile)) return { ok: false, reason: 'not-settleable' };
  const terrains = settings.siteTerrains ?? [];
  if (terrains.length && !terrains.includes(TERRAIN_NAMES[terrainId(tile)]?.[1])) {
    return { ok: false, reason: 'terrain' };
  }
  if (!matchesPlots(tile, settings)) return { ok: false, reason: 'plots' };
  if (idx.claims.has(key)) return { ok: false, reason: 'already-claimed' };
  if (idx.towns.has(key)) return { ok: false, reason: 'town-tile' };

  const { x, y } = parseKey(key);
  for (const t of towns) {
    const d = Math.sqrt((t.x - x) ** 2 + (t.y - y) ** 2);
    if (t.own) {
      if (d < settings.dOwn) return { ok: false, reason: 'too-close-own' };
    } else if (t.ally) {
      if (d < settings.dAlliance) return { ok: false, reason: 'too-close-alliance' };
    } else if (d < settings.dOther) {
      return { ok: false, reason: 'too-close-other' };
    }
  }
  return { ok: true };
}

/**
 * Whether at least surroundMin of the eight tiles around a site are on one of
 * surroundTerrains. A tile the payload lacks, including one past the world's
 * edge, does not match.
 */
export function meetsSurroundings(payload, key, settings) {
  const terrains = settings.surroundTerrains ?? [];
  if (!terrains.length) return true;
  const { x, y } = parseKey(key);
  let matched = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const tile = payload.data[tileKey(y + dy, x + dx)];
      if (terrains.includes(TERRAIN_NAMES[terrainId(tile)]?.[1])) matched += 1;
    }
  }
  return matched >= settings.surroundMin;
}

/**
 * The town record on an entry: an object with TownName and a numeric X and Y,
 * found by those keys since the property holding it is undocumented.
 */
export function townRecord(town) {
  if (!town || typeof town !== 'object') return null;
  const isRecord = (o) => !!o && typeof o === 'object'
    && typeof o.TownName === 'string'
    && o.X !== '' && Number.isFinite(Number(o.X))
    && o.Y !== '' && Number.isFinite(Number(o.Y));
  if (isRecord(town)) return town;
  for (const v of Object.values(town)) if (isRecord(v)) return v;
  return null;
}

/**
 * Town names and positions from the `t` block's records. Position falls back to
 * the key, and the name to blank.
 */
export function extractTowns(payload) {
  const out = [];
  for (const [key, town] of Object.entries(payload.t ?? {})) {
    const rec = townRecord(town);
    out.push({
      ...(rec ? { x: Number(rec.X), y: Number(rec.Y) } : parseKey(key)),
      name: rec?.TownName ?? '',
      own: town && town.rd === 'Yours',
      // Confederates ("Confed ") are kept at a stranger's distance.
      ally: town && town.rd === 'Alliance',
      rd: town && town.rd,
      key,
    });
  }
  return out;
}

/** Whether a tile exists at all, as opposed to lying past an edge of the map. */
export function inWorld(x, y) {
  return x >= WORLD_MIN_X && x <= WORLD_MAX_X && y >= WORLD_MIN_Y && y <= WORLD_MAX_Y;
}

/** A tile as the planners take it, `dx`,`dy` from the town. `tile` is undefined off screen. */
export function neighbourOf(tile, { key, dx, dy }, idx, settings) {
  const { level: held, structure: heldStructure, building: heldBuilding } = heldClaim(
    key, idx, settings,
  );
  return {
    dx,
    dy,
    food: foodOf(tile),
    rs: parseRs(tile),
    key,
    i: terrainId(tile),
    water: isWaterTile(tile),
    // Costs downstream are for the levels above this.
    held,
    heldStructure,
    heldBuilding,
    // A claim stands here that the plan does not keep and prices as bare
    // ground.
    relaid: held === 0 && idx.claims.has(key),
    descriptor: descriptorFor(terrainId(tile)),
  };
}

/**
 * The R_claim neighbourhood. Unclaimable tiles are dropped; tiles the payload
 * lacks are listed in `missing`, which makes the site unscorable. Tiles past
 * the world's edge are neither, and are not counted in `ring`.
 *
 * @returns {{neighbours: object[], missing: string[], ring: number}} missing
 *   holds the keys the payload had no tile for, in scan order.
 */
export function collectNeighbourhood(payload, key, rClaim, idx, settings) {
  const { x, y } = parseKey(key);
  const neighbours = [];
  const missing = [];
  let ring = 0;
  for (let dy = -rClaim; dy <= rClaim; dy++) {
    for (let dx = -rClaim; dx <= rClaim; dx++) {
      if (dx === 0 && dy === 0) continue;
      if (!inWorld(x + dx, y + dy)) continue;
      ring += 1;
      const nKey = tileKey(y + dy, x + dx);
      const tile = payload.data[nKey];
      if (!tile) {
        missing.push(nKey);
        continue;
      }
      if (!isClaimable(tile, nKey, idx, settings)) continue;
      neighbours.push(neighbourOf(tile, { key: nKey, dx, dy }, idx, settings));
    }
  }
  return { neighbours, missing, ring };
}

/** The site's claimable neighbours, or null if any tile in the radius is off screen. */
export function neighbourhood(payload, key, rClaim, idx, settings) {
  const { neighbours, missing } = collectNeighbourhood(payload, key, rClaim, idx, settings);
  return missing.length ? null : neighbours;
}
