// A plan's read-out as markup: the tax slider, the balance table, the military
// and upkeep notes, the optimiser's headline for its tile, and Several Towns'
// comparison. No DOM.

import {
  BASIC_RESOURCES, CLAIM_GOLD_PER_RP, PRODUCTION_LABEL, SOV_LEVEL_ROMAN,
} from '../constants.js';
import {
  militaryBonus, milsovUpkeep, sovStructure, structurePoints,
} from '../scoring.js';
import {
  attr, bindingLabel, count, escapeHtml, limitHtml, milsovBlockedText, plural, productionIcon,
  productionLabel, unitProductionText,
} from './format.js';
import { planGridHtml } from './grid.js';
/** What was placed, as "2× Sov II + 1× Sov I", highest level first. */
function levelSplitText(placed) {
  const counts = new Map();
  for (const m of placed) counts.set(m.buildingLevel, (counts.get(m.buildingLevel) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([level, n]) => `${n}× Sov ${SOV_LEVEL_ROMAN[level - 1]}`)
    .join(' + ');
}

/**
 * The tax above which sovereignty upkeep is unaffordable, when it is below the
 * site's ceiling, or a warning when no tax can pay it.
 *
 * @returns {string} markup, or '' when there is nothing to warn about
 */
export function upkeepLimitHtml(plan) {
  if (plan?.resImpossible) {
    return `<p class="sov-flag">The settle allocation has no ${plan.resBinding} plots, so this
        upkeep cannot be paid at any tax.</p>`;
  }
  if (!Number.isFinite(plan?.resCeiling) || !(plan.resCeiling < plan.tMax)) return '';
  return `<p class="sov-hint">Upkeep limit: ${plan.resCeiling.toFixed(1)}% tax — above that, ${
    plan.resBinding} production no longer covers it.</p>`;
}

/**
 * The plan's Production Structures for the panel, a line for each kind: a
 * military one's bonus first, a kept crafting one by its name.
 */
export function milsovPlanHtml(plan) {
  const kinds = new Set((plan?.milsov ?? []).map((m) => sovStructure(m)));
  return [...kinds].map((kind) => {
    const placed = plan.milsov.filter((m) => sovStructure(m) === kind);
    const what = kind.military
      ? `<b class="sov-mil-bonus">+${militaryBonus(placed)}%</b>
      <span class="sov-mil-what">${unitProductionText(kind.key)}</span>`
      : `<span class="sov-mil-what">${escapeHtml(kind.name)}</span>`;
    return `<p class="sov-mil">${what}
      <span class="sov-hint">${escapeHtml(levelSplitText(placed))}, upkeep ${
  count(milsovUpkeep(placed))}/hr of wood, clay, iron and stone.</span></p>`;
  }).join('');
}

/** The plan's Resource Structures for the panel, a line for each resource they raise. */
export function resourcePlanHtml(plan) {
  return BASIC_RESOURCES.map((res) => {
    const placed = (plan.resources ?? []).filter((r) => sovStructure(r).boosts === res);
    if (!placed.length) return '';
    const total = (of) => placed.reduce((sum, r) => sum + of(r), 0);
    const points = Number(total(structurePoints).toFixed(1));
    const rp = total((r) => r.rp);
    const cost = rp > 0
      ? `, for ${count(Math.round(rp))} research and ${count(Math.round(total((r) => r.gold)))} gold an hour`
      : '';
    return `<p class="sov-mil sov-basic"><b class="sov-mil-bonus">+${points}%</b>
      <span class="sov-mil-what">${PRODUCTION_LABEL[res].toLowerCase()} production</span>
      <span class="sov-hint">${escapeHtml(levelSplitText(placed))} ${sovStructure(placed[0]).name}: ${
  count(Math.round(plan.surplus.structures[res]))} ${PRODUCTION_LABEL[res].toLowerCase()}/hr${cost}.</span></p>`;
  }).join('');
}

/** What `plan` gains from its resource claims, `gain` being gainFromClaims' answer. */
export function claimGainHtml(gain, plan) {
  if (!gain) return '';
  const { without, sameBonus } = gain;
  if (!without) {
    return '<p class="sov-hint">Without these resource claims the town does not run at this tax.</p>';
  }
  const gold = Math.round(without.goldNet - plan.goldNet);
  const instead = sameBonus
    ? ` With them, +${without.milsovBonus}% fits at ${sameBonus.tax}% tax, with ${
      count(Math.round(sameBonus.goldNet))} gold/hr.` : '';
  return `<p class="sov-hint">Without these resource claims: ${
    without.milsovBonus ? `+${without.milsovBonus}%` : 'no military bonus'} at this tax, and ${
    count(Math.abs(gold))} ${gold < 0 ? 'less' : 'more'} gold/hr.${instead}</p>`;
}

/**
 * A plan's per-hour balance as rows of `{label, base, spent, value, note}`,
 * where base - spent = value. `note` names the binding ceiling's row ('binds')
 * and a deficit; `resBinding` is the basic resource a 'res' ceiling binds on.
 */
export function surplusRows(surplus, binding, resBinding) {
  if (!surplus) return [];
  // `key` indexes the surplus; `icon` names the production (research is `rp` there).
  const rows = [
    { key: 'food', icon: 'food', label: PRODUCTION_LABEL.food },
    { key: 'rp', icon: 'research', label: PRODUCTION_LABEL.research },
    { key: 'gold', icon: 'gold', label: PRODUCTION_LABEL.gold },
    ...BASIC_RESOURCES.map((res) => ({
      key: res,
      icon: res,
      label: PRODUCTION_LABEL[res],
      basic: true,
    })),
  ];
  return rows.map((r) => {
    const value = surplus[r.key] ?? 0;
    const base = surplus.base?.[r.key];
    const notes = [];
    if (binding === r.key || (binding === 'res' && r.key === resBinding)) notes.push('binds');
    if (value < 0) notes.push('deficit');
    return {
      ...r,
      value,
      base,
      spent: Number.isFinite(base) ? base - value : undefined,
      note: notes.join(', '),
    };
  });
}

/**
 * The slider's track as a gradient: the run colour over each tax where `runs`,
 * indexed by tax, is true, and the loss colour over the rest. Each tax sits
 * where the thumb's centre stands at it, half a thumb in from either end.
 */
export function taxTrack(runs) {
  const at = (tax) => `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${tax / 100})`;
  const stops = [];
  let from = 0;
  for (let t = 1; t <= runs.length; t++) {
    if (t < runs.length && runs[t] === runs[from]) continue;
    const colour = runs[from] ? 'var(--tax-run)' : 'var(--tax-loss)';
    stops.push(`${colour} ${at(from - 0.5)} ${at(t - 0.5)}`);
    from = t;
  }
  return `linear-gradient(90deg,${stops.join(',')})`;
}

/**
 * The tax slider and the plan under it, shared by a result row and the
 * optimiser. `base` is the plan at the site's ceiling, which `plan` is compared
 * against; `runs` is taxesThatRun for the track; `geom` is the grid's square
 * and centre; `gain` is gainFromClaims' for the plan.
 */
export function planBlockHtml({ base, plan, runs, geom, gain }) {
  const slider = runs
    ? `<div class="sov-tax${plan.runs ? '' : ' sov-tax-loss'}"
        title="Drag to trade tax for sovereignty. Green: the city pays its way. Red: something runs short.">
        <span class="sov-tax-label">Tax</span>
        <input type="range" class="sov-tax-range" min="0" max="100" step="1" value="${plan.tax}"
          aria-label="Tax" style="--track:${taxTrack(runs)}">
        <output class="sov-tax-at">${plan.tax.toFixed(0)}%</output>
      </div>`
    : '';
  return `${slider}<div class="sov-body-at">${detailBodyHtml(plan, base, geom, gain)}</div>`;
}

/**
 * What the plan did with the town's existing claims, as `{ text, title }`: what
 * keeping them costs, or how many were laid out afresh. null, or an empty
 * `text`, when there is nothing to say; `title` adds the detail for its hover.
 */
function keptNote(r) {
  if (!r?.preserving) {
    if (!r?.released) return null;
    const one = r.released === 1;
    return {
      text: `${r.homeTown}’s ${r.released} claim${one ? '' : 's'} here ${one ? 'is' : 'are'} `
        + 'planned afresh at full price.',
      title: 'Preserve Existing Sovereignty is off. Turn it on to plan around them.',
    };
  }
  // Sovereignty belongs to a town: a tile with no town has none to keep.
  if (!r.preserveTown) {
    return { text: 'No town here, so there is no sovereignty to preserve.' };
  }
  const kept = r.kept;
  const parts = [];
  if (kept.claims.length) {
    parts.push(`Keeps ${r.preserveTown}’s ${kept.claims.length} claim${
      kept.claims.length === 1 ? '' : 's'}: ${count(Math.round(kept.rp))} research and ${
      count(Math.round(kept.rp * CLAIM_GOLD_PER_RP))} gold an hour.`);
  }
  if (kept.unknownLevel) {
    parts.push(`${kept.unknownLevel} more, of a level that could not be read, are planned as bare ground.`);
  }
  if (kept.otherTown) {
    const one = kept.otherTown === 1;
    parts.push(`${kept.otherTown} claim${one ? '' : 's'} here belong${one ? 's' : ''} to `
      + 'another of your towns, and count as taken.');
  }
  return {
    text: parts.join(' '),
    title: kept.claims.length
      ? 'Their cost comes off the top, and their buildings stay, counted in the building cap '
        + 'and upkeep. The plan may raise a food claim to Sov V or a building of the military '
        + 'structure it plans, or build on an empty claim, paying only for the levels it adds.'
      : undefined,
  };
}

/** What the kept claims past the radius, which the claim grid does not reach, give the plan. */
function beyondNote(r) {
  const beyond = (r.kept?.claims ?? []).filter((c) => c.beyond).length;
  if (!beyond) return null;
  const built = r.neighbours.filter((n) => n.fixed && n.heldStructure)
    .map((n) => ({ ...n, structure: n.heldStructure, buildingLevel: n.heldBuilding }));
  const gives = [...new Set(built.map((b) => sovStructure(b)))].map((kind) => {
    const placed = built.filter((b) => sovStructure(b) === kind);
    if (kind.military) return `+${militaryBonus(placed)}% ${unitProductionText(kind.key)}`;
    if (!kind.boosts) return plural(placed.length, kind.name);
    const points = placed.reduce((sum, b) => sum + structurePoints(b), 0);
    return points && `+${Number(points.toFixed(1))}% ${PRODUCTION_LABEL[kind.boosts].toLowerCase()} production`;
  }).filter(Boolean);
  const parts = [`${beyond} of those claims ${beyond === 1 ? 'is' : 'are'} beyond the radius, left unchanged${
    gives.length ? ` and giving ${gives.join(', ')}` : ''}.`];
  if (!built.length) parts.push('No known buildings stand there, so only the cost counts.');
  if (r.unrated) {
    parts.push(`${plural(r.unrated, 'building')} there ${r.unrated === 1 ? 'is' : 'are'} off screen, `
      + 'so what the tiles add is not counted. Zoom out and Optimise again to count it.');
  }
  return { text: parts.join(' ') };
}

/** Why claims for basic resources take the tax no further, where a player might expect them to. */
function claimLimitNote({ settings, base, holdsNoTax }) {
  if (!base.claimLimit) return null;
  const { binding, resBinding } = base.claimLimit;
  if (binding === 'res' && settings.plots[resBinding]) {
    return { text: `No claimable tile or building slot is left to raise ${
      PRODUCTION_LABEL[resBinding].toLowerCase()} enough for a higher tax.` };
  }
  if (binding === 'gold') {
    return { text: 'Claiming basic resources for a higher tax would cost more gold than it brings in.' };
  }
  return holdsNoTax && base.binding === 'res' && binding !== 'res'
    ? { text: `Claiming basic resources would not help: the town would still run short of ${
      bindingLabel(binding).toLowerCase()}.` } : null;
}

/** Who holds sovereignty on a tile, from its claim's `rd` ("Confed " has a trailing space). */
export function claimHolderText(rd) {
  const holder = {
    Yours: 'One of your towns',
    Alliance: 'An alliance member',
    Confed: 'A confederate',
  }[String(rd ?? '').trim()] ?? 'Another player';
  return `${holder} holds sovereignty on this tile.`;
}

/** One focusSite result: its headline chips, warnings and notes, then the plan. */
export function focusResultHtml(r) {
  const notes = [r.plotNote && { text: r.plotNote }, keptNote(r), beyondNote(r), claimLimitNote(r)]
    .filter((n) => n?.text);
  // Warnings only; the plan is still shown. A town's own tile is planned on
  // purpose, so it is not warned about.
  const warnings = [];
  if (!r.centre.isTown) {
    if (!r.centre.settleable) {
      warnings.push('This tile cannot be settled, so the plan below is for analysis only.');
    }
    if (r.centre.claimedBy) warnings.push(claimHolderText(r.centre.claimedBy));
  }

  const ceiling = r.holdsNoTax
    ? `<p class="sov-warn">This tile holds no tax${Number.isFinite(r.base.tMax)
      ? ` — its ceiling is ${r.base.tMax.toFixed(0)}%` : ''}, limited by ${
      escapeHtml(bindingLabel(r.base.binding).toLowerCase())}.</p>`
    : '';
  const chips = [
    r.holdsNoTax ? '' : `<span class="sov-chip" title="Highest tax this tile holds, before any military claim">max <b>${
      r.base.tMax.toFixed(0)}%</b>${limitHtml(r.base)}</span>`,
    `<span class="sov-chip" title="${r.radiusFromConfig ? 'From City Configuration' : 'As set above'}">radius ${
      r.radius}</span>`,
    `<span class="sov-chip" title="How many of the ${r.ring} surrounding tiles are claimable">${
      r.claimable}/${r.ring} claimable</span>`,
  ].join('');
  // The caller mounts the plan block into the empty div.
  return `<div class="sov-result-h"><span class="sov-xy-big">${r.x}|${r.y}</span>${chips}</div>
    ${warnings.map((w) => `<p class="sov-warn">${escapeHtml(w)}</p>`).join('')}
    ${ceiling}${notes.map((n) => `<p class="sov-note"${attr('title', n.title)}>${
  escapeHtml(n.text)}</p>`).join('')}
    <div class="sov-plan-block"></div>`;
}

const NOTE_PILLS = {
  binds: ['limit', 'sov-pill-warn', 'The ceiling that sets the tax: this production runs out first'],
  deficit: ['deficit', 'sov-pill-bad', 'The plan spends more than the city makes'],
};

function notePills(note) {
  return note.split(', ').filter((n) => NOTE_PILLS[n]).map((n) => {
    const [text, cls, title] = NOTE_PILLS[n];
    return ` <span class="sov-pill ${cls}" title="${title}">${text}</span>`;
  }).join('');
}

/** Spent as a share of produced, as a bar with both figures; amber near the whole. */
function useCellHtml(r) {
  if (!Number.isFinite(r.base)) return '<td class="sov-use"></td>';
  const share = r.base > 0 ? Math.min(1, Math.max(0, r.spent / r.base)) : 0;
  const cls = r.value < 0 ? ' sov-bar-over' : share >= 0.95 ? ' sov-bar-full' : '';
  return `<td class="sov-use"><div class="sov-bar${cls}"><i style="width:${(share * 100).toFixed(1)}%"></i></div>
    <span class="sov-use-txt">${count(Math.round(r.spent))} of ${count(Math.round(r.base))}</span></td>`;
}

/**
 * What the city runs short of at a tax it does not run at. A row can be short
 * of its Keep per hour minimum without going negative.
 */
function lossHtml(rows) {
  const short = rows.filter((r) => r.value < 0).map((r) => `<span class="sov-bad">${
    productionIcon(r.icon)}−${count(Math.ceil(-r.value))} ${r.label.toLowerCase()}/hr</span>`);
  return `<p class="sov-short">${
    short.length ? short.join('') : '<span class="sov-bad">Below Keep per hour</span>'}</p>`;
}

/**
 * Everything about one plan at its tax, rendered from the plan alone so the
 * slider can replace it whole. `base` is the plan at the site's ceiling, to
 * say what the lower tax bought and cost; `gain` as claimGainHtml's.
 */
export function detailBodyHtml(plan, base, geom, gain = null) {
  // Below the site's highest tax nothing has run out yet.
  const atCeiling = plan.tax >= base.tMax;
  // Resource and military claims can leave a production tighter than the one that
  // holds the tax down, which only the site's own score names.
  const limit = plan.tax === base.tMax ? base : plan;
  const rows = surplusRows(plan.surplus, atCeiling ? limit.binding : null, limit.resBinding);
  const num = (v) => (Number.isFinite(v) ? count(Math.round(v)) : '');
  const balance = rows.length
    ? `<table class="sov-balance"><thead><tr><th>At ${plan.tax.toFixed(0)}% Tax</th>
        <th class="sov-use" title="What the plan and your buildings spend, against what the city produces">Spent of produced</th>
        <th>Net</th></tr></thead><tbody>${
      rows.map((r) => `<tr><td>${productionLabel(r.icon)}${notePills(r.note)}</td>${useCellHtml(r)}
        <td class="${r.value < 0 ? 'sov-bad' : 'sov-ok'}">${num(r.value)}</td></tr>`).join('')}</tbody></table>`
    : '';
  // The Spent figures include the city's buildings, so their share is named.
  const buildings = BASIC_RESOURCES.filter((res) => plan.surplus?.buildingUpkeep?.[res] > 0)
    .map((res) => `${num(plan.surplus.buildingUpkeep[res])} ${PRODUCTION_LABEL[res].toLowerCase()}`);
  const buildingNote = buildings.length
    ? `<p class="sov-hint">Spent includes ${buildings.join(', ')} per hour for your city's buildings.</p>`
    : '';

  const milPlan = plan.milsov.length
    ? milsovPlanHtml(plan)
    : plan.milsovBlocked
      ? `<p class="sov-flag">No military sovereignty fits at this tax — ${
        escapeHtml(milsovBlockedText(plan))}.</p>`
      : '';

  const res = upkeepLimitHtml(plan);

  // What this tax cost against the plan at the ceiling.
  const claimDelta = plan.tiles.length - base.tiles.length;
  const goldDelta = Math.round(plan.goldNet - base.goldNet);
  const delta = (v) => `${v >= 0 ? '+' : ''}${count(v)}`;
  const trade = plan.tax < base.tMax - 0.05
    ? `<p class="sov-hint">Against the ${base.tMax.toFixed(1)}% ceiling, which fits ${
      base.milsovBonus ? `+${base.milsovBonus}%` : 'no military bonus'}: ${
      delta(claimDelta)} food claims, ${delta(goldDelta)} gold/hr.</p>`
    : '';

  const short = plan.runs === false ? lossHtml(rows) : '';

  // Balance first, right under the slider; the tall grid last.
  return `${short}${balance}${buildingNote}${resourcePlanHtml(plan)}${milPlan}${claimGainHtml(gain, plan)}${res}${
    trade}${planGridHtml(plan, geom)}`;
}

/**
 * A town's score as a Several Towns cell: its goal's measure, or how far it
 * falls short of its minimum, with the plan's figures in its tooltip.
 */
function scoreCell(s) {
  if (!s.holds && !Number.isFinite(s.short)) {
    return '<span title="No tax keeps its minimums and pays its upkeep">runs at no tax</span>';
  }
  const figures = `${s.tax}% tax, +${s.milsovBonus}% ${unitProductionText(s.structure)}, ${
    count(s.goldNet)} gold/hr after claims`;
  if (!s.holds) {
    const of = s.goal === 'military' ? 'tax' : `${unitProductionText(s.structure)} bonus`;
    return `<span title="Short of its minimum ${of}. Closest plan: ${figures}">${
      Math.ceil(s.short)}% short</span>`;
  }
  return `<span title="${figures}">${s.goal === 'military' ? `+${s.milsovBonus}%` : `${s.tax}%`}</span>`;
}

/** A Several Towns cell's standing as it reads: holding first, then the figure shown. */
function cellRank(s) {
  if (!s.holds) return [0, -Math.ceil(s.short)];
  return [1, s.goal === 'military' ? s.milsovBonus : s.tax];
}

/** 1, -1 or 0 as cell `a` reads better than, worse than or the same as `b`. */
function compareCells(a, b) {
  const [ra, rb] = [cellRank(a), cellRank(b)];
  for (let i = 0; i < ra.length; i++) {
    if (Math.abs(ra[i] - rb[i]) > 1e-9) return ra[i] > rb[i] ? 1 : -1;
  }
  return 0;
}

/** What stands in for Several Towns' result while it plans; focus-pane.js fills it as it goes. */
export function togetherProgressHtml(towns) {
  return `<div class="sov-planning">
      <div class="sov-planning-h"><b>Planning ${towns} towns together</b>
        <button type="button" class="sov-planning-cancel sec">Cancel</button></div>
      <div class="sov-planning-tiles" title="The tiles more than one town could claim, each in the colour of the town holding it in the best split so far."></div>
      <div class="sov-planning-bar"></div>
      <p class="sov-hint sov-planning-text">Reading the map…</p>
    </div>`;
}

export function togetherProgressText(tried, shared) {
  return `Sharing out ${plural(shared, 'tile')}: ${plural(tried, 'split')} tried.`;
}

/**
 * Several Towns' result: what planning together did for each town, then a fold
 * per town for its own plan. `towns` holds each planned town's `{ label, colour }`,
 * in the order planned.
 */
export function togetherResultHtml(r, towns) {
  const moved = r.contested.filter((c) => c.to !== null && c.to !== c.nearest).length;
  const rows = r.towns.map((t, i) => {
    const c = compareCells(t.score, t.split);
    const vs = c > 0 ? ' class="sov-ok"' : c < 0 ? ' class="sov-bad"' : '';
    return `<tr><td><i class="sov-swatch" style="background:var(${towns[i].colour})"></i>${
      escapeHtml(towns[i].label)}</td><td>${scoreCell(t.alone)}</td><td>${
      scoreCell(t.split)}</td><td${vs}>${scoreCell(t.score)}</td></tr>`;
  }).join('');
  const folds = r.towns.map((t, i) => `<details class="sov-together-plan" data-i="${i}">
      <summary><i class="sov-swatch" style="background:var(${towns[i].colour})"></i><b>${
  escapeHtml(towns[i].label)}</b> ${t.x}|${t.y}</summary>
      <div class="sov-plan-block"></div></details>`).join('');
  return `<div class="sov-result-h"><span class="sov-chip">${plural(r.towns.length, 'town')}</span>
      <span class="sov-chip" title="Tiles more than one of the towns could claim">${
  plural(r.contested.length, 'shared tile')}</span>
      <span class="sov-chip" title="Shared tiles claimed by a town other than the nearest">${
  moved} moved</span></div>
    <table class="sov-together-table"><thead><tr><th>Town</th>
      <th title="Planned on its own, counting tiles another town may also claim">Alone</th>
      <th title="Each shared tile with the nearest town">Nearest</th>
      <th title="Shared tiles where they do the towns most good: first to towns short of their minimum, then to the weakest town. This is the plan on the map.">Together</th>
    </tr></thead><tbody>${rows}</tbody></table>
    <p class="sov-hint" title="A Most Military town shows its troop production bonus, and a town that cannot keep its minimum how far short it falls.">Open a town for its plan on its share of the ground. Its tax slider never takes tiles from the others.</p>
    ${folds}`;
}
