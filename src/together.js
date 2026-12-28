// Plans several towns at once, so that no tile is planned by two of them. Each
// tile two or more towns could claim starts with the nearest, where it costs
// least, then tiles move between towns while a move leaves the towns better off
// as a group, as betterTogether judges it. No DOM.

import { GOLD_PER_TAX_POP } from './constants.js';
import { parseKey } from './payload.js';
import { prepareSite, distance, resourceMinimum } from './scoring.js';
import { bestPlanAt, planKeeping, scoreTown } from './resource-claims.js';
import { focusSite } from './focus.js';

const EPS = 1e-9;
const MAX_PASSES = 20;

/** 1, -1 or 0 as `a` beats, loses to or ties `b`, comparing values weakest first. */
function weakestFirst(a, b) {
  const av = [...a].sort((x, y) => x - y);
  const bv = [...b].sort((x, y) => x - y);
  for (let i = 0; i < av.length; i++) {
    if (av[i] > bv[i] + EPS) return 1;
    if (av[i] < bv[i] - EPS) return -1;
  }
  return 0;
}

function byTotal(a, b) {
  const sa = a.reduce((sum, v) => sum + v, 0);
  const sb = b.reduce((sum, v) => sum + v, 0);
  return sa > sb + EPS ? 1 : sa < sb - EPS ? -1 : 0;
}

/**
 * Whether one set of town scores beats another, the same towns in the same
 * order. In turn: how many towns hold, running and keeping their minimum; how
 * far short the others fall, the furthest first; the tax towns' whole-number
 * taxes, weakest first, then their exact ceilings; the military towns'
 * bonuses, weakest first; the tax towns' total military bonus; the total gold.
 */
export function betterTogether(a, b) {
  const tax = (xs) => xs.filter((s) => s.goal !== 'military');
  const mil = (xs) => xs.filter((s) => s.goal === 'military');
  const steps = [
    () => byTotal(a.map((s) => Number(s.holds)), b.map((s) => Number(s.holds))),
    () => weakestFirst(a.map((s) => -s.short), b.map((s) => -s.short)),
    () => weakestFirst(tax(a).map((s) => s.tax), tax(b).map((s) => s.tax)),
    () => weakestFirst(tax(a).map((s) => s.taxExact), tax(b).map((s) => s.taxExact)),
    () => weakestFirst(mil(a).map((s) => s.milsovBonus), mil(b).map((s) => s.milsovBonus)),
    () => byTotal(tax(a).map((s) => s.milsovBonus), tax(b).map((s) => s.milsovBonus)),
    () => byTotal(a.map((s) => s.goldNet), b.map((s) => s.goldNet)),
  ];
  for (const step of steps) {
    const c = step();
    if (c) return c > 0;
  }
  return false;
}

/** The plan at the first of `taxes` that runs, gold minimum included, or null. */
function firstRunning(ctx, taxes) {
  for (const tax of taxes) {
    const plan = bestPlanAt(ctx, tax);
    if (plan.runs) return plan;
  }
  return null;
}

/** Whole taxes from `from` to `to` by `step`; none when `to` is the wrong way. */
function taxRange(from, to, step) {
  const length = Math.floor((to - from) / step) + 1;
  return Array.from({ length: length > 0 ? length : 0 }, (_, i) => from + i * step);
}

/**
 * A town's plan on a share of the ground, and its score. A tax town runs at the
 * highest whole tax that keeps its `floor` of military bonus; a military town
 * at the lowest that keeps its `floor` of tax, since every point of tax given
 * up buys research and resources for military claims. A town that cannot keep
 * its floor shows the plan that comes closest, and `short` is how far off it
 * falls: Infinity when no tax runs at all.
 */
