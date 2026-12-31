/* ============================================================
   DATA BENGKEL: ganti bagian ini dengan data klien
   ============================================================ */
const BENGKEL = {
  nama: "Setelan Motor",
  // Format internasional tanpa tanda +, contoh: "62812xxxxxxx".
  // Selama kosong, tombol membuka WhatsApp dan meminta pengunjung memilih kontak.
  whatsapp: "",
  telepon: "08xx-xxxx-xxxx",
  alamat: "Jl. Contoh Raya No. 12, Kota Anda",
  peta: "", // tautan Google Maps; kalau kosong, dibuat dari alamat
  zonaWaktu: "Asia/Jakarta",
  // [buka, tutup] dalam jam; null = libur. Urutan: Minggu ... Sabtu
  jam: [null, [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [8, 17]],
};

// Harga rupiah per jenis motor; null = tidak berlaku. menit = lama pengerjaan.
const LAYANAN = {
  oli:    { nama: "Ganti oli",    menit: 20, harga: { matic: 65000, bebek: 60000, sport: 110000 } },
  cvt:    { nama: "Servis CVT",   menit: 60, harga: { matic: 85000, bebek: null,  sport: null }, khusus: "Khusus matic" },
  rem:    { nama: "Rem",          menit: 30, harga: { matic: 75000, bebek: 70000, sport: 120000 } },
  rantai: { nama: "Setel rantai", menit: 20, harga: { matic: null,  bebek: 35000, sport: 45000 }, khusus: "Bebek dan sport" },
  ban:    { nama: "Pasang ban",   menit: 30, harga: { matic: 30000, bebek: 25000, sport: 50000 } },
  tuneup: { nama: "Tune up",      menit: 60, harga: { matic: 75000, bebek: 70000, sport: 130000 } },
};

const TITIK = {
  oli:    ["Oli mesin", "Volume dan warnanya dilihat. Kalau hitam pekat atau berbau hangus, kami tunjukkan dulu ke Anda."],
  busi:   ["Busi", "Dilepas dan dilihat warna ujungnya. Dari situ ketahuan apakah pembakarannya terlalu boros atau terlalu kering."],
  rantai: ["Rantai", "Kendurnya diukur di tengah bentangan. Terlalu kencang sama buruknya dengan terlalu kendur."],
  ban:    ["Ban", "Kedalaman alur dan tekanan angin dicek, termasuk retak halus di dinding ban."],
  rem:    ["Rem", "Tebal kampas dan piringan diukur dengan jangka sorong, bukan dikira-kira."],
  lampu:  ["Lampu", "Lampu utama, sein, rem, dan tegangan aki dicek dengan mesin mati dan menyala."],
};

/* ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const pukul = (j) => String(Math.floor(j)).padStart(2, "0") + "." + String(Math.round((j % 1) * 60)).padStart(2, "0");
const lama = (m) => [Math.floor(m / 60) && Math.floor(m / 60) + " jam", m % 60 && (m % 60) + " menit"].filter(Boolean).join(" ");
const tautanWa = (pesan) => `https://wa.me/${BENGKEL.whatsapp}?text=${encodeURIComponent(pesan)}`;

/* Kontak */
$$("[data-wa]").forEach((a) => {
  a.href = tautanWa(`Halo ${BENGKEL.nama}, saya mau booking servis.\nMotor: \nKeluhan: \nHari dan jam: `);
  a.target = "_blank";
  a.rel = "noopener";
});
$("[data-alamat]").textContent = BENGKEL.alamat;
$("[data-telepon]").textContent = BENGKEL.telepon;
$("[data-peta]").href = BENGKEL.peta || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BENGKEL.alamat)}`;
$("[data-tahun]").textContent = new Date().getFullYear();

/* Jam buka: status sekarang dan tabel */
const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
function waktuBengkel() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: BENGKEL.zonaWaktu, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { hari: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), jam: +p.hour + p.minute / 60 };
}
function status({ hari, jam }) {
  const h = BENGKEL.jam[hari];
  if (h && jam >= h[0] && jam < h[1]) return [true, `Buka sekarang, tutup pukul ${pukul(h[1])}`];
  if (h && jam < h[0]) return [false, `Buka hari ini pukul ${pukul(h[0])}`];
  for (let i = 1; i <= 7; i++) {
    const n = (hari + i) % 7;
    if (BENGKEL.jam[n]) return [false, `Sedang tutup, buka ${i === 1 ? "besok" : HARI[n]} pukul ${pukul(BENGKEL.jam[n][0])}`];
  }
  return [false, "Sedang tutup"];
}
function segarkanStatus() {
  const [buka, teks] = status(waktuBengkel());
  const pil = $("[data-status]");
  pil.classList.toggle("buka", buka);
  $("span", pil).textContent = teks;
}
segarkanStatus();
setInterval(segarkanStatus, 60000);
const hariIni = waktuBengkel().hari;
$("#jam").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
  const h = BENGKEL.jam[d];
  return `<tr${d === hariIni ? ' class="kini"' : ""}><th scope="row">${HARI[d]}${d === hariIni ? " (hari ini)" : ""}</th><td>${h ? pukul(h[0]) + "-" + pukul(h[1]) : "Tutup"}</td></tr>`;
}).join("");

/* Titik cek di motor */
const bay = $(".bay");
$$("[data-titik]").forEach((b) => b.addEventListener("click", () => {
  const id = b.dataset.titik;
  bay.dataset.part = id;
  $$("[data-titik]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  [$("[data-baca-judul]").textContent, $("[data-baca-isi]").textContent] = TITIK[id];
}));

/* Harga di kartu layanan selalu mengikuti tabel LAYANAN */
$$("[data-mulai]").forEach((e) => {
  e.textContent = "Mulai " + rupiah(Math.min(...Object.values(LAYANAN[e.dataset.mulai].harga).filter(Boolean)));
});
$$("[data-durasi]").forEach((e) => { e.textContent = lama(LAYANAN[e.dataset.durasi].menit); });

/* Hitung biaya */
const form = $("#hitung");
function hitung() {
  const jenis = form.elements.jenis.value;
  const pilihan = [];
  $$("[name=kerja]", form).forEach((c) => {
    const l = LAYANAN[c.value], harga = l.harga[jenis];
    c.disabled = harga === null;
    if (c.disabled) c.checked = false;
    $("small", c.parentElement).textContent = c.disabled ? l.khusus : rupiah(harga);
    if (c.checked) pilihan.push({ nama: l.nama, menit: l.menit, harga });
  });
  const total = pilihan.reduce((a, p) => a + p.harga, 0);
  const menit = pilihan.reduce((a, p) => a + p.menit, 0);
  $("#struk-isi").innerHTML = pilihan.length
    ? pilihan.map((p) => `<li><span>${p.nama}</span><span>${rupiah(p.harga)}</span></li>`).join("")
    : "<li class=\"kosong\">Belum ada yang dipilih. Centang satu pekerjaan, atau booking saja dan kami cek di tempat.</li>";
  $("#struk-total").textContent = rupiah(total);
  $("#struk-waktu").textContent = menit ? `Sekitar ${lama(menit)} pengerjaan.` : "Cek awal gratis.";
  $("#struk-kirim").href = tautanWa(
    `Halo ${BENGKEL.nama}, saya mau booking servis.\nMotor: ${jenis}\n` +
    (pilihan.length ? `Pekerjaan: ${pilihan.map((p) => p.nama).join(", ")}\nPerkiraan: ${rupiah(total)}\n` : "Keluhan: \n") +
    "Hari dan jam: ");
}
form.addEventListener("change", hitung);
form.addEventListener("submit", (e) => e.preventDefault());
hitung();

/* Bar bawah di mobile: muncul setelah CTA hero lewat, hilang di penutup */
const mbar = $("#mbar");
let lewatHero = false, diTutup = false;
const atur = () => {
  const tampil = lewatHero && !diTutup;
  mbar.classList.toggle("on", tampil);
  mbar.inert = !tampil;
};
atur();
new IntersectionObserver(([e]) => { lewatHero = !e.isIntersecting && e.boundingClientRect.top < 0; atur(); }).observe($("#ajak-hero"));
new IntersectionObserver(([e]) => { diTutup = e.isIntersecting || e.boundingClientRect.top < 0; atur(); }).observe($("#kontak"));
