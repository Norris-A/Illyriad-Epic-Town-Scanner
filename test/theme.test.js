// Every colour and font family the panel draws comes from a theme token, so
// switching the theme restyles all of it.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { CSS, THEMES } from '../src/ui/css.js';

const COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/i;
const RULES = CSS.slice(THEMES.length);
const declared = (text) => new Set([...text.matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
const THEME_BLOCKS = [...THEMES.matchAll(/:host(?:\(\[data-theme="(\w+)"\]\))?\{([^}]*)\}/g)]
  .map((m) => ({ name: m[1] ?? 'ink', tokens: declared(m[2]) }));
const TOKENS = THEME_BLOCKS[0].tokens;

/** Each line of the scripts under src, as `file:line: text`. */
function scriptLines(dir = 'src') {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return scriptLines(path);
    if (!e.name.endsWith('.js')) return [];
    return readFileSync(path, 'utf8').split('\n').map((text, i) => ({ path, n: i + 1, text }));
  });
}

test('stylesheet rules take colours only from tokens', () => {
  assert.deepEqual(RULES.split('\n').filter((l) => COLOUR.test(l)), []);
});

test('stylesheet rules take font families only from tokens', () => {
  const values = [...RULES.matchAll(/font(?:-family)?:([^;}]+)/g)].map((m) => m[1].trim());
  assert.deepEqual(values.filter((v) => !v.includes('var(--font') && v !== 'inherit'), []);
});

test('every token a rule reads is declared', () => {
  // taxTrack's caller sets --track inline on the slider.
  const known = new Set([...TOKENS, ...declared(RULES), '--track']);
  const read = [...RULES.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(read)].filter((t) => !known.has(t)), []);
});

test('themes override only tokens the default declares', () => {
  assert.ok(THEME_BLOCKS.length > 1);
  for (const { name, tokens } of THEME_BLOCKS.slice(1)) {
    assert.deepEqual([...tokens].filter((t) => !TOKENS.has(t)), [], name);
  }
});

test('scripts hold no colour literals', () => {
  // The stylesheet declares the themes; the app icon is the tool's logo.
  const exempt = new Set([join('src', 'ui', 'css.js'), join('src', 'app-icons.js')]);
  const found = scriptLines().filter((l) => !exempt.has(l.path) && COLOUR.test(l.text));
  assert.deepEqual(found.map((l) => `${l.path}:${l.n}`), []);
});

test('tokens the scripts name are declared', () => {
  const named = scriptLines().flatMap((l) => [...l.text.matchAll(/['"`](--[\w-]+)(?![\w:$-])/g)])
    .map((m) => m[1]);
  assert.ok(named.length > 0);
  assert.deepEqual([...new Set(named)].filter((t) => !TOKENS.has(t)), []);
});
