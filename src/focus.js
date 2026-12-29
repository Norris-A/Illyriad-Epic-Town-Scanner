// The Optimal Sovereignty planner: one named tile through the scan's engine.
// It resolves the allocation, radius and neighbourhood, then hands them to
// prepareSite. isCandidateSite is not called: a tile the scan would exclude can
// still be planned here.

import { DEFAULT_SETTINGS, MINIMUM_KEYS, PLOT_KEYS, PLOT_TOTAL } from './constants.js';
import {
  indexPayload, tileKey, parseKey, parseRs, collectNeighbourhood, neighbourOf, isSettleable,
  claimLevel, townIdentity, isTownsClaim, extractTowns,
} from './payload.js';
import {
  prepareSite, claimUpkeep, chanceryFactor, distance, resourceMinimum,
} from './scoring.js';
import { bestPlanAt, scoreTown } from './resource-claims.js';

export const DEFAULT_FOCUS = {
  x: null,
  y: null,
  radius: null,          // null follows R_claim from the city configuration
  useConfiguredPlots: true,
  preserveSovereignty: false,
  claimResources: true,
};

function toInt(raw, { min = -Infinity, max = Infinity, fallback = null } = {}) {
  const n = Number(String(raw ?? '').trim());
  if (String(raw ?? '').trim() === '' || !Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

/**
 * Read the form's inputs. Only the coordinates can fail; a blank radius stays
 * null and follows R_claim.
 *
 * @param {object} raw as typed
 * @returns {{focus: object, errors: string[]}}
 */
export function parseFocus(raw) {
  const errors = [];
  const x = toInt(raw?.x);
  const y = toInt(raw?.y);
  if (x === null || y === null) errors.push('Enter the tile coordinates as x and y.');
  return {
    focus: {
      x,
      y,
      radius: toInt(raw?.radius, { min: 1, max: 6, fallback: null }),
      useConfiguredPlots: !!raw?.useConfiguredPlots,
      preserveSovereignty: !!raw?.preserveSovereignty,
      claimResources: !!raw?.claimResources,
    },
    errors,
  };
}

/** Resolve a blank radius against R_claim. */
export function focusRadius(focus, settings) {
  return focus?.radius ?? Math.round(settings?.rClaim ?? DEFAULT_SETTINGS.rClaim);
}

/**
 * `rs` as a plot allocation, or null when it does not total PLOT_TOTAL, as on
 * water and other unsettleable terrain.
 */
function plotsFromRs(rs) {
  if (!rs) return null;
  const plots = {};
  let total = 0;
  for (const key of PLOT_KEYS) {
    const v = rs[key];
    if (!Number.isFinite(v) || v < 0) return null;
    plots[key] = Math.round(v);
    total += plots[key];
  }
  return total === PLOT_TOTAL ? plots : null;
}

/** Which allocation to plan on, with a note for the user saying which. */
function resolvePlots(focus, settings, rs) {
  const configured = settings.plots;
  if (focus.useConfiguredPlots) {
    return {
      plots: configured,
      source: 'config',
      note: 'Planned on City Configuration’s plot allocation, not this tile’s ratings.',
    };
  }
  const own = plotsFromRs(rs);
  if (own) {
    return {
      plots: own,
      source: 'tile',
      note: `Planned on this tile’s own ratings — ${PLOT_KEYS.map((p) => own[p]).join('|')}.`,
    };
  }
  return {
    plots: configured,
    source: 'fallback',
    note: rs
      ? `This tile’s ratings do not total ${PLOT_TOTAL} plots, so the City Configuration `
        + 'allocation was used instead.'
      : 'The payload carries no resource ratings for this tile, so the City Configuration '
        + 'allocation was used instead.',
  };
}

/**
 * The claims `town`, a `t` block entry, already holds, and their hourly cost. A
 * plan that builds on one is charged only the levels it adds. Those `beyond` the
 * radius cost the town as much as any. `unknownLevel` and `otherTown` count only
 * inside it, the latter claims held by another town of yours, which this one
 * cannot use.
 *
 * @returns {{claims: object[], rp: number, unknownLevel: number,
 *   otherTown: number}} `rp` is the hourly research the kept claims already spend
 */
export function keptClaims({ centre, radius, idx, chancery, town }) {
  const claims = [];
  let rp = 0;
  let unknownLevel = 0;
  let otherTown = 0;
  for (const [key, claim] of idx.claims) {
    const { x, y } = parseKey(key);
    const dx = x - centre.x;
    const dy = y - centre.y;
    if (dx === 0 && dy === 0) continue;
    const beyond = Math.max(Math.abs(dx), Math.abs(dy)) > radius;
    if (!isTownsClaim(claim, town)) {
      if (!beyond && claim.rd === 'Yours') otherTown += 1;
      continue;
    }
    const level = claimLevel(claim);
    if (level === null) {
      if (!beyond) unknownLevel += 1;
      continue;
    }
    const d = distance(dx, dy);
    const up = claimUpkeep(d, level, chancery);
    claims.push({ dx, dy, d, level, key, beyond, rp: up.rp, gold: up.gold });
    rp += up.rp;
  }
  return { claims, rp, unknownLevel, otherTown };
}

/** `settings`, ones focusSite planned on, without the cost of the claims kept on `tiles`. */
export function withoutKept(settings, tiles) {
  const rp = tiles.reduce((sum, t) =>
    sum + claimUpkeep(distance(t.dx, t.dy), t.held, chanceryFactor(settings)).rp, 0);
  if (!rp) return settings;
  const { keptClaimRp, resourceMinimums: minimums } = settings;
  return {
    ...settings,
    keptClaimRp: keptClaimRp - rp,
    resourceMinimums: { ...minimums, research: minimums.research - rp },
  };
}

function centreFacts(tile, key, idx) {
  const claim = idx.claims.get(key);
  return {
    settleable: isSettleable(tile),
    claimedBy: claim ? (claim.rd ?? 'someone') : null,
    isTown: idx.towns.has(key),
  };
}

/**
 * Plan one named tile.
 *
 * Returns `{ ok: false, reason, message }` when there is nothing to plan, where
 * `reason` is one of:
 *   - `no-payload`     there is no map data on screen to read
 *   - `centre-missing` the named tile is off screen
 *   - `incomplete`     part of the claim radius is off screen; carries a count
 *
 * On success `ctx` is the prepared site, so the caller can re-plan at any tax
 * without rebuilding the knapsack.
 */
export function focusSite({ payload, focus, settings }) {
  if (!payload || !payload.data) {
    return {
      ok: false,
      reason: 'no-payload',
      message: 'No map data on screen yet. Pan or zoom the map, then try again.',
    };
  }

  const radius = focusRadius(focus, settings);
  const key = tileKey(focus.y, focus.x);
  const centre = payload.data[key];
  if (!centre) {
    return {
      ok: false,
      reason: 'centre-missing',
      message: `${focus.x}|${focus.y} is off screen. `
        + 'Pan the map over that tile, then try again.',
    };
  }

  const idx = indexPayload(payload);
  const rs = parseRs(centre);
  const { plots, source: plotSource, note: plotNote } = resolvePlots(focus, settings, rs);
  let effective = { ...settings, plots, rClaim: radius, claimResources: focus.claimResources };

  // Sovereignty belongs to a town: only a town on the centre has claims to
  // preserve, and only its own, whichever player it belongs to.
  const centreTown = idx.towns.get(key);
  const homeName = centreTown ? townIdentity(centreTown)[0] : undefined;
  const homeTown = homeName ? centreTown : null;
  const preserveTown = focus.preserveSovereignty ? homeTown : null;

  // The town's own claims are usable ground either way; not keeping them means
  // laying them out again at full price.
  if (homeTown) effective = { ...effective, homeTown };

  // Kept claims are charged as a research minimum, so the ceiling and the
  // military budget read them from one field. keepFromCrafting goes off, as
  // the minimums then hold what it set. `keptClaimRp` puts the claims on the
  // balance, as research and as gold.
  const kept = preserveTown
    ? keptClaims({
      centre: focus, radius, idx, chancery: chanceryFactor(settings), town: preserveTown,
    })
    : { claims: [], rp: 0, unknownLevel: 0, otherTown: 0 };
  // Counted for the note only; their cost is not charged.
  const released = homeTown && !preserveTown
    ? keptClaims({
      centre: focus, radius, idx, chancery: chanceryFactor(settings), town: homeTown,
    })
    : null;
  if (preserveTown) {
    const minimums = Object.fromEntries(MINIMUM_KEYS.map((k) => [k, resourceMinimum(effective, k)]));
    effective = {
      ...effective,
      preserveTown,
      keptClaimRp: kept.rp,
      keepFromCrafting: false,
      resourceMinimums: { ...minimums, research: minimums.research + kept.rp },
    };
  }

  const { neighbours, missing, ring } = collectNeighbourhood(payload, key, radius, idx, effective);
  if (missing.length) {
    return {
      ok: false,
      reason: 'incomplete',
      message: `${missing.length} of the ${ring} tiles within radius ${radius} of `
        + `${focus.x}|${focus.y} are off screen. Zoom out or pan so the whole `
        + 'area is on screen, then try again.',
      missing: missing.length,
      ring,
    };
  }

  // Kept claims past the radius stay as they stand: the plan may only build inside it.
  const beyond = kept.claims.filter((c) => c.beyond)
    .map((c) => ({ ...neighbourOf(payload.data[c.key], c, idx, effective), fixed: true }));
  const planned = [...neighbours, ...beyond];

  const ctx = prepareSite({ neighbours: planned, settings: effective });
  const base = scoreTown(ctx);

  // The plan opens at the ceiling. One below 0% opens at 0%, the lowest rate the
  // game takes.
  const plan = bestPlanAt(ctx, Math.max(0, base.tMax));

  return {
    ok: true,
    x: focus.x,
    y: focus.y,
    key,
    radius,
    radiusFromConfig: focus.radius == null,
    rs,
    plots,
    plotSource,
    plotNote,
    centre: centreFacts(centre, key, idx),
    preserving: !!focus.preserveSovereignty,
    // The centre town's name, null where there is none. preserveTown is also
    // null when not preserving.
    preserveTown: preserveTown ? homeName : null,
    homeTown: homeTown ? homeName : null,
    // The town's own claims laid out afresh because preserving was off.
    released: released
      ? released.claims.filter((c) => !c.beyond).length + released.unknownLevel : 0,
    neighbours: planned,
    // The settings this plan was made with, which differ from the form's.
    settings: effective,
    kept,
    // Kept buildings off screen, whose tiles' ratings the plan has to do without.
    unrated: beyond.filter((n) => n.heldStructure && !payload.data[n.key]).length,
    claimable: neighbours.length,
    ring,
    ctx,
    base,
    plan,
    // No tax runs this site; the plan is at 0% with a deficit.
    holdsNoTax: base.tMax < 0,
  };
}

/**
 * Your own towns on screen, deduplicated and sorted, for the optimiser's picker.
 * Only towns whose tile the payload carries are offered, since the optimiser
 * needs it.
 */
export function ownTowns(payload) {
  const seen = new Map();
  for (const t of extractTowns(payload)) {
    if (!t.own || !Number.isFinite(t.x) || !Number.isFinite(t.y)) continue;
    if (!payload.data?.[tileKey(t.y, t.x)]) continue;
    const at = `${t.x}|${t.y}`;
    if (!seen.has(at)) {
      seen.set(at, { x: t.x, y: t.y, name: t.name, label: t.name ? `${t.name} (${at})` : at });
    }
  }
  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}
