# Design System: Loom (loom.nephis.id)

> **Sumber:** https://loom.nephis.id/, diperiksa 31 Desember 2026 pada lebar 1440px, 820px, dan 390px. Yang dilihat: beranda, halaman produk "Blazer Panjang", panel keranjang, dan menu HP. Halaman daftar produk, akun, dan wishlist hanya dibaca dari CSS-nya.
> **Metode:** nilai diambil dari CSS dan computed style halaman, lalu dicocokkan dengan screenshot. Bagian bertanda **(rekomendasi)** adalah saran, bukan isi situs aslinya.
> **Pemakaian:** sebagai acuan gaya. Nama dan logo Loom, foto model, foto produk, video, dan copy-nya jangan disalin ke proyek klien.

## 1. Karakter visual

Toko busana muslim yang menjual **satu look lengkap**, bukan barang satuan. Kesannya **tenang, hangat, dan rapi seperti katalog butik**: foto mendapat hampir semua ruang, sementara antarmukanya nyaris tanpa warna.

Ciri yang membuatnya dikenali:

1. **UI hitam, putih, dan krem hangat.** Tidak ada warna aksen. Semua warna datang dari pakaiannya.
2. **Judul serif tipis** (weight 400), dipasangkan dengan sans sistem yang kecil untuk semua hal lain.
3. **Panggung "Try the Look"**: enam model berdiri berjajar, yang dipilih maju ke depan, lalu tiap pakaiannya bisa dibeli dari titik bernomor.
4. **Orang tanpa latar** di atas gradien krem yang sangat halus, dengan bayangan tipis di kaki.
5. **Garis 1px, bukan bayangan**, untuk memisahkan bagian.
6. **Tombol utama berbentuk pil hitam**, tombol lain berupa garis atau teks bergaris bawah.

## 2. Warna

### Token inti

| Token | Hex | Pemakaian |
|---|---|---|
| `--ink` | `#1A1816` | Teks utama, tombol utama, pilihan aktif, badge |
| `--ink-2` | `#6F6A63` | Teks sekunder: kategori, keterangan, label |
| `--line` | `#EBE7E1` | Semua garis dan border |
| `--tile` | `#F5F3F0` | Alas foto produk, footer, hover daftar look |
| `--white` | `#FFFFFF` | Latar halaman, panel, kartu |
| `--sel` | `#E9E3DA` | Warna seleksi teks |

Hitamnya kecokelatan, bukan hitam murni. Ini yang membuat halaman terasa hangat meski hampir tanpa warna.

### Warna pendukung

| Hex | Pemakaian |
|---|---|
| `#202020` | Bar pengumuman paling atas |
| `#111111` | Kepala tabel ukuran |
| `#F3EFE9` | Latar hero sebelum foto muncul, tirai pembuka |
| `#F6F3EE` | Kotak "Cara Mengukur" |
| `#FBFAF8` | Baris judul kolom tabel |
| `#33302C` | Hover tombol utama |
| `#2F4A3A` | Tombol setelah barang masuk keranjang |
| `#8A3B2E` | Teks peringatan, misalnya "Pilih ukuran dulu" |
| `#C9A39B` | Border pilihan ukuran saat peringatan |
| `#D9D3CB` | Border input di footer |

### Gradien panggung

```css
/* di belakang model: panggung dan halaman produk */
background: radial-gradient(90% 70% at 50% 62%, #fff 0%, #fbfaf8 55%, #f6f4f1 100%);
/* kartu look: ujungnya sedikit lebih gelap, #f3efe9 */
```

### Warna varian produk

Hanya muncul di foto dan bulatan pilihan warna, tidak pernah di UI:

| Kelompok | Contoh hex |
|---|---|
| Netral | `#A9A39B` `#D3BEA3` `#ECE6D8` `#34363A` |
| Cokelat | `#4A3326` `#B08156` `#B5885A` |
| Hijau | `#9DB59A` `#9FB297` `#6B6A45` |
| Biru | `#26324F` `#5F7FA3` `#6F8DB0` `#7D8EA3` `#A9C0D6` |
| Merah muda | `#A9776F` `#B9909A` |

