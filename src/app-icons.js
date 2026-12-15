// The tool's own drawings: the app mark and the panel's line glyphs, as inline SVG.

const CROWN_POINTS = 'M16 41 L14 23 L24 30.5 L32 17 L40 30.5 L50 23 L48 41 Z';
const CROWN_BAND = 'x="16" y="44.5" width="32" height="5.5" rx="2.75"';

// The crown in white, for a mask. The same-colour stroke rounds the point tips.
const CROWN_MASK = `<path d="${CROWN_POINTS}" fill="#fff" stroke="#fff" stroke-width="4" `
  + `stroke-linejoin="round"/><rect ${CROWN_BAND} fill="#fff"/>`;

// The app's gold crown on a rimmed tile; also used as the Tampermonkey @icon. The
// colours written here are Ink's, which the @icon shows; in the panel the
// stylesheet repaints the tile, rim and crown edge from the theme. The crown is a
// mask: the banded gold and the glint are painted through it. The glint rests off
// the crown, so the icon is still wherever no stylesheet animates it. The ids are
// prefixed because the SVG is inlined into the game's page, where ids share one
// namespace.
export const APP_ICON_SVG = '<svg class="sov-app-icon" viewBox="0 0 64 64" '
  + 'xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sovereignty Site Scanner">'
  + '<defs><linearGradient id="sov-app-icon-tile" x1="0" y1="0" x2="0" y2="1">'
  + '<stop class="sov-app-icon-tile-top" offset="0" stop-color="#2b72bd"/>'
  + '<stop class="sov-app-icon-tile-bottom" offset="1" stop-color="#163f70"/></linearGradient>'
  + '<linearGradient id="sov-app-icon-gold" gradientUnits="userSpaceOnUse" '
  + 'x1="14" y1="16" x2="50" y2="51">'
  + '<stop offset="0" stop-color="#fff4c2"/><stop offset=".3" stop-color="#f4c94a"/>'
  + '<stop offset=".52" stop-color="#c98a14"/><stop offset=".7" stop-color="#f7d873"/>'
  + '<stop offset="1" stop-color="#b5770f"/></linearGradient>'
  + `<mask id="sov-app-icon-crown">${CROWN_MASK}</mask></defs>`
  + '<rect width="64" height="64" rx="15" fill="url(#sov-app-icon-tile)"/>'
  + '<rect class="sov-app-icon-rim" x="4.2" y="4.2" width="55.6" height="55.6" rx="10.8" '
  + 'fill="none" stroke="#d9b24e" stroke-width="2.4"/>'
  // Strokes 2 units wider than the crown all round; drawn only where a theme gives it a colour.
  + '<g class="sov-app-icon-edge" fill="none" stroke-linejoin="round">'
  + `<path d="${CROWN_POINTS}" stroke-width="8"/>`
  + `<rect ${CROWN_BAND} stroke-width="4"/></g>`
  // The crown's shadow: its shape in black, dropped 1.5 units.
  + '<g mask="url(#sov-app-icon-crown)" transform="translate(0 1.5)" opacity=".4">'
  + '<rect width="64" height="64"/></g>'
  + '<g mask="url(#sov-app-icon-crown)">'
  + '<rect x="8" y="12" width="48" height="42" fill="url(#sov-app-icon-gold)"/>'
  + '<g transform="rotate(25 32 34)"><g class="sov-app-icon-glint" transform="translate(-46 0)">'
  + '<rect x="24" width="6" height="70" fill="#fff" fill-opacity=".6"/>'
  + '<rect x="33" width="2.5" height="70" fill="#fff" fill-opacity=".45"/>'
  + '</g></g></g></svg>';

// Line glyphs for the panel's own controls, drawn in the surrounding text colour.
const glyph = (body) => '<svg class="sov-glyph" viewBox="0 0 16 16" aria-hidden="true" '
  + 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" '
  + `stroke-linejoin="round">${body}</svg>`;

export const GLYPHS = {
  search: glyph('<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>'),
  target: glyph('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="1.8"/>'
    + '<path d="M8 1v2.5M8 12.5V15M1 8h2.5M12.5 8H15"/>'),
  city: glyph('<path d="M2 14V7.5l2-1.5 2 1.5V14M6 14V4l2-2 2 2v10M10 14V7.5l2-1.5 2 1.5V14M1 14h14"/>'),
  chevron: glyph('<path d="M6 4l4 4-4 4"/>'),
  changelog: glyph('<path d="M3.5 1.5h6l3 3v10h-9z"/><path d="M9.5 1.5v3h3M6 8h4M6 11h4"/>'),
};
