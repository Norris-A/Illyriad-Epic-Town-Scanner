// The Optimal Sovereignty calculator. The maths is scoring.js's and is tested
// there; what is tested here is everything the optimiser decides on the way in —
// which allocation, which radius, which tile — and its refusals.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_FOCUS,
  parseFocus,
  focusRadius,
  focusSite,
  keptClaims,
  ownTowns,
  withoutKept,
} from '../src/focus.js';
import {
  DEFAULT_SETTINGS, PLOT_KEYS, PLOT_TOTAL, FOOD_CLAIM_LEVEL, MILSOV_UPKEEP_BY_LEVEL, BASIC_YIELD_L20,
} from '../src/constants.js';
import {
  tileKey, indexPayload, townRecord, neighbourhood, inWorld, isWaterTile,
  claimLevel,
} from '../src/payload.js';
import {
  scoreSite, claimUpkeep, distance, militaryBonus, planSiteAt,
} from '../src/scoring.js';
import { focusFormHtml, togetherTownsHtml } from '../src/ui/forms.js';
import { planGridHtml } from '../src/ui/grid.js';
import { claimHolderText, focusResultHtml, togetherProgressHtml } from '../src/ui/plan.js';
import { centredView, mapHash } from '../src/map-view.js';

const settings = { ...DEFAULT_SETTINGS, tMin: -1000 };

const close = (a, b, eps = 0.05) =>
  assert.ok(Math.abs(a - b) < eps, `expected ${a} ≈ ${b}`);

/**
 * A payload covering radius `r` around `cx`|`cy`, every tile claimable and rated
 * `rs`. The centre gets its own so the two allocations can be told apart.
 *
 * Tiles carry what the live game sends: `sov` and `hos` on plain land, and no
 * `set` field, which would make every tile settleable whatever those two say.
 */
function payloadAround({
  r = 3, rs = '5|5|5|5|5', centreRs = '4|4|4|4|9', cx = 100, cy = 100,
} = {}) {
  const data = {};
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      // Off-world tiles are left out, because the game has none to send.
      if (!inWorld(cx + dx, cy + dy)) continue;
      const centre = dx === 0 && dy === 0;
      data[tileKey(cy + dy, cx + dx)] = {
        sov: 1,
        hos: 1,
        b: 5,
        l: 2,
        rs: centre ? centreRs : rs,
      };
    }
  }
  return { data, s: {}, t: {} };
}

const run = (over = {}, s = settings, payload = payloadAround()) =>
  focusSite({ payload, focus: { ...DEFAULT_FOCUS, x: 100, y: 100, ...over }, settings: s });

// --- the form's contract with createPanel ---

test('the markup carries every hook the optimiser reads back out of it', () => {
  // Same reason as the settings form's version: createPanel cannot run under
  // Node, so a typo'd selector on either side has to show up here rather than as
  // a null dereference in the game.
  const html = focusFormHtml(DEFAULT_FOCUS, settings);
  const hooks = [
    'class="sov-focus-form"', 'class="sov-focus-run"', 'class="sov-town-pick"',
    'class="sov-focus-status"', 'class="sov-focus-out"', 'class="sov-legend sov-map-note"',
    'class="sov-map-pick sov-map-only sec"', 'class="sov-map-pick sec"',
    'data-mode="one"', 'data-mode="several"', 'class="sov-together-towns"',
    'class="sov-together-run"', 'data-only="one"', 'data-only="several"',
    'data-focus="x"', 'data-focus="y"', 'data-focus="radius"',
    'type="checkbox" data-focus="useConfiguredPlots"',
    'type="checkbox" data-focus="preserveSovereignty"',
    'type="checkbox" data-mirror-key="ownClaimsAvailable"', 'class="sov-plot-total"',
    ...PLOT_KEYS.map((p) => `data-mirror-plot="${p}"`),
  ];
  for (const hook of hooks) assert.ok(html.includes(hook), `markup is missing ${hook}`);
  assert.ok(!/undefined|null|\[object Object\]/.test(html), 'a field rendered a stray value');
});

test("Several Towns' progress carries every hook the pane fills in", () => {
  const html = togetherProgressHtml(3);
  for (const hook of ['sov-planning-text', 'sov-planning-tiles', 'sov-planning-cancel']) {
    assert.match(html, new RegExp(`class="[^"]*\\b${hook}\\b`), `markup is missing ${hook}`);
  }
});

