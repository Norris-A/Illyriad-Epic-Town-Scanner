// Basic resource sovereignty: claiming tiles for wood, clay, iron or stone where
// a town runs short of one before it runs short of anything else. Plans a town
// as scoring.js does and, where the settings' `claimResources` is on, tries it
// with Resource Structures too. No DOM.

import {
  BASIC_RESOURCES, MAX_SOV_BUILDINGS, MILSOV_UPKEEP_BY_LEVEL, SOV_STRUCTURES,
} from './constants.js';
import {
  claimUpkeep, descriptorBonus, foodHolding, goldPays, highestTax, milsovUpkeep, planSiteAt,
  resourceCeilings, scoreSiteFrom, siteCeiling, structurePoints, withResourceClaims,
} from './scoring.js';

const EPS = 1e-9;
const TOP_LEVEL = 5;
// Every military upkeep is a multiple of this.
const UPKEEP_STEP = MILSOV_UPKEEP_BY_LEVEL[1];
const MOST_UPKEEP = MAX_SOV_BUILDINGS * MILSOV_UPKEEP_BY_LEVEL[TOP_LEVEL];
const NO_TILES = new Set();

const STRUCTURE_FOR = Object.fromEntries(
  SOV_STRUCTURES.filter((s) => BASIC_RESOURCES.includes(s.boosts)).map((s) => [s.boosts, s.key]),
);

/** The tiles outside `reserved` that can host a structure for `res`, the least research per point first. */
function hostsFor(ctx, res, reserved) {
  const perPoint = (t) => claimUpkeep(t.d, TOP_LEVEL, ctx.chancery, t.held).rp / t.rs[res];
  return ctx.byDistance
    .filter((t) => !t.water && !t.heldStructure && t.rs?.[res] > 0 && !reserved.has(t.idx))
    .map((t) => ({ t, cost: perPoint(t) }))
    // On a tie, the tile the food or military plan would miss least.
    .sort((a, b) => a.cost - b.cost || a.t.food - b.t.food
      || descriptorBonus(a.t, ctx.structure) - descriptorBonus(b.t, ctx.structure))
    .map(({ t }) => t);
}

/**
 * The cheapest claims off the `reserved` tiles that let every basic resource pay,
 * at `tax`, for what the town owes and `extra` military upkeep on top. Where none
 * do, `claims` is null and `short` the resource that cannot be raised enough.
 */
function claimsFor(ctx, tax, extra, reserved = NO_TILES) {
  const ceilings = resourceCeilings({
    upkeep: milsovUpkeep(ctx.keptStructures) + extra,
    plots: ctx.settings.plots,
    settings: ctx.settings,
  });
  // A point of production is worth a point of tax, so the gap is what to claim.
  const shortages = BASIC_RESOURCES.map((res) => ({ res, points: tax - ceilings[res] }))
    .filter((s) => s.points > EPS)
    .sort((a, b) => b.points - a.points);
  const claims = new Map();
  for (const { res, points } of shortages) {
    if (points === Infinity) return { claims: null, short: res };
    let left = points;
    for (const t of hostsFor(ctx, res, reserved)) {
      if (left <= EPS) break;
      if (claims.has(t.idx)) continue;
      const enough = Math.ceil((left * TOP_LEVEL) / t.rs[res] - EPS);
      // The levels a claim already stands at are free to build to.
      const level = Math.max(t.held ?? 0, Math.min(TOP_LEVEL, enough));
      const claim = {
        ...t,
        structure: STRUCTURE_FOR[res],
        sovLevel: level,
        buildingLevel: level,
        ...claimUpkeep(t.d, level, ctx.chancery, t.held),
      };
      claims.set(t.idx, claim);
      left -= structurePoints(claim);
    }
    if (left > EPS || claims.size > ctx.slots) return { claims: null, short: res };
  }
  return { claims: [...claims.values()], short: null };
}

/**
 * The tiles to reserve from resource claims at `tax`, each worth trying as neither
 * is better for every town: none, for the cheapest claims, and those of the food
 * plan, for the cheapest food.
 */
function reservesAt(ctx, tax) {
  const food = foodHolding(ctx, tax);
  return food ? [NO_TILES, new Set(food.tiles.map((t) => t.idx))] : [NO_TILES];
}

/**
 * Each `{ ground, extra }` worth planning at `tax`: `ctx` with claims that pay for
 * `extra` military upkeep, least first, for each of reservesAt until its claims
 * leave too little research, ground or gold for the food. Without
 * `claimResources`, `ctx` alone.
 */
function* groundsAt(ctx, tax) {
  if (!ctx.settings.claimResources) {
    yield { ground: ctx, extra: 0 };
    return;
  }
  const open = new Set(reservesAt(ctx, tax));
  const tried = new Set();
  const most = ctx.structure ? MOST_UPKEEP : 0;
  for (let extra = 0; extra <= most && open.size; extra += UPKEEP_STEP) {
    for (const reserved of open) {
      const { claims } = claimsFor(ctx, tax, extra, reserved);
      const key = claims?.map((c) => `${c.idx}:${c.structure}:${c.buildingLevel}`).sort().join();
      if (tried.has(key)) continue;
      const ground = claims && withResourceClaims(ctx, claims);
      const food = ground && foodHolding(ground, tax);
      if (!food) {
        open.delete(reserved);
        continue;
      }
      tried.add(key);
      yield { ground, extra };
      if (!goldPays(ground, tax, food.rp)) open.delete(reserved);
    }
  }
}

