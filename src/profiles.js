// Town profiles: a City Configuration for each of your towns, laid over the one
// Site Search scans with. `profiles` is `{ settings, towns, active }`: `settings`
// the Site Search configuration, which also holds what every profile shares; `towns`
// each town's own, keyed by profileKey, as `{ name, settings, skipImport? }`,
// settings holding only TOWN_KEYS; `active` the key of the profile being edited,
// null for Site Search. No DOM.

import { NATURES_BOUNTY_BY_RETREATS } from './constants.js';
import { TOWN_KEYS } from './settings.js';

/** A town's profile key: its coordinates as the game shows them. */
export function profileKey(x, y) {
  return `${x}|${y}`;
}

/** The TOWN_KEYS of a settings object. */
export function townPart(settings) {
  return Object.fromEntries(TOWN_KEYS.map((k) => [k, settings[k]]));
}

/**
 * The Geomancers' Retreats Nature's Bounty is cast with from town `key`: as
 * many as its profile has, up to the most the table goes to. Null when it has
 * no profile.
 */
export function casterRetreats(profiles, key) {
  const town = key ? profiles.towns?.[key] : null;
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
  const town = key ? profiles.towns?.[key] : null;
  const s = town ? { ...profiles.settings, ...town.settings } : profiles.settings;
  const retreats = casterRetreats(profiles, s.natureFrom);
  return retreats === null ? s : { ...s, geomancerRetreats: retreats };
}

/** `profiles` after the active profile's settings became `settings`. */
export function withEdit(profiles, settings) {
  const key = profiles.active;
  const town = key ? profiles.towns?.[key] : null;
  if (!town) return { ...profiles, settings };
  const shared = Object.fromEntries(
    Object.entries(settings).filter(([k]) => !TOWN_KEYS.includes(k)),
  );
  return {
    ...profiles,
    settings: { ...profiles.settings, ...shared },
    towns: { ...profiles.towns, [key]: { ...town, settings: townPart(settings) } },
  };
}

/** `profiles` with a profile for the town at x|y, begun from Site Search's settings, and active. */
export function withTown(profiles, { x, y, name }) {
  const key = profileKey(x, y);
  return {
    ...profiles,
    towns: {
      ...profiles.towns,
      [key]: profiles.towns?.[key] ?? { name: name ?? '', settings: townPart(profiles.settings) },
    },
    active: key,
  };
}

/** `profiles` without town `key`'s profile; Site Search becomes active if it was. */
export function withoutTown(profiles, key) {
  const towns = { ...profiles.towns };
  delete towns[key];
  return { ...profiles, towns, active: profiles.active === key ? null : profiles.active };
}

/** A profile's name as the panel shows it. */
export function profileLabel(profiles, key) {
  const town = key ? profiles.towns?.[key] : null;
  if (!town) return 'Site Search';
  return town.name ? `${town.name} (${key})` : key;
}
