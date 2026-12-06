import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { test } from '@playwright/test';
import { MOLAR_PATH } from '../../src/components/shared/BrandMark';
import { OG_CARDS } from '../../src/seo/ogCards';

/**
 * Renders the social share cards in src/seo/ogCards.ts (plus public/og/default.png)
 * to 1200x630 PNGs styled in the Daylight Clinical Sanctuary palette. Not part of
 * the regular test suite: run `deno task og-images`, which sets OG_OUT_DIR to
 * public/og, then commit the generated images.
 */
const outDir = process.env.OG_OUT_DIR;

const require = createRequire(import.meta.url);
const font = readFileSync(
  require.resolve('@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2'),
).toString('base64');

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const cardHtml = (heading: string, text: string) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Atkinson'; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 200 800; }
html, body { margin: 0; }
body {
  width: 1200px;
  height: 630px;
  background-color: #082D28;
  background-image: radial-gradient(circle at 12% 10%, rgba(110, 208, 186, 0.14), transparent 52%);
  color: #F1F7F5;
  font-family: 'Atkinson', sans-serif;
  position: relative;
  overflow: hidden;
}
.edge-top {
  position: absolute;
  right: 0;
  top: 0;
  width: 16px;
  height: 65%;
  background: #2F9E89;
}
.edge-bottom {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 16px;
  height: 35%;
  background: #C97B3E;
}
.wrap {
  position: absolute;
  inset: 0;
  padding: 68px 88px 56px;
  display: flex;
  flex-direction: column;
}
.brand {
  display: flex;
  align-items: center;
  gap: 20px;
}
.brand span {
  font-size: 40px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: #F1F7F5;
}
h1 {
  font-size: ${heading.length > 34 ? 62 : 76}px;
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.028em;
  margin: auto 0 0;
  max-width: 18ch;
  color: #F1F7F5;
}
p {
  font-size: 30px;
  color: #AECAC2;
  margin: 24px 0 0;
  max-width: 38ch;
  line-height: 1.32;
}
.footer {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid rgba(241, 247, 245, 0.16);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 22px;
  color: #AECAC2;
}
.footer strong {
  font-weight: 600;
  color: #F1F7F5;
}
</style></head><body>
<div class="edge-top"></div>
<div class="edge-bottom"></div>
<div class="wrap">
  <div class="brand">
    <svg width="68" height="68" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#FFFFFF"/><path fill="#0D5C50" d="${MOLAR_PATH}"/></svg>
    <span>DentistDSS</span>
  </div>
  <h1>${escape(heading)}</h1>
  <p>${escape(text)}</p>
  <div class="footer">
    <span>Australian dental care &amp; practice software</span>
    <strong>dentist.zhifei.org</strong>
  </div>
</div>
</body></html>`;

test.skip(!outDir, 'Set OG_OUT_DIR (deno task og-images) to write the cards.');
test.use({ viewport: { width: 1200, height: 630 } });

test('og card default', async ({ page }) => {
  mkdirSync(outDir!, { recursive: true });
  await page.setContent(
    cardHtml(
      'Find the dental care close to you, and book with clarity.',
      'Compare Australian dental clinics, see open times, and book online.',
    ),
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(outDir!, 'default.png'), type: 'png' });
});

for (const card of OG_CARDS) {
  test(`og card ${card.key}`, async ({ page }) => {
    mkdirSync(outDir!, { recursive: true });
    await page.setContent(cardHtml(card.heading, card.text));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(outDir!, `${card.key}.png`), type: 'png' });
  });
}
