// Site Search's results table as markup. No DOM.

import { GLYPHS } from '../app-icons.js';
import { ICONS } from '../game-icons.js';
import {
  attr, count, escapeHtml, limitHtml, MILSOV_BLOCKED_TEXT, plural, unitProductionText,
} from './format.js';

/** What the scan covered and how many sites it found. */
export function scanSummaryText(scan) {
  return `Centred on ${scan.x}|${scan.y} · ${count(scan.scanned)} tiles checked · ${
    count(scan.candidates)} site${scan.candidates === 1 ? '' : 's'} found`;
}

/**
 * The Military column: the free bonus, or a dash whose hover says why there is
 * none, then a pill when the minimum bonus is met at a lower tax.
 */
function militaryCellHtml(r) {
  const why = r.milsovBlocked
    ? `No military sovereignty fits here for free: ${
      MILSOV_BLOCKED_TEXT[r.milsovBlocked] ?? 'nothing was left over'}.`
    : null;
  const bonus = r.milsovBonus
    ? `<b class="sov-mil-v">+${r.milsovBonus}%</b>`
    : `<span class="sov-dash"${attr('title', why)}>–</span>`;
  const min = r.milsovMinTax == null ? '' : `<span class="sov-pill sov-pill-warn" title="${
    escapeHtml(`This site reaches your minimum military bonus (+${r.milsovMinBonusAt}%) `
      + `at ${r.milsovMinTax.toFixed(0)}% tax, against the ${r.tMax.toFixed(0)}% it holds `
      + 'on food alone. Open the row and drag the tax slider to see the trade.')}"><img src="${
    ICONS.troops}" alt="">min at ${r.milsovMinTax.toFixed(0)}%</span>`;
  return bonus + min;
}

/**
 * The results pane: the scan summary, shown even when nothing was found, an
 * empty line for the map markers' note, and the table. The first ten rows are
 * numbered as on the map. The Military heading names the units the scan's
 * `structure` trains faster.
 */
export function resultsHtml(results, summary, structure) {
  const head = `<p class="sov-meta">${GLYPHS.target}${summary}</p>
    <p class="sov-warn sov-stale" hidden>Settings changed since this scan. Scan again to update.</p>`;
  if (!results?.length) return `${head}<p class="sov-note">No available sites matched your settings.</p>`;
  const rows = results.slice(0, 200).map((r, n) => `
        <tr class="sov-row" data-n="${n}" tabindex="${n ? -1 : 0}">
          <td class="sov-at"><span class="sov-rank${n < 10 ? ' sov-rank-top' : ''}">${n + 1}</span>${
  r.x}|${r.y}</td>
          <td class="sov-tax-cell"${Number.isFinite(r.tMaxExact)
    ? ` title="${r.tMaxExact.toFixed(2)}% before rounding down: tax is set in whole numbers."`
    : ''}><b>${Number.isFinite(r.tMax) ? r.tMax.toFixed(0) : r.tMax}%</b>${limitHtml(r)}</td>
          <td>${r.surplus ? count(Math.round(r.surplus.food)) : ''}</td>
          <td>${r.uRp.toFixed(0)}</td>
          <td>${count(Math.round(r.goldNet))}</td>
          <td class="sov-mil-cell">${militaryCellHtml(r)}</td>
        </tr>`).join('');
  return `
        ${head}
        <p class="sov-legend sov-map-note"></p>
        <table>
          <thead><tr><th>Site</th>
            <th title="The highest tax this site holds on food alone, and the icon of what stops it going higher">Max Tax</th>
            <th title="Spare food per hour at that tax">Food</th>
            <th title="Research per hour the claims cost">Research</th>
            <th title="Gold per hour after claim upkeep">Gold/hr</th>
            <th title="Bonus to ${unitProductionText(structure)}. It costs this site no tax.">Military</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
}

/**
 * The lines below the table, counting the `incomplete` sites, whose claims run
 * off screen, and the `milsovShort` ones, which only the minimum military bonus
 * hides. `settings` are the scan's.
 */
export function skippedHtml({ incomplete, milsovShort }, settings) {
  return [
    incomplete && `${plural(incomplete, 'site')} skipped: their claims run off screen. Zoom out
      and scan again.`,
    milsovShort && `${plural(milsovShort, 'site')} hidden: no tax down to ${settings.tMin}% reaches
      your Minimum Military Bonus of ${settings.milsovMinBonus}%.`,
  ].filter(Boolean).map((line) => `<p class="sov-hint">${line}</p>`).join('');
}