Semuanya redup dan berdebu. Tidak ada warna jenuh.

### Kontras (dihitung dari hex)

| Pasangan | Rasio | Catatan |
|---|---|---|
| `--ink` di atas putih | 17.7 | Aman |
| Putih di atas `--ink` | 17.7 | Aman |
| `--ink-2` di atas putih | 5.4 | Aman untuk teks kecil |
| `--ink-2` di atas `--tile` | 4.8 | Aman, tetapi jangan dibuat lebih muda |
| `#8A3B2E` di atas putih | 7.7 | Aman |
| `--line` di atas putih | 1.2 | Hanya untuk pemisah, terlalu samar sebagai satu-satunya batas tombol atau input |

Teks putih "LOOM LOOKS" di hero HP menumpang langsung di atas foto dan hanya dibantu bayangan teks. Keterbacaannya bergantung pada foto.

## 3. Tipografi

```css
--serif: "New York", "Iowan Old Style", "Apple Garamond", Baskerville, "Times New Roman", "Droid Serif", Times, "Source Serif Pro", serif;
--sys: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif;
```

Situs ini **tidak memuat font apa pun**, semuanya memakai font bawaan perangkat. Di Mac yang dipakai memeriksa, serif-nya tampil sebagai Iowan Old Style dan sans-nya San Francisco. Di Windows dan Android hasilnya berbeda, dan judul bisa jatuh ke Times New Roman.

**(rekomendasi)** Agar tampilannya sama di semua perangkat, muat webfont: **Newsreader** atau **Source Serif 4** untuk judul, dan **Inter** untuk sans.

### Skala

| Elemen | Font | Ukuran | Weight | Line-height | Lainnya |
|---|---|---|---|---|---|
| H1 hero, desktop | serif | 40px | 400 | 1.1 | 33px pada 720-1099px |
| H2 panggung | serif | `clamp(2.1rem, 2.6vw, 3rem)` | 400 | 1.04 | 32px di HP |
| H2 section, judul produk | serif | `clamp(1.6rem, 2vw, 2.1rem)` | 400 | 1.55 (produk 1.12) | |
| Judul bantuan di footer | serif | 24px | 400 | 1.55 | |
| Judul look di panel | serif | 19px | 400 | 1.55 | Nomor look warna `--ink-2` |
| Judul kartu look | serif | 18px | 400 | 1.55 | |
| Body | sans | 15px | 400 | 1.55 | |
| Nama produk di kartu | sans | 14.5px | 500 | 1.55 | |
| Tombol utama | sans | 14.5px | 500 | | tracking .005em |
| Tombol garis, filter | sans | 13.5px | 500 / 400 | | |
| Navigasi | sans | 13px | 400 | | |
| Kategori, keterangan | sans | 12.5px | 400 | | `--ink-2` |
| Tautan huruf besar | sans | 13px | 400 | | uppercase, tracking .08em, garis bawah |
| Logo | sans | 16px | 600 | | tracking **.34em** |
| Judul tabel | sans | 15px | 700 | | uppercase, tracking .12em |

Aturan pakai:

- Serif hanya untuk judul. Harga, tombol, label, dan isi selalu sans.
- Serif tidak pernah ditebalkan dan tidak diberi tracking. Penekanan didapat dari ukuran dan ruang kosong.
- Uppercase hanya untuk tautan editorial, label ukur, dan judul tabel.
- Harga, jumlah, dan nomor look memakai angka selebar sama (`font-variant-numeric: tabular-nums`).
- Paragraf keterangan section dibatasi `60ch` dengan `text-wrap: pretty`.

## 4. Layout dan spacing

| Token / aturan | Desktop | HP (sampai 719px) |
|---|---|---|
| Lebar konten maksimal | 1440px (1840px mulai layar 1900px) | penuh |
| Jarak tepi section | 40px | 18px |
| Jarak tepi header, hero, footer | 60px | 18-20px |
| Jarak atas section | 120px | 88px (panduan ukuran 80px) |
| Judul ke isi | 28px | 20px |
| Bar pengumuman | 42px | 36px |
| Header | 72px (88px mulai 1600px) | 56px |
| Panel look | 372px, tetap | penuh, di bawah panggung |