test("Several Towns' list carries every hook the pane reads back out of it", () => {
  const html = togetherTownsHtml([
    { key: '1|2', label: 'Loremhold <b>', colour: '--town-1', ticked: true, goal: 'tax', floor: 25 },
    { key: '3|4', label: '3|4', colour: '--town-2', ticked: false, goal: 'military', floor: null, added: true },
    { key: '5|6', label: 'Tempor Fen', colour: '--town-3', ticked: false, goal: 'tax', floor: null },
  ], { tax: 20, military: null });
  for (const hook of ['data-town="1|2"', 'data-together="ticked"', 'data-together="goal"',
    'data-together="floor"', 'data-together-default="tax"', 'data-together-default="military"',
    'Loremhold &lt;b&gt;', 'value="25"', 'value="20"']) {
    assert.ok(html.includes(hook), `markup is missing ${hook}`);
  }
  assert.equal((html.match(/<button[^>]*sov-together-drop/g) ?? []).length, 1, 'only an added tile can be taken off');
  assert.match(html, /aria-label="Least troop production bonus for Loremhold[^>]*>\s*<span[^>]*>% troop production</);
  assert.match(html, /aria-label="Least tax for 3\|4">\s*<span[^>]*>% tax</);
  assert.match(html, /placeholder="20"[^>]*aria-label="Least troop production bonus for Tempor Fen"/,
    "a blank box shows its goal's figure for blank boxes");
  assert.match(html, /placeholder="—"[^>]*aria-label="Least tax for 3\|4"/);
  assert.equal((html.match(/ checked/g) ?? []).length, 1);
  assert.match(togetherTownsHtml([]), /None of your towns is on screen/);
});

test('the radius placeholder quotes the configured R_claim', () => {
  assert.match(focusFormHtml(DEFAULT_FOCUS, { ...settings, rClaim: 5 }), /placeholder="5"/);
});

// --- reading the inputs ---

test('the radius follows the configuration', () => {
  const { focus, errors } = parseFocus({ x: '12', y: '-7' });
  assert.deepEqual(errors, []);
  assert.equal(focus.x, 12);
  assert.equal(focus.y, -7);
  // Blank is "follow R_claim", which is not the same as 0 and not resolved here.
  assert.equal(focus.radius, null);
  assert.equal(focusRadius(focus, { rClaim: 4 }), 4);
});

test('a radius typed in overrides the configuration for that run only', () => {
  const { focus } = parseFocus({ x: 1, y: 1, radius: '5' });
  assert.equal(focus.radius, 5);
  assert.equal(focusRadius(focus, { rClaim: 2 }), 5);
  // The claim radius the engine supports is 1..6, as in the settings field.
  assert.equal(parseFocus({ x: 1, y: 1, radius: '99' }).focus.radius, 6);
  assert.equal(parseFocus({ x: 1, y: 1, radius: '0' }).focus.radius, 1);
});

test('coordinates are the only input that can fail', () => {
  assert.equal(parseFocus({ y: 5 }).errors.length, 1);
  assert.equal(parseFocus({ x: '', y: '' }).errors.length, 1);
  assert.deepEqual(parseFocus({ x: 0, y: 0 }).errors, [], '0|0 is a real tile');
});

// --- which allocation the centre tile is planned on ---

test('by default the centre tile is planned on the configured allocation', () => {
  const r = run();
  assert.equal(r.ok, true);
  assert.equal(r.plotSource, 'config');
  assert.deepEqual(r.plots, settings.plots);
});

test("turning it off plans the same tile on its own ratings", () => {
  const own = run({ useConfiguredPlots: false });
  assert.equal(own.plotSource, 'tile');
  assert.deepEqual(own.plots, { wood: 4, clay: 4, iron: 4, stone: 4, food: 9 });
  assert.notDeepEqual(own.plots, settings.plots);

  // 9 food plots against the configured 7 is a materially better tile, so the
  // two must not agree — otherwise the setting is not being applied.
  assert.ok(run().base.tMax < own.base.tMax, 'the allocation must change the ceiling');
});

test('ratings that are not a 25-plot allocation fall back rather than mislead', () => {
  // Water and other unsettleable terrain carry ratings that do not add to 25;
  // planning a city on those would report a tax no city could run.
  const water = payloadAround({ centreRs: '0|0|0|0|0' });
  const r = run({ useConfiguredPlots: false }, settings, water);
  assert.equal(r.plotSource, 'fallback');
  assert.deepEqual(r.plots, settings.plots);
  assert.match(r.plotNote, new RegExp(String(PLOT_TOTAL)));
});

// --- sovereignty the city already holds -------------------------------------

// Sovereignty is a town's, not a player's, so every fixture here has to say
// which town: one on the centre tile, and its player and name on each claim it
// holds.
const HOME = 'Labore Keep';
const NEXT_DOOR = 'Dolore Mill';
const PLAYER = 'Lord Placeholder';

/** The centre tile as a town of yours, in the record shape the live game sends. */
function withTown(payload, name = HOME, id = '1') {
  payload.t[tileKey(100, 100)] = {
    t: { TownName: name, TownId: id, X: '100', Y: '100', Player: PLAYER },
    rd: 'Yours',
  };
  return payload;
}

const ownClaim = (level, town = HOME) =>
  ({ rd: 'Yours', pn: PLAYER, sl: level, ss: 0, b: 'Unknown', t: town });

/** The same payload, with `n` of the nearest ring already claimed by `town`. */
function withOwnClaims(n = 3, level = 3, town = HOME) {
  const payload = withTown(payloadAround());
  const ring = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1]].slice(0, n);
  payload.s = {};
  for (const [dx, dy] of ring) {
    payload.s[tileKey(100 + dy, 100 + dx)] = ownClaim(level, town);
  }
  return payload;
}

test("a claim's level comes out of its sl field, and a bad one is refused", () => {
  assert.equal(claimLevel({ sl: 3, ss: 0 }), 3);
  // Charging a claim the wrong level is worse than not charging it at all.
  for (const bad of [{ sl: '?' }, { sl: 0 }, { sl: 9 }, { sl: 2.5 }, {}, null]) {
    assert.equal(claimLevel(bad), null, JSON.stringify(bad));
  }
});

test('only this town\'s own claims inside the radius are kept, and only readable ones', () => {
  const payload = withOwnClaims(3);
  // An alliance claim, one of yours with an unreadable level, one belonging to
  // another town of yours, and one naming no town at all. None may be billed to
  // this town, and only the second is a claim it would have kept.
  payload.s[tileKey(102, 100)] = { rd: 'Alliance', sl: 5, ss: 0 };
  payload.s[tileKey(100, 102)] = { rd: 'Yours', pn: PLAYER, t: HOME };
  payload.s[tileKey(98, 100)] = ownClaim(5, NEXT_DOOR);
  payload.s[tileKey(100, 98)] = { rd: 'Yours', pn: PLAYER, sl: 5, ss: 0 };
  const kept = keptClaims({
    payload,
    centre: { x: 100, y: 100 },
    radius: 2,
    idx: indexPayload(payload),
    chancery: 1,
    town: payload.t[tileKey(100, 100)],
  });
  assert.equal(kept.claims.length, 3, 'the alliance claim is not yours to keep');
  assert.equal(kept.unknownLevel, 1);
  assert.equal(kept.otherTown, 2, 'another town\'s claim, and one that names no town');
  // Level and distance are the whole of the bill, and both are known.
  const expected = [[1, 0], [0, 1], [-1, 0]]
    .reduce((sum, [dx, dy]) => sum + claimUpkeep(distance(dx, dy), 3).rp, 0);
  close(kept.rp, expected, 1e-9);
});

