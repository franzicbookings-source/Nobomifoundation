// Renders public/og.jpg (1200x630 link preview) and public/apple-touch-icon.png (180x180)
// with the site's own fonts and photograph. Run: node scripts/make-social-images.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const root = path.resolve(__dirname, '..');
// Pages built with setContent cannot read local files, so inline everything as data URIs.
const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;
const font = dataUri('node_modules/@fontsource-variable/ojuju/files/ojuju-latin-wght-normal.woff2', 'font/woff2');
const photo = dataUri('public/images/shoes-1360.webp', 'image/webp');
const fav = dataUri('public/favicon.svg', 'image/svg+xml');

const letters = (word, from, to, offset, total) => [...word]
  .map((ch, i) => `<span style="font-weight:${Math.round(from + ((to - from) * (offset + i)) / (total - 1))}">${ch}</span>`)
  .join('');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const total = 'Asambesiyofunda.'.length;
  await page.setContent(`<!doctype html><html><head><style>
    @font-face { font-family: Ojuju; src: url(${font}) format('woff2'); font-weight: 200 800; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; overflow: hidden; background: #d4a95f; font-family: Ojuju; color: #232527; position: relative; }
    img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; }
    h1 { position: absolute; left: 64px; top: 56px; font-size: 118px; line-height: .86; letter-spacing: -.035em; font-weight: 200; }
    p { position: absolute; right: 64px; top: 66px; font-size: 32px; font-weight: 500; text-align: right; }
    .mark { position: absolute; left: 64px; bottom: 46px; font-size: 30px; color: #eef0e8; }
    .mark b { font-weight: 700; } .mark span { font-weight: 300; }
  </style></head><body>
    <img src="${photo}">
    <h1>${letters('Asambe', 200, 800, 0, total)}<br>${letters('siyofunda.', 200, 800, 6, total)}</h1>
    <p>Let’s go learn.</p>
    <div class="mark"><b>Nobomi</b> <span>Foundation, Tsakane</span></div>
  </body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(root, 'public/og.jpg'), type: 'jpeg', quality: 86 });

  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.setContent(`<html><body style="margin:0"><img src="${fav}" style="width:180px;height:180px;display:block"></body></html>`);
  await icon.waitForTimeout(200);
  await icon.screenshot({ path: path.join(root, 'public/apple-touch-icon.png') });
  await browser.close();
  console.log('wrote public/og.jpg and public/apple-touch-icon.png');
})();
