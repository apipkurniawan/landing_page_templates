import type { StaticImageData } from "next/image";
import blazerAbu from "@/public/foto/blazer-abu.webp";
import blazerCokelat from "@/public/foto/blazer-cokelat.webp";
import celanaCokelat from "@/public/foto/celana-cokelat.webp";
import celanaHitam from "@/public/foto/celana-hitam.webp";
import celanaKrem from "@/public/foto/celana-krem.webp";
import celanaLinen from "@/public/foto/celana-linen.webp";
import celanaLurus from "@/public/foto/celana-lurus.webp";
import celanaNavy from "@/public/foto/celana-navy.webp";
import clutchHitam from "@/public/foto/clutch-hitam.webp";
import jaketKrem from "@/public/foto/jaket-krem.webp";
import jeansBiru from "@/public/foto/jeans-biru.webp";
import kargoKaramel from "@/public/foto/kargo-karamel.webp";
import kausCokelat from "@/public/foto/kaus-cokelat.webp";
import kausKrem from "@/public/foto/kaus-krem.webp";
import kausPutih from "@/public/foto/kaus-putih.webp";
import kemejaGaris from "@/public/foto/kemeja-garis.webp";
import look1 from "@/public/foto/look-1.webp";
import look2 from "@/public/foto/look-2.webp";
import look3 from "@/public/foto/look-3.webp";
import look4 from "@/public/foto/look-4.webp";
import look5 from "@/public/foto/look-5.webp";
import look6 from "@/public/foto/look-6.webp";
import poloKoral from "@/public/foto/polo-koral.webp";
import ranselNavy from "@/public/foto/ransel-navy.webp";
import rollneckKrem from "@/public/foto/rollneck-krem.webp";
import tasKerja from "@/public/foto/tas-kerja.webp";
import tasQuilt from "@/public/foto/tas-quilt.webp";
import tasSling from "@/public/foto/tas-sling.webp";
import toteCokelat from "@/public/foto/tote-cokelat.webp";
import toteHitam from "@/public/foto/tote-hitam.webp";

export type Jenis = "baju" | "celana" | "tas";
export type Produk = {
  id: string;
  nama: string;
  jenis: Jenis;
  warna: string;
  harga: number;
  foto: StaticImageData;
  isi: string;
};

export const NAMA_JENIS: Record<Jenis, string> = { baju: "Baju", celana: "Celana", tas: "Tas" };
export const UKURAN = ["S", "M", "L", "XL"] as const;
export const SATU_UKURAN = "Satu ukuran";

