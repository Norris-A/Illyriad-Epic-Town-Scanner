// Planning several towns together: who gets each contested tile, and that the
// towns never plan the same one.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { planTogether, betterTogether } from '../src/together.js';
import { DEFAULT_FOCUS, focusSite } from '../src/focus.js';
import { DEFAULT_SETTINGS } from '../src/constants.js';
import { tileKey } from '../src/payload.js';
import { prepareSite, scoreSiteFrom, planSiteAt } from '../src/scoring.js';
import { togetherResultHtml } from '../src/ui/plan.js';

const settings = { ...DEFAULT_SETTINGS, tMin: -1000, rClaim: 2 };
const PLAYER = 'Tester';

/** Land from 94|96 to 110|104, its food rating `foodAt(x, y)`. */
function payloadOf(foodAt = () => 5) {
  const data = {};
  for (let y = 96; y <= 104; y++) {
    for (let x = 94; x <= 110; x++) {
      data[tileKey(y, x)] = { sov: 1, hos: 1, b: 5, l: 2, rs: `5|5|5|5|${foodAt(x, y)}` };
    }
  }
  return { data, s: {}, t: {} };
}

// Radius 2 around 100|100 and 103|100 overlaps on columns 101 and 102.
const A = { x: 100, y: 100 };
const B = { x: 103, y: 100 };
// A's side has no food and B's is rich, so the nearest split starves A.
const aPoor = (x) => (x <= 100 ? 0 : x >= 104 ? 9 : 5);

// Each town on `base`, with any settings of its own laid over it.
const placed = (towns, base) => towns.map((t) => ({ ...t, settings: { ...base, ...t.settings } }));
const together = (payload, towns = [A, B], over = {}) =>
  planTogether({ payload, towns: placed(towns, settings), focus: { ...DEFAULT_FOCUS, ...over } });

const plannedKeys = (plan) => [...plan.tiles, ...plan.resources, ...plan.milsov].map((t) => t.key);

function assertNoShared(r) {
  const seen = new Set();
  for (const t of r.towns) {
    for (const k of plannedKeys(t.plan)) {
      assert.ok(!seen.has(k), `${k} is planned by two towns`);
      seen.add(k);
    }
  }
}

test('towns short of a basic resource claim it, never on the same tile, for more tax', () => {
  const short = [A, B].map((t) => ({ ...t, settings: { upkeepBuildings: { geomancersRetreat: 5 } } }));
  const [on, off] = [true, false].map((claimResources) => together(payloadOf(), short, { claimResources }));
  assertNoShared(on);
  on.towns.forEach((t, i) => {
    assert.ok(t.plan.runs && t.plan.resources.length > 0);
    assert.deepEqual(off.towns[i].plan.resources, []);
    assert.ok(t.score.tax > off.towns[i].score.tax);
    assert.ok(t.score.taxExact >= t.score.tax && t.score.taxExact < t.score.tax + 1);
  });
});

test('a town short of a basic resource keeps its minimum bonus at a higher tax with resource claims', () => {
  const settingsOf = { milsovStructure: 'trainingGround', upkeepBuildings: { geomancersRetreat: 5 } };
  const at = (claimResources) => together(payloadOf(), [{ ...A, floor: 40, settings: settingsOf }, B],
    { claimResources }).towns[0];
  const [on, off] = [at(true), at(false)];
  assert.ok(on.score.holds && on.plan.runs && on.plan.milsovBonus >= 40);
  assert.ok(on.score.tax > off.score.tax);
});

test('towns planned on their own claim the same tiles; planned together they do not', () => {
  const payload = payloadOf();
  const [a, b] = [A, B].map((t) => plannedKeys(
    focusSite({ payload, focus: { ...DEFAULT_FOCUS, ...t }, settings }).plan,
  ));
  assert.ok(a.some((k) => b.includes(k)), 'the case must clash for the test to mean anything');
  const r = together(payload);
  assert.equal(r.ok, true);
  assert.equal(r.contested.length, 10);
  assertNoShared(r);
});

test('each contested tile starts with the nearer town', () => {
  const r = together(payloadOf());
  for (const c of r.contested) assert.equal(c.nearest, c.x <= 101 ? 0 : 1, `${c.x}|${c.y}`);
});

test('tiles move to the town that needs them, raising the weaker town', () => {
  const r = together(payloadOf(aPoor));
  const [a, b] = r.towns;
  assert.ok(a.score.tax > a.split.tax, 'A must gain on the nearest split');
  assert.ok(Math.min(a.score.tax, b.score.tax) > Math.min(a.split.tax, b.split.tax));
  assert.ok(r.contested.some((c) => c.nearest === 1 && c.to === 0), 'a tile B was nearer to went to A');
  assertNoShared(r);
});

test("a shared tile goes to the town whose plan claims it, or to none", () => {
  const r = together(payloadOf());
  const claimed = r.towns.map((t) => plannedKeys(t.plan));
  assert.ok(r.contested.some((c) => c.to === null), 'the case must leave a shared tile unclaimed');
  for (const c of r.contested) {
    claimed.forEach((keys, i) => assert.equal(keys.includes(c.key), c.to === i, `${c.key} and town ${i}`));
  }
});

