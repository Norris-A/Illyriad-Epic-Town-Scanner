// Userscript entry point: wires map capture, the panel, the scan worker and the
// map overlay together. __WORKER_SOURCE__ is the bundled worker code, inlined as
// a string by build.mjs.

import { probeInPageData, getLatestPayload, whenViewLoaded } from './capture.js';
import { createPanel } from './ui/panel.js';
import { createOverlay } from './overlay.js';
import { createSettingsStore, decodeSettings, STORAGE_KEY } from './settings-store.js';
import { DEFAULT_SETTINGS } from './constants.js';
import { profileKey } from './profiles.js';
import { isPopulationPage, readGameTowns, readPopulation } from './game-towns.js';

/* global __WORKER_SOURCE__ */
const workerUrl = URL.createObjectURL(
  new Blob([__WORKER_SOURCE__], { type: 'text/javascript' }),
);

/** Start the worker on `message`, handing each of its replies to `onReply`. */
function startWorker(message, onReply, onError) {
  const started = new Worker(workerUrl);
  started.onmessage = (e) => onReply(e.data);
  started.onerror = onError;
  started.postMessage(message);
  return started;
}

const store = createSettingsStore();
const restored = store.load();

// Saves are debounced: every keystroke reports a change.
let saveTimer = null;
let unsaved = null;

function flushSave() {
  if (!unsaved) return;
  clearTimeout(saveTimer);
  saveTimer = null;
  const { settings, towns, active } = unsaved;
  unsaved = null;
  panel.setStoreNote(store.save(settings, { towns, active }));
}

function saveSoon(profiles) {
  unsaved = profiles;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 250);
}

// Flush a pending save before the page goes away. `pagehide` and a hidden
// `visibilitychange` fire however a page ends; `unload` does not, and listening
// for it disables the back/forward cache.
window.addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushSave();
});

// Follow settings saved by another game tab, unless an edit here is still
// waiting to be saved: that one is newer and wins.
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY || e.newValue === null || unsaved) return;
  const { settings: s, towns } = decodeSettings(e.newValue);
  if (!s) return;
  panel.setProfiles({ settings: s, towns }, { save: false });
  overlay.setEnabled(s.mapOverlay);
  panel.setStoreNote('Settings were changed in another tab; this panel now matches them.');
});

const viewOf = (p) => p && { x: p.x, y: p.y, zoom: p.zoom };

/** Your towns as the game client has them loaded, keyed by town id; undefined before it has. */
const gameTowns = () => window.dt?.[window.PlayerId]?.towns;

// The pane on screen, null while the panel is folded.
let paneShown = null;
let populationTimer = null;

/**
 * Hand the panel the population the game's page shows for the town being
 * viewed, while the panel is open on a page that shows it. The page fills in
 * after the route changes, so the read is retried for a while.
 */
function readTownPopulation(tries = 20) {
  clearTimeout(populationTimer);
  if (paneShown === null || !isPopulationPage(window.location.hash)) return;
  const town = gameTowns()?.[window.CurrentTown];
  const population = readPopulation(document.body.innerText);
  if (town?.name && population !== null) {
    panel.setPopulation(profileKey(Number(town.x), Number(town.y)), population);
  } else if (tries > 1) {
    populationTimer = setTimeout(() => readTownPopulation(tries - 1), 500);
  }
}
window.addEventListener('hashchange', () => readTownPopulation());

const overlay = createOverlay({
  getView: () => viewOf(getLatestPayload()),
  onPickSite: (x, y) => panel.selectSite(x, y),
  onPickCentre: (x, y) => panel.pickAt(x, y),
  onPicking: (armed) => panel.setPicking(armed),
  onNote: (pane, text, tooltip) => panel.setMapNote(pane, text, tooltip),
  whenViewLoaded,
  themeColour: (token) => panel.themeColour(token),
});

const panel = createPanel({
  initialSettings: restored.settings ?? DEFAULT_SETTINGS,
  initialTowns: restored.towns,
  initialActive: restored.active,
  onSettingsChange: (profiles) => {
    overlay.setEnabled(profiles.settings.mapOverlay);
    saveSoon(profiles);
  },
  onScan: runScan,
  onSelect: (result) => overlay.outline(result),
  onPaneShown: (pane) => {
    overlay.setPane(pane);
    paneShown = pane;
    // The first report comes from inside createPanel, before `panel` is set.
    setTimeout(() => readTownPopulation());
  },
  onFocusPlan: (plans) => overlay.showPlans(plans),
  onPickOnMap: () => overlay.togglePick(),
  planTowns: runTogether,
  getPayload: getLatestPayload,
  getGameTowns: () => readGameTowns(gameTowns()),
  whenViewLoaded,
});

overlay.setEnabled(panel.getSettings().settings.mapOverlay);
if (restored.note) panel.setStoreNote(restored.note);

// The scan in flight, if any. A new Scan replaces it.
let worker = null;

function endScan(status) {
  worker.terminate();
  worker = null;
  panel.setStatus(status);
}

function runScan() {
  const { settings, errors } = panel.getSiteSettings();
  if (errors.length) {
    panel.setStatus(errors.join(' '));
    return;
  }

  const payload = getLatestPayload();
  if (!payload) {
    panel.setStatus('No map data on screen yet. Pan or zoom the map, then Scan.');
    return;
  }

  const view = viewOf(payload);
  // The markers belong to the table this Scan is about to replace.
  overlay.clearTop();
  worker?.terminate();
  panel.setStatus('Scanning…');
  worker = startWorker({ type: 'scan', payload, settings }, (msg) => {
    if (msg.type === 'progress') {
      panel.setStatus(`Scanning… ${msg.done}/${msg.total}`);
      return;
    }
    panel.renderResults(msg.results, { ...view, scanned: msg.scanned, settings });
    overlay.showTop(msg.results);
    panel.renderSkipped(msg);
    endScan('');
  }, () => endScan('The scan failed. The browser console has the error.'));
}

/** Plan towns together off the page, as createPanel's `planTowns`. */
function runTogether(request, { onProgress, onDone, onError }) {
  const planner = startWorker({ type: 'together', ...request }, (msg) => {
    if (msg.type === 'progress') {
      onProgress(msg);
      return;
    }
    planner.terminate();
    onDone(msg.result);
  }, () => {
    planner.terminate();
    onError();
  });
  return () => planner.terminate();
}

// For console debugging. Writes go through the form, which is what a scan reads.
window.__sovScanner = {
  get settings() { return panel.getSettings().settings; },
  // What a Scan would read now, cut to the screen. The uncut global is window.mapData.
  get payload() { return getLatestPayload(); },
  set settings(v) { panel.setSettings({ ...DEFAULT_SETTINGS, ...v }); },
  probeInPageData,
};
