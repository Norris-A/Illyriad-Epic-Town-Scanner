// Two-pass build: the worker is bundled to a string and inlined into the main
// bundle, since Tampermonkey ships one file. Never minified, so the shipped
// script stays readable to anyone auditing it.

import { build, context } from 'esbuild';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { APP_ICON_SVG } from './src/app-icons.js';
import { CHANGELOG } from './src/changelog.js';

const RELEASE = process.argv.includes('--release');
const FONT_LICENCE = readFileSync('src/ui/fonts/OFL.txt', 'utf8');
const { version: PKG_VERSION, description: PKG_DESCRIPTION } = JSON.parse(
  readFileSync('package.json', 'utf8'),
);

// A dev build is a prerelease of the coming version, the changelog's undated top
// entry, so it sorts above what has shipped and below its own release. The
// minute stamp makes Tampermonkey see every rebuild as new.
const COMING = CHANGELOG[0].date === null ? CHANGELOG[0].version : PKG_VERSION;

const d = new Date();
const p = (n) => String(n).padStart(2, '0');
const STAMP = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`
  + `${p(d.getHours())}${p(d.getMinutes())}`;

export const VERSION = RELEASE ? PKG_VERSION : `${COMING}-dev.${STAMP}`;

// Only the release file is tracked and served to users.
const OUT = RELEASE
  ? 'dist/illyriad-sov-scanner.user.js'
  : 'dist/dev/illyriad-sov-scanner.user.js';

// Tampermonkey polls this for updates, so pushing the release file to main ships it.
const RAW = 'https://raw.githubusercontent.com/Norris-A/Illyriad-Epic-Town-Scanner/main'
  + '/dist/illyriad-sov-scanner.user.js';

// Base64, so nothing in the SVG needs escaping inside the banner comment.
const ICON = 'data:image/svg+xml;base64,'
  + Buffer.from(APP_ICON_SVG).toString('base64');

// A dev build installs under its own name and without update URLs, so it sits
// beside the released copy and is never updated over.
const NAME = RELEASE
  ? 'Illyriad Sovereignty Site Scanner'
  : 'Illyriad Sovereignty Site Scanner (dev)';
const UPDATE_LINES = RELEASE
  ? `// @downloadURL  ${RAW}\n// @updateURL    ${RAW}\n`
  : '';

const BANNER = `// ==UserScript==
// @name         ${NAME}
// @namespace    https://github.com/Norris-A
// @version      ${VERSION}
// @description  ${PKG_DESCRIPTION}
// @author       Norris A. (Firebolty)
// @copyright    2026, Norris A. (https://github.com/Norris-A)
// @license      PolyForm Strict 1.0.0; https://polyformproject.org/licenses/strict/1.0.0
// @icon         ${ICON}
${UPDATE_LINES}// @supportURL   https://github.com/Norris-A/Illyriad-Epic-Town-Scanner/issues
// @match        https://elgea.illyriad.co.uk/*
// @exclude      https://elgea.illyriad.co.uk/Account/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==
`;

// Tampermonkey in Firefox runs the script inside a wrapper that makes every
// lookup of a global such as Math slow: planning on the page runs about 30 times
// slower without this. Passing the built-ins in makes them locals. One the
// bundle uses but this list lacks still works, only slowly.
const BUILT_INS = ['Math', 'Number', 'String', 'Boolean', 'Object', 'Array', 'Map', 'Set',
  'JSON', 'Infinity', 'Date', 'Float64Array', 'Uint8Array', 'Int32Array'].join(', ');

const WORKER_CONFIG = {
  entryPoints: ['src/worker.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  write: false,
  logLevel: 'warning',
};

/** The main bundle's config, with the worker that `workerBuild` produced inlined. */
function mainConfig(workerBuild) {
  return {
    entryPoints: ['src/main.js'],
    bundle: true,
    format: 'iife',
    target: 'es2020',
    outfile: OUT,
    banner: { js: `${BANNER}(function (${BUILT_INS}) {` },
    footer: { js: `})(${BUILT_INS});\n\n/* The panel's fonts:\n\n${FONT_LICENCE}*/` },
    loader: { '.woff2': 'dataurl' },
    define: {
      __WORKER_SOURCE__: JSON.stringify(workerBuild.outputFiles[0].text),
      __BUILD_VERSION__: JSON.stringify(VERSION),
    },
    logLevel: 'info',
  };
}

mkdirSync(dirname(OUT), { recursive: true });

if (process.argv.includes('--watch')) {
  // A watch keeps the worker it was given, so each new worker starts another.
  let main;
  const restartMain = async (workerBuild) => {
    if (workerBuild.errors.length) return;
    await main?.dispose();
    main = await context(mainConfig(workerBuild));
    await main.watch();
  };
  const worker = await context({
    ...WORKER_CONFIG,
    plugins: [{ name: 'restart-main', setup: (b) => b.onEnd(restartMain) }],
  });
  await worker.watch();
  console.log(`watching -> ${OUT}`);
} else {
  await build(mainConfig(await build(WORKER_CONFIG)));
  console.log(`built -> ${OUT}  (version ${VERSION})`);
  console.log(RELEASE
    ? 'release build — commit it on main and push to ship it'
    : 'dev build — reinstall in Tampermonkey to pick it up; the release bundle is untouched');
}