/**
 * The same payload, with the three corners already yours. Every tile here rates
 * the same food, so the corners are the ones a plan drops when the building cap
 * binds — which makes their bill pure cost, and the ceiling it takes visible.
 */
function withCornerClaims(level = 3) {
  const payload = withTown(payloadAround());
  payload.s = {};
  for (const [dx, dy] of [[2, 2], [-2, -2], [2, -2]]) {
    payload.s[tileKey(100 + dy, 100 + dx)] = ownClaim(level);
  }
  return payload;
}

test('preserving charges the research and gold the kept claims already cost', () => {
  const free = run({ preserveSovereignty: false }, settings, withTown(payloadAround()));
  const held = run({ preserveSovereignty: true }, settings, withCornerClaims());

  assert.ok(held.kept.claims.length === 3 && held.kept.rp > 0, 'precondition: something is kept');
  // Research already committed is research the plan may not spend, so the same
  // ground carrying claims reaches a lower ceiling than ground carrying none.
  assert.ok(held.base.tMax < free.base.tMax, 'kept claims must cost the site tax');

  // The gold bill is exact: the plan's own claims at 10:1, plus the kept ones.
  // goldNet moves by more than that, because a plan with less research to spend
  // also claims differently and holds a different tax — so the bill is what is
  // pinned here, and the direction is all that is asserted of the net.
  close(held.base.uGold, (held.base.uRp + held.kept.rp) * 10, 1e-6);
  close(free.base.uGold, free.base.uRp * 10, 1e-6);
  assert.ok(held.base.goldNet < free.base.goldNet, 'and must cost it gold');

  // The balance spends the kept claims' research along with the plan's own.
  const { surplus } = held.plan;
  close(surplus.base.rp - surplus.rp, held.plan.uRp + held.kept.rp, 1e-6);
});

test('kept claims are charged on top of what crafting keeps', () => {
  const crafting = { ...settings, craftedItems: { books: true, bows: true }, keepFromCrafting: true };
  const typed = { ...settings, resourceMinimums: { wood: 609, clay: 43, iron: 129, research: 150, gold: 48 } };
  const [a, b] = [crafting, typed].map((s) => run({ preserveSovereignty: true }, s, withCornerClaims()));
  assert.ok(a.kept.rp > 0);
  assert.equal(a.base.tMax, b.base.tMax);
  assert.deepEqual(a.plan.surplus, b.plan.surplus);
});

test('a kept claim is ground the plan may still use, and is charged the upgrade only', () => {
  const payload = withOwnClaims(3, 3);
  const held = run({ preserveSovereignty: true }, settings, payload);

  for (const k of held.kept.claims) {
    const n = held.neighbours.find((t) => t.dx === k.dx && t.dy === k.dy);
    assert.ok(n, `${k.dx},${k.dy} is kept but was never offered to the planner`);
    assert.equal(n.held, 3);
  }

  // Every kept tile here is food-bearing and nearest, so the plan takes them —
  // at two levels apiece, not five, the other three being already paid for.
  for (const k of held.kept.claims) {
    const t = held.base.tiles.find((c) => c.dx === k.dx && c.dy === k.dy);
    assert.ok(t, `${k.dx},${k.dy} was not claimed`);
    assert.equal(t.level, FOOD_CLAIM_LEVEL, 'food sovereignty is still a level 5 claim');
    close(t.rp, claimUpkeep(distance(k.dx, k.dy), FOOD_CLAIM_LEVEL, 1, 3).rp, 1e-9);
  }
});

test('a claim already at level 5 costs the food plan nothing to take', () => {
  const payload = withOwnClaims(1, 5);
  const held = run({ preserveSovereignty: true }, settings, payload);
  const [k] = held.kept.claims;
  const t = held.base.tiles.find((c) => c.dx === k.dx && c.dy === k.dy);
  assert.ok(t, 'a claim already at food level is food the city has');
  assert.equal(t.rp, 0);
  assert.equal(t.weight, 0);
});

/** A claim of this town's with a building standing on it. */
const standing = (sov, building, b) => ({ ...ownClaim(sov), ss: building, b });

test('claims beyond the radius are paid for and give what they give, but are left as they stand', () => {
  const s = { ...settings, milsovStructure: 'trainingGround' };
  const plan = (claims) => {
    const payload = withTown(payloadAround({ r: 5 }));
    payload.s = claims;
    return run({ preserveSovereignty: true }, s, payload);
  };
  const farm = tileKey(100, 104);
  const ground = tileKey(104, 100);
  const none = plan({});
  const held = plan({ [farm]: standing(3, 3, 'Farmstead'), [ground]: standing(2, 2, 'Training Ground') });

  const cost = claimUpkeep(4, 3).rp + claimUpkeep(4, 2).rp;
  close(held.kept.rp, cost, 1e-9);
  assert.equal(held.claimable, none.claimable, 'they are not ground to claim');
  for (const tax of [0, held.base.tMax]) {
    const p = planSiteAt(held.ctx, tax);
    assert.equal(p.tiles.find((t) => t.key === farm).level, 3, `the farm was raised at ${tax}%`);
    const m = p.milsov.find((t) => t.key === ground);
    assert.deepEqual([m.sovLevel, m.buildingLevel], [2, 2], `the building was raised at ${tax}%`);
    close(p.surplus.base.rp - p.surplus.rp, p.uRp + cost, 1e-6);
    assert.equal(p.milsovBonus, militaryBonus(p.milsov), 'its bonus counts');
    assert.ok(p.sFood >= 3, 'its food counts');
  }

  assert.match(focusResultHtml(held),
    /2 of those claims are beyond the radius, left unchanged and giving \+3% food production, \+10% spear unit production\./);
  assert.match(focusResultHtml(plan({ [farm]: ownClaim(3) })), /1 of those claims is beyond the radius, left unchanged\. No known buildings/);

  // Off screen, the claim is still paid for, and the building it cannot rate is owned up to.
  const payload = withTown(payloadAround());
  payload.s = { [farm]: standing(3, 3, 'Farmstead') };
  const unseen = run({ preserveSovereignty: true }, s, payload);
  close(unseen.kept.rp, claimUpkeep(4, 3).rp, 1e-9);
  assert.equal(unseen.unrated, 1);
});