// Nama, harga, dan keterangan di bawah ini masih contoh. Urutannya = urutan tampil di "Semua Produk".
export const PRODUK: Produk[] = [
  { id: "blazer-abu", nama: "Blazer Satu Kancing", jenis: "baju", warna: "Abu tua", harga: 489000, foto: blazerAbu, isi: "Jatuhnya lurus sampai pinggul, dengan dua saku berpenutup." },
  { id: "celana-krem", nama: "Celana Kulot Denim", jenis: "celana", warna: "Kuning gading", harga: 329000, foto: celanaKrem, isi: "Pinggang tinggi dan kaki lebar, panjangnya sampai mata kaki." },
  { id: "tas-kerja", nama: "Tas Kerja Dua Gesper", jenis: "tas", warna: "Cokelat", harga: 599000, foto: tasKerja, isi: "Pegangan tangan dan tali bahu, dengan saku depan berpenutup." },
  { id: "polo-koral", nama: "Polo Berkerah Rib", jenis: "baju", warna: "Koral", harga: 219000, foto: poloKoral, isi: "Lengan pendek dengan dua kancing di leher." },
  { id: "kargo-karamel", nama: "Kargo Karet Bawah", jenis: "celana", warna: "Karamel", harga: 299000, foto: kargoKaramel, isi: "Longgar di paha dan mengerut di pergelangan, dengan saku samping." },
  { id: "ransel-navy", nama: "Ransel Motif Kulit Buaya", jenis: "tas", warna: "Biru tua", harga: 549000, foto: ranselNavy, isi: "Kompartemen utama dan satu saku depan, keduanya beritsleting." },
  { id: "kemeja-garis", nama: "Kemeja Garis Tipis", jenis: "baju", warna: "Putih biru", harga: 279000, foto: kemejaGaris, isi: "Kemeja longgar dengan lengan yang enak digulung." },
  { id: "jeans-biru", nama: "Jeans Slim", jenis: "celana", warna: "Biru", harga: 349000, foto: jeansBiru, isi: "Pas di kaki dengan warna biru yang sedikit pudar di paha." },
  { id: "tas-quilt", nama: "Tas Tangan Quilt", jenis: "tas", warna: "Hitam", harga: 329000, foto: tasQuilt, isi: "Tas kotak kecil berjahit quilt dengan tali yang bisa dilepas." },
  { id: "kaus-putih", nama: "Kaus Oversize", jenis: "baju", warna: "Putih", harga: 179000, foto: kausPutih, isi: "Bahu turun dan ujung bawah miring, cukup panjang untuk menutup pinggul." },
  { id: "celana-hitam", nama: "Celana Lebar Pinggang Tinggi", jenis: "celana", warna: "Hitam", harga: 319000, foto: celanaHitam, isi: "Pas di pinggang, lalu melebar lurus sampai bawah." },
  { id: "tas-sling", nama: "Tas Selempang Dua Saku", jenis: "tas", warna: "Cokelat", harga: 389000, foto: tasSling, isi: "Dua saku depan dengan tali panjang yang bisa diatur." },
  { id: "blazer-cokelat", nama: "Blazer Wol Tenun", jenis: "baju", warna: "Cokelat", harga: 629000, foto: blazerCokelat, isi: "Bahu tegas dan lapel lebar, sepasang dengan celana lipitnya." },
  { id: "celana-cokelat", nama: "Celana Lipit", jenis: "celana", warna: "Cokelat", harga: 369000, foto: celanaCokelat, isi: "Lipit ganda di depan, sepasang dengan blazer wol tenun." },
  { id: "tote-hitam", nama: "Tote Lemas", jenis: "tas", warna: "Hitam", harga: 199000, foto: toteHitam, isi: "Tote ringan yang bisa dilipat, muat untuk belanja harian." },
  { id: "kaus-cokelat", nama: "Kaus Jahitan Luar", jenis: "baju", warna: "Cokelat pudar", harga: 189000, foto: kausCokelat, isi: "Lengan sebatas siku dengan garis jahitan yang sengaja terlihat." },
  { id: "celana-linen", nama: "Celana Longgar Bertekstur", jenis: "celana", warna: "Pasir", harga: 309000, foto: celanaLinen, isi: "Potongan santai dengan lipit di depan dan kain bertekstur." },
  { id: "tote-cokelat", nama: "Tote Kotak", jenis: "tas", warna: "Cokelat muda", harga: 159000, foto: toteCokelat, isi: "Alasnya rata, jadi bisa berdiri sendiri di meja atau lantai." },
  { id: "rollneck-krem", nama: "Rajut Kerah Tinggi", jenis: "baju", warna: "Krem", harga: 259000, foto: rollneckKrem, isi: "Rajutan tipis yang rapi dipakai di dalam blazer." },
  { id: "celana-lurus", nama: "Celana Lurus Lima Saku", jenis: "celana", warna: "Hitam", harga: 289000, foto: celanaLurus, isi: "Potongan lurus dari paha sampai bawah, cocok dengan sabuk." },
  { id: "clutch-hitam", nama: "Clutch Bertali", jenis: "tas", warna: "Hitam", harga: 279000, foto: clutchHitam, isi: "Dipegang atau diselempangkan, talinya bisa dilepas." },
  { id: "jaket-krem", nama: "Kemeja Jaket", jenis: "baju", warna: "Krem", harga: 399000, foto: jaketKrem, isi: "Kemeja tebal yang dipakai sebagai lapisan luar." },
  { id: "celana-navy", nama: "Celana Santai", jenis: "celana", warna: "Biru tua", harga: 279000, foto: celanaNavy, isi: "Meruncing ke bawah dan jatuh tepat di atas sepatu." },
  { id: "kaus-krem", nama: "Kaus Ujung Lengkung", jenis: "baju", warna: "Krem", harga: 159000, foto: kausKrem, isi: "Pas di badan dengan ujung bawah melengkung." },
];

