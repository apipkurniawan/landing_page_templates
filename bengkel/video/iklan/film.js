// Iklan My Bengkel. Fungsi murni dari waktu: window.seek(t). Waktu dalam ketuk (u), lihat docs/shotlist.md.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, TAU, prog, clamp, lerp, kf, springU, springKeys, SPRING, wobble, font, layout, glyph, text, fill, rrect } = M;

const C = { ink: '#0B0B0C', lime: '#D8FF3D', bone: '#F6F4F1', white: '#FFFFFF', paper: '#FFFEF9', g700: '#1F4A40', g800: '#183D35', g850: '#12332D', g900: '#0D2620', g950: '#071C16', g200: '#C3D4CC', lt: '#3E4D47' };
const D = 'Display', MONO = 'UI', S = FORMAT.safe;

// ---------------------------------------------------------------- isi
const NOTA = [['Ganti oli', 60], ['Jasa', 25], ['Lain-lain', 85], ['Jasa lagi', 40], ['Cek ini', 35], ['Cek itu', 35], ['Lain-lain', 120], ['Biaya cek', 45], ['Lain-lain lagi', 95], ['Dan lain-lain', 140], ['Pokoknya', 175], ['Lain-lain', 210]];
const CETAK = [-1, 1, 2.25, 3.25, 4, 4.5, 5, 5.5, 5.875, 6.25, 6.625, 7];   // ketuk saat baris keluar
const TITIK = [
  { u: 10, kata: 'Oli', f: [432, 330], z: 2.5 },
  { u: 11, kata: 'Busi', f: [436, 246], z: 3.0 },
  { u: 12, kata: 'Rantai', f: [318, 338], z: 2.6, y: 1170 },
  { u: 13, kata: 'Rem', f: [650, 350], z: 2.3, y: 1330 },
  { u: 14, kata: 'Lampu', f: [640, 182], z: 2.3 },
];
const TAP = [18, 19, 20];

const HITS = [
  [0, 'judul pembuka', 'thud'],
  ...CETAK.slice(1).map((b, i) => [b, 'baris nota', 'type', { len: 0.16, n: 4 }]),
  [4.5, 'kok jadi segini', 'impact', { gain: 0.35 }],
  [8, 'motor masuk', 'impact'],
  [8.4, 'rem', 'whoosh', { len: 0.4, from: 2600, to: 500 }],
  [10, 'oli', 'tok', { pitch: 'D5' }], [11, 'busi', 'tok', { pitch: 'F#5' }], [12, 'rantai', 'tok', { pitch: 'A5' }], [13, 'rem depan', 'tok', { pitch: 'B5' }], [14, 'lampu', 'tok', { pitch: 'D6' }],
  [15.5, 'sorot lampu', 'whoosh', { len: 0.7, from: 400, to: 3200 }],
  [16, 'panel masuk', 'thud'],
  ...TAP.map((b, i) => [b, 'ketuk', 'pop', { pitch: ['A5', 'B5', 'D6'][i] }]),
  [20.75, 'struk naik', 'whoosh', { len: 0.45, from: 500, to: 2400 }],
  [22, 'total', 'bell', { pitch: 'D6' }],
  [24, 'matic', 'thud'], [25, 'bebek', 'thud'], [26, 'sport', 'thud'],
  [27.5, 'kubah naik', 'whoosh', { len: 0.6, from: 300, to: 1800 }],
  [28, 'logo mengunci', 'impact'],
  [29, 'ajakan', 'pop', { pitch: 'A5', gain: 0.6 }],
  [30, 'tombol ditekan', 'bell', { pitch: 'D6' }],
];