- Judul dan isi section **rata kiri**. Yang rata tengah hanya logo, kotak cara mengukur, isi tabel, dan ajakan WhatsApp.
- Section dipisahkan ruang putih, tanpa pergantian warna latar. Hanya hero dan footer yang berwarna krem.
- Produk ditampilkan dalam **rel geser** dengan `scroll-snap`, bukan grid panjang.

### Jumlah kartu yang terlihat

| Rel | Desktop | Sampai 1100px | HP |
|---|---|---|---|
| Look | 4 | 3 | lebar kartu 64% |
| Produk | 5 | 4 | 44% |
| Lookbook | 3 | 3 | 78% |

Jarak antarkartu 20px di desktop dan 12px di HP. Di HP kartu berikutnya sengaja terpotong supaya orang tahu bisa digeser.

### Breakpoint

| Lebar | Perubahan |
|---|---|
| sampai 1499px | Jarak menu dari 43px menjadi 28px |
| sampai 1299px | Menu tinggal 3 tautan |
| sampai 999px | Menu tinggal 2 tautan |
| **sampai 719px** | Pindah ke tata letak HP, menu masuk panel |
| mulai 1600px / 2200px | Header menjadi 88px / 111px |
| mulai 1900px | Konten melebar ke 1840px, daftar produk 5 kolom |

## 5. Bentuk, garis, bayangan

| Radius | Pemakaian |
|---|---|
| 999px | Tombol, filter, badge, pencarian, tombol kembali |
| 50% | Tombol panah, tambah, hati, bulatan warna, titik produk |
| 22px (atas saja) | Lembar produk di HP |
| 16px | Kotak cara mengukur |
| 14px | Kartu produk, kartu look, foto lookbook, foto utama produk |
| 10-12px | Foto kecil di daftar, kartu melayang di panggung |
| 8px | Tombol ukuran |
| 3px / 0 | Tombol "Shop now" di hero HP / input dan tombol di footer |

- Garis selalu `1px solid var(--line)`. Saat hover atau aktif, garisnya berubah menjadi `--ink`.
- Kartu produk **tidak** punya border maupun bayangan. Alas krem sudah cukup membentuk kotaknya.
- Bayangan hanya untuk benda yang benar-benar melayang:

```css
/* kartu produk di panggung */
box-shadow: 0 8px 26px #1a18161a, 0 0 0 1px #1a18160d;
/* titik bernomor */
box-shadow: 0 2px 10px #1a181638, 0 0 0 1px #1a18160f;
/* lembar produk di HP */
box-shadow: 0 -12px 40px #1a18161f;
```

## 6. Komponen

### Tombol

| Jenis | Bentuk | Pemakaian |
|---|---|---|
| Utama | pil hitam, tinggi 48px, padding 22px | Satu per panel: masuk keranjang, pesan |
| Garis | pil putih, border ink, tinggi 40px, hover terbalik jadi hitam | "Coba Look Ini", "Putar 360°" |
| Teks | uppercase 13px, garis bawah berjarak 5px | Hero dan ajakan WhatsApp |
| Bulat | 40-44px, border `--line` | Panah, jeda |
| Tambah | bulat 32px, ikon plus | Menambah satu barang dari daftar |

Saat ditekan, tombol utama mengecil ke `.985`. Setelah barang masuk, teksnya berganti selama 1.4 detik lalu kembali, dan warnanya menjadi hijau tua di desktop.

### Header

- Tetap di atas (`position: fixed`), terdiri dari bar pengumuman hitam dan baris menu.
- Di atas hero baris menunya **transparan**, lalu menjadi putih bergaris bawah setelah digulir (transisi 0.25s).
- Menu di kiri, logo tepat di tengah, empat ikon garis 24px di kanan (akun, cari, wishlist, keranjang).
- Badge jumlah berupa bulatan hitam 17px di sudut ikon.
- Di HP: tombol menu dan cari di kiri, logo di tengah, akun, wishlist, dan keranjang di kanan.

### Hero

