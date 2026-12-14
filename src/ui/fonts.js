// The themes' fonts, built into the script as data URLs so the panel makes no
// network requests. Their licence, the SIL Open Font License, ends the built
// script; the text is in fonts/OFL.txt.

import sourceSans3 from './fonts/source-sans-3.woff2';
import alegreyaSans400 from './fonts/alegreya-sans-400.woff2';
import alegreyaSans700 from './fonts/alegreya-sans-700.woff2';
import alegreyaSC700 from './fonts/alegreya-sc-700.woff2';
import almendraSC from './fonts/almendra-sc-400.woff2';

const face = (family, weight, url) => `@font-face{font-family:'${family}';`
  + `font-weight:${weight};font-display:swap;src:url(${url}) format('woff2')}`;

/** @font-face rules, which take effect only in the page's own stylesheets. */
export const FONT_FACES = [
  face('Source Sans 3', '400 700', sourceSans3),
  face('Alegreya Sans', 400, alegreyaSans400),
  face('Alegreya Sans', 700, alegreyaSans700),
  face('Alegreya SC', 700, alegreyaSC700),
  face('Almendra SC', 400, almendraSC),
].join('\n');