// ---------------------------------------------------------------- SVG halaman -> kanvas (vektor, jadi tajam saat didekati)
const V = {};
let UI = null;
const num = (e, k, d = 0) => (e.hasAttribute(k) ? parseFloat(e.getAttribute(k)) : d);
function op(e) {
  const t = e.tagName, o = { cls: e.getAttribute('class') || '' };
  if (t === 'g') {
    o.kids = [...e.children].map(op).filter(Boolean);
    const m = (e.getAttribute('style') || '').match(/--cx:([\d.]+)px;--cy:([\d.]+)px/);
    if (m) o.c = [+m[1], +m[2]];
    if (e.hasAttribute('clip-path')) o.clip = true;
    return o;
  }
  if (t === 'use') { const w = num(e, 'width'); return { cls: 'roda', use: true, c: [num(e, 'x') + w / 2, num(e, 'y') + w / 2], s: w / 60, kids: V.roda }; }
  let p;
  if (t === 'path') p = new Path2D(e.getAttribute('d'));
  else if (t === 'circle') { p = new Path2D(); p.arc(num(e, 'cx'), num(e, 'cy'), num(e, 'r'), 0, TAU); }
  else if (t === 'ellipse') { p = new Path2D(); p.ellipse(num(e, 'cx'), num(e, 'cy'), num(e, 'rx'), num(e, 'ry'), 0, 0, TAU); }
  else if (t === 'rect') { p = new Path2D(); p.roundRect(num(e, 'x'), num(e, 'y'), num(e, 'width'), num(e, 'height'), num(e, 'rx')); }
  else return null;
  o.p = p; o.fill = e.getAttribute('fill') || (e.hasAttribute('stroke') ? 'none' : '#000'); o.stroke = e.getAttribute('stroke'); o.w = num(e, 'stroke-width', 1);
  // di SVG, path tanpa atribut fill tetap terisi hitam; garis lurus luasnya nol jadi tidak terlihat
  o.dash = (e.getAttribute('stroke-dasharray') || '').split(/[\s,]+/).filter(Boolean).map(Number);
  o.cap = e.getAttribute('stroke-linecap') || 'butt'; o.join = e.getAttribute('stroke-linejoin') || 'miter'; o.a = num(e, 'opacity', 1);
  return o;
}
const parse = (s) => [...new DOMParser().parseFromString(s, 'image/svg+xml').documentElement.children].map(op).filter(Boolean);
const KARTER = new Path2D('M362 292h120q22 0 22 22v22q0 34-34 34H372q-34 0-34-34v-20q0-24 24-24z');
// k: { putar, oli 0..1, api 0..1, rantai 0..1 + geser, rem 0..1, lampu 0..1 }
function gambar(ctx, ops, k = {}) {
  for (const o of ops) {
    if (/beam/.test(o.cls)) continue;
    if (o.kids) {
      ctx.save();
      if (o.clip) ctx.clip(KARTER);
      if (o.c) { ctx.translate(...o.c); ctx.rotate(k.putar || 0); if (o.use) { ctx.scale(o.s, o.s); ctx.translate(-30, -30); } else ctx.translate(-o.c[0], -o.c[1]); }
      gambar(ctx, o.kids, /cakram/.test(o.cls) ? { ...k, cak: true } : k);
      ctx.restore(); continue;
    }
    ctx.save();
    let st = o.stroke, fi = o.fill, w = o.w;
    ctx.globalAlpha *= o.a;
    if (o.cls === 'oli') ctx.translate(0, lerp(84, 26, k.oli || 0));
    if (o.cls === 'api') { if (!(k.api > 0)) { ctx.restore(); continue; } ctx.globalAlpha *= clamp(k.api); }
    if (o.cls === 'rantai' && k.rantai) { st = M.mix('#A7BDB4', C.lime, k.rantai); w += 2.5 * k.rantai; ctx.lineDashOffset = -(k.geser || 0); }
    if (o.cls === 'kaca' && k.lampu) fi = M.mix('#CFDDD6', '#F2FFB0', k.lampu);
    if (k.cak && k.rem && !o.dash.length) st = M.mix('#CFDDD6', C.lime, k.rem);
    if (fi && fi !== 'none') { ctx.fillStyle = fi; ctx.fill(o.p); }
    if (st && st !== 'none') { ctx.strokeStyle = st; ctx.lineWidth = w; ctx.lineCap = o.cap; ctx.lineJoin = o.join; ctx.setLineDash(o.dash); ctx.stroke(o.p); }
    ctx.restore();
  }
}