test('the search reports who holds each contested tile before every try', () => {
  const tries = [];
  const r = planTogether({
    payload: payloadOf(aPoor), towns: placed([A, B], settings), focus: DEFAULT_FOCUS,
    onTry: (holders) => tries.push(holders),
  });
  assert.ok(tries.every((h) => h.length === r.contested.length && h.every((i) => i === 0 || i === 1)));
  assert.deepEqual([...tries[0]].sort(), r.contested.map((c) => c.nearest).sort(), 'from the nearest split');
});

test('the search reaches the best split there is', () => {
  const payload = payloadOf(aPoor);
  const r = together(payload);
  const keys = r.contested.map((c) => c.key);
  const alone = [A, B].map((t) => focusSite({ payload, focus: { ...DEFAULT_FOCUS, ...t }, settings }));
  let best = null;
  for (let mask = 0; mask < 1 << keys.length; mask++) {
    const toB = new Set(keys.filter((_, i) => mask & (1 << i)));
    const contested = new Set(keys);
    const scores = alone.map((t, i) => {
      const plan = scoreSiteFrom(prepareSite({
        neighbours: t.neighbours.filter((n) => !contested.has(n.key) || toB.has(n.key) === (i === 1)),
        settings: t.settings,
      }));
      return {
        goal: 'tax', tax: plan.tMax, taxExact: plan.tMaxExact, milsovBonus: plan.milsovBonus, goldNet: plan.goldNet,
      };
    });
    if (!best || betterTogether(scores, best)) best = scores;
  }
  const found = r.towns.map((t) => t.score);
  assert.ok(!betterTogether(best, found), `best ${best.map((s) => s.tax)}, found ${found.map((s) => s.tax)}`);
});

test("no town claims another's centre", () => {
  const r = together(payloadOf(), [A, { x: 102, y: 100 }]);
  assert.ok(!r.towns[0].neighbours.some((n) => n.key === tileKey(100, 102)));
  assert.ok(!r.towns[1].neighbours.some((n) => n.key === tileKey(100, 100)));
});

test("a claim a town keeps stays that town's, even when your claims are available", () => {
  const payload = payloadOf();
  const town = { TownName: 'Alpha', X: '100', Y: '100', Player: PLAYER };
  payload.t[tileKey(100, 100)] = { t: town, rd: 'Yours' };
  const kept = tileKey(100, 102);
  payload.s[kept] = { rd: 'Yours', pn: PLAYER, sl: 5, ss: 5, b: 'Farmland', t: town };
  const r = planTogether({
    payload,
    towns: placed([A, B], { ...settings, ownClaimsAvailable: true }),
    focus: { ...DEFAULT_FOCUS, preserveSovereignty: true },
  });
  assert.equal(r.ok, true);
  assert.ok(r.towns[0].neighbours.some((n) => n.key === kept));
  assert.ok(!r.towns[1].neighbours.some((n) => n.key === kept));
  assert.ok(!r.contested.some((c) => c.key === kept));
});

test('a town that cannot be planned is named in the refusal', () => {
  const r = together(payloadOf(), [A, { x: 200, y: 200 }]);
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'centre-missing');
  assert.match(r.message, /^200\|200: /);
});

test("a town's own settings apply to it alone", () => {
  const capital = { isCapital: true, cityCount: 10 };
  const r = together(payloadOf(aPoor), [{ ...A, settings: capital }, B]);
  assert.equal(r.towns[0].settings.isCapital, true);
  assert.equal(r.towns[1].settings.isCapital, false);
  assert.ok(r.towns[0].alone.tax > together(payloadOf(aPoor)).towns[0].alone.tax);
});

const s = (tax, extra = {}) => ({
  goal: 'tax', holds: true, short: 0, tax, taxExact: tax, milsovBonus: 0, goldNet: 0, ...extra,
});
const m = (milsovBonus, extra = {}) => s(10, { goal: 'military', milsovBonus, ...extra });

test('the weakest town counts first', () => {
  assert.ok(betterTogether([s(20), s(20)], [s(10), s(40)]));
  assert.ok(betterTogether([s(20), s(31)], [s(30), s(20)]));
  assert.ok(betterTogether([s(20), s(20, { milsovBonus: 5 })], [s(20), s(20)]));
  assert.ok(!betterTogether([s(20), s(20)], [s(20), s(20)]));
});

test("a military town's bonus comes after the tax towns' tax, and before their military", () => {
  assert.ok(betterTogether([m(10), s(30)], [m(50), s(29)]), "a tax town's tax first");
  assert.ok(betterTogether([m(50), s(30)], [m(10), s(30, { milsovBonus: 60 })]));
});

test('a town that cannot keep its minimum comes first, the furthest short first', () => {
  const short = (by) => ({ holds: false, short: by });
  assert.ok(betterTogether([s(10), s(40)], [s(30, short(2)), s(40)]));
  assert.ok(betterTogether([m(5), s(40)], [m(50, short(Infinity)), s(40)]), 'a town that runs at no tax');
  assert.ok(betterTogether([s(30, short(1)), s(40, short(3))], [s(30, short(4)), s(40, short(1))]));
});