test('a kept claim on a tile set to No Sov is given up, with its cost', () => {
  const { settings: planned, neighbours, kept } = run({ preserveSovereignty: true }, settings, withCornerClaims());
  const corners = neighbours.filter((n) => n.held);
  close(withoutKept(planned, corners.slice(1)).keptClaimRp, kept.rp / 3, 1e-9);
  const none = withoutKept(planned, corners);
  close(none.keptClaimRp, 0, 1e-9);
  close(none.resourceMinimums.research, 0, 1e-9);
  assert.equal(withoutKept(planned, neighbours.filter((n) => !n.held)), planned);
});

test('kept food claims stay in the plan at every tax, even on the building cap', () => {
  // Both kept tiles are the poorest, so a cap of five would rather spend their
  // slots on richer new claims.
  const payload = withTown(payloadAround({ rs: '5|5|5|5|10' }));
  payload.s = {
    [tileKey(100, 101)]: standing(5, 5, 'Farmstead'),
    [tileKey(101, 100)]: standing(3, 3, 'Farmstead'),
  };
  payload.data[tileKey(100, 101)].rs = '5|5|5|5|5';
  payload.data[tileKey(101, 100)].rs = '5|5|5|5|5';
  const held = run({ preserveSovereignty: true }, { ...settings, maxBuildings: 5 }, payload);
  assert.ok(held.base.tMax >= 1, 'precondition: the site holds a tax above 0%');
  for (let tax = 0; tax <= held.base.tMax; tax++) {
    const plan = planSiteAt(held.ctx, tax);
    const at = (dx, dy) => plan.tiles.find((t) => t.dx === dx && t.dy === dy);
    assert.equal(at(1, 0)?.level, 5, `Sov V dropped at ${tax}%`);
    assert.ok(at(0, 1)?.level >= 3, `Sov III dropped or lowered at ${tax}%`);
    assert.ok(plan.tiles.length <= 5, `over the cap at ${tax}%`);
  }
});

test('a kept military building stays, in its slot and paid for, raised only if planned', () => {
  const payload = withTown(payloadAround({ rs: '5|5|5|5|10' }));
  payload.s = { [tileKey(101, 101)]: standing(1, 1, 'Target Range') };
  for (const structure of [null, 'trainingGround', 'targetRange']) {
    const held = run(
      { preserveSovereignty: true }, { ...settings, maxBuildings: 5, milsovStructure: structure }, payload,
    );
    assert.ok(held.base.tMax >= 1, 'precondition: the site holds a tax above 0%');
    for (let tax = 0; tax <= held.base.tMax; tax++) {
      const plan = planSiteAt(held.ctx, tax);
      const range = plan.milsov.find((m) => m.dx === 1 && m.dy === 1);
      assert.equal(range?.structure, 'targetRange', `at ${tax}%`);
      if (structure === 'targetRange') assert.ok(range.buildingLevel >= 1, `lowered at ${tax}%`);
      else assert.deepEqual([range.sovLevel, range.buildingLevel], [1, 1], `changed at ${tax}%`);
      assert.ok(plan.tiles.length + plan.milsov.length <= 5, `over the cap at ${tax}%`);
      assert.ok(plan.milsovUpkeep >= MILSOV_UPKEEP_BY_LEVEL[1], `upkeep not charged at ${tax}%`);
    }
  }
});

test('a kept resource building adds its rating, by its own level, to production', () => {
  const payload = withTown(payloadAround());
  payload.s = { [tileKey(100, 101)]: standing(5, 3, 'Earthworks') };
  const short = { ...settings, upkeepBuildings: { geomancersRetreat: 4, cavalryParadeGround: 2 } };
  const { base } = run({ preserveSovereignty: true, claimResources: false }, short, payload);
  // Rated 5 for clay and at level 3 of 5, it adds 3 points; the buildings use 14,600 clay.
  assert.equal(base.binding, 'res');
  close(base.tMaxExact, 125 + 3 - (100 * 14600) / (5 * BASIC_YIELD_L20), 1e-9);
  close(base.surplus.base.clay - base.surplus.base.iron, (5 * BASIC_YIELD_L20 * 3) / 100, 1e-9);
});

// Whether you would give a claim back does not arise on one you are keeping.
test('preserving does not depend on "treat your own claims as available"', () => {
  const payload = withOwnClaims(3);
  const on = run({ preserveSovereignty: true }, { ...settings, ownClaimsAvailable: true }, payload);
  const off = run({ preserveSovereignty: true }, { ...settings, ownClaimsAvailable: false }, payload);
  assert.equal(on.base.tMax, off.base.tMax);
  assert.equal(on.neighbours.length, off.neighbours.length);
  for (const k of off.kept.claims) {
    assert.ok(
      off.neighbours.some((n) => n.dx === k.dx && n.dy === k.dy),
      `${k.dx},${k.dy} is kept but not plannable`,
    );
  }
});

// The claims are the same ground either way; preserving only says who has
// already paid for part of it.
test('preserving beats replanning the same tiles from scratch', () => {
  const payload = withOwnClaims(3, 3);
  const s = { ...settings, ownClaimsAvailable: true };
  const held = run({ preserveSovereignty: true }, s, payload);
  const rebuilt = run({ preserveSovereignty: false }, s, payload);
  assert.ok(held.base.tMax >= rebuilt.base.tMax - 1e-9,
    'levels already bought cannot make a site worse than buying them again');
});

