// The plan's military and upkeep notes. They are strings, so they are testable
// here without a browser.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  detailBodyHtml, milsovPlanHtml, taxTrack, upkeepLimitHtml,
} from '../src/ui/plan.js';
import { planSiteAt, prepareSite, scoreSiteFrom } from '../src/scoring.js';
import { DEFAULT_SETTINGS } from '../src/constants.js';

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