// --- goals ---

const withMilsov = { ...settings, milsovStructure: 'trainingGround' };
const plan = (towns, base = withMilsov, payload = payloadOf()) =>
  planTogether({ payload, towns: placed(towns, base), focus: DEFAULT_FOCUS });

test('a military town runs at the lowest tax that keeps its gold', () => {
  const gold = 20000;
  const r = plan([{ ...A, goal: 'military', settings: { resourceMinimums: { gold } } }, B]);
  const t = r.towns[0];
  assert.equal(t.score.holds, true);
  assert.ok(t.plan.goldNet >= gold, 'its gold is kept');
  assert.equal(planSiteAt(t.ctx, t.plan.tax - 1)?.runs ?? false, false, 'and a point lower would not');
  const asTax = plan([A, B]).towns[0];
  assert.ok(t.plan.milsovBonus > asTax.plan.milsovBonus, 'the tax it gives up buys military');
});

test("a military town never costs a tax town its tax", () => {
  const both = plan([A, B], withMilsov, payloadOf(aPoor));
  const mixed = plan([A, { ...B, goal: 'military' }], withMilsov, payloadOf(aPoor));
  assert.ok(mixed.towns[0].score.tax >= both.towns[0].score.tax);
  assertNoShared(mixed);
});

test('a tax town keeps its minimum military bonus at the highest tax that does', () => {
  const free = plan([A, B]).towns[0];
  const floor = planSiteAt(free.ctx, free.plan.tax - 5).milsovBonus;
  assert.ok(floor > free.plan.milsovBonus, 'the case must need the minimum to mean anything');
  const t = plan([{ ...A, floor }, B]).towns[0];
  assert.equal(t.score.holds, true);
  assert.ok(t.plan.milsovBonus >= floor);
  const above = planSiteAt(t.ctx, t.plan.tax + 1);
  assert.ok(!above?.runs || above.milsovBonus < floor, 'a point higher would not keep it');
});

test('a military town keeps its minimum tax, and gives up the rest', () => {
  const free = plan([{ ...A, goal: 'military' }, B]).towns[0];
  const floor = free.plan.tax + 5;
  const t = plan([{ ...A, goal: 'military', floor }, B]).towns[0];
  assert.equal(t.score.holds, true);
  assert.equal(t.plan.tax, floor);
  assert.ok(t.plan.milsovBonus < free.plan.milsovBonus);
});

test('a town that cannot keep its minimum comes as close as it can, and says how far off', () => {
  const t = plan([{ ...A, floor: 1000 }, B]).towns[0];
  assert.equal(t.score.holds, false);
  assert.equal(t.plan.runs, true);
  assert.equal(planSiteAt(t.ctx, t.plan.tax - 1)?.runs ?? false, false, 'the most military that runs');
  assert.equal(t.score.short, 1000 - t.plan.milsovBonus);
});

test('a town that brings food in needs less of the ground', () => {
  const grown = plan([A, B], withMilsov, payloadOf(aPoor));
  const fed = plan([{ ...A, settings: { resourceImports: { food: 20000 } } }, B], withMilsov, payloadOf(aPoor));
  assert.ok(fed.towns[1].score.tax > grown.towns[1].score.tax, 'B gets back the ground A no longer needs');
});

test('the result compares each town alone, on the nearest split and together', () => {
  const r = together(payloadOf(aPoor));
  const html = togetherResultHtml(r, [{ label: 'Loremhold <b>', colour: '--town-1' }, { label: 'Ullamco Vale', colour: '--town-2' }]);
  assert.match(html, /2 towns/);
  assert.match(html, new RegExp(`${r.contested.length} shared tiles`));
  assert.ok(html.includes('Loremhold &lt;b&gt;'));
  assert.equal((html.match(/<tr><td>/g) ?? []).length, 2, 'a row per town');
  assert.ok(html.includes('data-i="0"') && html.includes('data-i="1"'), 'a fold per town');
  assert.match(html, new RegExp(`<td class="sov-ok"><span[^>]*>${r.towns[0].score.tax}%</span>`),
    'the starved town comes out better than on the nearest split');
});

test('a town is coloured only when the figure it shows changes', () => {
  const town = (score, split) => ({ x: 0, y: 0, alone: split, split, score });
  const html = togetherResultHtml({
    contested: [],
    towns: [
      town(s(65, { taxExact: 65.1, milsovBonus: 5 }), s(65, { taxExact: 65.6, milsovBonus: 10 })),
      town(s(55), s(47)),
    ],
  }, [{ label: 'Loremhold', colour: '--town-1' }, { label: 'Ullamco Vale', colour: '--town-2' }]);
  assert.match(html, /<td><span[^>]*>65%<\/span><\/td><\/tr>/, 'the same 65% is not marked down');
  assert.match(html, /<td class="sov-ok"><span[^>]*>55%/);
});
