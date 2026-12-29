// The plan's military and upkeep notes. They are strings, so they are testable
// here without a browser.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  claimGainHtml, detailBodyHtml, milsovPlanHtml, resourcePlanHtml, taxTrack, upkeepLimitHtml,
} from '../src/ui/plan.js';
import { planSiteAt, prepareSite, scoreSiteFrom } from '../src/scoring.js';
import { DEFAULT_SETTINGS } from '../src/constants.js';
import { milsovBlockedText } from '../src/ui/format.js';
import { planGridHtml } from '../src/ui/grid.js';

// The no-military shape: T_res is Infinity, which is what scoreSite returns for
// the common case. The tax is the whole number the plan is made at; the ceiling
// it was floored from travels beside it.
const row = (over = {}) => ({
  x: 360, y: -3178, tMax: 56, tMaxExact: 56.6, binding: 'food', sFood: 100,
  uRp: 1000, uGold: 10000, goldNet: 62901,
  milsov: [], milsovBonus: 0, milsovUpkeep: 0, milsovRp: 0, milsovGold: 0,
  milsovMinTax: null, milsovMinBonusAt: null,
  resCeiling: Infinity, resBinding: null, resImpossible: false,
  ...over,
});

/** A plan with military sovereignty on it, as scoreSite returns one. */
const withMil = (over = {}) => row({
  milsov: [
    { buildingLevel: 3, sovLevel: 3 },
    { buildingLevel: 1, sovLevel: 1 },
    { buildingLevel: 1, sovLevel: 1 },
  ],
  milsovBonus: 25, milsovUpkeep: 900, milsovRp: 120.4, milsovGold: 1204,
  ...over,
});

