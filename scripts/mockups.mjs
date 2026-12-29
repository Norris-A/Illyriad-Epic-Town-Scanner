// Renders the README's pictures of the panel into docs/images/: bundles
// scripts/mockup-page.js, opens it in a headless browser, and captures each of its
// window.mockups.

import { mkdirSync, writeFileSync } from 'node:fs';
import { browserPath, bundlePage, openPage } from './browser.mjs';

const OUT = 'docs/images';

if (!browserPath) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.');
  process.exit(1);
}

const page = await openPage(await bundlePage('scripts/mockup-page.js'), '!!window.mockups');
try {
  // Tall enough that no picture scrolls; twice the pixels, for sharp text.
  await page.send('Emulation.setDeviceMetricsOverride',
    { width: 640, height: 2600, deviceScaleFactor: 2, mobile: false });
  await page.load();
  const names = await page.evaluate('Object.keys(window.mockups)');
  mkdirSync(OUT, { recursive: true });
  for (const name of names) {
    // Each picture loads the page afresh, so none inherits another's state.
    await page.load();
    const clip = await page.evaluate(`window.mockups[${JSON.stringify(name)}]()`);
    // Lets the icons, which are data URIs, finish decoding.
    await new Promise((r) => setTimeout(r, 300));
    const { data } = await page.send('Page.captureScreenshot',
      { format: 'png', clip: { ...clip, scale: 1 }, captureBeyondViewport: true });
    writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, 'base64'));
    console.log(`${OUT}/${name}.png`);
  }
} finally {
  await page.close();
}
