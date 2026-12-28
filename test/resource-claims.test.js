// Basic resource sovereignty: when it claims, what it claims, and that the
// finished plan adds up. The food and military planning under it is scoring.js's
// and is tested there.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  bestPlanAt, gainFromClaims, scoreTown, taxesThatRun,
} from '../src/resource-claims.js';
import {
  buildingUpkeep, distance, milsovUpkeep, planSiteAt, prepareSite, scoreSiteFrom, structurePoints,
} from '../src/scoring.js';
import {
  BASIC_RESOURCES, BASIC_YIELD_L20, CLAIM_GOLD_PER_RP, CLAIM_RP_PER_LEVEL_DISTANCE,
  DEFAULT_SETTINGS, MAX_SOV_BUILDINGS, RESOURCE_BOOSTER_BONUS, SOV_STRUCTURE_BY_KEY,
} from '../src/constants.js';
import { focusResultHtml } from '../src/ui/plan.js';

const EPS = 1e-6;

/** Plain land for two tiles around the town, water below it. */
function ground(over = () => ({})) {
  const out = [];
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (dx === 0 && dy === 0) continue;
      const water = dy === -2;
      const rs = water
        ? { wood: 0, clay: 0, iron: 0, stone: 0, food: 10 }
        : { wood: 5, clay: 5, iron: 5, stone: 5, food: 5 };
      out.push({ dx, dy, water, food: rs.food, rs, held: 0, ...over(dx, dy) });
    }
  }
  return out;
}

const boosters = Object.fromEntries(BASIC_RESOURCES.map((r) => [r, true]));
// 14,600 clay an hour from five plots, against 5,100 wood or less of the rest.
const clayHungry = {
  ...DEFAULT_SETTINGS,
  plots: { wood: 5, clay: 5, iron: 3, stone: 5, food: 7 },
  overflowingInsight: true,
  resourceBoosters: boosters,
  upkeepBuildings: { geomancersRetreat: 4, cavalryParadeGround: 2 },
  milsovStructure: 'joustingYard',
  claimResources: true,
};
const prepare = (settings, neighbours = ground()) => prepareSite({ neighbours, settings });

/** Recounts a plan that runs from its claims alone, and holds it to every limit. */
function audit(plan, s) {
  const claims = [...plan.tiles.map((t) => ({ ...t, sovLevel: t.level })), ...plan.resources, ...plan.milsov];
  const at = claims.map((c) => `${c.dx},${c.dy}`);
  assert.equal(new Set(at).size, at.length, 'a tile claimed twice');
  assert.ok(claims.length <= MAX_SOV_BUILDINGS, 'over the building cap');
  for (const r of plan.resources) assert.equal(r.water, false, 'a Resource Structure on water');

  const rp = claims.reduce((sum, c) =>
    sum + CLAIM_RP_PER_LEVEL_DISTANCE * c.sovLevel * distance(c.dx, c.dy), 0);
  assert.ok(Math.abs(plan.uRp - rp) < EPS, `research ${plan.uRp} against ${rp}`);
  assert.ok(Math.abs(plan.uGold - rp * CLAIM_GOLD_PER_RP) < EPS);
  for (const res of BASIC_RESOURCES) {
    const points = plan.resources.filter((r) => SOV_STRUCTURE_BY_KEY[r.structure].boosts === res)
      .reduce((sum, r) => sum + (r.rs[res] * r.buildingLevel) / 5, 0);
    const made = (s.plots[res] * BASIC_YIELD_L20 * (125 + RESOURCE_BOOSTER_BONUS - plan.tax + points)) / 100;
    const left = made - buildingUpkeep(s, res) - milsovUpkeep(plan.milsov);
    assert.ok(Math.abs(plan.surplus[res] - left) < EPS, `${res} ${plan.surplus[res]} against ${left}`);
    assert.ok(left >= -EPS, `${res} runs short`);
  }
  assert.ok(plan.surplus.rp >= -EPS && plan.surplus.food >= -EPS && plan.goldNet >= -EPS);
}

