// Web Worker that runs a scan, or plans several towns together. build.mjs inlines
// it as a string, started from a Blob URL.

import { scoreSite } from './scoring.js';
import { sitePlanSettings } from './settings.js';
import { planTogether } from './together.js';
import {
  indexPayload,
  extractTowns,
  isCandidateSite,
  meetsSurroundings,
  neighbourhood,
  parseKey,
  parseRs,
} from './payload.js';

self.onmessage = (e) => {
  if (e.data.type === 'together') together(e.data);
  else scan(e.data);
};

const PROGRESS_MS = 100;

function together(request) {
  let tried = 0;
  let last = -Infinity;
  const result = planTogether({
    ...request,
    onTry(holders) {
      tried += 1;
      if (performance.now() - last < PROGRESS_MS) return;
      last = performance.now();
      self.postMessage({ type: 'progress', tried, holders });
    },
  });
  self.postMessage({ type: 'done', result });
}

function scan({ payload, settings }) {
  const idx = indexPayload(payload);
  const towns = extractTowns(payload);

  const keys = Object.keys(payload.data ?? {});
  const results = [];
  let incomplete = 0;    // sites whose claims run off screen
  let milsovShort = 0;   // sites only the minimum military bonus keeps off the list

  let done = 0;
  for (const key of keys) {
    const tile = payload.data[key];
    if (isCandidateSite(tile, key, idx, settings, towns).ok) {
      const neighbours = neighbourhood(payload, key, settings.rClaim, idx, settings);
      if (neighbours === null) {
        incomplete += 1;
      } else if (meetsSurroundings(payload, key, settings)) {
        // The claim ring is complete here, so a tile the payload lacks cannot
        // pass for a mismatch.
        const rs = parseRs(tile);
        const plan = scoreSite({ neighbours, settings: sitePlanSettings(settings, rs) });
        const taxed = plan.tMax >= settings.tMin;
        // milsovShortfall: no tax down to tMin reaches the minimum military bonus.
        if (taxed && plan.milsovShortfall) {
          milsovShort += 1;
        } else if (taxed) {
          // `rs` feeds the panel's Prefill button; with `neighbours` it lets the
          // panel re-plan at another tax without a new scan.
          results.push({ key, ...parseKey(key), rs, neighbours, ...plan });
        }
      }
    }

    if (++done % 100 === 0) {
      self.postMessage({ type: 'progress', done, total: keys.length });
    }
  }

  results.sort((a, b) => b.tMax - a.tMax || b.goldNet - a.goldNet);

  self.postMessage({
    type: 'done',
    results,
    incomplete,
    milsovShort,
    scanned: keys.length,
  });
}
