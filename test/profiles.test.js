// Town profiles: what each town keeps of its own, what every profile shares,
// and how they are stored and offered.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { DEFAULT_SETTINGS } from '../src/constants.js';
import { SETTINGS_FIELDS, TOWN_KEYS } from '../src/settings.js';
import {
  bonusesToCheck, casterRetreats, profileKey, profileLabel, profileSettings, townPart, withChecked,
  withEdit, withoutTown, withoutTowns,
} from '../src/profiles.js';
import { decodeSettings, encodeSettings, sanitizeTowns } from '../src/settings-store.js';
import { casterOptionsHtml, profileBarHtml, profileOptionsHtml } from '../src/ui/forms.js';

const fresh = () => ({ settings: { ...DEFAULT_SETTINGS }, towns: {}, active: null });
const loremhold = { key: '360|-3178', name: 'Loremhold' };
/** `p` with a profile for a town, begun from Site Search's settings, and active. */
const withTown = (p, { key, name }) => ({
  ...p, towns: { ...p.towns, [key]: { name, settings: townPart(p.settings) } }, active: key,
});

test('a town keeps its own of everything but the shared settings, the Site Filters and the gear menu', () => {
  for (const key of ['cityCount', 'ownClaimsAvailable']) assert.ok(!TOWN_KEYS.includes(key), key);
  for (const f of SETTINGS_FIELDS) {
    const shared = f.menu || f.shared || f.group === 'Site Filters';
    assert.equal(TOWN_KEYS.includes(f.key), !shared, f.key);
  }
  for (const key of ['plots', 'isCapital', 'allembine', 'overflowingInsight', 'prestige', 'milsovStructure']) {
    assert.ok(TOWN_KEYS.includes(key), key);
  }
});

test('a profile is labelled by its name and coordinates', () => {
  const p = withTown(fresh(), loremhold);
  const key = profileKey(360, -3178);
  assert.equal(profileLabel(p, key), 'Loremhold (360|-3178)');
  assert.equal(profileLabel(p, null), 'Site Search');
});

test("editing a town changes its own settings there, and the shared ones everywhere", () => {
  const p = withEdit(withTown(fresh(), loremhold), {
    ...DEFAULT_SETTINGS, isCapital: true, cityCount: 10, tMin: 40, mapOverlay: false,
  });
  assert.equal(profileSettings(p).isCapital, true);
  const sites = profileSettings(p, null);
  assert.equal(sites.isCapital, false, 'Site Search keeps its own');
  assert.equal(sites.cityCount, 10, 'the account is shared');
  assert.equal(sites.tMin, 40, 'the Site Filters are shared');
  assert.equal(sites.mapOverlay, false, 'the gear menu is shared');
  assert.deepEqual(Object.keys(p.towns[p.active].settings).sort(), [...TOWN_KEYS].sort());
});

test('only one town is the capital', () => {
  const first = withEdit(withTown(fresh(), loremhold), { ...DEFAULT_SETTINGS, isCapital: true });
  const both = withTown(first, { key: '363|-3176', name: 'Ullamco Vale' });
  const moved = withEdit(both, { ...profileSettings(both), isCapital: true });
  assert.equal(profileSettings(moved, '363|-3176').isCapital, true);
  assert.equal(profileSettings(moved, '360|-3178').isCapital, false);
});

test('editing Site Search leaves every town its own settings', () => {
  const town = withEdit(withTown(fresh(), loremhold), { ...DEFAULT_SETTINGS, isCapital: true });
  const p = withEdit({ ...town, active: null }, { ...DEFAULT_SETTINGS, cityConsumption: 1234 });
  assert.equal(profileSettings(p, null).cityConsumption, 1234);
  assert.equal(profileSettings(p, profileKey(360, -3178)).cityConsumption, DEFAULT_SETTINGS.cityConsumption);
  assert.equal(profileSettings(p, profileKey(360, -3178)).isCapital, true);
});

test('removing the town being edited goes back to Site Search', () => {
  const p = withoutTown(withTown(fresh(), loremhold), profileKey(360, -3178));
  assert.deepEqual(p.towns, {});
  assert.equal(p.active, null);
});

test('removing every town leaves Site Search as it was', () => {
  const p = withTown({ ...fresh(), draft: { key: '1|1', town: {} } }, loremhold);
  assert.deepEqual(withoutTowns(p), { settings: p.settings, towns: {}, active: null, draft: null });
});

test('a town is asked whether it is the capital only while none is, and it would earn a bonus', () => {
  const asked = (cityCount, isCapital) => {
    const p = withTown(withEdit(withTown(fresh(), { key: '1|1', name: 'Other' }),
      { ...DEFAULT_SETTINGS, cityCount, isCapital }), loremhold);
    p.towns[p.active].toCheck = ['isCapital', 'allembine'];
    return bonusesToCheck(p);
  };
  assert.deepEqual(asked(10, false), ['isCapital', 'allembine']);
  assert.deepEqual(asked(10, true), ['allembine']);
  assert.deepEqual(asked(9, false), ['allembine']);
});

test('confirming the bonuses leaves the capital to be asked about once it matters', () => {
  const p = withTown(fresh(), loremhold);
  p.towns[p.active].toCheck = ['isCapital', 'allembine'];
  const checked = withChecked(p);
  assert.deepEqual(bonusesToCheck(checked), []);
  const grown = withEdit(checked, { ...profileSettings(checked), cityCount: 10 });
  assert.deepEqual(bonusesToCheck(grown), ['isCapital']);
  assert.deepEqual(bonusesToCheck(withChecked(grown)), []);
});

