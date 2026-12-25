// Town profiles: a City Configuration for each of your towns, laid over the one
// Site Search scans with. `profiles` is `{ settings, towns, active, draft? }`: `settings`
// the Site Search configuration, which also holds what every profile shares; `towns`
// each town's own, keyed by profileKey, as `{ name, settings, toCheck?, skipImport? }`,
// settings holding only TOWN_KEYS and toCheck the TOWN_BONUSES the user has yet to
// confirm; `active` the key of the profile being edited, null for Site Search.
// `draft` is `{ key, town }`, a town read from the game that has no profile. It is
// never stored: the first edit makes it a profile. No DOM.

import { FAMINE_MANAGEMENT_CITIES, NATURES_BOUNTY_BY_RETREATS } from './constants.js';
import { TOWN_KEYS } from './settings.js';

/** A town's profile key: its coordinates as the game shows them. */
export function profileKey(x, y) {
  return `${x}|${y}`;
}

/** The TOWN_KEYS of a settings object. */
export function townPart(settings) {
  return Object.fromEntries(TOWN_KEYS.map((k) => [k, settings[k]]));
}

/** Town `key`'s profile, or the draft standing in for one; undefined when it has neither. */
export function townAt(profiles, key) {
  return profiles.towns?.[key] ?? (key && profiles.draft?.key === key ? profiles.draft.town : undefined);
}

/**
 * The Geomancers' Retreats Nature's Bounty is cast with from town `key`: as
 * many as its profile or draft has, up to the most the table goes to. Null when
 * it has neither.
 */
export function casterRetreats(profiles, key) {
  const town = townAt(profiles, key);
  if (!town) return null;
  return Math.min(town.settings.upkeepBuildings?.geomancersRetreat ?? 0,
    NATURES_BOUNTY_BY_RETREATS.length - 1);
}

/**
 * The settings profile `key` plans with: Site Search's where it has no
 * profile. Where Nature's Bounty is cast from a town with a profile, that
 * town's retreats stand in for the ones set by hand.
 */
export function profileSettings(profiles, key = profiles.active) {
  const town = townAt(profiles, key);
  const s = town ? { ...profiles.settings, ...town.settings } : profiles.settings;
  const retreats = casterRetreats(profiles, s.natureFrom);
  return retreats === null ? s : { ...s, geomancerRetreats: retreats };
}

/** `profiles` with `town` as `key`'s profile, no longer a draft. */
function withSaved(profiles, key, town) {
  return { ...profiles, towns: { ...profiles.towns, [key]: town }, draft: null };
}

/**
 * `profiles` after the active profile's settings became `settings`. A draft stays
 * one until something of the town's own changes. A town made the capital takes
 * that from any other.
 */
export function withEdit(profiles, settings) {
  const key = profiles.active;
  const town = townAt(profiles, key);
  if (!town) return { ...profiles, settings };
  const shared = Object.fromEntries(
    Object.entries(settings).filter(([k]) => !TOWN_KEYS.includes(k)),
  );
  const next = { ...profiles, settings: { ...profiles.settings, ...shared } };
  const changed = TOWN_KEYS.filter((k) => JSON.stringify(settings[k]) !== JSON.stringify(town.settings[k]));
  if (!changed.length) return next;
  if (changed.includes('isCapital') && settings.isCapital) {
    next.towns = Object.fromEntries(Object.entries(profiles.towns ?? {})
      .map(([k, t]) => [k, { ...t, settings: { ...t.settings, isCapital: false } }]));
  }
  return withSaved(next, key, {
    ...town,
    settings: townPart(settings),
    ...(town.toCheck && { toCheck: town.toCheck.filter((k) => !changed.includes(k)) }),
  });
}

/**
 * The TOWN_BONUSES the active town has yet to have confirmed. Whether it is the
 * capital is asked only while no town is, and once there are enough cities for a
 * capital to earn a bonus.
 */
export function bonusesToCheck(profiles) {
  const askCapital = profiles.settings.cityCount >= FAMINE_MANAGEMENT_CITIES
    && !Object.values(profiles.towns ?? {}).some((t) => t.settings.isCapital);
  return (townAt(profiles, profiles.active)?.toCheck ?? [])
    .filter((k) => k !== 'isCapital' || askCapital);
}

/** `profiles` with the active town's bonusesToCheck confirmed as they stand. */
export function withChecked(profiles) {
  const key = profiles.active;
  const town = townAt(profiles, key);
  const asked = bonusesToCheck(profiles);
  return withSaved(profiles, key, {
    ...town, toCheck: (town.toCheck ?? []).filter((k) => !asked.includes(k)),
  });
}

/** `profiles` with no town profiles, on Site Search. */
export function withoutTowns(profiles) {
  return { ...profiles, towns: {}, active: null, draft: null };
}

/** `profiles` without town `key`'s profile; Site Search becomes active if it was. */
export function withoutTown(profiles, key) {
  const towns = { ...profiles.towns };
  delete towns[key];
  return { ...profiles, towns, active: profiles.active === key ? null : profiles.active };
}

/** A profile's name as the panel shows it. */
export function profileLabel(profiles, key) {
  const town = townAt(profiles, key);
  if (!town) return 'Site Search';
  return town.name ? `${town.name} (${key})` : key;
}
