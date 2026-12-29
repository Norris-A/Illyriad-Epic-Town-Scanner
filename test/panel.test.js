// The whole script in a real browser, over an invented map: what the panel's
// controllers do with a click, which the markup tests cannot see. Skipped where
// there is no browser to run.

import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';

import { browserPath, bundlePage, openPage } from '../scripts/browser.mjs';

const skip = !browserPath ? 'no Chrome or Edge' : typeof WebSocket === 'undefined' && 'needs Node 22+';

/** Runs in the page before the script: two towns of yours on open ground, and helpers. */
function setUp() {
  const data = {};
  for (let y = 90; y <= 110; y++) {
    for (let x = 90; x <= 110; x++) {
      data[`${y}|${x}`] = { sov: 1, hos: 1, b: 5, i: 5, rs: (x + y) % 2 ? '5|5|5|3|7' : '7|4|4|3|7' };
    }
  }
  const town = (TownName, X, Y) => ({ t: { TownName, Player: 'Tester', X, Y }, rd: 'Yours' });
  window.mapData = {
    x: 100, y: 100, zoom: 10, data, s: {}, t: { '100|98': town('Aton', 98, 100), '100|101': town('Bton', 101, 100) },
  };
  // A setting saved by one test would reach the next.
  localStorage.clear();
  window.$ = (sel) => document.querySelector('sov-scanner').shadowRoot.querySelector(sel);
  window.enter = (sel, value) => {
    const el = window.$(sel);
    el.value = value;
    for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true }));
  };
  window.until = async (sel) => {
    for (let i = 0; i < 200 && !window.$(sel); i++) await new Promise((r) => setTimeout(r, 50));
    return window.$(sel);
  };
}

let page;
before(async () => {
  if (skip) return;
  page = await openPage(`(${setUp})();${await bundlePage('src/main.js')}`, '!!window.__sovScanner');
});
after(() => page?.close());

/** A test whose `steps` run in a fresh page and return what `check` is given. */
const inPage = (name, steps, check) => test(name, { skip, timeout: 60000 }, async () => {
  await page.load();
  check(await page.evaluate(`(${steps})()`));
});

inPage('Scan says what it does on hover, and a blank title shows no tooltip', async () => {
  const hover = async (sel) => {
    window.$(sel).dispatchEvent(new PointerEvent('pointerover', { bubbles: true, composed: true }));
    await new Promise((r) => setTimeout(r, 350));
    return window.$('.sov-tip').hidden ? null : window.$('.sov-tip').textContent;
  };
  const scan = await hover('.sov-scan');
  window.$('.sov-status').title = '';
  return { scan, blank: await hover('.sov-status') };
}, ({ scan, blank }) => {
  assert.match(scan, /^Rank every tile/);
  assert.equal(blank, null);
});

inPage('a number past its limit is shown as the one in use', () => {
  window.enter('.sov-form input[data-key="rClaim"]', '9');
  window.enter('[data-upkeep="tradeOffice"]', '-2');
  window.enter('[data-cal="atTax"]', '25');
  window.enter('[data-focus="radius"]', '9');
  return ['input[data-key="rClaim"]', '[data-upkeep="tradeOffice"]', '[data-cal="atTax"]', '[data-focus="radius"]']
    .map((sel) => window.$(sel).value);
}, (shown) => assert.deepEqual(shown, ['6', '0', '25', '6']));

inPage('resetting Site Search leaves the gear menu and what the towns share alone', () => {
  window.enter('.sov-menu select[data-key="theme"]', 'parchment');
  for (const [key, value] of [['cityCount', 12], ['rClaim', 5], ['tMin', 20]]) {
    window.enter(`.sov-form input[data-key="${key}"]`, value);
  }
  window.$('.sov-reset').click();
  const { theme, cityCount, rClaim, tMin } = window.__sovScanner.settings;
  return { theme, cityCount, rClaim, tMin };
}, (s) => assert.deepEqual(s, { theme: 'parchment', cityCount: 12, rClaim: 3, tMin: 50 }));

inPage('a Food Only result is optimised on its own plots, without unticking the allocation', async () => {
  window.enter('.sov-form input[data-key="tMin"]', 0);
  window.enter('.sov-form select[data-key="plotMatch"]', 'food');
  window.$('.sov-scan').click();
  (await window.until('.sov-row')).click();
  window.$('.sov-optimise').click();
  const planned = () => window.$('.sov-focus-out .sov-note').textContent;
  const own = planned();
  window.$('.sov-focus-run').click();
  return { own, ticked: window.$('[data-focus="useConfiguredPlots"]').checked, next: planned() };
}, ({ own, ticked, next }) => {
  assert.match(own, /this tile’s own ratings/);
  assert.equal(ticked, true);
  assert.match(next, /City Configuration’s plot allocation/);
});

inPage('Several Towns opens a town that no tax runs', async () => {
  window.enter('[data-plot="iron"]', 0);
  window.enter('[data-plot="wood"]', 10);
  window.enter('[data-minimum="iron"]', 100);
  window.$('[data-tab="focus"]').click();
  window.$('[data-mode="several"]').click();
  window.$('.sov-together-run').click();
  (await window.until('.sov-together-plan')).open = true;
  return (await window.until('.sov-together-plan .sov-tax-at'))?.textContent;
}, (tax) => assert.equal(tax, '0%'));
