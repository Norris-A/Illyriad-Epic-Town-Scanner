// The claim grid's brushes: what the user can put on a plan's tiles. No DOM.

import {
  BASIC_RESOURCES, FOOD_CLAIM_LEVEL, MILSOV_BONUS_PER_LEVEL, PRODUCTION_LABEL,
  RESOURCE_STRUCTURE, SOV_STRUCTURE_BY_KEY,
} from '../constants.js';
import { ICONS, STRUCTURE_ICONS } from '../game-icons.js';
import { chanceryFactor, claimUpkeep, descriptorBonus } from '../scoring.js';
import { count, unitProductionText } from './format.js';

/**
 * The brushes a town can use. `key` is 'plan' to leave a tile to the plan, 'out'
 * to claim nothing there, or a value prepareSite takes as a tile's `chosen`;
 * `kind` is the grid's class for such a tile.
 */
export function brushesFor({ milsovStructure, plots }) {
  const military = SOV_STRUCTURE_BY_KEY[milsovStructure];
  return [
    { key: 'plan', kind: 'plan', name: 'Auto', title: 'Leave the tile to the plan' },
    { key: 'food', kind: 'food', name: 'Food', icon: ICONS.food, title: 'Sov V food claim' },
    ...(military ? [{
      key: 'military',
      kind: 'mil',
      name: military.unit,
      icon: STRUCTURE_ICONS[milsovStructure],
      title: `${military.name}, at the best level the plan can afford`,
    }] : []),
    // A bonus to a resource the town has no plots of adds nothing.
    ...BASIC_RESOURCES.filter((res) => plots[res]).map((res) => ({
      key: res,
      kind: 'basic',
      name: PRODUCTION_LABEL[res],
      icon: ICONS[res],
      title: `Sov V ${SOV_STRUCTURE_BY_KEY[RESOURCE_STRUCTURE[res]].name}`,
    })),
    { key: 'out', kind: 'out', name: 'No Sov', title: 'Claim nothing on the tile' },
  ];
}

/** Whether a brush puts a claim on a tile, as 'plan' and 'out' do not. */
export const isClaimBrush = (brush) => brush !== 'plan' && brush !== 'out';

/** The points a claim brush gives on `tile`: a military one's for each level, the rest's at Sov V. */
export function brushPoints(tile, brush, settings) {
  if (brush === 'food') return tile.food;
  if (tile.water) return 0;
  return brush === 'military'
    ? MILSOV_BONUS_PER_LEVEL + descriptorBonus(tile, settings.milsovStructure)
    : tile.rs?.[brush] ?? 0;
}

/**
 * Whether the brush in use can go on `tile`. A tile whose building the town keeps
 * takes no other claim, and with the building slots `full` only a tile chosen
 * already does.
 */
export function canBrush(tile, { brush, settings, full }) {
  if (!isClaimBrush(brush)) return true;
  return !tile.heldStructure && (!full || !!tile.chosen) && brushPoints(tile, brush, settings) > 0;
}

/** What a click with a claim brush puts on `tile`, for its hover text. */
export function brushText(tile, { brush, settings }) {
  const points = brushPoints(tile, brush, settings);
  if (brush === 'military') {
    return `Click for a ${SOV_STRUCTURE_BY_KEY[settings.milsovStructure].name}: +${points}% ${
      unitProductionText(settings.milsovStructure)} per level`;
  }
  const { rp } = claimUpkeep(tile.d, FOOD_CLAIM_LEVEL, chanceryFactor(settings), tile.held);
  return `Click to claim it for ${brush}: +${points}% production, ${count(Math.round(rp))} RP/hr`;
}