// ---------------------------------------------------------------- teks: tiap huruf naik dari balik garis, berurutan
function baris(ctx, str, x, base, size, color, u, u0, { out = 1e9, w = 700, gap = 0.028, tr = -0.045, dir = 1 } = {}) {
  const f = font(size, w, D), L = layout(ctx, str, f, tr * size);
  if (u < u0 || u > out + 0.6) return L.width;
  ctx.save(); ctx.beginPath(); ctx.rect(-50, base - size * 0.98, W + 100, size * 1.24); ctx.clip();
  L.glyphs.forEach((g, j) => {
    const k = springU(u, u0 + j * gap, SPRING.snappy), e = E.inCubic(prog(u, out + j * 0.012, out + 0.3 + j * 0.012));
    glyph(ctx, g.ch, x + g.cx, base + dir * (1 - k) * size * 1.15 - e * size * 1.3, f, color, 1, 1, (1 - k) * 0.12);
  });
  ctx.restore();
  return L.width;
}
const rp = (ribu) => 'Rp' + Math.round(ribu).toLocaleString('id-ID') + '.000';

// ---------------------------------------------------------------- 1. Nota membengkak (0..8)
function s1(ctx, u) {
  fill(ctx, C.lime);
  const lh = 92, pw = 700, px = 118, slot = 720;
  // panjang kertas yang sudah keluar: tiap baris mendorong kertas ke bawah
  let out = 60;
  CETAK.forEach((b) => { out += lh * (b < 0 ? 1 : E.outCubic(prog(u, b - 0.12, b + 0.16))); });
  const amp = clamp((u - 4) / 3);
  const jx = Math.sin(u * 40) * 2.5 * amp;
  // kertas terhempas saat motor lewat
  const fly = E.inCubic(prog(u, 7.1, 7.75));
  ctx.save();
  ctx.translate(fly * 900, -fly * 260); ctx.translate(540, 1000); ctx.rotate(fly * 0.5); ctx.translate(-540, -1000);
  ctx.save(); ctx.beginPath(); ctx.rect(-600, slot, 2400, 2600); ctx.clip();
  ctx.fillStyle = 'rgba(94,119,0,.30)'; ctx.fillRect(px + 16 + jx, slot, pw, out + 14);
  ctx.fillStyle = C.paper; ctx.beginPath();
  const bot = slot + out;
  ctx.moveTo(px + jx, slot); ctx.lineTo(px + pw + jx, slot); ctx.lineTo(px + pw + jx, bot);
  for (let i = 0; i < 28; i++) ctx.lineTo(px + pw - (i + 0.5) * (pw / 28) + jx, bot + (i % 2 ? 0 : 20));
  ctx.lineTo(px + jx, bot); ctx.closePath(); ctx.fill();
  NOTA.forEach(([n, v], i) => {
    if (u < CETAK[i] - 0.12) return;
    const y = bot - 74 - i * lh;
    text(ctx, n, px + 48 + jx, y, font(41, 500, MONO), C.ink);
    text(ctx, v + '.000', px + pw - 48 + jx, y, font(41, 500, MONO), C.ink, 'right');
    ctx.strokeStyle = C.g200; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(px + 48 + jx, y + 26); ctx.lineTo(px + pw - 48 + jx, y + 26); ctx.stroke(); ctx.setLineDash([]);
  });
  ctx.restore();
  // mulut printer
  rrect(ctx, px - 46, slot - 34, pw + 92, 62, 31); ctx.fillStyle = C.ink; ctx.fill();
  rrect(ctx, px - 14, slot - 6, pw + 28, 12, 6); ctx.fillStyle = '#2a2f2d'; ctx.fill();
  ctx.restore();
  // judul
  const sz = 176;
  baris(ctx, 'Niatnya', S.x, S.y + 170, sz, C.ink, u, -0.75, { out: 3.95 });
  baris(ctx, 'ganti oli.', S.x, S.y + 345, sz, C.ink, u, -0.4, { out: 3.98 });
  baris(ctx, 'Kok jadi', S.x, S.y + 170, sz, C.ink, u, 4.2, {});
  baris(ctx, 'segini?', S.x, S.y + 345, sz, C.ink, u, 4.32, {});
  // total: membesar tiap baris baru
  const uq = M.U(Math.floor(M.TS(u) * 60) / 60);
  let tot = 0, hit = 0;
  CETAK.forEach((b, i) => { const p = b < 0 ? 1 : E.outCubic(prog(uq, b, b + 0.22)); tot += NOTA[i][1] * p; if (b > 0) hit += u >= b ? Math.exp(-(u - b) / 0.16) : 0; });
  const big = springKeys(u, [[0, 96], [2.5, 108], [4.5, 134], [6.25, 144]], SPRING.bouncy) * (1 + 0.05 * Math.min(hit, 1.3));
  ctx.save(); ctx.translate(505 + fly * 1500, 1330 + fly * 120); ctx.rotate(-0.045 + 0.012 * Math.sin(u * 31) * amp + fly * 0.6);
  const f = font(big, 700, D), wT = layout(ctx, rp(tot), f, -0.045 * big).width;
  rrect(ctx, -wT / 2 - big * 0.42, -big * 0.82, wT + big * 0.84, big * 1.64, big * 0.42); ctx.fillStyle = C.ink; ctx.fill();
  text(ctx, rp(tot), -wT / 2, big * 0.35, f, C.lime, 'left', -0.045 * big);
  ctx.restore();
}