test('nothing is kept when the setting is off, whatever the map holds', () => {
  const r = run({ preserveSovereignty: false }, settings, withOwnClaims(3));
  assert.deepEqual(r.kept, { claims: [], rp: 0, unknownLevel: 0, otherTown: 0 });
  assert.ok(r.neighbours.every((n) => n.held === 0), 'nothing is standing on ground left empty');
});

test("off, the town's own claims are ground to lay out again, at full price", () => {
  const payload = withOwnClaims(3, 3);
  const r = run({ preserveSovereignty: false }, settings, payload);
  assert.equal(r.homeTown, HOME);
  assert.equal(r.released, 3);
  assert.equal(r.settings.keptClaimRp, undefined, 'nothing ignored is charged');
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0]]) {
    const n = r.neighbours.find((t) => t.dx === dx && t.dy === dy);
    assert.ok(n, `${dx},${dy} is this town's own, so a rework may use it`);
    assert.equal(n.held, 0, 'and pays for every level of it');
  }
});

// A claim the rework leaves empty is not ground nobody holds, and the grid must
// not say it is.
test("off, the grid does not call the town's unused claims unclaimed", () => {
  const r = run({ preserveSovereignty: false }, settings, withCornerClaims());
  const html = planGridHtml(r.plan, { radius: r.radius, x: r.x, y: r.y });
  for (const at of ['102|102', '98|98', '102|98']) {
    const title = html.split('title="').find((t) => t.startsWith(`${at} — `))?.split('"')[0];
    assert.ok(title, `${at} has no tooltip`);
    assert.match(title, /^\S+ — Claimed, not used in this plan\n/, `${at}: ${title}`);
  }
});

// --- whose sovereignty it is ------------------------------------------------

// The shapes the client keeps in window.mapData: the town as a record, and a
// claim naming its town by bare name, with its levels in sl and ss.
test('claims in the live payload shape are matched to the town that holds them', () => {
  const payload = payloadAround({ cx: 360, cy: -3178 });
  payload.t = {
    '-3178|360': {
      t: {
        TownName: 'Loremhold', TownId: 1001, X: '360', Y: '-3178', Player: 'Lord Placeholder', Cap: 1,
      },
      r: 100,
      rd: 'Yours',
      v: 17,
      p: 2001,
    },
  };
  const claim = (t, sl, ss, b) => ({
    r: 100, rd: 'Yours', sl, ss, pn: 'Lord Placeholder', t, a: 'LOREM', b, v: 4.5, p: 2001,
  });
  payload.s = {
    '-3179|359': claim('Loremhold', 3, 3, 'Fishery'),
    '-3177|360': claim('Loremhold', 5, 4, 'Fishery'),
    '-3180|361': claim('Dolorbridge', 5, 4, 'Fishery'),
    '-3178|361': claim('Loremhold', 4, 3, 'Farmstead'),
  };

  const held = run({ x: 360, y: -3178, preserveSovereignty: true }, settings, payload);
  assert.equal(held.preserveTown, 'Loremhold');
  assert.equal(held.kept.claims.length, 3);
  assert.equal(held.kept.unknownLevel, 0);
  assert.equal(held.kept.otherTown, 1);
  assert.equal(held.neighbours.find((t) => t.dx === -1 && t.dy === -1).held, 3);
  assert.equal(held.neighbours.find((t) => t.dx === 0 && t.dy === 1).held, 5);
  const split = held.neighbours.find((t) => t.dx === 1 && t.dy === 0);
  assert.deepEqual([split.held, split.heldBuilding, split.heldStructure], [4, 3, 'farmstead']);
  assert.ok(!held.neighbours.some((t) => t.dx === 1 && t.dy === -2), "Dolorbridge's claim is not Loremhold's");

  const rework = run({ x: 360, y: -3178, preserveSovereignty: false }, settings, payload);
  assert.equal(rework.released, 3);
  assert.ok(rework.neighbours.some((t) => t.dx === 0 && t.dy === 1));
  assert.ok(!rework.neighbours.some((t) => t.dx === 1 && t.dy === -2));
});

test('a second city of yours keeps its own claims, and lends this one none', () => {
  const payload = withOwnClaims(3, 5, NEXT_DOOR);
  const held = run({ preserveSovereignty: true }, settings, payload);

  assert.equal(held.preserveTown, HOME);
  assert.equal(held.kept.claims.length, 0, 'the neighbour pays its own bill');
  assert.equal(held.kept.otherTown, 3);
  assert.equal(held.kept.rp, 0);
  // Unavailable on exactly the terms a stranger's claim is.
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0]]) {
    assert.ok(
      !held.neighbours.some((n) => n.dx === dx && n.dy === dy),
      `${dx},${dy} belongs to another town and must not be plannable`,
    );
  }

  // And preserving must not have changed what that setting does with them.
  const bare = run({ preserveSovereignty: false }, settings, payload);
  assert.equal(held.neighbours.length, bare.neighbours.length);
  assert.equal(held.base.tMax, bare.base.tMax);
});

test("another town's claim is free ground only where you would relinquish it", () => {
  const payload = withOwnClaims(3, 5, NEXT_DOOR);
  const s = { ...settings, ownClaimsAvailable: true };
  const held = run({ preserveSovereignty: true }, s, payload);
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0]]) {
    const n = held.neighbours.find((t) => t.dx === dx && t.dy === dy);
    assert.ok(n, `${dx},${dy} is a claim you would give back, so it is takeable`);
    assert.equal(n.held, 0, 'but its levels were bought by another town, not this one');
  }
});

test('a tile carrying no town of yours has no sovereignty of its own to keep', () => {
  const payload = withOwnClaims(3, 5);
  delete payload.t[tileKey(100, 100)];
  const held = run({ preserveSovereignty: true }, settings, payload);
  assert.equal(held.preserving, true);
  assert.equal(held.preserveTown, null);
  assert.deepEqual(held.kept, { claims: [], rp: 0, unknownLevel: 0, otherTown: 0 });
  assert.ok(held.neighbours.every((n) => n.held === 0));
});