test('town profiles survive the store, and only well-formed ones', () => {
  const p = withEdit(withTown(fresh(), loremhold), { ...DEFAULT_SETTINGS, isCapital: true });
  const back = decodeSettings(encodeSettings(p.settings, p));
  assert.deepEqual(back.towns, p.towns);
  assert.equal(back.active, p.active);

  const junk = sanitizeTowns({
    'not a key': { name: 'x', settings: {} },
    '1|2': 'nope',
    '3|4': { name: 7, settings: { isCapital: 'yes', plots: { food: 3 } } },
  });
  assert.deepEqual(Object.keys(junk), ['3|4']);
  assert.equal(junk['3|4'].name, '');
  assert.equal(junk['3|4'].settings.isCapital, true);
  assert.deepEqual(junk['3|4'].settings.plots, DEFAULT_SETTINGS.plots, 'plots that do not total 25 default');
  assert.deepEqual(townPart(junk['3|4'].settings), junk['3|4'].settings);
});

test('settings saved before profiles load with none, on Site Search', () => {
  const old = JSON.stringify({ version: 2, settings: { ...DEFAULT_SETTINGS, tMin: 12 } });
  const r = decodeSettings(old);
  assert.equal(r.settings.tMin, 12);
  assert.deepEqual(r.towns, {});
  assert.equal(r.active, null);
  assert.equal(decodeSettings(JSON.stringify({ settings: DEFAULT_SETTINGS, active: '1|1' })).active, null,
    'an active profile that does not exist is not opened');
});

test('the picker offers Site Search, the profiles, and your towns without one', () => {
  const p = withTown(fresh(), loremhold);
  const html = profileOptionsHtml(p, [
    loremhold,
    { key: '363|-3176', name: 'Ullamco Vale <b>' },
  ]);
  assert.match(html, /<option value="">Site Search<\/option>/);
  assert.match(html, /<optgroup label="Your towns"><option value="360\|-3178" selected>Loremhold \(360\|-3178\)/);
  assert.match(html, /<optgroup label="As the game has them"><option value="363\|-3176">Ullamco Vale &lt;b&gt;/);
  assert.equal((html.match(/360\|-3178/g) ?? []).length, 2, 'a town with a profile is not offered again');
  assert.doesNotMatch(profileOptionsHtml(fresh()), /optgroup/);
});

test('the profile bar carries every hook createPanel reads back out of it', () => {
  const html = profileBarHtml();
  for (const hook of ['class="sov-profile"', 'sov-profile-remove sec', 'sov-profile-hint']) {
    assert.ok(html.includes(hook), `markup is missing ${hook}`);
  }
});

const withRetreats = (p, n) => withEdit(p, {
  ...profileSettings(p), upkeepBuildings: { ...DEFAULT_SETTINGS.upkeepBuildings, geomancersRetreat: n },
});

test("Nature's Bounty cast from a town counts that town's retreats", () => {
  const caster = withRetreats(withTown(fresh(), loremhold), 3);
  const ullamcoVale = withEdit(withTown(caster, { key: '363|-3176', name: 'Ullamco Vale' }), {
    ...DEFAULT_SETTINGS, geomancerRetreats: 0, natureFrom: '360|-3178',
  });
  assert.equal(profileSettings(ullamcoVale).geomancerRetreats, 3);
  const more = withRetreats({ ...ullamcoVale, active: '360|-3178' }, 9);
  assert.equal(profileSettings(more, '363|-3176').geomancerRetreats, 4, 'no more than the table holds');
  const sites = withEdit({ ...ullamcoVale, active: null }, { ...DEFAULT_SETTINGS, natureFrom: '360|-3178' });
  assert.equal(profileSettings(sites).geomancerRetreats, 3, 'Site Search can be cast on from a town');
  const gone = withoutTown(ullamcoVale, '360|-3178');
  assert.equal(profileSettings(gone, '363|-3176').geomancerRetreats, 0, 'with the caster gone, by hand');
  assert.equal(casterRetreats(gone, '360|-3178'), null);
});

test('the caster list offers the towns with a retreat, and the one chosen', () => {
  const caster = withRetreats(withTown(fresh(), loremhold), 1);
  const p = withTown(caster, { key: '363|-3176', name: 'Ullamco Vale' });
  const html = casterOptionsHtml(p, null);
  assert.match(html, /<option value="" selected>Set by hand<\/option>/);
  assert.match(html, /<option value="360\|-3178">Loremhold \(360\|-3178\): 1 retreat<\/option>/);
  assert.doesNotMatch(html, /Ullamco Vale/, 'a town with no retreat casts nothing');
  assert.match(casterOptionsHtml(p, '363|-3176'), /value="363\|-3176" selected>Ullamco Vale \(363\|-3176\): 0 retreats/);
});

test('town profiles keep being left out of the import through the store', () => {
  const p = withTown(fresh(), loremhold);
  p.towns[p.active] = { ...p.towns[p.active], skipImport: true };
  assert.equal(decodeSettings(encodeSettings(p.settings, p)).towns[p.active].skipImport, true);
  assert.equal(sanitizeTowns({ '1|2': { name: 'x', settings: {}, skipImport: 'yes' } })['1|2'].skipImport,
    undefined);
  assert.equal(decodeSettings(encodeSettings({ ...DEFAULT_SETTINGS, natureFrom: 'nowhere' })).settings.natureFrom,
    null);
});