test('a town short of clay claims it, for a higher tax and more military', () => {
  const ctx = prepare(clayHungry);
  const today = scoreSiteFrom(ctx);
  const score = scoreTown(ctx);
  assert.deepEqual([today.binding, today.resBinding], ['res', 'clay'], 'precondition: clay is the limit');
  assert.ok(score.tMax > today.tMax, `${score.tMax}% is no more than ${today.tMax}%`);
  assert.notEqual(score.binding, 'res', 'with ground to spare, something else ends up the limit');

  const runs = taxesThatRun(ctx);
  assert.equal(runs.lastIndexOf(true), score.tMax);
  let more = 0;
  for (let tax = 0; tax <= score.tMax; tax++) {
    const plan = bestPlanAt(ctx, tax);
    assert.equal(plan.runs, runs[tax], `the track disagrees at ${tax}%`);
    if (!plan.runs) continue;
    audit(plan, clayHungry);
    assert.ok(plan.resources.every((r) => r.structure === 'earthworks'), `not only clay at ${tax}%`);
    const without = planSiteAt(ctx, tax);
    if (!without?.runs) continue;
    assert.ok(plan.milsovBonus >= without.milsovBonus, `less bonus at ${tax}%`);
    if (plan.milsovBonus > without.milsovBonus) more++;
  }
  assert.ok(more > 0, 'claims never bought a bonus');
});

test('a town short of nothing gets the plan it gets without the option', () => {
  const settings = { ...clayHungry, upkeepBuildings: {}, milsovStructure: null };
  const on = prepare(settings);
  const off = prepare({ ...settings, claimResources: false });
  for (let tax = 0; tax <= 100; tax += 5) {
    assert.deepEqual(bestPlanAt(on, tax), bestPlanAt(off, tax), `at ${tax}%`);
  }
  assert.equal(scoreTown(on).tMax, scoreTown(off).tMax);
});

test('with no military structure, claims go no further than the tax needs', () => {
  const ctx = prepare({ ...clayHungry, milsovStructure: null });
  const today = scoreSiteFrom(ctx).tMax;
  assert.deepEqual(bestPlanAt(ctx, today).resources, []);
  // One 5-clay tile at level 1 is worth the single point the next tax needs, and
  // the nearest are cheapest.
  const [claim, ...rest] = bestPlanAt(ctx, today + 1).resources;
  assert.deepEqual(rest, []);
  assert.ok(structurePoints(claim) >= 1 - EPS && claim.buildingLevel <= 1);
  assert.equal(distance(claim.dx, claim.dy), 1);
});

test('two resources short at once are both claimed', () => {
  const settings = {
    ...clayHungry, plots: { wood: 6, clay: 6, iron: 4, stone: 2, food: 7 }, milsovStructure: null,
    upkeepBuildings: { geomancersRetreat: 4, cavalryParadeGround: 3 },
  };
  const ctx = prepare(settings, ground((dx, dy) => (dy === -2 ? {} : {
    rs: { wood: 5, clay: 12, iron: 5, stone: 12, food: 5 },
  })));
  const { tMax } = scoreTown(ctx);
  const plan = bestPlanAt(ctx, tMax);
  assert.ok(plan.runs);
  audit(plan, settings);
  assert.deepEqual([...new Set(plan.resources.map((r) => r.structure))].sort(), ['earthworks', 'gravelPit']);
});

test('a tile good for food as well as clay is farmed where that holds more tax', () => {
  const both = (dx, dy) => dx === 1 && dy === 0;
  const clayOnly = (dx, dy) => dx === -1 && dy === 0;
  const tile = (clay, food) => ({ food, rs: { wood: 5, clay, iron: 5, stone: 5, food } });
  const neighbours = ground((dx, dy) => (both(dx, dy) ? tile(9, 15) : clayOnly(dx, dy) ? tile(8, 1) : {}));
  const plan = scoreTown(prepare({ ...clayHungry, milsovStructure: null }, neighbours));
  audit(plan, clayHungry);
  assert.ok(plan.tiles.some((t) => both(t.dx, t.dy)), 'the food tile is farmed');
  assert.ok(plan.resources.some((t) => clayOnly(t.dx, t.dy)), 'the clay comes from the other');
});

test('a resource with no plots cannot be claimed for', () => {
  const ctx = prepare({ ...clayHungry, plots: { wood: 7, clay: 0, iron: 5, stone: 6, food: 7 } });
  const score = scoreTown(ctx);
  assert.equal(score.tMax, -Infinity);
  assert.deepEqual(score.resources, []);
  assert.deepEqual(bestPlanAt(ctx, 0).resources, []);
});

test('a town that holds no tax says whether claims would help, and nothing with the option off', () => {
  const settings = {
    ...clayHungry, cityConsumption: 50000,
    resourceMinimums: { ...DEFAULT_SETTINGS.resourceMinimums, clay: 15000 },
  };
  const resultOf = (claimResources) => {
    const s = { ...settings, claimResources };
    const base = scoreTown(prepare(s));
    assert.ok(base.tMax < 0 && base.binding === 'res', 'precondition: a resource holds it below 0%');
    return focusResultHtml({
      base, settings: s, holdsNoTax: true, centre: { isTown: true }, kept: { claims: [] }, radius: 2,
    });
  };
  assert.match(resultOf(true), /Claiming basic resources would not help: the town would still run short of/);
  assert.doesNotMatch(resultOf(false), /Claiming basic resources/);
});

