// The panel's stylesheet. It is added to the panel's shadow root, so its rules
// reach only the panel, its popovers and its tooltip.
//
// Every colour and font family is a theme token declared in THEMES; the rules
// below use only var(--…), so switching the host's data-theme restyles all of
// it. A test holds the rules to that.

/** Ink, the default, then each other theme's overrides of it. */
export const THEMES = `
:host{
  --font:'Source Sans 3',system-ui,sans-serif;
  --font-display:var(--font);
  --font-heading:var(--font);
  --bg:#14181d;--head-bg:#0e1114;--head-text:#ece9e2;--head-icon:#a3abb5;--head-icon-hi:#fff;
  --head-muted:#8b94a0;--head-rule:#2c333c;--tabs-bg:#0e1114;--tab-text:#a3abb5;--tab-on:#ece9e2;
  --tab-mark:#6cb4ff;--card:#1b2027;--card-hi:#222831;--field:#0e1114;--raised:#2a3139;
  --app-icon-tile-top:#2b72bd;--app-icon-tile-bottom:#163f70;--app-icon-rim:#d9b24e;--app-icon-edge:none;
  --row-hover:#1d232a;--selected:#1c2d40;--detail:#171c22;
  --line:#2c333c;--line2:#3a434e;--line-soft:#252b33;
  --text:#ece9e2;--text-strong:#fff;--text-2:#c9ced5;--muted:#a3abb5;--faint:#8b94a0;
  --disabled:#6b7480;--disabled-bg:#20262d;
  --accent:#6cb4ff;--on-accent:#0b1724;--accent-text:#8cc4ff;--accent-soft:#18283a;
  --accent-line:#2f4f73;--link:#6cb4ff;--focus:#6cb4ff;
  --ok:#7cc58f;--bad:#ff7a66;--on-bad:#1a0d0b;--bad-soft:#3a201d;--bad-line:#6b3029;
  --flag:#f59e4c;--warn-soft:#3a2e1a;--warn-text:#f0b44c;
  --mil:#f0b44c;--mil-soft:#2a2214;--mil-line:#c8902e;--mil-soft-line:#5a4620;
  --bar-track:#2a3139;--bar:#5b6774;--bar-full:#ece9e2;--tax-run:#4f7fae;--tax-loss:#7a3b36;--thumb:#ece9e2;
  --cell:#1b2027;--cell-line:#2c333c;--cell-lv:#8b94a0;--cell-free:#a3abb5;
  --town-cell:#ece9e2;--town-cell-line:#ece9e2;--town-cell-text:#14181d;
  --food-cell:#172a1f;--food-cell-line:#5fae78;--food-cell-text:#8fd6a4;
  --basic-cell:#231d33;--basic-cell-line:#9a7fd6;--basic-cell-text:#c7b3f5;
  --kept-cell:#1a212b;--kept-cell-line:#8796ab;--kept-cell-text:#c3cedc;--kept-cell-sub:#a9b6c6;
  --out-cell:#2a1a1a;--out-cell-line:#7a3b36;--none-cell:#101317;--none-cell-line:#1f252c;--none-x:#3f4852;
  --water-cell:#14202c;--water-cell-line:#2a3a4a;
  --shadow:rgba(0,0,0,.5);
  --res-wood:#9b7440;--res-clay:#c2633b;--res-iron:#5f9a86;--res-stone:#a0a0a0;--res-food:#d9b23f;
  --town-1:#6bf;--town-2:#eb8;--town-3:#e47ba0;--town-4:#7fdca0;--town-5:#b9a3ff;--town-6:#5dcaa5;
  --town-7:#f09595;--town-8:#ef9f27;
  --map-pick:#6bf;--map-ring:#3a5;--map-disc:rgba(27,27,27,.85);--map-text:#e6e6e6;--map-cross:#e55;
  --map-food:#3a5;--map-food-text:#7fdca0;--map-mil:#a83;--map-mil-text:#eb8;
  --map-basic:#75b;--map-basic-text:#c7b3f5;
  --map-kept:#4a6a8a;--map-kept-text:#8ab}
:host([data-theme="parchment"]){
  --font:'Alegreya Sans','Segoe UI',system-ui,sans-serif;
  --font-display:'Almendra SC',Georgia,serif;
  --font-heading:'Alegreya SC',Georgia,serif;
  --bg:#efe2c4;--head-bg:#2e1c10;--head-text:#f3dfa8;--head-icon:#d9bf86;--head-icon-hi:#fff4d6;
  --head-muted:#c9ae7a;--head-rule:#b08a3a;--tabs-bg:#e2cda2;--tab-text:#5e4834;--tab-on:#2b1d12;
  --tab-mark:#1e5a9c;--card:#fffaf0;--card-hi:#f9f0dc;--field:#fffdf7;--raised:#e2cda2;
  --app-icon-tile-top:#f6ecd2;--app-icon-tile-bottom:#e2cda2;--app-icon-rim:#b08a3a;--app-icon-edge:#2e1c10;
  --row-hover:#f6ecd8;--selected:#d8e6f5;--detail:#f8f0de;
  --line:#d6c19a;--line2:#c9b083;--line-soft:#e6d6b6;
  --text:#2b1d12;--text-strong:#1a0f06;--text-2:#4a3826;--muted:#6b5340;--faint:#7a644b;
  --disabled:#a8957a;--disabled-bg:#e8dbbd;
  --accent:#1e5a9c;--on-accent:#f4f1e6;--accent-text:#1e5a9c;--accent-soft:#dce7f3;
  --accent-line:#8fb0d4;--link:#1e5a9c;--focus:#1e5a9c;
  --ok:#3d6b2a;--bad:#9b1c1c;--on-bad:#fff4ec;--bad-soft:#f6dcd6;--bad-line:#d39a8f;
  --flag:#a4501a;--warn-soft:#fffaf0;--warn-text:#2b1d12;
  --mil:#7a4f0c;--mil-soft:#f3e0b3;--mil-line:#a0701c;--mil-soft-line:#a0701c;
  --bar-track:#e3d3b1;--bar:#9c8a72;--bar-full:#2b1d12;--tax-run:#6f8f3a;--tax-loss:#d39a8f;--thumb:#fffdf7;
  --cell:#fffaf0;--cell-line:#e3d3b1;--cell-lv:#6b5340;--cell-free:#6b5340;
  --town-cell:#2b1d12;--town-cell-line:#2b1d12;--town-cell-text:#f3dfa8;
  --food-cell:#e2ebc4;--food-cell-line:#5d7a2e;--food-cell-text:#3b5216;
  --basic-cell:#cfe6df;--basic-cell-line:#2f7a6b;--basic-cell-text:#1d5448;
  --kept-cell:#e6e1ee;--kept-cell-line:#6a5d8a;--kept-cell-text:#3f3560;--kept-cell-sub:#544a78;
  --out-cell:#f6dcd6;--out-cell-line:#d39a8f;--none-cell:#e8dbbd;--none-cell-line:#dccca9;--none-x:#b8a585;
  --water-cell:#d3dde3;--water-cell-line:#a9bccb;
  --shadow:rgba(46,28,16,.3)}
`;