// The live shape of a stranger's town, where neither the town nor its claims
// carry a relation, beside another player's claim under the same town name.
test("only the town's own player's claims are its own, whatever the relation", () => {
  const payload = payloadAround({ cx: 445, cy: -3241 });
  payload.t = {
    '-3241|445': {
      t: { TownName: 'Amet Hollow', TownId: 1003, X: '445', Y: '-3241', Player: 'Baron Elit' },
    },
  };
  const claim = (pn, sl) => ({ sl, ss: 0, pn, t: 'Amet Hollow', a: 'IPSM', b: 'Unknown' });
  payload.s = {
    '-3242|444': claim('Baron Elit', 5),
    '-3240|445': claim('Baron Elit', 4),
    '-3241|446': claim('Old Incididunt', 5),
  };

  const held = run({ x: 445, y: -3241, preserveSovereignty: true }, settings, payload);
  assert.equal(held.preserveTown, 'Amet Hollow');
  assert.equal(held.kept.claims.length, 2);
  assert.ok(!held.neighbours.some((t) => t.dx === 1 && t.dy === 0), "Old Incididunt's Amet Hollow is not Baron Elit's");
});

// The live shape of an alliance member's town, ringed by its own claims and one
// of another town of that player's.
test("another player's town keeps its own claims, and only those", () => {
  const payload = payloadAround({ cx: 632, cy: -2678 });
  payload.t = {
    '-2678|632': {
      t: {
        TownName: '01. Magna Keep', TownId: 1002, X: '632', Y: '-2678', Player: 'Lady Sitamet',
      },
      r: 100,
      rd: 'Alliance',
    },
  };
  const claim = (t, sl) => ({
    r: 100, rd: 'Alliance', sl, ss: 0, pn: 'Lady Sitamet', t, a: 'LOREM', b: 'Unknown',
  });
  payload.s = {
    '-2679|631': claim('01. Magna Keep', 4),
    '-2678|631': claim('01. Magna Keep', 3),
    '-2677|630': claim('03. Aliqua Spire', 1),
  };

  const held = run({ x: 632, y: -2678, preserveSovereignty: true }, settings, payload);
  assert.equal(held.preserveTown, '01. Magna Keep');
  assert.equal(held.kept.claims.length, 2);
  assert.equal(held.kept.otherTown, 0, 'none of them are yours');
  assert.equal(held.neighbours.find((t) => t.dx === -1 && t.dy === -1).held, 4);
  assert.equal(held.neighbours.find((t) => t.dx === -1 && t.dy === 0).held, 3);
  assert.ok(!held.neighbours.some((t) => t.dx === -2 && t.dy === 1), "Aliqua Spire's claim is not Magna Keep's");

  const rework = run({ x: 632, y: -2678, preserveSovereignty: false }, settings, payload);
  assert.equal(rework.released, 2);
  assert.equal(rework.neighbours.find((t) => t.dx === -1 && t.dy === -1).relaid, true);
  assert.ok(!rework.neighbours.some((t) => t.dx === -2 && t.dy === 1));
});

test('a claim naming the town by id rather than by name is still its own', () => {
  const payload = withOwnClaims(3, 5, '1');
  const held = run({ preserveSovereignty: true }, settings, payload);
  assert.equal(held.kept.claims.length, 3);
  assert.equal(held.kept.otherTown, 0);
});

test('a claim whose level will not read is planned as bare ground', () => {
  const payload = withOwnClaims(1);
  payload.s[tileKey(100, 101)] = { rd: 'Yours', pn: PLAYER, t: HOME };
  const held = run({ preserveSovereignty: true }, settings, payload);
  assert.equal(held.kept.unknownLevel, 1);
  const n = held.neighbours.find((t) => t.dx === 1 && t.dy === 0);
  assert.equal(n.held, 0, 'a level nobody read is charged in full rather than guessed');
});

// --- picking one of your own towns ------------------------------------------

// A town is only offered where the payload carries its tile as well as its `t`
// entry, so a fixture has to supply both.
const tiles = (...at) => Object.fromEntries(at.map(([y, x]) => [tileKey(y, x), { sov: 1 }]));
const townAt = (name, x, y, rd) => ({ t: { TownName: name, X: String(x), Y: String(y) }, rd });

test('the picker lists your own towns, named, and no one else’s', () => {
  const payload = {
    data: tiles([-3178, 360], [-3000, 100], [-3100, 200], [-3200, 400]),
    s: {},
    t: {
      [tileKey(-3178, 360)]: townAt('Labore Keep', 360, -3178, 'Yours'),
      [tileKey(-3000, 100)]: townAt('Dolore Mill', 100, -3000, 'Yours'),
      [tileKey(-3100, 200)]: townAt('Fort Grey', 200, -3100, 'Alliance'),
      [tileKey(-3200, 400)]: townAt('Redhold', 400, -3200),
    },
  };
  assert.deepEqual(ownTowns(payload), [
    { x: 100, y: -3000, name: 'Dolore Mill', label: 'Dolore Mill (100|-3000)' },
    { x: 360, y: -3178, name: 'Labore Keep', label: 'Labore Keep (360|-3178)' },
  ], 'sorted by name, and only the ones that are yours');
});

// The `t` block is keyed off claiming towns rather than the viewport, so the
// same town can arrive under more than one key.
test('a town listed twice is offered once', () => {
  const town = townAt('Labore Keep', 360, -3178, 'Yours');
  const payload = {
    data: tiles([-3178, 360]), s: {}, t: { 'a|b': town, [tileKey(-3178, 360)]: town },
  };
  assert.equal(ownTowns(payload).length, 1);
});

test('a town with no record is offered by position', () => {
  const payload = {
    data: tiles([-3178, 360]), s: {}, t: { [tileKey(-3178, 360)]: { rd: 'Yours' } },
  };
  assert.deepEqual(ownTowns(payload), [{ x: 360, y: -3178, name: '', label: '360|-3178' }]);
});