test('the limit named is the resource no claim can raise, not the shortest', () => {
  const bare = (res) => ground(() => ({ rs: { wood: 5, clay: 5, iron: 5, stone: 5, food: 5, [res]: 0 } }));
  const noClay = prepare(clayHungry, bare('clay'));
  const [score, today] = [scoreTown(noClay), scoreSiteFrom(noClay)];
  assert.deepEqual([score.tMax, score.binding, score.resBinding], [today.tMax, 'res', 'clay']);

  // Clay runs out first and is claimed; iron, short a little later, has no ground.
  const noIron = prepare({
    ...clayHungry, plots: { ...clayHungry.plots, iron: 2, stone: 6 },
    resourceMinimums: { ...DEFAULT_SETTINGS.resourceMinimums, iron: 5500 },
  }, bare('iron'));
  assert.equal(scoreSiteFrom(noIron).resBinding, 'clay', 'precondition: clay runs out first');
  const raised = scoreTown(noIron);
  assert.ok(raised.tMax > scoreSiteFrom(noIron).tMax);
  assert.deepEqual([raised.binding, raised.resBinding], ['res', 'iron']);
});

test('a held claim with nothing on it hosts one at the level it stands at, for free', () => {
  const ctx = prepare({ ...clayHungry, milsovStructure: null }, ground((dx, dy) => (
    dx === 1 && dy === 0 ? { held: 3, heldStructure: null, heldBuilding: 3 } : {})));
  const [claim] = bestPlanAt(ctx, scoreSiteFrom(ctx).tMax + 1).resources;
  assert.deepEqual([claim.dx, claim.dy, claim.sovLevel, claim.buildingLevel, claim.rp], [1, 0, 3, 3, 0]);
});

test('claims raise the tax only as far as the gold pays for them', () => {
  // A small city's tax brings in less gold a point than clay from such poor tiles costs.
  const poor = ground(() => ({ rs: { wood: 5, clay: 1, iron: 5, stone: 5, food: 5 } }));
  const ctx = prepare({
    ...clayHungry, milsovStructure: null, cityConsumption: 6000,
    resourceMinimums: { ...DEFAULT_SETTINGS.resourceMinimums, gold: 10000 },
  }, poor);
  const score = scoreTown(ctx);
  assert.equal(score.claimLimit.binding, 'gold');
  assert.ok(score.tMax > scoreSiteFrom(ctx).tMax);
  assert.ok(bestPlanAt(ctx, score.tMax).runs, 'the highest tax runs');
  assert.equal(bestPlanAt(ctx, score.tMax + 1).runs, false);
});

test('a bonus the town keeps at a higher tax without claims is not credited to them', () => {
  const ctx = prepare(clayHungry);
  const { tMax } = scoreTown(ctx);
  for (let tax = 0; tax <= tMax; tax += 3) {
    const { without, sameBonus } = gainFromClaims(ctx, bestPlanAt(ctx, tax), tMax) ?? {};
    if (!sameBonus) continue;
    assert.ok(without.milsovBonus > 0);
    const alone = planSiteAt(ctx, sameBonus.tax);
    assert.ok(!alone?.runs || alone.milsovBonus < without.milsovBonus, `credited at ${tax}%`);
  }
});

test('what the claims gain is set against the plan without them', () => {
  const ctx = prepare(clayHungry);
  const { tMax } = scoreTown(ctx);
  const tax = scoreSiteFrom(ctx).tMax - 5;
  const plan = bestPlanAt(ctx, tax);
  const { without, sameBonus } = gainFromClaims(ctx, plan, tMax);
  assert.deepEqual(without, planSiteAt(ctx, tax));
  assert.ok(sameBonus.tax > tax && sameBonus.milsovBonus >= without.milsovBonus);
  assert.ok(sameBonus.tax === tMax || bestPlanAt(ctx, sameBonus.tax + 1).milsovBonus < without.milsovBonus);

  assert.equal(gainFromClaims(ctx, bestPlanAt(ctx, tMax), tMax).without, null, 'it takes claims to run there');
  assert.equal(gainFromClaims(ctx, planSiteAt(ctx, tax), tMax), null, 'no claims, no gain');
});