export const cariProduk = (id: string) => PRODUK.find((p) => p.id === id)!;

/** Titik produk di atas foto look. x dan y dalam persen dari foto, sisi = arah kartunya. */
export type Titik = { id: string; x: number; y: number; sisi: "kiri" | "kanan" };
export type Look = {
  id: string;
  nama: string;
  kalimat: string;
  foto: StaticImageData;
  alt: string;
  titik: Titik[];
  /** Barang yang disarankan tetapi tidak dipakai di foto. */
  pelengkap?: string;
};

export const LOOK: Look[] = [
  {
    id: "rapat-pagi", nama: "Rapat Pagi", foto: look1,
    kalimat: "Blazer rapi di atas, kulot yang tetap lega saat duduk lama.",
    alt: "Perempuan memakai blazer abu tua, kaus putih, dan kulot kuning gading sambil menjinjing tas hitam",
    titik: [{ id: "blazer-abu", x: 72, y: 28, sisi: "kanan" }, { id: "celana-krem", x: 72, y: 64, sisi: "kanan" }, { id: "tas-quilt", x: 8, y: 81, sisi: "kiri" }],
  },
  {
    id: "kondangan", nama: "Kondangan", foto: look2, pelengkap: "tas-kerja",
    kalimat: "Setelan cokelat dengan rajut krem, resmi tanpa dasi.",
    alt: "Laki-laki memakai blazer dan celana cokelat dengan rajut kerah tinggi krem",
    titik: [{ id: "rollneck-krem", x: 49, y: 25, sisi: "kiri" }, { id: "blazer-cokelat", x: 74, y: 33, sisi: "kanan" }, { id: "celana-cokelat", x: 41, y: 64, sisi: "kiri" }],
  },
  {
    id: "belanja-sore", nama: "Belanja Sore", foto: look3,
    kalimat: "Kaus longgar, kargo ringan, dan tote yang muat banyak.",
    alt: "Perempuan memakai kaus putih longgar dan celana kargo karamel sambil membawa tote hitam",
    titik: [{ id: "kaus-putih", x: 44, y: 33, sisi: "kiri" }, { id: "kargo-karamel", x: 30, y: 65, sisi: "kiri" }, { id: "tote-hitam", x: 90, y: 74, sisi: "kanan" }],
  },
  {
    id: "ngopi-siang", nama: "Ngopi Siang", foto: look4, pelengkap: "tas-sling",
    kalimat: "Kemeja garis yang digulung dan celana longgar bertekstur.",
    alt: "Laki-laki berkacamata hitam memakai kemeja garis dan celana longgar warna pasir",
    titik: [{ id: "kemeja-garis", x: 62, y: 43, sisi: "kanan" }, { id: "celana-linen", x: 40, y: 72, sisi: "kiri" }],
  },
  {
    id: "makan-malam", nama: "Makan Malam", foto: look5, pelengkap: "clutch-hitam",
    kalimat: "Kaus cokelat dimasukkan ke celana hitam, selesai.",
    alt: "Perempuan memakai kaus cokelat pudar dan celana lebar hitam",
    titik: [{ id: "kaus-cokelat", x: 24, y: 24, sisi: "kiri" }, { id: "celana-hitam", x: 76, y: 66, sisi: "kanan" }],
  },
  {
    id: "berangkat-kerja", nama: "Berangkat Kerja", foto: look6,
    kalimat: "Kemeja jaket untuk AC kantor, ransel untuk sisanya.",
    alt: "Laki-laki dari belakang memakai kemeja jaket krem, celana biru tua, dan ransel biru tua",
    titik: [{ id: "jaket-krem", x: 18, y: 30, sisi: "kiri" }, { id: "ransel-navy", x: 65, y: 34, sisi: "kanan" }, { id: "celana-navy", x: 64, y: 71, sisi: "kanan" }],
  },
];

export const isiLook = (l: Look) => [...l.titik.map((t) => t.id), ...(l.pelengkap ? [l.pelengkap] : [])].map(cariProduk);
export const totalLook = (l: Look) => isiLook(l).reduce((n, p) => n + p.harga, 0);