// The `t` block reaches past the tiles on screen, so it can name a town whose
// ground is off screen. Offering one leads straight to the optimiser refusing
// the centre it was just handed.
test('a town the payload has no tile for is not offered', () => {
  const t = { [tileKey(-3178, 360)]: townAt('Labore Keep', 360, -3178, 'Yours') };
  assert.deepEqual(ownTowns({ data: {}, s: {}, t }), []);
  assert.equal(ownTowns({ data: tiles([-3178, 360]), s: {}, t }).length, 1);
});

test('no payload and no towns are both an empty list, not a throw', () => {
  assert.deepEqual(ownTowns({ data: {}, s: {}, t: {} }), []);
  assert.deepEqual(ownTowns({}), []);
});

// Which property carries the record is undocumented, so it is found by its keys.
test('a town record is read for its name and position, whatever carries it', () => {
  const rec = {
    TownName: 'Loremhold', TownId: 1001, X: '360', Y: '-3178', Population: '6720', Cap: 1,
  };
  const payload = {
    data: tiles([-3178, 360]), s: {}, t: { [tileKey(-3178, 360)]: { t: rec, rd: 'Yours', v: 9 } },
  };
  assert.deepEqual(ownTowns(payload), [
    { x: 360, y: -3178, name: 'Loremhold', label: 'Loremhold (360|-3178)' },
  ]);

  assert.equal(townRecord({ t: rec }), rec, 'a nested record was not found');
  assert.equal(townRecord(rec), rec, 'a bare record was not found');
  assert.equal(townRecord({ rd: 'Yours', v: 9 }), null);
  assert.equal(townRecord({ t: { TownName: 'Loremhold', X: '', Y: '' } }), null,
    'a record without a position is not a position');
});

// --- the refusals ---

test('a tile off screen is named, not silently skipped', () => {
  const r = focusSite({
    payload: payloadAround(),
    focus: { ...DEFAULT_FOCUS, x: 500, y: 500 },
    settings,
  });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'centre-missing');
  assert.match(r.message, /500\|500/);
});

test('a radius reaching past the payload refuses, and says by how much', () => {
  // The scan's rule — never score on partial data — with the count the user
  // needs in order to know how far to pan.
  const r = run({ radius: 4 }, settings, payloadAround({ r: 3 }));
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'incomplete');
  assert.equal(r.ring, 80);
  assert.equal(r.missing, 80 - 48);
  assert.match(r.message, /radius 4/);
});

// The route the game itself writes on every move, so following it moves the map.
test('the map is centred at its own zoom, or out far enough for the radius', () => {
  assert.equal(mapHash(centredView(360, -3170, 9, 3)), '#/World/Map/360/-3170/9');
  assert.equal(mapHash(centredView(360, -3170, 2, 3)), '#/World/Map/360/-3170/3');
});

test('no payload at all is a distinct answer from a missing tile', () => {
  const r = focusSite({ payload: null, focus: { ...DEFAULT_FOCUS, x: 1, y: 1 }, settings });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'no-payload');
});

test('a site no settable tax holds is planned at 0%, not at a negative rate', () => {
  // The game's tax field runs 0 to 100, so a ceiling below 0 is not a rate to
  // plan at. The answer is still the arithmetic — at 0%, where production is at
  // its maximum — with the food it is short by on the balance.
  const barren = payloadAround({ rs: '5|5|5|5|2', centreRs: '5|5|5|5|5' });
  const r = run({}, settings, barren);
  assert.equal(r.ok, true);
  assert.equal(r.holdsNoTax, true);
  assert.ok(r.base.tMax < 0, 'the fixture must hold no tax for this to mean anything');
  assert.equal(r.plan.tax, 0);
  assert.equal(r.plan.runs, false);
  assert.ok(r.plan.surplus.food < 0, 'the shortfall is what the reader is here for');
  // The plan is still the best one there is at that tax, not an empty one.
  assert.ok(r.plan.sFood > 0);
});

test('a site that does hold its tax opens at its ceiling, short of nothing', () => {
  const r = run();
  assert.equal(r.holdsNoTax, false);
  assert.equal(r.plan.tax, r.base.tMax);
  assert.equal(r.plan.runs, true);
});

// --- the edge of the world ---

test('the world ends where the map does, on all four sides', () => {
  assert.equal(inWorld(0, 0), true);
  assert.equal(inWorld(-1000, -3300), true);
  assert.equal(inWorld(1000, 1000), true);
  assert.equal(inWorld(-1001, 0), false);
  assert.equal(inWorld(1001, 0), false);
  assert.equal(inWorld(0, -3301), false);
  assert.equal(inWorld(0, 1001), false);
});

test('a site on the map edge is scored against the tiles that exist', () => {
  // 928|-3300 sits on the southern edge: three of the seven rows a radius 3
  // ring wants are off the world, so the ring is 27 tiles rather than 48. No
  // amount of panning would ever deliver them, so refusing would refuse forever.
  const payload = payloadAround({ r: 3, cx: 928, cy: -3300 });
  const r = focusSite({
    payload,
    focus: { ...DEFAULT_FOCUS, x: 928, y: -3300, radius: 3 },
    settings,
  });
  assert.equal(r.ok, true);
  assert.equal(r.ring, 27);
  assert.equal(r.claimable, 27);
});

test('on the edge, a tile that could have loaded still refuses', () => {
  const payload = payloadAround({ r: 3, cx: 928, cy: -3300 });
  delete payload.data[tileKey(-3299, 927)];
  const r = focusSite({
    payload,
    focus: { ...DEFAULT_FOCUS, x: 928, y: -3300, radius: 3 },
    settings,
  });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'incomplete');
  assert.equal(r.missing, 1);
  assert.equal(r.ring, 27);
});