export const CSS = THEMES + `
/* Form controls take the browser's own font and colour rather than inheriting,
   so every element gets them here, first, and nested elements need explicit
   rules: they never inherit size, weight or colour. Figures are lining, as
   some theme fonts default to old-style ones that rise and fall. */
.sov-panel,.sov-panel *{color:var(--text);background:transparent;font:14px/1.4 var(--font);font-variant-numeric:lining-nums}
.sov-panel strong,.sov-panel b{font-weight:700}
/* Lets a glyph's currentColor follow its button instead of the reset. */
.sov-panel .sov-glyph,.sov-panel .sov-glyph *{color:inherit}
.sov-glyph{flex:none;width:14px;height:14px}
/* Only the body scrolls; the header and tabs stay put. */
.sov-panel{position:fixed;top:0;right:0;width:420px;max-height:100vh;overflow:hidden;
  display:flex;flex-direction:column;z-index:99999;background:var(--bg);
  border-left:1px solid var(--line2);box-shadow:-2px 0 8px var(--shadow)}
.sov-panel h2{flex:none;margin:0;padding:8px 10px;font-size:14px;font-weight:600;
  color:var(--head-text);background:var(--head-bg);border-bottom:1px solid var(--head-rule);
  cursor:move;user-select:none}
.sov-panel h2 .sov-h2-inner{display:flex;align-items:center;gap:8px}
/* A display face may have no bold of its own; a faked one smears it. */
.sov-panel h2 .sov-title{min-width:0;font:600 15px/1.3 var(--font-display);font-synthesis:none;color:var(--head-text)}
.sov-panel h2 .sov-h2-actions{margin-left:auto;flex:none;display:flex;align-items:center;gap:12px}
.sov-panel.sov-dragging{cursor:grabbing}
.sov-panel.sov-dragging h2{cursor:grabbing}
.sov-panel h2 .sov-about{color:var(--head-icon);text-decoration:none;font-size:18px;line-height:1}
.sov-panel h2 .sov-about:hover{color:var(--head-icon-hi)}
/* Not <button>s, which the panel draws as filled buttons. */
.sov-panel h2 .sov-gear,.sov-panel h2 .sov-changelog{color:var(--head-icon);font-size:18px;line-height:1;cursor:pointer}
.sov-panel h2 .sov-gear:hover,.sov-panel h2 .sov-changelog:hover{color:var(--head-icon-hi)}
.sov-panel h2 .sov-gear:focus-visible,.sov-panel h2 .sov-changelog:focus-visible{outline:1px solid var(--focus)}
.sov-panel h2 .sov-changelog .sov-glyph{display:block;width:16px;height:16px}
.sov-panel h2 .sov-build{color:var(--head-muted);font-size:11px;font-weight:normal}
/* No pointer events, so the icon never takes the header's drag. */
.sov-panel h2 .sov-app-icon{flex:none;width:18px;height:18px;pointer-events:none}
/* Override the Ink colours APP_ICON_SVG carries for the Tampermonkey @icon. */
.sov-app-icon .sov-app-icon-tile-top{stop-color:var(--app-icon-tile-top)}
.sov-app-icon .sov-app-icon-tile-bottom{stop-color:var(--app-icon-tile-bottom)}
.sov-app-icon .sov-app-icon-rim{stroke:var(--app-icon-rim)}
.sov-app-icon .sov-app-icon-edge{stroke:var(--app-icon-edge)}
/* The header's popovers live outside the panel, so the panel's overflow cannot
   clip them, and need their own reset. */
.sov-menu,.sov-menu *{color:var(--text);background:transparent;font:14px/1.4 var(--font);font-variant-numeric:lining-nums}
.sov-menu{position:fixed;z-index:100000;width:260px;box-sizing:border-box;
  background:var(--bg);border:1px solid var(--line2);border-radius:8px;padding:8px 10px;
  box-shadow:0 4px 12px var(--shadow)}
.sov-menu h3{margin:0 0 6px;font:700 15px/1.3 var(--font-heading);color:var(--text-strong)}
.sov-menu .sov-remove-towns{width:100%;margin-top:8px;padding:5px 11px;border:0;border-radius:4px;
  background:var(--raised);cursor:pointer}
.sov-menu .sov-remove-towns:hover{filter:brightness(1.12)}
.sov-menu .sov-remove-towns[disabled]{background:var(--disabled-bg);color:var(--disabled);cursor:not-allowed;filter:none}
.sov-menu.sov-changelog-menu{width:320px}
/* Replaces the browser's own tooltip for every title in the panel and its
   popovers. Outside the panel for the same reason as the popovers. */
.sov-tip{position:fixed;z-index:100001;max-width:280px;box-sizing:border-box;padding:6px 8px;
  background:var(--card);border:1px solid var(--line2);border-radius:6px;
  box-shadow:0 4px 12px var(--shadow);pointer-events:none;white-space:pre-line;
  color:var(--text);font:13px/1.45 var(--font);font-variant-numeric:lining-nums}
/* A tooltip of several lines leads with what the thing is. */
.sov-tip.sov-tip-multi::first-line{font-weight:600;color:var(--text-strong)}
.sov-changelog-body{max-height:60vh;overflow:auto}
.sov-menu h4{margin:8px 0 2px;font-weight:600;color:var(--text-strong)}
.sov-menu .sov-changelog-date{margin-left:6px;color:var(--muted)}
.sov-menu ul{margin:0;padding:0 0 0 16px;list-style:disc}
.sov-menu li{margin:2px 0}
.sov-collapsed{width:auto;max-height:none;overflow:visible;border-left:0;
  background:transparent;box-shadow:none}
.sov-collapsed .sov-body,.sov-collapsed .sov-tabs{display:none}
/* The icon is its own tile, so the header shrinks to it; the radius matches the
   tile's so the shadow follows its corners. */
.sov-collapsed h2{padding:0;background:transparent;border-bottom:0;border-radius:13px;
  box-shadow:-2px 0 8px var(--shadow)}
.sov-collapsed h2 .sov-title,.sov-collapsed h2 .sov-h2-actions{display:none}
.sov-collapsed h2 .sov-app-icon{width:56px;height:56px;margin:0;vertical-align:middle}
/* A glint sweeps the crown once per hover. The sweep starts from the glint's
   resting translate in APP_ICON_SVG, and its px are the icon's own units. */
@keyframes sov-glint{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
@media (prefers-reduced-motion:no-preference){
  .sov-collapsed h2:hover .sov-app-icon-glint{animation:sov-glint .85s ease-in-out}}

.sov-tabs{flex:none;display:flex;margin:0;padding:0 6px;background:var(--tabs-bg);
  border-bottom:1px solid var(--line2)}
.sov-panel .sov-tabs button{flex:1 1 auto;display:flex;align-items:center;justify-content:center;
  gap:5px;background:transparent;color:var(--tab-text);padding:7px 6px 6px;border-radius:0;
  border-bottom:2px solid transparent;white-space:nowrap}
.sov-panel .sov-tabs button:hover{color:var(--tab-on)}
.sov-panel .sov-tabs button.on{color:var(--tab-on);border-bottom-color:var(--tab-mark)}
/* min-height:0 lets the body shrink, rather than push the header off screen. */
.sov-body{flex:1 1 auto;min-height:0;overflow:auto;padding:10px}

.sov-panel button{display:inline-flex;align-items:center;gap:5px;background:var(--accent);
  color:var(--on-accent);border:0;border-radius:4px;padding:5px 11px;cursor:pointer;font-weight:600}
.sov-panel button:hover{filter:brightness(1.12)}
.sov-panel button.sec{background:var(--raised);color:var(--text);font-weight:normal}
.sov-panel button[disabled]{background:var(--disabled-bg);color:var(--disabled);cursor:not-allowed;filter:none}
.sov-panel button[aria-disabled=true]{background:var(--disabled-bg);color:var(--disabled);cursor:progress;filter:none}
.sov-panel button.sov-picking{background:var(--bad);color:var(--on-bad)}
.sov-run{margin:8px 0 4px}
.sov-panel .sov-run button{width:100%;justify-content:center;padding:7px 11px}
.sov-toolbar{display:flex;align-items:center;gap:6px;margin:0 0 8px}
.sov-scan-with{margin:-4px 0 8px}
.sov-panel button.sov-link{display:inline;padding:0;background:none;color:var(--link);
  font:inherit;text-decoration:underline}

.sov-panel input[type=number],.sov-panel select,.sov-menu select{background:var(--field);color:var(--text);
  border:1px solid var(--line2);border-radius:4px;padding:2px 5px;font:inherit;box-sizing:border-box}
.sov-panel input[type=number]:focus,.sov-panel select:focus{outline:none;border-color:var(--focus)}
.sov-panel input[type=number]::placeholder{color:var(--disabled)}
/* Tick-boxes drawn as switches, with gradients: not every browser paints
   pseudo-elements on an input. */
.sov-panel input[type=checkbox],.sov-menu input[type=checkbox]{-webkit-appearance:none;
  appearance:none;flex:none;box-sizing:border-box;width:28px;height:16px;margin:0;
  border:1px solid var(--line2);border-radius:8px;cursor:pointer;
  background:radial-gradient(circle at 7px 50%,var(--muted) 4.5px,transparent 5px) var(--raised);
  transition:background-color .12s}
.sov-panel input[type=checkbox]:checked,.sov-menu input[type=checkbox]:checked{
  border-color:var(--accent);
  background:radial-gradient(circle at 19px 50%,var(--on-accent) 4.5px,transparent 5px) var(--accent)}
.sov-panel input[type=checkbox]:focus-visible,.sov-menu input[type=checkbox]:focus-visible{
  outline:1px solid var(--focus);outline-offset:1px}
.sov-panel input:disabled,.sov-panel select:disabled{cursor:not-allowed}

.sov-f{display:flex;align-items:center;justify-content:space-between;gap:8px;
  min-height:24px;margin:1px 0}
.sov-f>span{flex:1}
/* The label is only as wide as its text, so a click in the gap toggles nothing. */
.sov-f>label{cursor:pointer;min-width:0;color:var(--text-2)}
.sov-f input[type=number]{width:70px;text-align:right}
.sov-f select{max-width:180px}
.sov-gated{opacity:.4}
.sov-profile-bar{display:flex;align-items:center;gap:8px}
.sov-profile-bar>.sov-f{flex:1}
.sov-to-check{display:flex;align-items:center;gap:8px;margin:4px 0;padding:6px 9px;border-radius:6px;
  background:var(--warn-soft);color:var(--warn-text);font-size:12px}
.sov-to-check>span{flex:1}
.sov-unchecked{background:var(--warn-soft);box-shadow:-3px 0 0 var(--warn-text)}
.sov-import-open{margin:2px 0 4px}
.sov-import{margin:0 0 6px;padding:6px 9px;background:var(--card);border:1px solid var(--line);
  border-radius:6px}
.sov-import-row>.sov-hint{margin:0 0 4px}
.sov-import .sov-toolbar{margin:6px 0 0}

.sov-sec{margin:0 0 6px;background:var(--card);border:1px solid var(--line);border-radius:6px}
.sov-sec>summary{display:flex;align-items:center;gap:8px;padding:6px 9px;cursor:pointer;
  list-style:none;user-select:none;border-radius:6px}
.sov-sec>summary::-webkit-details-marker{display:none}
.sov-sec>summary:hover{background:var(--card-hi)}
.sov-sec[open]>summary{border-bottom:1px solid var(--line);border-radius:6px 6px 0 0}
/* A fixed width, so section names line up whatever the icons. */
.sov-sec-ico{flex:none;width:40px;display:flex;align-items:center;justify-content:center}
.sov-panel .sov-sec-ico img{width:22px;height:22px;margin:0;image-rendering:pixelated}
.sov-panel .sov-sec-ico img:not(:only-child){width:16px;height:16px}
.sov-panel .sov-sec-ico img+img{margin-left:-8px}
.sov-panel .sov-sec-name{flex:none;font:700 15px/1.3 var(--font-heading);color:var(--text-strong)}
.sov-sum{margin-left:auto;min-width:0;display:flex;align-items:center;justify-content:flex-end;
  gap:3px;color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden}
.sov-panel .sov-sum *{font-size:12px;color:inherit}
.sov-panel .sov-sum img{width:12px;height:12px;margin:0 0 0 4px;image-rendering:pixelated}
.sov-panel .sov-sum .sov-bad{color:var(--bad);font-weight:700}
.sov-chev{flex:none;display:flex;color:var(--faint);transition:transform .12s}
.sov-sec[open]>summary .sov-chev{transform:rotate(90deg)}
.sov-sec-body{padding:6px 9px 8px}
.sov-card{margin:0 0 6px;padding:6px 9px;background:var(--card);border:1px solid var(--line);
  border-radius:6px}

.sov-panel img.sov-ico{width:12px;height:12px;vertical-align:-2px;margin-right:4px;
  image-rendering:pixelated}
.sov-plot-fields{display:flex;gap:4px;margin:2px 0}
.sov-plot{flex:1;text-align:center}
.sov-plot-fields label{display:block;font-size:12px;color:var(--text-2);cursor:pointer}
.sov-plot-fields label .sov-ico{display:block;width:18px;height:18px;margin:0 auto 1px}
.sov-panel .sov-plot-fields input{width:100%;text-align:center}
.sov-plotbar{display:flex;gap:1px;height:7px;margin:5px 0 3px}
.sov-plotbar>i{flex:1;border-radius:1px;background:var(--bar-track)}
.sov-plotbar>i.sov-p-wood{background:var(--res-wood)}
.sov-plotbar>i.sov-p-clay{background:var(--res-clay)}
.sov-plotbar>i.sov-p-iron{background:var(--res-iron)}
.sov-plotbar>i.sov-p-stone{background:var(--res-stone)}
.sov-plotbar>i.sov-p-food{background:var(--res-food)}
.sov-plotbar>i.sov-p-over{background:var(--bad)}
.sov-plot-sum{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 6px}
.sov-plot-sum .sov-plot-total{font-size:12px}
.sov-panel .sov-plot-sum button{padding:3px 8px;font-size:12px;white-space:nowrap}
.sov-bad{color:var(--bad);font-weight:bold}
.sov-ok{color:var(--ok)}

.sov-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:10px;
  background:var(--raised);border:1px solid var(--line2);font-size:12px;white-space:nowrap}
.sov-panel .sov-chip img{width:12px;height:12px;margin:0;image-rendering:pixelated}
.sov-panel .sov-chip b{font-size:12px}
.sov-chip.sov-on{color:var(--accent-text);border-color:var(--accent-line);background:var(--accent-soft)}
.sov-chip.sov-off{color:var(--faint)}
.sov-derived{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 0}
.sov-derived-food{margin:6px 0 0;color:var(--accent-text);font-size:12px}

.sov-panel table.sov-matrix{width:100%;border-collapse:collapse}
.sov-panel .sov-matrix th{padding:2px 4px 4px;border-bottom:1px solid var(--line2);
  font-size:12px;font-weight:600;color:var(--muted);text-align:center;white-space:normal;cursor:help}
.sov-panel .sov-matrix td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:center}
.sov-panel .sov-matrix th:first-child,.sov-panel .sov-matrix td:first-child{text-align:left;white-space:nowrap}
.sov-panel .sov-matrix tr:last-child td{border-bottom:0}
.sov-panel .sov-matrix input[type=number]{width:58px;text-align:right}
.sov-matrix .sov-none{color:var(--disabled)}

.sov-heading{display:flex;align-items:center;gap:6px;margin:10px 0 2px;padding-bottom:3px;
  border-bottom:1px solid var(--line);color:var(--accent-text);font-weight:600}
.sov-heading:first-child{margin-top:0}
.sov-panel .sov-heading img{width:18px;height:18px;image-rendering:pixelated}
.sov-subheading{margin:10px 0 3px;color:var(--muted);font-size:12px;font-weight:600;
  text-transform:uppercase;letter-spacing:.06em}
.sov-f>.sov-uses{flex:none;display:inline-flex;gap:3px;margin-left:auto;cursor:help}
.sov-panel .sov-uses img{width:12px;height:12px;image-rendering:pixelated}
.sov-panel [data-upkeep-row] input[type=number]{width:52px}
.sov-panel .sov-has>label{color:var(--text-strong);font-weight:600}
.sov-panel .sov-by{color:var(--muted);font-size:12px}
.sov-craft-pick{display:flex;align-items:center;gap:6px}
.sov-panel .sov-f>.sov-craft-pick{flex:none}
.sov-craft-pick>label{cursor:pointer}
.sov-panel [data-craft-row] select{padding:1px 3px}
.sov-panel [data-craft-row]>.sov-uses{align-items:center;gap:2px;color:var(--text-2);font-size:12px;white-space:nowrap}
.sov-panel [data-craft-row]>.sov-uses img:not(:first-child){margin-left:4px}
.sov-f[data-key="gnomeBrew"]{padding-left:14px}
.sov-panel .sov-craft-keep :is(th,td):not(:first-child){text-align:right}
.sov-panel .sov-craft-keep td:last-child{color:var(--text-strong);font-weight:700}
/* The size of the box it stands in for, dashed as it cannot be typed in. */
.sov-panel .sov-auto-keep{display:inline-block;box-sizing:border-box;width:58px;padding:2px 5px;
  border:1px dashed var(--line2);border-radius:4px;color:var(--accent-text);text-align:right;cursor:help}
.sov-terrains{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}
/* Plains alone, then each Small beside its Large. */
.sov-terrains>:nth-child(2){grid-column:1}

/* Framed in red even when empty, as a warning that a reading here overrides
   the settings above. */
.sov-panel fieldset.sov-override{border:1px solid var(--bad-line);border-radius:6px;background:var(--bad-soft);
  margin:6px 0 2px;padding:2px 8px 6px}
.sov-panel fieldset.sov-override.sov-override-on{border-color:var(--bad)}
.sov-panel .sov-override>legend{padding:0 4px;color:var(--bad);font-weight:600;font-size:12px}

.sov-form-foot{display:flex;align-items:center;gap:8px;margin:10px 0 0}

.sov-hint{color:var(--muted);font-size:12px;margin:3px 0}
.sov-note{color:var(--text-2);font-size:12px;margin:3px 0}
.sov-warn{color:var(--bad);font-weight:bold;font-size:12px;margin:3px 0}
.sov-flag{color:var(--flag)}
.sov-legend{color:var(--muted);font-size:12px;margin:3px 0}
.sov-meta{display:flex;align-items:center;gap:6px;margin:0 0 4px;color:var(--text-2);font-size:12px}
.sov-meta .sov-glyph{color:var(--muted)}

.sov-panel table{width:100%;border-collapse:collapse}
.sov-panel th,.sov-panel td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:right}
.sov-panel th{font-size:12px;font-weight:600;color:var(--muted);border-bottom-color:var(--line2)}
.sov-panel th:first-child,.sov-panel td:first-child{text-align:left}
.sov-panel .sov-results td{font-size:13px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-dash{color:var(--faint)}
.sov-panel .sov-results th img{width:14px;height:14px;vertical-align:-3px;image-rendering:pixelated}
.sov-panel .sov-results td.sov-at{text-align:left;white-space:nowrap}
.sov-row{cursor:pointer}
.sov-row:hover>td{background:var(--row-hover)}
.sov-selected>td,.sov-selected:hover>td{background:var(--selected)}
.sov-panel td.sov-tax-cell,.sov-panel td.sov-mil-cell{white-space:nowrap}
.sov-panel .sov-tax-cell b{font-size:13px;color:var(--text-strong)}
.sov-panel th{white-space:nowrap}
.sov-panel .sov-mil-v{font-size:13px;color:var(--mil)}
.sov-panel .sov-pill img{width:11px;height:11px;margin-right:3px;vertical-align:-2px;image-rendering:pixelated}
.sov-panel .sov-tax-cell img{width:12px;height:12px;margin-left:4px;vertical-align:-2px;
  image-rendering:pixelated}
.sov-panel .sov-cap{margin-left:4px;font-size:11px;color:var(--muted)}
/* Styled like the numbered markers on the World Map. */
.sov-rank{display:inline-block;box-sizing:border-box;min-width:18px;height:18px;margin-right:6px;
  border-radius:9px;text-align:center;font-size:11px;line-height:16px;font-weight:700;color:var(--faint)}
.sov-rank.sov-rank-top{border:2px solid var(--map-ring);background:var(--map-disc);color:var(--map-text);
  line-height:14px}
.sov-pill{display:inline-block;margin:1px 0 1px 2px;padding:0 6px;border-radius:8px;font-size:11px;
  line-height:15px;white-space:nowrap;background:var(--raised);color:var(--text-2);cursor:help}
.sov-pill.sov-pill-warn{background:var(--warn-soft);color:var(--warn-text)}
.sov-pill.sov-pill-bad{background:var(--bad-soft);color:var(--bad)}
.sov-panel tr.sov-detail>td{background:var(--detail);padding:8px;border-bottom:2px solid var(--line2);
  text-align:left}
.sov-detail-actions{margin:0 0 6px}
.sov-panel .sov-detail-actions button{padding:4px 9px}

.sov-xy{display:flex;align-items:center;gap:4px}
.sov-panel .sov-xy input{width:58px;text-align:right}
.sov-panel .sov-xy button{padding:3px 8px;white-space:nowrap}
.sov-xy .sov-or{color:var(--faint);font-size:12px}
.sov-no-map .sov-map-only{display:none}
.sov-panel a.sov-map-centre{color:var(--link);text-decoration:underline}

.sov-result-h{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:10px 0 4px;
  padding-top:10px;border-top:1px solid var(--line)}
.sov-panel .sov-xy-big{margin-right:4px;font:700 22px/1.2 var(--font-heading);color:var(--text-strong)}

.sov-tax{display:flex;align-items:center;gap:8px;margin:2px 0 6px;padding:6px 8px;
  background:var(--card);border-radius:6px;--thumb-edge:var(--accent);--thumb-fill:var(--thumb)}
.sov-panel .sov-tax-loss{--thumb-edge:var(--bad);--thumb-fill:var(--bad)}
.sov-panel .sov-tax-label{font-weight:600}
/* The track is drawn by taxTrack, whose stops are inset by half of --thumb. */
.sov-panel .sov-tax input.sov-tax-range{--thumb:14px;
  -webkit-appearance:none;appearance:none;flex:1;min-width:0;height:6px;margin:0;
  border-radius:3px;background:var(--track)}
.sov-panel .sov-tax-range::-moz-range-track{background:transparent}
.sov-panel .sov-tax-range::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;
  width:var(--thumb);height:var(--thumb);border:2px solid var(--thumb-edge);border-radius:50%;
  background:var(--thumb-fill);cursor:pointer}
.sov-panel .sov-tax-range::-moz-range-thumb{box-sizing:border-box;width:var(--thumb);height:var(--thumb);
  border:2px solid var(--thumb-edge);border-radius:50%;background:var(--thumb-fill);cursor:pointer}
.sov-panel .sov-tax output{min-width:42px;text-align:right;font:700 18px/1.4 var(--font);
  color:var(--accent-text);font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-tax-loss output{color:var(--bad)}
.sov-short{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0 0 6px}
.sov-short span{font-variant-numeric:tabular-nums lining-nums}
.sov-panel table.sov-balance{margin:4px 0}
.sov-panel .sov-balance th,.sov-panel .sov-balance td{padding:3px 3px}
.sov-panel .sov-balance td{font-size:13px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-balance td.sov-use{width:46%;text-align:left}
.sov-panel .sov-balance .sov-use-txt{display:block;font-size:11px;color:var(--faint);line-height:1.2}
.sov-bar{position:relative;height:6px;margin-top:2px;border-radius:3px;background:var(--bar-track);overflow:hidden}
.sov-bar>i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--bar)}
.sov-bar.sov-bar-full>i{background:var(--bar-full)}
.sov-bar.sov-bar-over>i{background:var(--bad)}
.sov-mil{margin:6px 0;padding:5px 8px;background:var(--mil-soft);border:1px solid var(--mil-soft-line);border-radius:4px}
.sov-panel .sov-mil .sov-mil-bonus{font:700 17px/1.4 var(--font);color:var(--mil);
  font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-mil .sov-mil-what{color:var(--mil)}
.sov-mil .sov-hint{display:block;margin:1px 0 0}
.sov-mil.sov-basic{background:var(--basic-cell);border-color:var(--basic-cell-line)}
.sov-panel .sov-basic .sov-mil-bonus,.sov-panel .sov-basic .sov-mil-what{color:var(--basic-cell-text)}

/* The claim grid. Selectors are qualified to outrank the panel's own table and
   td rules. */
.sov-grid-wrap{overflow-x:auto;margin:6px 0}
.sov-brushes{display:flex;gap:3px;margin:8px 0}
.sov-panel .sov-brush{display:flex;flex-direction:column;align-items:center;justify-content:center;
  flex:1;min-width:0;max-width:56px;height:40px;padding:0;border:1px solid var(--cell-line);
  border-radius:3px;background:var(--cell);color:var(--text);font-size:12px;font-weight:400;line-height:1.3;cursor:pointer}
.sov-brush img{width:14px;height:14px;image-rendering:pixelated}
.sov-panel .sov-brush-food{background:var(--food-cell);border-color:var(--food-cell-line)}
.sov-panel .sov-brush-mil{background:var(--mil-soft);border-color:var(--mil-line)}
.sov-panel .sov-brush-basic{background:var(--basic-cell);border-color:var(--basic-cell-line)}
.sov-panel .sov-brush-out{background:var(--out-cell);border-color:var(--out-cell-line)}
.sov-brush .sov-x{color:var(--bad)}
.sov-panel .sov-brush.on{box-shadow:inset 0 0 0 2px var(--focus)}
.sov-panel table.sov-grid{width:auto;border-collapse:separate;border-spacing:2px}
.sov-panel .sov-grid th{padding:0 2px;border:0;text-align:center;font-size:11px;font-weight:400;
  color:var(--faint);font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-grid td{width:46px;height:38px;padding:1px;border:1px solid var(--cell-line);
  border-radius:3px;text-align:center;vertical-align:middle;background:var(--cell)}
.sov-grid img{width:12px;height:12px;vertical-align:-2px;image-rendering:pixelated}
.sov-lv{display:block;font-size:13px;font-weight:700;letter-spacing:.5px;color:var(--cell-lv)}
.sov-cv{display:block;font-size:12px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-grid .sov-cell-town{background:var(--town-cell);border-color:var(--town-cell-line)}
.sov-grid .sov-cell-town .sov-lv{color:var(--town-cell-text)}
.sov-panel .sov-grid .sov-cell-food{background:var(--food-cell);border-color:var(--food-cell-line)}
.sov-grid .sov-cell-food .sov-lv{color:var(--food-cell-text)}
.sov-panel .sov-grid .sov-cell-mil{background:var(--mil-soft);border-color:var(--mil-line)}
.sov-grid .sov-cell-mil .sov-lv{color:var(--mil)}
.sov-panel .sov-grid .sov-cell-basic{background:var(--basic-cell);border-color:var(--basic-cell-line)}
.sov-grid .sov-cell-basic .sov-lv{color:var(--basic-cell-text)}
.sov-grid .sov-cell-free .sov-cv{color:var(--cell-free)}
.sov-panel .sov-grid .sov-cell-water{background:var(--water-cell);border-color:var(--water-cell-line)}
.sov-panel .sov-grid .sov-cell-kept{background:var(--kept-cell);border-color:var(--kept-cell-line);
  border-style:dashed}
.sov-grid .sov-cell-kept .sov-lv{color:var(--kept-cell-text)}
.sov-grid .sov-cell-kept .sov-cv{color:var(--kept-cell-sub)}
.sov-panel .sov-grid .sov-cell-chosen{box-shadow:inset 0 0 0 2px var(--focus)}
.sov-panel .sov-grid .sov-cell-out{background:var(--out-cell);border-color:var(--out-cell-line)}
.sov-grid .sov-cell-out .sov-x{color:var(--bad)}
.sov-panel .sov-grid .sov-cell-none{background:var(--none-cell);border-color:var(--none-cell-line)}
.sov-grid .sov-cell-none .sov-x{color:var(--none-x)}
.sov-x{display:block;font-size:13px;line-height:1.3}
.sov-grid .sov-pick{cursor:pointer}
.sov-grid .sov-cell-cant{opacity:.35;cursor:default}
.sov-grid .sov-pick:hover{outline:1px solid var(--focus)}
.sov-panel .sov-row:focus-visible,.sov-grid .sov-pick:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}
.sov-panel :is(button,a,summary,input[type=range]):focus-visible{outline:2px solid var(--focus);outline-offset:1px}
.sov-keys{display:flex;flex-wrap:wrap;gap:3px 10px;margin:2px 0}
.sov-keys>span{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--text-2)}
.sov-sw{display:inline-block;box-sizing:border-box;width:11px;height:11px;border:1px solid;
  border-radius:2px;font-size:9px;line-height:9px;text-align:center}
.sov-sw.sov-sw-food{background:var(--food-cell);border-color:var(--food-cell-line)}
.sov-sw.sov-sw-mil{background:var(--mil-soft);border-color:var(--mil-line)}
.sov-sw.sov-sw-basic{background:var(--basic-cell);border-color:var(--basic-cell-line)}
.sov-sw.sov-sw-kept{background:var(--kept-cell);border-color:var(--kept-cell-line);border-style:dashed}
.sov-sw.sov-sw-chosen{border:2px solid var(--focus)}
.sov-sw.sov-sw-free{background:var(--cell);border-color:var(--line2)}
.sov-sw.sov-sw-out{background:var(--out-cell);border-color:var(--out-cell-line);color:var(--bad)}
.sov-seg{display:flex;margin:0 0 8px;border:1px solid var(--line2);border-radius:4px;overflow:hidden}
.sov-panel .sov-seg button{flex:1;justify-content:center;border-radius:0;background:transparent;
  color:var(--muted);font-weight:normal}
.sov-panel .sov-seg button.on{background:var(--accent);color:var(--on-accent);font-weight:600}
.sov-swatch{display:inline-block;flex:none;width:9px;height:9px;border-radius:2px;margin-right:5px}
.sov-together-row{display:grid;grid-template-columns:28px 14px minmax(0,1fr) 104px 44px 64px 20px;
  align-items:center;gap:4px;min-height:24px}
.sov-together-row>label{cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sov-together-head{min-height:0;font-size:12px;font-weight:600;color:var(--muted)}
.sov-together-head>span[title]{cursor:help}
.sov-together-keep{grid-column:span 2}
.sov-together-unit{font-size:11px;line-height:1.15;color:var(--muted)}
.sov-panel .sov-together-row input[type=number]{width:44px;text-align:right;
  -moz-appearance:textfield;appearance:textfield}
.sov-panel .sov-together-row input[type=number]::-webkit-inner-spin-button,
.sov-panel .sov-together-row input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.sov-together-default{color:var(--muted)}
.sov-together-default+.sov-together-row:not(.sov-together-default){margin-top:4px;padding-top:4px;
  border-top:1px solid var(--line2)}
.sov-together-blank{grid-column:1/4}
.sov-together-blank[title]{cursor:help}
.sov-panel .sov-together-row select{width:104px}
.sov-panel .sov-together-drop{padding:0 5px}
.sov-panel table.sov-together-table{width:100%;border-collapse:collapse;margin:2px 0 4px}
.sov-panel .sov-together-table th{padding:2px 4px 4px;border-bottom:1px solid var(--line2);
  font-size:12px;font-weight:600;color:var(--muted);text-align:right;cursor:help}
.sov-panel .sov-together-table td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:right}
.sov-panel .sov-together-table th:first-child,.sov-panel .sov-together-table td:first-child{text-align:left}
.sov-together-plan{margin:0 0 6px;background:var(--card);border:1px solid var(--line);border-radius:6px}
.sov-together-plan>summary{display:flex;align-items:center;gap:4px;padding:6px 9px;cursor:pointer}
.sov-together-plan>.sov-plan-block{padding:0 9px 6px}

/* Several Towns while it plans. It fades in late, so a quick plan shows no flash. */
.sov-planning{margin:8px 0;padding:10px 12px;border:1px solid var(--line2);border-radius:6px;
  background:var(--card);animation:sov-appear .25s .15s both}
.sov-planning-h{display:flex;align-items:center;justify-content:space-between;gap:8px}
.sov-panel .sov-planning-h button{padding:3px 8px;font-size:12px}
.sov-planning-tiles{display:flex;flex-wrap:wrap;gap:3px;min-height:12px;margin:10px 0}
.sov-planning-tiles i{width:12px;height:12px;border-radius:3px;transition:background .3s}
.sov-planning-bar{height:4px;border-radius:2px;background:var(--bar-track);overflow:hidden}
.sov-planning-bar::after{content:'';display:block;width:35%;height:100%;border-radius:2px;
  background:var(--accent);animation:sov-sweep 1.4s ease-in-out infinite}
.sov-panel .sov-planning-text{margin:8px 0 0}
.sov-spinner{width:12px;height:12px;box-sizing:border-box;border:2px solid currentColor;
  border-top-color:transparent;border-radius:50%;animation:sov-spin .8s linear infinite}
@keyframes sov-appear{from{opacity:0}}
@keyframes sov-spin{to{transform:rotate(1turn)}}
@keyframes sov-sweep{from{transform:translateX(-100%)}to{transform:translateX(290%)}}
@media (prefers-reduced-motion:reduce){
  .sov-spinner{animation:none}
  .sov-planning-bar::after{width:100%;animation:none;opacity:.5}
}
/* !important, as any display rule above beats the browser's own [hidden]. */
[hidden]{display:none!important}
`;