function townPlan(town, neighbours, foodMemo) {
  const ctx = prepareSite({ neighbours, settings: town.settings, foodMemo });
  const base = scoreTown(ctx);
  const { floor } = town;
  const top = Math.min(100, base.tMax);
  // Income alone sets the lowest tax that could keep the gold minimum.
  const gold = resourceMinimum(ctx.settings, 'gold') / (GOLD_PER_TAX_POP * ctx.consumption);
  const lowest = Math.max(0, Math.ceil(gold - EPS));
  const military = town.goal === 'military';

  let plan;
  let closest;
  if (military) {
    plan = firstRunning(ctx, taxRange(Math.max(lowest, floor), top, 1));
    closest = plan ?? firstRunning(ctx, taxRange(top, lowest, -1));
  } else {
    plan = base.runs && base.milsovBonus >= floor ? base
      : planKeeping(ctx, { enough: floor, low: lowest, top });
    closest = plan ?? firstRunning(ctx, taxRange(lowest, top, 1));
  }
  const shown = plan ?? closest ?? base;
  return {
    neighbours,
    ctx,
    base,
    plan: shown,
    score: {
      goal: town.goal,
      holds: !!plan,
      short: plan ? 0 : closest ? floor - (military ? closest.tax : closest.milsovBonus) : Infinity,
      tax: shown.tax,
      taxExact: shown === base ? base.tMaxExact : shown.tax,
      milsovBonus: shown.milsovBonus,
      structure: ctx.settings.milsovStructure,
      goldNet: shown.goldNet,
    },
  };
}

/**
 * Which towns may claim each tile. A claim a town keeps under Preserve Existing
 * Sovereignty is that town's alone, and no town claims another's centre.
 */
function eligibility(towns) {
  const centres = new Set(towns.map((t) => t.key));
  const kept = new Map();
  towns.forEach((t, i) => {
    for (const n of t.neighbours) if (n.held > 0) kept.set(n.key, i);
  });
  const eligible = new Map();
  towns.forEach((t, i) => {
    for (const n of t.neighbours) {
      if (centres.has(n.key)) continue;
      if (kept.has(n.key) && kept.get(n.key) !== i) continue;
      if (!eligible.has(n.key)) eligible.set(n.key, []);
      eligible.get(n.key).push(i);
    }
  });
  return eligible;
}

/** The town each tile starts with: the nearest, the earlier listed on a tie. */
function nearestOwners(towns, eligible) {
  const owner = new Map();
  for (const [key, who] of eligible) {
    const { x, y } = parseKey(key);
    const d = (i) => distance(x - towns[i].x, y - towns[i].y);
    owner.set(key, who.reduce((best, i) => (d(i) < d(best) - EPS ? i : best)));
  }
  return owner;
}

/** The neighbours of town `i` that `owner` gives it. */
function shareOf(towns, owner, i) {
  return towns[i].neighbours.filter((n) => owner.get(n.key) === i);
}

/** The keys of the tiles `plan` claims. */
function claimedKeys(plan) {
  return [...plan.tiles, ...plan.resources, ...plan.milsov].map((t) => t.key);
}

/**
 * Scores town `i` on the tiles `owner` gives it. Planning is most of the search's
 * cost, so a score is reused where it can be: a plan still stands on less ground
 * when it claims none of the tiles lost. Only that much of a plan is kept, since
 * a whole one is large and a search makes hundreds.
 */
function shareScorer(towns) {
  const planned = towns.map(() => []);
  const memos = towns.map(() => ({}));
  return (owner, i) => {
    const neighbours = shareOf(towns, owner, i);
    const share = new Set(neighbours.map((n) => n.key));
    let known = planned[i].find((p) => p.claimed.every((k) => share.has(k))
      && neighbours.every((n) => p.share.has(n.key)));
    if (!known) {
      const { plan, score } = townPlan(towns[i], neighbours, memos[i]);
      known = { share, claimed: claimedKeys(plan), score };
      planned[i].push(known);
    }
    return known.score;
  };
}

// More than any plan reaches, in every figure betterTogether reads. Finite, so
// that totals with it still compare.
const UNBEATABLE = {
  holds: true, short: 0, tax: 1e15, taxExact: 1e15, milsovBonus: 1e15, goldNet: 1e15,
};

/**
 * Move contested tiles between towns one at a time, and with `pairs` two at a
 * time once single moves stop helping, keeping each change only if it scores
 * strictly better. Changes `owner` in place and returns the towns' scores.
 */