// ---------------------------------------------------------------- 2. Motor dicek (7.4..16)
const Y0 = 1090;
function s2(ctx, u, IMG) {
  fill(ctx, C.g850);
  // kamera: [fx, fy, zoom, layar y]
  const keys = [[7, [455, 262, 1.3, Y0]]];
  TITIK.forEach((t) => keys.push([t.u - 0.55, [...t.f, t.z, t.y || 1080]]));
  const [fx, fy, z, sy] = springKeys(u, keys, { stiffness: 420, damping: 34 });
  const masuk = springU(u, 7.0, { stiffness: 74, damping: 16.5 });
  const dx = (1 - masuk) * -1250;
  const putar = (dx / 90) + 0.02;
  const nungging = 0.075 * M.bump(u, 8.45, 0.6) - 0.02 * M.bump(u, 9.15, 0.35);
  const push = 1 + 0.05 * E.inOutSine(prog(u, 8.4, 10));
  const cam = () => { ctx.translate(540, sy); ctx.scale(z * push, z * push); ctx.translate(-fx, -fy); };
  ctx.save(); cam();
  // lantai
  ctx.fillStyle = C.g950; ctx.fillRect(-3000, 440, 7000, 3000);
  // garis kecepatan sebelum berhenti
  const v = clamp(-dx / 700);
  if (v > 0.02) for (let i = 0; i < 9; i++) {
    const y = 60 + i * 42, x = -200 + ((i * 337) % 700) + dx * (0.6 + (i % 3) * 0.3);
    ctx.fillStyle = C.lime; ctx.globalAlpha = 0.75 * v; rrect(ctx, x - 380 * v, y, 380 * v, 5, 3); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.translate(dx, 0);
  ctx.translate(660, 440); ctx.rotate(nungging); ctx.translate(-660, -440);
  // goncangan kecil saat bagian disentuh kamera
  const last = [...TITIK].reverse().find((t) => u >= t.u);
  if (last) ctx.translate(0, 3 * wobble(u - last.u, 3, 7));
  const on = (t) => springU(u, t.u - 0.08, SPRING.snappy);
  const k = {
    putar: u < 10 ? putar : putar + 0,
    oli: springU(u, 10, { stiffness: 90, damping: 9 }),
    api: u >= 11 && u < 12 ? 0.35 + 0.65 * (Math.floor((u - 11) * 10) % 2 === 0) : 0,
    rantai: on(TITIK[2]), geser: 160 * E.outCubic(prog(u, 11.9, 13.1)),
    rem: on(TITIK[3]), lampu: on(TITIK[4]),
  };
  gambar(ctx, V.hero, k);
  ctx.restore();
  // judul pembuka adegan
  if (u < 10.6) {
    baris(ctx, 'Di sini,', S.x, S.y + 170, 176, C.white, u, 7.25, { out: 9.3 });
    baris(ctx, 'dicek dulu.', S.x, S.y + 340, 164, C.lime, u, 7.45, { out: 9.34 });
  }
  // nama bagian + centang
  TITIK.forEach((t, i) => {
    const end = TITIK[i + 1]?.u ?? 99;
    if (u < t.u - 0.36 || u > end) return;
    const o = i < 4 ? end - 0.62 : 1e9, sz = 250;
    const wd = baris(ctx, t.kata, S.x - 6, S.y + 250, sz, C.white, u, t.u - 0.36, { out: o, gap: 0.018 });
    const c = springU(u, t.u - 0.3, SPRING.bouncy) * (1 - E.inCubic(prog(u, o, o + 0.16)));
    if (c > 0.01) {
      ctx.save(); ctx.translate(S.x + wd + 92, S.y + 160); ctx.scale(c, c); ctx.rotate((1 - c) * -0.6);
      rrect(ctx, -58, -58, 116, 116, 36); ctx.fillStyle = C.lime; ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-27, 3); ctx.lineTo(-7, 23); ctx.lineTo(28, -19); ctx.stroke(); ctx.restore();
    }
  });
  // sorot lampu: menyala di 14, lalu membuka sampai memenuhi layar
  const b1 = springU(u, 14, SPRING.snappy);
  if (b1 > 0) {
    const grow = E.inCubic(prog(u, 14.75, 15.95));
    const lx = 540 + (646 - fx) * z * push, ly = sy + (184 - fy) * z * push;
    const half = lerp(38, 2600, grow), far = lerp(150 * b1, 5200, grow), org = lerp(0, 1500, grow);
    ctx.save(); ctx.beginPath();
    ctx.moveTo(lx - org, ly - half * 0.95); ctx.lineTo(W + 80, ly - half - far); ctx.lineTo(W + 80, ly + half + far); ctx.lineTo(lx - org, ly + half * 0.95); ctx.closePath();
    const g = ctx.createLinearGradient(lx - org, 0, W, 0), a = lerp(0.85, 1, clamp(grow * 5));
    g.addColorStop(0, M.mix('#E9FF8C', C.bone, clamp(grow * 1.3))); g.addColorStop(1, grow > 0.02 ? M.mix('#D8FF3D', C.bone, clamp(grow * 1.15)) : '#D8FF3D');
    ctx.globalAlpha = a * b1; ctx.fillStyle = g; ctx.fill();
    // adegan berikutnya sudah tersorot di dalam cahaya, jadi tidak ada frame kosong
    if (grow > 0.03 && IMG) { ctx.clip(); ctx.globalAlpha = 1; s3(ctx, u, IMG); ctx.globalAlpha = 0.9 * (1 - prog(grow, 0.03, 0.6)); ctx.fillStyle = C.lime; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
  }
}

// ---------------------------------------------------------------- 3. Hitung biaya, layar asli (16..24)
function s3(ctx, u, IMG) {
  fill(ctx, C.bone);
  const naik = E.inCubic(prog(u, 23.45, 24)) * (H + 200);
  ctx.save(); ctx.translate(0, -naik);
  const sc = 2.52, [cw, ch] = UI.pilih, w = cw * sc, h = ch * sc, x = (W - w) / 2;
  const k = springU(u, 15.05, { stiffness: 150, damping: 17 });
  const tenggelam = springU(u, 20.5, SPRING.gentle);
  const y = lerp(H + 60, 640, k) + tenggelam * 110;
  const n = TAP.filter((b) => u >= b).length;
  // tekan: panel sedikit miring ke arah jari
  let tx = 0, ty = 0;
  TAP.forEach((b, i) => { const a = u >= b ? Math.exp(-(u - b) / 0.16) : 0; tx += a * (UI.taps[i][0] / cw - 0.5); ty += a; });
  ctx.save();
  ctx.translate(W / 2, y + h / 2); ctx.rotate(tx * 0.03 + (1 - k) * 0.09); const q = 1 - 0.018 * ty - 0.07 * tenggelam; ctx.scale(q, q); ctx.translate(-W / 2, -(y + h / 2));
  rrect(ctx, x + 10, y + 34, w - 20, h, 70); ctx.fillStyle = 'rgba(18,51,45,.18)'; ctx.fill();
  rrect(ctx, x, y, w, h, 24 * sc); ctx.fillStyle = C.g850; ctx.fill();
  ctx.drawImage(IMG['pilih' + n], x, y, w, h);
  // jari: lingkaran yang meluncur antar pilihan
  const pos = TAP.map((b, i) => [b - 0.62, [x + UI.taps[i][0] * sc, y + UI.taps[i][1] * sc]]);
  const [jx, jy] = springKeys(u, [[16, [x + w * 0.9, y + h + 120]], ...pos, [20.45, [x + w * 1.2, y + h + 200]]], { stiffness: 260, damping: 27 });
  const tekan = Math.max(...TAP.map((b) => M.bump(u, b, 0.22)));
  if (u > 16.9 && u < 21.2) {
    TAP.forEach((b) => { const r = prog(u, b, b + 0.55); if (r > 0 && r < 1) { ctx.beginPath(); ctx.arc(jx, jy, 40 + 110 * E.outCubic(r), 0, TAU); ctx.strokeStyle = C.lime; ctx.globalAlpha = 1 - r; ctx.lineWidth = 9 * (1 - r) + 1; ctx.stroke(); } });
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(jx, jy, 46 - 11 * tekan, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  }
  ctx.restore();
  // struk asli tercetak naik
  if (u > 20.45) {
    const s2 = 2.72, sw = UI.struk[0] * s2, sh = UI.struk[1] * s2, sx = (W - sw) / 2;
    const p = springU(u, 20.5, { stiffness: 130, damping: 16 });
    const yy = lerp(H + 80, 660, p);
    ctx.save(); ctx.translate(W / 2, yy); ctx.rotate(lerp(0.12, -0.02, p)); ctx.translate(-W / 2, -yy);
    ctx.shadowColor = 'rgba(7,28,22,.5)'; ctx.shadowBlur = 70; ctx.shadowOffsetY = 40;
    ctx.drawImage(IMG.struk3, sx, yy, sw, sh);
    ctx.shadowColor = 'transparent';
    // stabilo pada total
    const [bx, by, bw, bh] = UI.totalBox.map((q2) => q2 * s2), m = E.inOutCubic(prog(u, 21.7, 22.05));
    if (m > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#E3FF7A'; rrect(ctx, sx + bx - 16, yy + by + bh * 0.42, (bw + 32) * m, bh * 0.62, 8); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.restore();
  }
  // judul, di atas segalanya
  const a = 132;
  baris(ctx, 'Hitung biaya', S.x, S.y + 128, a, C.ink, u, 15.1, { out: 1e9 });
  baris(ctx, 'dari HP,', S.x, S.y + 262, a, '#3B7410', u, 15.25, { out: 20.2 });
  baris(ctx, 'baru berangkat.', S.x, S.y + 262, 122, '#3B7410', u, 20.5, {});
  ctx.restore();
}

// ---------------------------------------------------------------- 4. Matic, bebek, sport (24..28)
const JENIS = [
  { u: 24, kata: 'Matic.', m: [['matic', 1], ['maxi', 0]] },
  { u: 25, kata: 'Bebek.', m: [['bebek', 1]] },
  { u: 26, kata: 'Sport.', m: [['sport', 1], ['naked', 0]] },
];
function s4(ctx, u, IMG) {
  fill(ctx, C.white);
  const top = lerp(H, 0, E.outCubic(prog(u, 23.45, 24)));
  const tanah = 1390;
  ctx.fillStyle = C.g200; ctx.fillRect(0, tanah, W, 9);
  const sz = 236;
  JENIS.forEach((j, i) => baris(ctx, j.kata, S.x - 6, S.y + 205 + i * 226, sz, i === 2 ? C.ink : C.ink, u, j.u - 0.42, { gap: 0.016 }));
  JENIS.forEach((j, i) => {
    j.m.forEach(([nama, utama], q) => {
      const a = j.u - 0.55 + q * 0.3, akhir = i === 2 ? 27.7 : j.u + 0.62;
      if (u < a - 0.1 || u > akhir + 0.5) return;
      // masuk cepat, melambat di tengah, lalu tancap gas
      const x = kf(u, [[a, -900], [a + 0.36, 40 + q * 0], [akhir - 0.26, 210], [akhir + 0.3, 1500]], (p) => p);
      const sp = q ? 2.35 : 3.15, y = tanah + 4 - 139 * sp - (q ? 0 : 0);
      const xx = x + (q ? -520 : 0);
      ctx.save(); ctx.translate(xx + (q ? 260 : 60), y);
      const ngebut = prog(u, akhir - 0.3, akhir);
      ctx.translate(55 * sp, 139 * sp); ctx.rotate(-0.09 * ngebut + 0.03 * wobble(u - a - 0.36, 2.2, 5)); ctx.translate(-55 * sp, -139 * sp);
      ctx.scale(sp, sp); gambar(ctx, V[nama], { putar: xx / (24 * sp) }); ctx.restore();
    });
  });
}

// ---------------------------------------------------------------- 5. Ajakan (28..32), kubah gelap naik dari bawah seperti di penutup halaman
function kubah(ctx, u) {
  const p = E.inOutCubic(prog(u, 27.2, 27.98)); if (p <= 0) return;
  const r = 1900, cy = lerp(H + r + 40, H * 0.5 + 200, p);
  ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, TAU); ctx.fillStyle = C.g900; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.lime; ctx.stroke();
}
function mur(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -20, -20, 40, 40, 11); ctx.fillStyle = C.lime; ctx.fill();
  ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -13); for (const [a, b] of [[11.3, -6.5], [11.3, 6.5], [0, 13], [-11.3, 6.5], [-11.3, -6.5]]) ctx.lineTo(a, b); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, TAU); ctx.fillStyle = C.lime; ctx.fill(); ctx.restore();
}
function s5(ctx, u) {
  fill(ctx, C.g900);
  const g = ctx.createRadialGradient(540, 1960, 100, 540, 1960, 1300); g.addColorStop(0, 'rgba(216,255,61,.20)'); g.addColorStop(1, 'rgba(216,255,61,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k = springU(u, 27.62, { stiffness: 210, damping: 15 });
  ctx.save(); M.shake(ctx, u, 28, 16);
  mur(ctx, 540, lerp(960, 510, springU(u, 27.98, { stiffness: 300, damping: 26 })), lerp(1, 8.4, k), (1 - springU(u, 27.62, { stiffness: 80, damping: 11 })) * -4.2);
  const sz = 178, L = layout(ctx, 'My Bengkel', font(sz, 700, D), -0.05 * sz);
  baris(ctx, 'My Bengkel', (W - L.width) / 2, 880, sz, C.lime, u, 28.28, { tr: -0.05, gap: 0.016 });
  const a = 78, L2 = layout(ctx, 'Hitung biaya servismu', font(a, 600, D), -0.035 * a);
  baris(ctx, 'Hitung biaya servismu', (W - L2.width) / 2, 1040, a, C.white, u, 28.4, { w: 600, tr: -0.035, gap: 0.014 });
  // tombol dari halaman: teks di kiri, panah dalam kotak
  const b = springU(u, 28.62, SPRING.bouncy), press = M.bump(u, 30, 0.24) * 0.07, bw = 660, bh = 172, bx = 540, by = 1230;
  if (b > 0) {
    ctx.save(); ctx.translate(bx, by); ctx.scale(b * (1 - press), b * (1 - press));
    const lg = ctx.createLinearGradient(0, -bh / 2, 0, bh / 2); lg.addColorStop(0, '#E4FF6E'); lg.addColorStop(0.6, '#D8FF3D'); lg.addColorStop(1, '#CDF52E');
    rrect(ctx, -bw / 2, -bh / 2, bw, bh, 51); ctx.fillStyle = lg; ctx.fill();
    text(ctx, 'Link di bio', -bw / 2 + 74, 27, font(80, 700, D), C.ink, 'left', -2);
    const s = 126, qx = bw / 2 - 24 - s; rrect(ctx, qx, -s / 2, s, s, 37); ctx.fillStyle = C.ink; ctx.fill();
    ctx.translate(qx + s / 2 + 14 * M.bump(u, 30.12, 0.3), 0); ctx.strokeStyle = C.lime; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.moveTo(4, -24); ctx.lineTo(28, 0); ctx.lineTo(4, 24); ctx.stroke(); ctx.restore();
    const r = prog(u, 30, 30.9); if (r > 0 && r < 1) { ctx.save(); ctx.globalAlpha = 1 - r; const e = 90 * E.outCubic(r); rrect(ctx, bx - bw / 2 - e, by - bh / 2 - e, bw + 2 * e, bh + 2 * e, 51 + e); ctx.strokeStyle = C.lime; ctx.lineWidth = 8 * (1 - r) + 1; ctx.stroke(); ctx.restore(); }
  }
  ctx.restore();
}

M.film({
  fonts: [font(100, 700, D), font(100, 600, D), font(40, 500, MONO)],
  images: { pilih0: 'assets/pilih0.png', pilih1: 'assets/pilih1.png', pilih2: 'assets/pilih2.png', pilih3: 'assets/pilih3.png', struk3: 'assets/struk3.png' },
  hits: HITS,
  async init() {
    const j = { ...(await (await fetch('assets/motor.json')).json()), ...(await (await fetch('assets/jenis.json')).json()) }; UI = await (await fetch('assets/ui.json')).json();
    V.roda = parse(`<svg xmlns="http://www.w3.org/2000/svg">${j.roda}</svg>`);
    for (const k of Object.keys(j)) if (k !== 'roda') V[k] = parse(j[k]);
  },
  draw(ctx, u, t, IMG) {
    if (u < 8) {
      s1(ctx, u);
      // motor menyapu masuk: adegan 2 terbuka dari kiri mengikuti roda depan
      const wp = E.inCubic(prog(u, 7.1, 7.8));
      if (wp > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(wp * 1500, -10); ctx.lineTo(wp * 1500 - 340, H + 10); ctx.lineTo(-10, H + 10); ctx.closePath(); ctx.clip(); s2(ctx, u); ctx.restore(); }
    } else if (u < 15.98) s2(ctx, u, IMG);
    else if (u < 23.45) s3(ctx, u, IMG);
    else if (u < 24) { s4(ctx, u, IMG); s3b(ctx, u, IMG); }
    else if (u < 27.98) { s4(ctx, u, IMG); kubah(ctx, u); if (u > 27.6) { const k = springU(u, 27.62, { stiffness: 210, damping: 15 }); mur(ctx, 540, 960, lerp(1, 8.4, k), (1 - springU(u, 27.62, { stiffness: 80, damping: 11 })) * -4.2); } }
    else s5(ctx, u);
  },
});
// adegan 3 terdorong ke atas, adegan 4 mengikuti di bawahnya (dua-duanya terlihat)
function s3b(ctx, u, IMG) {
  const p = E.inCubic(prog(u, 23.45, 24)) * (H + 200);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, H - p)); ctx.clip(); s3(ctx, u, IMG); ctx.restore();
}