/** Whether some plan at `tax` has at least `enough` military bonus and pays its gold. */
function reaches(ctx, tax, enough) {
  for (const { ground } of groundsAt(ctx, tax)) {
    if (planSiteAt(ground, tax, { enough })?.runs) return true;
  }
  return false;
}

/**
 * The plan at `tax` with the most military bonus of those that run, and the
 * least upkeep to claim for. Claims for more upkeep hardly ever run where those
 * for none do not, so there it is the deficit of the cheapest claims that shows.
 */
export function bestPlanAt(ctx, tax) {
  let best = null;
  for (const { ground, extra } of groundsAt(ctx, tax)) {
    if (!best && extra) break;
    // Finding that a ground cannot beat the best is far quicker than its plan.
    if (best && !planSiteAt(ground, tax, { enough: best.milsovBonus + 1 })) continue;
    const plan = planSiteAt(ground, tax);
    if (plan?.runs && (!best || plan.milsovBonus > best.milsovBonus)) best = plan;
  }
  if (best) return best;
  const claims = ctx.settings.claimResources ? claimsFor(ctx, tax, 0).claims : null;
  return planSiteAt(withResourceClaims(ctx, claims ?? []), tax, { bestEffort: true });
}

/**
 * The bestPlanAt at the highest tax from `low` to `top` that runs with `enough`
 * military bonus, or null where none does.
 */
export function planKeeping(ctx, { enough, low, top }) {
  const keeps = (tax) => reaches(ctx, tax, enough);
  // The lowest taxes can lack the gold a higher one brings in.
  let from = low;
  while (from <= top && !keeps(from)) from += 10;
  return from <= top ? bestPlanAt(ctx, highestTax(from, top, keeps)) : null;
}

/**
 * Whether the city runs under bestPlanAt at each whole tax from 0 to 100%,
 * indexed by tax. Every point is planned on its own: gold is not monotone in the
 * tax, as the military plan shifts from point to point.
 */
export function taxesThatRun(ctx) {
  return Array.from({ length: 101 }, (_, tax) => {
    for (const { ground, extra } of groundsAt(ctx, tax)) {
      if (extra) break;
      if (planSiteAt(ground, tax)?.runs) return true;
    }
    return false;
  });
}

/**
 * What stops resource claims from holding `tax`, as a ceiling's name with the
 * resource where it is one, or 'gold' where they cost more than the tax brings
 * in. Null when they hold it. `tMaxExact` is how far they get, where food or
 * research sets it.
 */
function claimLimit(ctx, tax) {
  if (tax > 100) return { binding: 'cap' };
  let furthest = null;
  for (const reserved of reservesAt(ctx, tax)) {
    const { claims, short } = claimsFor(ctx, tax, 0, reserved);
    const ground = claims && withResourceClaims(ctx, claims);
    const food = ground && foodHolding(ground, tax);
    if (food && goldPays(ground, tax, food.rp)) return null;
    // Gold is only short once everything else holds.
    if (food) furthest = { binding: 'gold' };
    else if (short) furthest ??= { binding: 'res', resBinding: short };
    else {
      const { binding, tMax } = siteCeiling(ground);
      if (!furthest || tMax > furthest.tMaxExact) furthest = { binding, tMaxExact: tMax };
    }
  }
  return furthest;
}

/**
 * scoreSiteFrom's score, with the tax raised as far as resource claims can take
 * it. Food still sets the tax: military sovereignty is fitted into what is left.
 * `claimLimit` is what stops the claims from going a point further.
 */
export function scoreTown(ctx) {
  const base = scoreSiteFrom(ctx);
  if (!ctx.settings.claimResources) return base;
  const start = Math.max(-1, base.tMax);
  // Gold is left to a second pass, as it does not run out in order of tax.
  let top = highestTax(start, 100, (tax) => {
    const limit = claimLimit(ctx, tax);
    return !limit || limit.binding === 'gold';
  });
  while (top > start && claimLimit(ctx, top)) top--;
  const { tMaxExact = top, ...limit } = claimLimit(ctx, top + 1);
  if (top < 0) return { ...base, claimLimit: limit };
  return {
    ...bestPlanAt(ctx, top),
    tMax: top,
    tMaxExact: Math.max(top, tMaxExact, base.tMaxExact),
    ...limit,
    claimLimit: limit,
  };
}

/**
 * What `plan`, a bestPlanAt of `ctx`, gains from the resource claims it makes,
 * or null when it makes none. `without` is the plan at its tax with none, null
 * when the town does not run there. `sameBonus` is a plan at a higher tax, up to
 * `top`, that keeps `without`'s military bonus, or null where a plan without
 * claims keeps it at that tax or above.
 */
export function gainFromClaims(ctx, plan, top) {
  if (plan.resources.length === ctx.resources.length) return null;
  const without = planSiteAt(ctx, plan.tax);
  if (!without?.runs) return { without: null, sameBonus: null };
  const enough = without.milsovBonus;
  if (!enough) return { without, sameBonus: null };
  const higher = highestTax(plan.tax, top, (tax) => reaches(ctx, tax, enough));
  for (let tax = higher; tax <= top; tax++) {
    if (planSiteAt(ctx, tax, { enough })?.runs) return { without, sameBonus: null };
  }
  const sameBonus = bestPlanAt(ctx, higher);
  return { without, sameBonus: sameBonus.runs ? sameBonus : null };
}