- Satu foto grup selebar layar dan setinggi layar. Desktop memakai foto melebar, HP memakai foto tegak yang berbeda.
- Desktop: H1 serif 40px di **kiri bawah** (60px dari kiri, 56px dari bawah), lalu dua tautan teks. Tidak ada tombol besar.
- HP: judul diganti "LOOM LOOKS" dan tombol putih "SHOP NOW" di tengah, sekitar 66% dari atas.

### Panggung "Try the Look"

Bagian paling khas. Desktop dibagi dua: panggung di kiri dan panel look 372px di kanan, setinggi layar.

1. **Berjajar.** Enam model bergerak pelan. Yang aktif tajam, yang lain pudar dan sedikit buram (sekitar 2.8px). Look berganti sendiri setiap 4-5.5 detik dan bisa dijeda.
2. **Dipilih.** Model yang diklik berjalan maju, yang lain menghilang. Judul berganti menjadi tombol "Kembali ke semua look".
3. **Titik produk.** Sekitar 6 detik setelah diklik, titik putih bernomor 28px muncul di tiap pakaian. Di desktop, garis tipis menghubungkannya ke kartu kecil 210px berisi foto, nama, dan harga.
4. **Diputar.** Model bisa ditarik ke kiri atau kanan untuk melihat bagian belakang. Fitur ini disembunyikan di HP.

Navigasi di bawah panggung: panah, nomor 01-06, dan jeda. Hanya nomor aktif yang menampilkan nama look, dengan garis bawah 1.5px.

### Panel look

- Urutan isi: nomor dan nama look, jumlah item, satu kalimat, daftar barang, ukuran baju, ukuran sepatu, total, tombol.
- Tiap baris barang: foto 72px, nama, kategori dan warna, bulatan warna, harga, tombol tambah.
- Total dan tombol "Tambah Semua ke Keranjang" menempel di bawah panel.

### Pilihan warna dan ukuran

- Bulatan warna 22px. Yang dipilih mendapat lingkaran ink 1.5px berjarak 4px. Mengganti warna juga mengganti nama warnanya di keterangan.
- Tombol ukuran tinggi 36px, minimal 44px lebarnya. Yang dipilih menjadi hitam penuh.
- Bila ukuran belum dipilih, tombolnya bergoyang 3px ke kiri dan kanan, bordernya kemerahan, dan muncul "Pilih ukuran dulu".

### Kartu

| Kartu | Foto | Isi |
|---|---|---|
| Produk | 1:1 di atas `--tile`, tombol hati di kanan atas | Nama, kategori dan jumlah warna, harga |
| Look | 3:4 di atas gradien, model setinggi 93% | Nomor dan nama, satu kalimat, jumlah item dan harga, tombol garis |
| Lookbook | 4:5, foto lokasi penuh | Nomor dan nama saja |

Foto produk memakai `mix-blend-mode: multiply` agar latar putihnya menyatu dengan alas krem.

### Filter

Deretan pil 36px: Semua, Hijab, Atasan, Bawahan, Sepatu. Yang aktif hitam penuh. Di HP filter bergeser ke samping, tidak turun baris.

### Halaman produk

- Foto kecil tegak 76px di kiri, foto utama 4:5 di tengah, informasi 420px di kanan yang ikut menempel saat digulir.
- Urutan informasi: nama, kategori, harga, warna, ukuran dengan tautan panduan, tombol beli dan hati, lalu bagian buka-tutup (deskripsi, bahan dan perawatan, pengiriman dan tukar size).
- Di HP, bar beli muncul di bawah layar (terbaca dari CSS, tidak dibuka langsung).

### Keranjang, menu, dan lembar produk

- **Keranjang:** panel dari kanan, 440px. Berakhir di tombol "Pesan lewat WhatsApp" dan catatan bahwa belum ada pembayaran di halaman itu.
- **Menu HP:** panel dari kiri, 340px, tiap baris minimal 58px, teks 17px.
- **Lembar produk HP:** naik dari bawah saat titik produk disentuh, berisi satu barang beserta tombolnya, dengan penanda posisi di bawah.
- Latar belakang di balik panel digelapkan dengan `#1A1816` sekitar 24-28%.

### Panduan ukuran