test('the scan reaches the same sites the optimiser does', () => {
  // neighbourhood is what the worker calls, and it is null-or-nothing: an edge
  // site returning null is a site the scan lists as Incomplete and never scores.
  const payload = payloadAround({ r: 3, cx: 928, cy: -3300 });
  const ring = neighbourhood(payload, tileKey(-3300, 928), 3, indexPayload(payload), settings);
  assert.equal(ring.length, 27);
});

// --- the answer itself ---

test('the optimiser is the scan engine, not a second model of it', () => {
  const r = run({ useConfiguredPlots: true });
  const direct = scoreSite({
    neighbours: r.ctx.byDistance.map(({ dx, dy, food, key, i }) => ({ dx, dy, food, key, i })),
    settings: { ...settings, plots: settings.plots, rClaim: r.radius },
  });
  assert.equal(r.base.tMax, direct.tMax);
  assert.equal(r.base.sFood, direct.sFood);
});

test('plain land off the live map is settleable', () => {
  // The whole fixture is this shape, so this pins what the rest of the file is
  // planning on. Reading `set` raw calls a perfectly good tile unsettleable.
  const r = run();
  assert.equal(r.ok, true);
  assert.equal(r.centre.settleable, true);
});

test('the candidacy filters do not apply — an owned, settled tile still plans', () => {
  const payload = payloadAround();
  // A town tile as the live payload sends one: `hos`, and no `sov`.
  delete payload.data[tileKey(100, 100)].sov;
  payload.s = { [tileKey(100, 100)]: { rd: 'Yours' } };
  payload.t = { [tileKey(100, 100)]: { t: { TownName: 'Town', X: '100', Y: '100' } } };

  const r = run({}, settings, payload);
  assert.equal(r.ok, true, 'the scan would have excluded this tile; the optimiser must not');
  assert.equal(r.centre.settleable, false);
  assert.equal(r.centre.isTown, true);
  assert.equal(r.centre.claimedBy, 'Yours');
});

test('a payload that still carries set is answered by it, either way', () => {
  // Older payloads state it outright, and that outranks the terrain the rest of
  // these tests infer from, including where the two disagree.
  const yes = payloadAround();
  delete yes.data[tileKey(100, 100)].sov;
  yes.data[tileKey(100, 100)].set = 1;
  assert.equal(run({}, settings, yes).centre.settleable, true);

  const no = payloadAround();
  no.data[tileKey(100, 100)].set = 0;
  assert.equal(run({}, settings, no).centre.settleable, false);
});

test('the neighbourhood still respects claimability', () => {
  const payload = payloadAround();
  // Four tiles taken by someone else are four tiles the plan cannot use.
  for (const k of [tileKey(100, 101), tileKey(100, 99), tileKey(101, 100), tileKey(99, 100)]) {
    payload.s[k] = { rd: 'Enemy' };
  }
  const r = run({ radius: 1 }, settings, payload);
  assert.equal(r.ring, 8);
  assert.equal(r.claimable, 4);
});

test('barren land is land, whatever its resource ratings say', () => {
  // Barren Wastes rate 0|0|0|0|0 and are ordinary Plains to the game: they take
  // a Production Structure, which water does not. Read as water, they would be
  // struck off every military plan.
  const payload = payloadAround();
  payload.data[tileKey(101, 101)] = { sov: 1, hos: 1, b: 1, l: 2, rs: '0|0|0|0|0' };
  const r = run({ radius: 3 }, settings, payload);
  assert.equal(r.neighbours.find((t) => t.key === tileKey(101, 101)).water, false);

  assert.equal(isWaterTile({ b: 20, rs: '0|0|0|0|10' }), true);
  // No biome at all is the only case the ratings still answer.
  assert.equal(isWaterTile({ rs: '0|0|0|0|0' }), true);
  assert.equal(isWaterTile({ rs: '5|5|5|5|5' }), false);
});

test('claimable water is planned for food but never for a structure', () => {
  // Tiles as the game sends them, not as the engine's other tests fake them:
  // a ring of claimable water rated on food alone, one land corner, and one
  // `brg` tile carrying no `sov`. The water outrates the land on food, so a
  // pass that took the flag for "worthless" would still satisfy the milsov
  // assertion below while quietly throwing the food plan away.
  const payload = { data: {}, s: {}, t: {} };
  const land = (rs) => ({ sov: 1, hos: 1, b: 4, l: 1, rs });
  const water = { sov: 1, b: 20, l: 0, rs: '0|0|0|0|10' };
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      payload.data[tileKey(100 + dy, 100 + dx)] = { ...water };
    }
  }
  payload.data[tileKey(100, 100)] = land('4|4|4|4|9');
  payload.data[tileKey(98, 98)] = land('5|5|5|5|5');
  payload.data[tileKey(102, 102)] = { b: 20, l: 0, brg: 1, rs: '0|0|0|0|0' };

  const r = focusSite({
    payload,
    focus: { ...DEFAULT_FOCUS, x: 100, y: 100, radius: 2 },
    settings: { ...DEFAULT_SETTINGS, tMin: -1000, milsovStructure: 'joustingYard' },
  });

  assert.equal(r.ok, true);
  assert.equal(r.claimable, 23, 'only the dead water tile is unclaimable');
  assert.ok(r.base.tiles.some((t) => t.water), 'water is the best food here and was skipped');
  for (const m of [...r.base.milsov, ...r.plan.milsov]) {
    assert.equal(m.water, false, `a Jousting Yard was placed on water at ${m.key}`);
  }
});

test('a claimed tile says who holds it, in words', () => {
  assert.equal(claimHolderText('Yours'), 'One of your towns holds sovereignty on this tile.');
  assert.equal(claimHolderText('Alliance'), 'An alliance member holds sovereignty on this tile.');
  // The live payload sends this one with a trailing space.
  assert.equal(claimHolderText('Confed '), 'A confederate holds sovereignty on this tile.');
  assert.equal(claimHolderText('someone'), 'Another player holds sovereignty on this tile.');
});
