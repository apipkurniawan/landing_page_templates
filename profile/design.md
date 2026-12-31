# Design System: Upscale (upscalecreativeclub.com)

> **Sumber:** https://upscalecreativeclub.com/ (hanya homepage), diperiksa 31 Desember 2026 pada lebar 1440px dan 375px.
> **Metode:** nilai diambil dari CSS dan computed style halaman, lalu dicocokkan dengan screenshot. Bagian bertanda **(rekomendasi)** adalah saran, bukan isi situs aslinya.
> **Pemakaian:** sebagai acuan gaya. Logo, foto, testimoni, angka, dan copy milik Upscale jangan disalin ke proyek klien.

## 1. Karakter visual

Landing page panjang untuk komunitas berbayar. Kesannya **bersih, hangat, dan meyakinkan**: dasar putih/krem, hijau hutan untuk bobot, dan satu aksen lime yang sangat terang untuk aksi.

Ciri yang membuatnya dikenali:

1. **Lime `#D8FF3D` + tinta hitam `#0B0B0C`** pada semua CTA, badge, dan kartu puncak.
2. **Heading sans rapat** (weight 600, tracking -0.045em), dengan satu frasa berwarna hijau per heading.
3. **Bentuk serba membulat** (14-32px), dari tombol sampai pola latar.
4. **Bukti sosial di mana-mana**: rating di atas heading dan di bawah hampir setiap CTA.
5. **Sentuhan buatan tangan**: kartu miring, selotip lime, sticky note, tulisan pena, perangko.
6. **Foto orang hitam-putih** tanpa latar, di atas bidang hijau atau lime.

## 2. Warna

### Token inti

| Token | Hex | Peran |
|---|---|---|
| `--ink` | `#0B0B0C` | Teks utama, tombol gelap, ikon di atas lime |
| `--white` | `#FFFFFF` | Latar section, kartu |
| `--bone` | `#F6F4F1` | Latar section hangat, blok P.S. |
| `--lime` | `#D8FF3D` | Aksen utama: CTA, badge, highlight di latar gelap |
| `--lime-deep` | `#5E7700` | Turunan lime untuk teks, garis, bayangan |
| `--lt` | `#3E4D47` | Teks sekunder di latar terang |
| `--lt2` | `#56655F` | Teks tersier di latar terang |
| `--t1` / `--t2` / `--t3` | `#FFFFFF` / `#CFDDD6` / `#A7BDB4` | Teks primer/sekunder/tersier di latar gelap |

### Skala hijau

| Token | Hex | Pemakaian |
|---|---|---|
| `--g50` | `#EFF4F1` | Latar "mist": FAQ, penutup, panggung kartu guide |
| `--g100` | `#E3ECE7` | Tombol ikon FAQ, chip kategori |
| `--g150` | `#D6E3DC` | Garis tepi kartu |
| `--g200` | `#C3D4CC` | Garis tepi saat hover |
| `--g300` | `#9DB7AD` | Skala tengah |
| `--g400` | `#6E9488` | Skala tengah |
| `--g500` | `#46766A` | Skala tengah |
| `--g600` | `#2B5A4F` | Label kecil di latar terang |
| `--g700` | `#1F4A40` | Skala gelap |
| `--g800` | `#183D35` | Section "pine", kartu di atas forest |
| `--g850` | `#12332D` | Section "forest" |
| `--g900` | `#0D2620` | Kubah penutup dan area footer |
| `--g950` | `#071C16` | Latar body, bar CTA mobile |

### Warna pendukung

| Nilai | Pemakaian |
|---|---|
| `#F5B83D` | Bintang rating |
| `#FFFEF9` | Kertas surat |
| `#E3FF7A` | Efek stabilo |
| `#E9FF9A` | Sticky note |
| `#F4FADF`, `#F3FCD2`, `#F3F8E6` | Kartu bernuansa lime muda |
| `#2F6A0C` | Tinta "pena" di atas kertas |