- Kotak krem berisi foto model dengan garis ukur dan label langsung pada tubuhnya.
- Tabel berkepala hitam. Di HP baris dan kolomnya ditukar supaya tidak perlu digeser.
- Ditutup saran praktis: ragu di antara dua ukuran, pilih yang lebih besar.

### Footer

Ajakan WhatsApp rata tengah di atas putih, lalu area krem berisi formulir singkat (satu kolom nama), logo, dan tautan kecil 11px.

## 7. Motion

```css
--ease: cubic-bezier(.22, 1, .36, 1);
```

| Gerakan | Durasi |
|---|---|
| Hover tombol, border, warna | 0.2s |
| Header transparan ke putih | 0.25s |
| Panel keranjang, menu / lembar produk | 0.32s / 0.3s |
| Isi panel berganti look | 0.4s, naik 6px |
| Nama look melebar di navigasi | 0.45s |
| Foto produk dan look membesar saat hover (1.035 / 1.03) | 0.6s |
| Foto lookbook membesar saat hover (1.03) | 0.8s |
| Garis ke kartu produk tergambar | 0.7s |
| Cincin di titik produk | 2.4s, berulang |
| Tirai pembuka: 4 lembar krem naik bergantian | 0.64s, jeda 60ms per lembar |

- Tirai pembuka hanya tampil sekali per kunjungan. Versi yang lebih cepat dipakai saat berpindah halaman.
- Gerakan terbesar hanya di panggung. Bagian lain diam sampai disentuh.
- CSS dan skrip yang diperiksa tidak memuat aturan `prefers-reduced-motion`. **(rekomendasi)** Tambahkan aturan itu, dan hentikan pergantian look otomatis bagi pengguna yang memintanya.

## 8. Gambar dan ikon

- **Hero:** foto grup di studio krem, cahaya lembut dari samping, ruang kosong di kiri untuk teks.
- **Look:** model seluruh badan, menghadap depan, latar dihapus, bayangan oval tipis di kaki.
- **Produk:** satu barang, latar bersih, bayangan alami, komposisi tengah.
- **Lookbook:** satu-satunya foto berlatar lokasi nyata, sesuai nama look-nya (kantor, kafe, pesta kebun).
- **Ikon:** garis 1.5-1.6px dengan ujung bulat, tanpa isian. Hati terisi hanya saat aktif.
- **Video:** model di panggung memakai video pendek. **(rekomendasi)** Mulai dengan foto diam, karena panggungnya tetap berfungsi tanpa video dan jauh lebih murah dibuat.

## 9. Struktur halaman

| # | Section | Isi |
|---|---|---|
| 1 | Bar pengumuman dan header | Koleksi baru, bahasa ID/EN, menu |
| 2 | Hero | Foto grup, satu kalimat, dua tautan |
| 3 | Try the Look | Panggung dan panel beli satu look |
| 4 | Look Pilihan | Rel 6 look dengan harga satu set |
| 5 | Semua Produk | Filter dan rel barang satuan |
| 6 | Lookbook | Rel foto suasana |
| 7 | Panduan Ukuran | Cara mengukur, tabel baju, tabel sepatu |
| 8 | Bantuan | "Bingung pilih ukuran?" ke WhatsApp |
| 9 | Footer | Formulir info koleksi, tautan |

Alurnya: **lihat keseluruhan → coba satu look → pilih look lain → cari satuan → bayangkan dipakai → pastikan ukuran → tanya**. Keraguan soal ukuran dijawab tepat sebelum halaman berakhir.

## 10. Gaya bahasa

- Pendek dan sehari-hari: "Kardigan rajut panjang dengan rok plisket."
- Look dinamai menurut **acaranya**, bukan modelnya: Rapat Pagi, Ngopi Pagi, Kondangan, Weekend.
- Istilah yang biasa dipakai pembeli dibiarkan: look, size, all size, padu padan.
- Tombol menyebut hasilnya: "Tambah Semua ke Keranjang", "Coba Look Ini".
- Tanpa kata promosi, diskon palsu, atau hitung mundur.
- Format harga: `Rp 459.000`, dengan spasi setelah Rp.

## 11. Do dan Don't

