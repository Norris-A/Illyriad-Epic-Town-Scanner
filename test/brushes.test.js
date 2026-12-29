// What the claim grid's brushes offer, and where each can go.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { brushesFor, brushPoints, canBrush } from '../src/ui/brushes.js';

const settings = {
  plots: { wood: 5, clay: 5, iron: 5, stone: 3, food: 7 }, milsovStructure: 'trainingGround',
};
const land = { dx: 2, dy: 0, food: 7, rs: { wood: 5, clay: 9, iron: 4, stone: 0, food: 7 } };
const fits = (tile, full = false) => brushesFor(settings).map((b) => b.key)
  .filter((key) => canBrush(tile, { brush: key, settings, full }));

test('a town is offered only the claims that would do something for it', () => {
  const keys = (over) => brushesFor({ ...settings, ...over }).map((b) => b.key);
  assert.deepEqual(keys(), ['plan', 'food', 'military', 'wood', 'clay', 'iron', 'stone', 'out']);
  assert.deepEqual(keys({ milsovStructure: null, plots: { ...settings.plots, wood: 0 } }),
    ['plan', 'food', 'clay', 'iron', 'stone', 'out']);
});

test('a claim goes only where it gives something', () => {
  assert.deepEqual(fits(land), ['plan', 'food', 'military', 'wood', 'clay', 'iron', 'out']);
  assert.deepEqual(fits({ ...land, water: true }), ['plan', 'food', 'out']);
  assert.deepEqual(fits({ ...land, held: 3, heldStructure: 'earthworks' }), ['plan', 'out']);
});

test('with every slot taken, only a tile already chosen can change its claim', () => {
  assert.deepEqual(fits(land, true), ['plan', 'out']);
  assert.ok(fits({ ...land, chosen: 'food' }, true).includes('clay'));
});

test('a military rating counts the tile’s terrain bonus', () => {
  const tile = { ...land, descriptor: { sovKey: 'trainingGround', bonus: 2 } };
  assert.equal(brushPoints(tile, 'military', settings), 7);
});