### Gradien

```css
/* CTA utama */
background: linear-gradient(#E4FF6E 0%, #D8FF3D 60%, #CDF52E 100%);
/* CTA utama: hover */
background: linear-gradient(#EAFF85 0%, #DDFF52 60%, #D2F83A 100%);
/* Frasa highlight heading di latar terang; di latar gelap pakai lime polos */
background: linear-gradient(#72A824 10%, #3B7410 90%) text;
/* Stabilo */
background: linear-gradient(transparent 55%, #E3FF7A 55%);
```

### Kontras (dihitung dari hex)

| Pasangan | Rasio | Catatan |
|---|---|---|
| ink / putih | 19.67 | Aman |
| ink / lime | 17.14 | Aman, pasangan wajib untuk CTA |
| lime / g850 | 11.90 | Aman |
| t2 / g850 | 9.74 | Aman |
| lt / putih | 8.91 | Aman |
| lt2 / g50 | 5.52 | Aman |
| lime-deep / putih | 5.10 | Aman |
| ujung atas gradien heading `#72A824` / putih | **2.86** | Di bawah 3:1 untuk teks besar |
| lime / putih | **1.15** | Jangan dipakai untuk teks |

**(rekomendasi)** Mulai gradien heading dari sekitar `#558A18` agar seluruh huruf lebih mudah dibaca.

## 3. Tipografi

| Keluarga | Peran |
|---|---|
| **Google Sans** (400-700) | Heading, body, tombol |
| **Google Sans Code** (400, 500) | Label kecil, peran, caption |
| **Pen** (font kustom) | Catatan tulisan tangan di section surat |
| Instrument Serif Italic | Dimuat di CSS, tetapi bukan suara utama halaman |

```css
--font-sans: "Google Sans", system-ui, sans-serif;
--font-mono: "Google Sans Code", ui-monospace, monospace;
--font-hand: "Pen", "Segoe Print", "Bradley Hand", cursive;
```

**(rekomendasi)** Periksa lisensi font sebelum dipakai untuk klien. Alternatif: *Figtree* atau *Outfit* (sans), *JetBrains Mono* (mono), *Caveat* (tulisan tangan).

### Skala

| Gaya | Desktop 1440 | Mobile 375 | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| H1 hero | 64px | 32px | 600 | 1.02-1.04 | -0.048em |
| H2 artikel | 54px, `clamp(40px, 3.9vw, 54px)` | 31px, `clamp(28px, 8.3vw, 38px)` | 600 | 1.04-1.05 | -0.045em |
| H2 section | 50px, `clamp(36px, 3.5vw, 50px)` | 29px, `clamp(26px, 7.8vw, 34px)`; section kursus 25px | 600 | 1.04-1.06 | -0.045em |
| Nama founder | 40px | - | 400 | 1.0 | -0.05em |
| Judul surat | 31px | 22.5px | 600 | 1.08 | -0.035em |
| Judul bento | 27px | - | 600 | 1.08 | -0.038em |
| Judul langkah | 23px | 19.5px | 600 | 1.15 | -0.03em |
| Judul kartu guide | 22px | - | 400 | 1.2 | -0.02em |
| Judul kartu kursus | 20px | 16px | 500 | 1.2 | -0.02em |
| Pertanyaan FAQ | 20px | 17px | 400 | 1.3 | -0.015em |
| Subjudul / isi surat | 18px | 15.5px / 16px | 400 | 1.44 / 1.58 | normal |
| Body | 17px | 16.5px | 400 | 1.441 | normal |
| Deskripsi kartu | 16px | - | 400 | 1.44 | normal |
| Pill rating | 14.5px | 14.5px | 400, angka tebal | 1.44 | normal |
| Label mono | 12.5px | 12.5px | 500 | 1.44 | 0.12em, uppercase |

Tanda `-` berarti tidak diukur.

Aturan:

- Heading memakai `text-wrap: balance`, paragraf panjang memakai `text-wrap: pretty`.
- Semakin besar teks, semakin rapat tracking-nya. Body tetap normal.
- Highlight **satu frasa** per heading, pilih kata yang berisi manfaat.
- Uppercase hanya untuk CTA utama dan label mono.

## 4. Layout dan spacing

| Token | Nilai |
|---|---|
| Lebar konten `--cw` | `1080px` |
| Gutter `--gut` | `32px`, lalu `28px`, mobile `20px` |
| Padding vertikal section `--sp` | `clamp(46px, 4.7vw, 72px)`; naik ke 86px dan 112px di layar sangat lebar |
| Heading ke konten `--hb` | `clamp(22px, 2.3vw, 34px)` |
| Konten ke CTA `--bc` | `clamp(24px, 2.3vw, 34px)` |
| Gap grid | 18-20px desktop, 10-14px mobile |

- Kepala section selalu di tengah: **pill rating atau label mono → H2 → subjudul 1-2 baris**.
- Lebar baca: surat pendek 780px (isi 660px), FAQ 860px, isi artikel panjang 600px.
- Pergantian warna section berupa potongan lurus, tanpa gelombang atau diagonal.

### Breakpoint

| Lebar | Perubahan |
|---|---|
| ≥ 2200px / ≥ 1680px | Konten diperbesar dengan `zoom` 1.38 / 1.13 |
| ≤ 1100px | Langkah 4 → 2 kolom, kartu bukti 4 → 2 |
| ≤ 900px | Diagram tools menjadi grid 4 kolom, grid 3 kolom mulai menyusut |
| ≤ 700px | Mode mobile: CTA selebar layar, langkah 1 kolom, kursus dan guide 2 kolom |
| ≤ 359px | Konten diperkecil `zoom: 0.89` |

## 5. Bentuk, garis, bayangan

| Radius | Elemen |
|---|---|
| `999px` | Pill, chip, tag, filter |
| `28-32px` | Bento, kartu kursus dan guide, panel besar |
| `24-26px` | Kartu review, kartu langkah, surat |
| `20-22px` | CTA besar, FAQ, kartu bukti, gambar dalam kartu |
| `14-18px` | Tombol kecil, statistik, ikon dalam tombol |
| `10px` | Kertas artikel (sengaja lebih tajam) |

Radius bersarang mengikuti `radius dalam ≈ radius luar - padding`, misalnya kartu 28px dengan padding 10px berisi gambar 20px.

Tepi kartu dibuat dengan **ring dari box-shadow**, bukan `border`. Bayangannya jatuh ke bawah dengan spread negatif sehingga tampak melayang tipis:

```css
--shadow-card:  0 0 0 1px rgba(11,11,12,.08), 0 26px 44px -34px rgba(11,11,12,.45);
--shadow-hover: 0 0 0 1px rgba(11,11,12,.08), 0 36px 60px -34px rgba(11,11,12,.55);
--shadow-pill:  0 0 0 1px rgba(11,11,12,.08), 0 10px 22px -16px rgba(11,11,12,.5);
--shadow-dark:  0 26px 44px -30px rgba(0,0,0,.7);
--ring-dark:    inset 0 0 0 1px rgba(255,255,255,.10);
--shadow-cta:   inset 0 1px 0 rgba(255,255,255,.7),
                0 0 0 1px rgba(94,119,0,.22),
                0 16px 30px -18px rgba(94,119,0,.75);
```

### Pola latar

- **Kotak membulat**: tile 96px (72px di mobile), kotak 84px radius 22px, garis ink 6%, memudar di atas dan bawah. Dipakai di hero dan section langkah.
- **Grid garis**: 88px, ink 5%, dipakai di section penutup.
- **Cahaya radial** lime tipis di belakang video, foto, dan section gelap.

## 6. Komponen

### Tombol