test('each kind of building has its own line, naming the units it trains', () => {
  const html = milsovPlanHtml(row({
    milsov: [
      { structure: 'trainingGround', buildingLevel: 3 },
      { structure: 'bladesmith', buildingLevel: 1 },
      { structure: 'joustingYard', buildingLevel: 2 },
      { structure: 'joustingYard', buildingLevel: 1 },
    ],
  }));
  const lines = html.split('</p>').map((l) => l.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  assert.match(lines[0], /^\+15% spear unit production 1× Sov III, upkeep 600/);
  assert.match(lines[1], /^Bladesmith 1× Sov I, upkeep 150/);
  assert.match(lines[2], /^\+15% cavalry unit production 1× Sov II \+ 1× Sov I, upkeep 450/);
});

// The bonus is what the tax bought; the composition and the bill are how it was
// reached.
test('the panel leads with the bonus and demotes the upkeep', () => {
  const html = milsovPlanHtml(withMil());
  assert.match(html, /<b class="sov-mil-bonus">\+25%<\/b>/);
  // The bonus comes before the level split, which comes before the bill.
  assert.ok(html.indexOf('+25%') < html.indexOf('1× Sov III'), 'the split outranks the bonus');
  assert.ok(html.indexOf('1× Sov III') < html.indexOf('upkeep 900'), 'the bill outranks the split');
  // Everything after the headline is hint weight.
  assert.match(html, /<span class="sov-hint">1× Sov III \+ 2× Sov I, upkeep 900\/hr/);
  assert.equal(milsovPlanHtml(row()), '', 'nothing placed, nothing to say');
  assert.equal(milsovPlanHtml(null), '');
});

test('at the highest tax the limit marked is the site\'s, not what later claims used up', () => {
  const surplus = { tax: 56, base: { food: 10, rp: 10 }, food: 1, rp: 0, buildingUpkeep: {} };
  const plan = row({ tax: 56, surplus, binding: 'rp', tiles: [], free: [] });
  const html = detailBodyHtml(plan, { ...plan, binding: 'food' }, { radius: 1 });
  assert.match(html, /Food <span[^>]*>limit/);
  assert.equal(html.match(/>limit</g).length, 1);
});

const earthworks = (level, over = {}) => ({
  dx: level, dy: 0, d: level, structure: 'earthworks', sovLevel: level, buildingLevel: level,
  rs: { wood: 5, clay: 5, iron: 5, stone: 5, food: 5 }, rp: 10 * level * level, gold: 100 * level * level,
  ...over,
});

test('resource claims say what they add and what they cost, a kept one only what it adds', () => {
  const surplus = { structures: { clay: 1015.2 } };
  const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  assert.equal(text(resourcePlanHtml(row({ surplus, resources: [earthworks(5), earthworks(3)] }))),
    '+8% clay production 1× Sov V + 1× Sov III Earthworks: 1,015 clay/hr, for 340 research and 3,400 gold an hour.');
  assert.doesNotMatch(resourcePlanHtml(row({ surplus, resources: [earthworks(3, { rp: 0, gold: 0 })] })), /gold/);
  assert.equal(resourcePlanHtml(row()), '');
});

test('the gain names both what the claims cost and the tax they could buy instead', () => {
  const plan = row({ goldNet: 6937 });
  const without = row({ goldNet: 16619, milsovBonus: 67 });
  assert.match(claimGainHtml({ without, sameBonus: row({ tax: 40, goldNet: 32588 }) }, plan),
    /\+67% at this tax, and 9,682 more gold\/hr\. With them, \+67% fits at 40% tax, with 32,588 gold\/hr/);
  assert.doesNotMatch(claimGainHtml({ without, sameBonus: null }, plan), /With them/);
  assert.match(claimGainHtml({ without: null, sameBonus: null }, plan), /does not run at this tax/);
  assert.equal(claimGainHtml(null, plan), '');
});

test('no military names the resource claims among what took the ground', () => {
  assert.match(milsovBlockedText(row({ milsovBlocked: 'tiles' })), /went to the food plan$/);
  assert.match(milsovBlockedText(row({ milsovBlocked: 'tiles', resources: [earthworks(5)] })),
    /went to the food and resource claims$/);
});

test('the grid draws a resource claim as its own kind', () => {
  const html = planGridHtml({ free: [], tiles: [], milsov: [], resources: [earthworks(3)] }, { x: 10, y: 20, radius: 3 });
  assert.match(html, /sov-cell-basic[^>]*title="13\|20 — Sov III Earthworks claim\nLevel 3 Earthworks · \+3% clay\n/);
  assert.match(html, /Resource claim<\/span>/);
  assert.doesNotMatch(planGridHtml({ milsov: [] }, { radius: 1 }), /Resource claim/);
});

// A ceiling the site can never reach is not information. The plan below is
// capped at 78%, so a stone limit of 161.1% tells the reader nothing they can
// act on — and reading it as a warning is worse than not seeing it.
test('the upkeep limit is stated only when the site could hit it', () => {
  const at = (over) => upkeepLimitHtml(row({ tMax: 78, resBinding: 'stone', ...over }));
  assert.equal(at({ resCeiling: 161.1 }), '', 'a limit above the ceiling must be silent');
  assert.equal(at({ resCeiling: 78 }), '', 'a limit at the ceiling binds nothing further');
  assert.equal(at({ resCeiling: Infinity }), '', 'nothing to pay, nothing to say');
  assert.match(at({ resCeiling: 60 }), /Upkeep limit: 60\.0% tax/);
  assert.match(at({ resCeiling: 60 }), /stone production no longer covers it/);
});

// The one case with no number: no plots of the binding resource means the
// upkeep is unpayable at any tax, which is a warning rather than a limit.
test('an unpayable upkeep is flagged, not silenced', () => {
  const html = upkeepLimitHtml(row({ resImpossible: true, resBinding: 'stone', tMax: 78 }));
  assert.match(html, /class="sov-flag"/, 'this one is a warning, not a hint');
  assert.match(html, /no stone plots/);
  assert.match(html, /cannot be paid at any tax/);
});

// The slider's track, and the shortfall line over a plan at a tax the city does
// not run at.

// Each stop's share of the track, between the thumb's insets.
const shares = (track) => [...track.matchAll(/\* (-?[\d.]+)\)/g)].map((m) => Number(m[1]));
const colours = (track) => track.match(/var\(--tax-\w+\)/g);

test('the track is green over the taxes the city runs at, red over the rest', () => {
  const runs = Array.from({ length: 101 }, (_, t) => t >= 10 && t <= 28);
  const track = taxTrack(runs);
  assert.deepEqual(colours(track), ['var(--tax-loss)', 'var(--tax-run)', 'var(--tax-loss)']);
  // Each colour changes halfway between the last tax of one run and the first of the next.
  assert.deepEqual(shares(track), [-0.005, 0.095, 0.095, 0.285, 0.285, 1.005]);
  assert.deepEqual(colours(taxTrack(runs.map(() => true))), ['var(--tax-run)']);
});

test('a plan outside the green stretch names what runs short', () => {
  const ring = [];
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -2; dy <= 2; dy++) {
      if (dx || dy) ring.push({ dx, dy, food: Math.abs(dx) <= 1 && Math.abs(dy) <= 1 ? 9 : 0 });
    }
  }
  const settings = {
    ...DEFAULT_SETTINGS, cityConsumption: 32200, overflowingInsight: true,
    milsovStructure: 'trainingGround', tMin: 0,
  };
  const ctx = prepareSite({ neighbours: ring, settings });
  const base = scoreSiteFrom(ctx);
  const geom = { radius: 2, x: 0, y: 0 };
  const at = (tax) => detailBodyHtml(planSiteAt(ctx, tax, { bestEffort: true }), base, geom);
  assert.match(at(0), /<p class="sov-short"><span class="sov-bad"><img[^>]*>−[\d,]+ gold\/hr<\/span><\/p>/);
  assert.match(at(100), /−[\d,]+ food\/hr/);
  assert.doesNotMatch(at(base.tMax), /sov-short/);
});
