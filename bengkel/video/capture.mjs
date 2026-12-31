// Ambil aset video dari landing page (../index.html). Jalankan ulang bila harga atau tampilan berubah:
//   node capture.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const A = path.resolve('iklan/assets'), F = path.resolve('iklan/fonts');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await p.goto(pathToFileURL(path.resolve('../index.html')).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
// font: potongan latin saja, dari CSS yang sama dengan halaman
const cssUrl = await p.evaluate(() => document.querySelector('link[rel=stylesheet][href*="fonts.googleapis"]').href);
const css = await (await fetch(cssUrl, { headers: { 'user-agent': await p.evaluate(() => navigator.userAgent) } })).text();
const latin = [...css.matchAll(/\/\* latin \*\/\s*@font-face\s*{([^}]*)}/g)].map((m) => m[1]);
for (const [fam, out] of [['Figtree', 'display'], ['JetBrains Mono', 'ui']]) {
  const url = latin.find((x) => x.includes(`'${fam}'`)).match(/url\(([^)]+)\)/)[1];
  fs.writeFileSync(`${F}/${out}.woff2`, Buffer.from(await (await fetch(url)).arrayBuffer()));
}
// vektor
const svgs = await p.evaluate(() => {
  const ns = (s) => s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  const o = { hero: ns(document.querySelector('.motor').outerHTML) };
  return o;
});
fs.writeFileSync(`${A}/motor.json`, JSON.stringify(svgs));
// layar Hitung biaya: keadaan kosong, lalu pekerjaan dicentang satu per satu
await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important} .mbar{display:none!important} #biaya{background:transparent!important} body{background:transparent!important}' });
const set = (ids) => p.evaluate((ids) => {
  document.querySelectorAll('[name=kerja]').forEach((c) => { c.checked = ids.includes(c.value); });
  document.querySelector('#hitung').dispatchEvent(new Event('change'));
}, ids);
const pilih = p.locator('.pilih'), struk = p.locator('.struk');
const info = { taps: [], total: [] };
const urut = ['oli', 'cvt', 'rem'];
for (let i = 0; i <= urut.length; i++) {
  await set(urut.slice(0, i));
  await pilih.screenshot({ path: `${A}/pilih${i}.png`, omitBackground: true });
  if (i) await struk.screenshot({ path: `${A}/struk${i}.png`, omitBackground: true });
  info.total.push(await p.locator('#struk-total').textContent());
}
const pb = await pilih.boundingBox(), sb = await struk.boundingBox();
info.pilih = [pb.width, pb.height]; info.struk = [sb.width, sb.height];
for (const id of urut) {
  const r = await p.locator(`[name=kerja][value=${id}]`).boundingBox();
  info.taps.push([r.x - pb.x + r.width * 0.5, r.y - pb.y + r.height * 0.5]);
}
const tb = await p.locator('#struk-total').boundingBox();
info.totalBox = [tb.x - sb.x, tb.y - sb.y, tb.width, tb.height];
fs.writeFileSync(`${A}/ui.json`, JSON.stringify(info, null, 1));
console.log(JSON.stringify(info));
await b.close();