| Varian | Tinggi | Radius | Teks | Kotak ikon |
|---|---|---|---|---|
| CTA utama | 74px (hero 70px, mobile 64px) | 22px (mobile 18px) | 17px/700 (mobile sekitar 14.5px), uppercase, 0.06em | 54px (mobile 48px), radius 16px (mobile 14px), ink + panah lime |
| Tombol nav | 48px | 15px | 15.5px/700, putih di atas ink | 34px, radius 11px, lime + panah ink |
| Sekunder | 44px | 14px | 15px/500, ink di atas putih, ring 14% | - |
| Pill | 54px | 999px | 15.5px/600, ink di atas putih | - |

- Bentuk khasnya: **teks di kiri, panah dalam kotak kontras di kanan**. Padding kanan jauh lebih kecil daripada kiri (11px berbanding 34px).
- Hover: naik 2px. Pada tombol dasar, panah juga bergeser 2px.
- Fokus: outline lime 3px, offset 3px. **(rekomendasi)** Di latar terang ganti ke ink, karena lime di atas putih hanya 1.15:1.

### Blok CTA

CTA utama, lalu di bawahnya dua avatar + lima bintang + rating, dan satu baris harga + "batal kapan saja". Blok yang sama diulang di hampir setiap section dengan copy yang identik.

### Pill rating dan label mono

- **Pill**: putih, padding `8px 15px 8px 12px`, bintang 15px, `--shadow-pill`. Di latar gelap: putih 8% + ring putih 14%.
- **Label**: mono uppercase, `--g600` di latar terang dan lime di latar gelap.
- Pakai salah satu saja per section.

### Navigasi dan ticker

- **Ticker** di paling atas: strip hijau gelap, teks berjalan dipisah bintang kecil, pesan utama berwarna lime di tengah.
- **Nav**: tinggi 64px (mobile 56px), tidak sticky, hanya logo + satu tautan sekunder + CTA. Tidak ada menu hamburger.

### Hero

Rating → H1 → satu kalimat pendukung → video 16:9 → CTA → harga. Video memakai radius 30px, bingkai putih 7px, dan tombol lime "tonton dengan suara". Ikon aplikasi 78px (radius 24px) melayang di sisi video.

### Kartu

| Kartu | Spesifikasi |
|---|---|
| Kursus | Putih, radius 28px, gambar berjarak 10px dari tepi, teks di tengah, badge "New" lime keluar dari sudut |
| Bukti | Putih, radius 20px, padding `10px 10px 16px`, miring sekitar ±0.6°, tag nominal lime menempel di sudut |
| Langkah | Radius 26px, padding 24px, ikon lime dalam kotak ink, nomor besar samar di kanan atas. **Langkah terakhir lime penuh** |
| Bento | Grid 12 kolom, gap 18px, radius 32px. Campuran 7/5 lalu 5/7: forest, lime, putih, ink |
| Statistik gelap | Putih 6%, ring putih 10%, radius 24px, angka lime |
| Review | Putih, radius 24px, padding `24px 26px 20px`, grid 3 kolom bertinggi bebas. Review anggota berlatar `#F3FCD2` |
| Review utama | Lime penuh, radius 32px, padding `48px 56px 40px` |
| Founder | `--g800`, radius 30px, foto dalam lingkaran bergaris lime, label mono, daftar centang lime |
| Guide | Radius 28px, padding 12px, tiga sampul bertumpuk di panggung grid, chip kategori, tautan panah |

### FAQ

`<details>` terpisah, masing-masing radius 22px dengan ring `--g150`. Ikon plus 36px berputar 45° menjadi silang; saat terbuka kotaknya menjadi `--g850` dengan ikon lime. Item pertama terbuka sejak awal.

### Dinding bukti

Screenshot dan kartu ditumpuk acak seperti papan tempel: rotasi -8° sampai 7°, selotip lime tembus pandang, caption mono 11.5px. Saat hover, kartu menjadi lurus dan membesar 1.03.

