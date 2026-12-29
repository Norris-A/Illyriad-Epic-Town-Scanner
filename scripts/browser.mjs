// Runs a page of ours in headless Chrome or Edge, driven over the DevTools
// Protocol: for the README's pictures and the panel's tests.

import { build } from 'esbuild';
import { spawn } from 'node:child_process';
import {
  existsSync, mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync,
} from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const RUN_DIR = 'sov-browser-';
const STALE_MS = 10 * 60 * 1000;

/** The browser to run, undefined where none is installed in its usual place. */
export const browserPath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean).find((p) => existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function bundle(entry, define = {}) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format: 'iife',
    target: 'es2020',
    write: false,
    logLevel: 'warning',
    loader: { '.woff2': 'dataurl' },
    define,
  });
  return result.outputFiles[0].text;
}

/** `entry` bundled as build.mjs does, with the worker and the version built in. */
export async function bundlePage(entry) {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
  return bundle(entry, {
    __WORKER_SOURCE__: JSON.stringify(await bundle('src/worker.js')),
    __BUILD_VERSION__: JSON.stringify(version),
  });
}

/**
 * Deletes a run's folder if the browser has let go of its profile. Edge can hold
 * it for half a minute after closing, so a folder still in use is left for a
 * later run to clear.
 */
async function removeRunDir(path, retries = 0) {
  try {
    await rm(path, { recursive: true, force: true, maxRetries: retries, retryDelay: 200 });
  } catch {
    // Still in use.
  }
}

/**
 * Opens a browser on a blank page that runs `script`. `load` loads it afresh and
 * waits until the expression `ready` holds, `evaluate` runs an expression in it,
 * `send` a DevTools command, and `close` ends the browser.
 */
export async function openPage(script, ready) {
  for (const old of readdirSync(tmpdir()).filter((n) => n.startsWith(RUN_DIR))) {
    const path = join(tmpdir(), old);
    // A newer one can be another run's, still going.
    if (Date.now() - statSync(path, { throwIfNoEntry: false })?.mtimeMs > STALE_MS) await removeRunDir(path);
  }
  const dir = mkdtempSync(join(tmpdir(), RUN_DIR));
  writeFileSync(join(dir, 'page.js'), script);
  writeFileSync(join(dir, 'page.html'),
    '<!doctype html><meta charset="utf-8"><body style="margin:0"><script src="page.js"></script>');
  // The World Map route, or the panel folds itself away.
  const url = `${pathToFileURL(join(dir, 'page.html')).href}#/World/Map`;

  const profile = join(dir, 'profile');
  const proc = spawn(browserPath, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', 'about:blank',
  ]);
  let ws;
  const close = async () => {
    // Edge's msedge.exe is a launcher that hands off to the real browser and exits,
    // so only the protocol can close it.
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ id: 0, method: 'Browser.close' }));
      ws.close();
    } else {
      proc.kill();
    }
    await removeRunDir(dir, 10);
  };

  try {
    // The browser writes the port it chose, and its endpoint, here once it is listening.
    const portFile = join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
    if (!existsSync(portFile)) throw new Error(`${browserPath} did not start`);
    const [port, endpoint] = readFileSync(portFile, 'utf8').split('\n');
    ws = new WebSocket(`ws://127.0.0.1:${port}${endpoint}`);
    await new Promise((r, reject) => {
      ws.addEventListener('open', r);
      ws.addEventListener('error', () => reject(new Error('could not connect to the browser')));
    });

    let id = 0;
    const pending = new Map();
    ws.addEventListener('message', ({ data }) => {
      const msg = JSON.parse(data);
      pending.get(msg.id)?.(msg);
      pending.delete(msg.id);
    });
    const command = (method, params = {}, sessionId) => new Promise((r, reject) => {
      pending.set(++id, (msg) => (msg.error ? reject(new Error(msg.error.message)) : r(msg.result)));
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
    const { targetInfos } = await command('Target.getTargets');
    const { sessionId } = await command('Target.attachToTarget',
      { targetId: targetInfos.find((t) => t.type === 'page').targetId, flatten: true });
    const send = (method, params) => command(method, params, sessionId);

    const evaluate = async (expression) => {
      const { result, exceptionDetails } = await send('Runtime.evaluate',
        { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    };
    const load = async () => {
      // Leaves the page first, as only the hash of its own address would not reload it.
      await send('Page.navigate', { url: 'about:blank' });
      await send('Page.navigate', { url });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(ready).catch(() => false)) return;
        await sleep(100);
      }
      throw new Error('the page did not load');
    };
    return { load, evaluate, send, close };
  } catch (e) {
    await close();
    throw e;
  }
}