function improve({ score, count, eligible, owner, pairs, onTry }) {
  const contested = [...eligible.keys()].filter((k) => eligible.get(k).length > 1);
  let scores = Array.from({ length: count }, (_, i) => score(owner, i));

  const attempt = (changes) => {
    onTry?.(contested.map((k) => owner.get(k)));
    const before = changes.map(([k]) => [k, owner.get(k)]);
    // The towns giving a tile up come first, being the likelier to rule it out.
    const touched = new Set([...before.map(([, i]) => i), ...changes.map(([, j]) => j)]);
    for (const [k, j] of changes) owner.set(k, j);
    const next = scores.slice();
    for (const i of touched) next[i] = { ...scores[i], ...UNBEATABLE };
    // A change that is no better with the towns not yet scored unbeatable is no
    // better whatever they score. After the last town this is the whole test.
    for (const i of touched) {
      next[i] = score(owner, i);
      if (betterTogether(next, scores)) continue;
      for (const [k, was] of before) owner.set(k, was);
      return false;
    }
    scores = next;
    return true;
  };

  for (let pass = 0, improved = true; improved && pass < MAX_PASSES; pass++) {
    improved = false;
    for (const k of contested) {
      for (const j of eligible.get(k)) {
        if (j !== owner.get(k) && attempt([[k, j]])) improved = true;
      }
    }
    if (improved || !pairs) continue;
    // Two tiles can be worth moving together when neither helps alone: an
    // exchange, or both to one town.
    const others = (k) => eligible.get(k).filter((j) => j !== owner.get(k));
    for (let a = 0; a < contested.length; a++) {
      for (let b = a + 1; b < contested.length; b++) {
        const [ka, kb] = [contested[a], contested[b]];
        for (const ja of others(ka)) {
          for (const jb of others(kb)) {
            if (attempt([[ka, ja], [kb, jb]])) improved = true;
          }
        }
      }
    }
  }
  return scores;
}

/**
 * Plan `towns`, each at a different tile, together on one set of Optimal
 * Sovereignty options. Each town is `{ x, y, settings }`, with optionally a
 * `goal`, `tax` (the default) or `military`, which takes whatever ground is
 * left, and a `floor` of the other kept first: a military bonus for a tax town,
 * a tax for a military town.
 *
 * Returns `{ ok: false, reason, message }` when a town cannot be planned, with
 * focusSite's reasons, the message naming the town. On success each entry of
 * `towns` is a focusSite result planned on its share of the ground: `plan` is
 * the plan its goal picks and `score` what betterTogether weighs, beside
 * `alone`, its score planned on its own, and `split`, on the nearest split
 * before any tile moved. `contested` lists the tiles two or more towns could
 * claim, each with `nearest`, the town nearest it, and `to`, the town whose
 * plan claims it, or null when none does.
 *
 * `onTry` is called before each change the search tries, with the index of the
 * town holding each contested tile, in one order throughout.
 */
export function planTogether({ payload, towns, focus, onTry }) {
  const alone = [];
  for (const t of towns) {
    const r = focusSite({ payload, focus: { ...focus, x: t.x, y: t.y }, settings: t.settings });
    if (!r.ok) return { ...r, message: `${t.x}|${t.y}: ${r.message}` };
    alone.push({ ...r, goal: t.goal ?? 'tax', floor: t.floor ?? 0 });
  }

  const eligible = eligibility(alone);
  const nearest = nearestOwners(alone, eligible);
  const score = shareScorer(alone);
  const count = alone.length;
  // Single moves can stop short of the best split, so they also start from
  // each town holding every tile it could claim. Pairs, the dearer search, run
  // only from the best of those finishes.
  const starts = [nearest, ...alone.map((_, i) => new Map(
    [...nearest].map(([k, j]) => [k, eligible.get(k).includes(i) ? i : j]),
  ))];
  let best = null;
  for (const start of starts) {
    const owner = new Map(start);
    const scores = improve({ score, count, eligible, owner, pairs: false, onTry });
    if (!best || betterTogether(scores, best.scores)) best = { owner, scores };
  }
  const { owner } = best;
  improve({ score, count, eligible, owner, pairs: true, onTry });
  const plans = alone.map((t, i) => townPlan(t, shareOf(alone, owner, i)));

  const planned = alone.map((r, i) => ({
    ...r,
    ...plans[i],
    alone: townPlan(r, r.neighbours).score,
    split: score(nearest, i),
  }));

  // A town's share can hold tiles its plan leaves unclaimed.
  const claimant = new Map();
  plans.forEach((p, i) => {
    for (const key of claimedKeys(p.plan)) claimant.set(key, i);
  });
  const contested = [...eligible]
    .filter(([, who]) => who.length > 1)
    .map(([key]) => ({
      key, ...parseKey(key), nearest: nearest.get(key), to: claimant.get(key) ?? null,
    }));

  return { ok: true, towns: planned, contested };
}