### Surat

- **Pendek**: kertas `#FFFEF9`, radius 26px, garis gradien lime di tepi atas, stabilo untuk satu kalimat kunci.
- **Panjang**: kertas di atas forest dengan perangko, sticky note miring -0.5°, dan catatan pena di margin.

### Bar CTA mobile

Mengambang 10px dari tepi, tinggi 70px, radius 22px, `--g950`. Kiri: harga. Kanan: tombol lime. Naik dari bawah dalam 0.45 detik setelah pengguna menggulir, dan disembunyikan selama banner cookie tampil.

### Penutup dan footer

Kubah hijau raksasa bergaris lime muncul dari bawah, dengan kartu lime berisi foto founder dan tag melayang. Footer berisi 3 kolom, lalu **wordmark selebar konten**.

## 7. Motion

```css
--ease-out: cubic-bezier(.16, 1, .3, 1);
```

| Gerakan | Durasi |
|---|---|
| Hover tombol: naik 2px | 0.25s |
| Hover kartu: naik 3-4px | 0.35-0.4s |
| Ikon FAQ berputar | 0.3s |
| Tumpukan sampul guide membuka | 0.45s |
| Coretan pena tergambar (`clip-path`) | 0.8s |
| Ikon melayang 8-10px | 6s, berulang |
| Marquee logo / kursus / posting | 34s / 32s / 60s, linear |
| Feed posting di bento | 20s, berganti tiap 4s |

- Marquee logo, posting, dan review berhenti saat di-hover, dan sisi kiri-kanannya memudar.
- Transisi dimatikan pada `prefers-reduced-motion: reduce`; efek hover dinetralkan pada perangkat sentuh.
- Animasikan `transform` dan `opacity`, hindari properti layout.

## 8. Gambar dan ikon

- **Foto orang**: hitam-putih, dipotong dari latar, sebatas dada, sering menembus batas atas kartu.
- **Bukti**: screenshot asli, identitas diburamkan.
- **Sampul kursus**: satu-satunya tempat warna lain (ungu, magenta, merah) muncul bebas.
- **Ikon**: garis sederhana, lime di atas ink atau sebaliknya. Logo aplikasi memakai warna aslinya.

## 9. Struktur halaman

| # | Section | Latar | Fungsi |
|---|---|---|---|
| 1 | Ticker, nav, hero + video | Putih + pola kotak | Janji utama dan CTA |
| 2 | Logo "featured at" | Putih | Kredibilitas awal |
| 3 | Surat pendek | Bone | Masalah dan solusi |
| 4 | Hasil anggota | Putih | Bukti nyata |
| 5 | Enam kursus | Putih | Isi produk |
| 6 | Intip ke dalam (bento) | Bone | Pengalaman anggota |
| 7 | Empat langkah | Putih + pola | Cara kerja |
| 8 | Kenapa kami (diagram tools) | Forest | Pembeda |
| 9 | Dinding bukti | Bone | Bukti dalam jumlah banyak |
| 10 | Review | Pine | Testimoni + filter |
| 11 | Founder | Forest | Siapa di baliknya |
| 12 | Aktivitas anggota | Bone | Komunitas aktif |
| 13 | Dukungan harian | Putih | Menghapus rasa takut sendirian |
| 14 | Surat panjang | Forest + kertas | Menjawab keberatan |
| 15 | FAQ | Mist | Pertanyaan terakhir |
| 16 | Guide gratis | Putih | Jalan bagi yang belum siap |
| 17 | CTA penutup + footer | Mist → g900 | Ajakan akhir |

Irama latar: beberapa section terang, lalu gelap untuk bukti dan otoritas, lalu kembali terang.

**(rekomendasi)** Halaman aslinya sangat panjang, sekitar 25.000px di desktop. Untuk template company profile cukup 7-9 section: hero, logo klien, layanan, cara kerja, hasil, tim, testimoni, FAQ, penutup.