**Do**
- Biarkan foto menjadi satu-satunya sumber warna.
- Tampilkan harga satu look dan harga satuannya sekaligus.
- Pakai satu tombol hitam per area.
- Samakan pencahayaan, tinggi model, dan posisi kaki di semua foto look.
- Beri area sentuh minimal 44px di HP.

**Don't**
- Jangan menambah warna aksen untuk tombol atau label diskon.
- Jangan menebalkan judul serif.
- Jangan memberi border dan bayangan pada kartu produk.
- Jangan memakai foto produk berlatar ramai di dalam rel.
- Jangan menyembunyikan ukuran, ongkir, atau cara bayar sampai langkah terakhir.
- Jangan membuat stok, rating, atau testimoni palsu untuk mengisi template.

## 12. Token siap pakai

```css
:root {
  /* warna */
  --ink: #1A1816;  --ink-2: #6F6A63;  --line: #EBE7E1;
  --tile: #F5F3F0; --white: #FFFFFF;  --sel: #E9E3DA;
  /* nama token di bawah ini dibuat untuk dokumen, bukan dari situs */
  --bar-bg: #202020; --sand: #F3EFE9; --measure: #F6F3EE;
  --ink-hover: #33302C; --ok: #2F4A3A; --warn: #8A3B2E; --warn-line: #C9A39B;
  --stage: radial-gradient(90% 70% at 50% 62%, #fff 0%, #fbfaf8 55%, #f6f4f1 100%);

  /* huruf: Newsreader dan Inter adalah rekomendasi, sisanya cadangan */
  --serif: "Newsreader", "Iowan Old Style", Baskerville, Georgia, serif;
  --sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  /* layout */
  --cap: 1440px; --gut: 40px; --sp: 120px; --gap: 20px;
  --bar: 42px;   --row: 72px; --panel: 372px;

  /* motion */
  --ease: cubic-bezier(.22, 1, .36, 1);
}
@media (max-width: 719px) {
  :root { --gut: 18px; --sp: 88px; --gap: 12px; --bar: 36px; --row: 56px; }
}

*, ::before, ::after { box-sizing: border-box; }
body {
  margin: 0; background: var(--white); color: var(--ink);
  font: 400 15px/1.55 var(--sans); -webkit-font-smoothing: antialiased;
}
:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; border-radius: 6px; }

.sec { max-width: var(--cap); margin-inline: auto; padding: var(--sp) var(--gut) 0; }
.sec h2 { margin: 0; font: 400 clamp(1.6rem, 2vw, 2.1rem)/1.55 var(--serif); }
.sec h2 + p { max-width: 60ch; margin: 8px 0 28px; color: var(--ink-2); text-wrap: pretty; }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px;
  background: var(--ink); color: var(--white);
  font-size: 14.5px; font-weight: 500; text-decoration: none;
  transition: background .2s var(--ease), transform .2s var(--ease);
}
.btn:hover { background: var(--ink-hover); }
.btn:active { transform: scale(.985); }

.btn-line {
  display: inline-flex; align-items: center; gap: 8px;
  min-height: 40px; padding: 0 16px; border: 1px solid var(--ink); border-radius: 999px;
  background: var(--white); color: var(--ink);
  font-size: 13.5px; font-weight: 500; text-decoration: none;
  transition: background .2s var(--ease), color .2s var(--ease);
}
@media (hover: hover) { .btn-line:hover { background: var(--ink); color: var(--white); } }

.rail {
  display: grid; grid-auto-flow: column; grid-auto-columns: calc(20% - 16px); gap: var(--gap);
  margin: 0; padding: 0 0 6px; list-style: none;
  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
}
.rail > * { scroll-snap-align: start; }
@media (max-width: 1100px) { .rail { grid-auto-columns: calc(25% - 15px); } }
@media (max-width: 719px) { .rail { grid-auto-columns: 44%; } }

.card-img { aspect-ratio: 1; border-radius: 14px; background: var(--tile); overflow: hidden; }
.card-img img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; transition: transform .6s var(--ease); }
.card:hover .card-img img { transform: scale(1.035); }

@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { animation: none !important; transition: none !important; }
}
```