## 10. Gaya bahasa

- Kalimat pendek, kata sehari-hari, langsung menyapa pembaca.
- Heading berisi hasil atau fakta, sering dalam dua potongan pendek.
- Klaim memakai angka dan sumber; keterbatasan disebut terus terang ("hasil tiap orang berbeda").
- Satu tujuan dan satu teks CTA di seluruh halaman.

## 11. Do dan Don't

**Do**
- Simpan lime untuk aksi, puncak cerita, dan highlight di latar gelap.
- Pasangkan lime dengan teks ink.
- Tempatkan bukti di dekat setiap ajakan.
- Batasi kemiringan: kartu rapi sekitar ±0.6°, papan tempel sampai 8°.

**Don't**
- Jangan memakai teks lime di latar terang.
- Jangan menambah warna aksen kedua di UI.
- Jangan memakai border abu-abu tebal atau bayangan hitam pekat.
- Jangan meniru dekorasi tangan di semua section; di situs ini porsi terbesarnya ada di surat panjang dan dinding bukti.
- Jangan membuat rating, testimoni, atau angka palsu untuk mengisi template.

## 12. Token siap pakai

```css
:root {
  /* warna */
  --ink: #0B0B0C;  --white: #FFFFFF;  --bone: #F6F4F1;
  --lime: #D8FF3D; --lime-deep: #5E7700;
  --lt: #3E4D47;   --lt2: #56655F;
  --t1: #FFFFFF;   --t2: #CFDDD6;     --t3: #A7BDB4;
  --g50: #EFF4F1;  --g100: #E3ECE7;   --g150: #D6E3DC; --g200: #C3D4CC;
  --g300: #9DB7AD; --g400: #6E9488;   --g500: #46766A; --g600: #2B5A4F;
  --g700: #1F4A40; --g800: #183D35;   --g850: #12332D; --g900: #0D2620;
  --g950: #071C16;
  --star: #F5B83D; --paper: #FFFEF9;  --marker: #E3FF7A;

  /* layout */
  --cw: 1080px;
  --gut: 32px;
  --sp: clamp(46px, 4.7vw, 72px);
  --hb: clamp(22px, 2.3vw, 34px);
  --bc: clamp(24px, 2.3vw, 34px);

  /* radius: penamaan ini dibuat untuk dokumen, bukan dari situs */
  --r-sm: 14px; --r-md: 20px; --r-lg: 28px; --r-xl: 32px; --r-pill: 999px;

  /* motion */
  --out: cubic-bezier(.16, 1, .3, 1);
}

@media (max-width: 700px) { :root { --gut: 20px; } }

.wrap { max-width: calc(var(--cw) + 2 * var(--gut)); margin-inline: auto; padding-inline: var(--gut); }
.sec  { padding-block: var(--sp); }

.sec h2 {
  font-size: clamp(36px, 3.5vw, 50px);
  font-weight: 600; line-height: 1.04; letter-spacing: -.045em;
  text-wrap: balance;
}
@media (max-width: 700px) { .sec h2 { font-size: clamp(26px, 7.8vw, 34px); line-height: 1.06; } }

.cta {
  display: inline-flex; align-items: center; gap: 18px;
  height: 74px; padding: 0 11px 0 34px; border-radius: 22px;
  background: linear-gradient(#E4FF6E, #D8FF3D 60%, #CDF52E); color: var(--ink);
  font-size: 17px; font-weight: 700; letter-spacing: .06em;
  text-transform: uppercase; text-decoration: none;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 0 0 1px rgba(94,119,0,.22),
              0 16px 30px -18px rgba(94,119,0,.75);
  transition: transform .25s var(--out);
}
.cta i {
  display: grid; place-items: center; width: 54px; height: 54px;
  border-radius: 16px; background: var(--ink); color: var(--lime);
}
.cta:hover { transform: translateY(-2px); }

@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { animation: none !important; transition: none !important; }
}
```
