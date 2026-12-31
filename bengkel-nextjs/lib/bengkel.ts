/* ============================================================
   DATA BENGKEL: ganti bagian ini dengan data klien
   ============================================================ */
type JamBuka = readonly [buka: number, tutup: number] | null;

export const BENGKEL = {
  nama: "My Bengkel",
  // Format internasional tanpa tanda +, contoh: "62812xxxxxxx".
  // Selama kosong, tombol membuka WhatsApp dan meminta pengunjung memilih kontak.
  whatsapp: "",
  telepon: "08xx-xxxx-xxxx",
  alamat: "Jl. Contoh Raya No. 12, Kota Anda",
  peta: "", // tautan Google Maps; kalau kosong, dibuat dari alamat
  zonaWaktu: "Asia/Jakarta",
  // [buka, tutup] dalam jam; null = libur. Urutan: Minggu ... Sabtu
  jam: [null, [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [8, 17]] as readonly JamBuka[],
  // Tampil sesaat sebelum status buka/tutup dihitung di browser. Samakan dengan "jam".
  ringkasanJam: "Buka Senin sampai Sabtu, 08.00-17.00",
};

export const JENIS_MOTOR = { matic: "Matic", bebek: "Bebek", sport: "Sport" } as const;
export type JenisMotor = keyof typeof JENIS_MOTOR;

type DataLayanan = {
  nama: string;
  menit: number; // lama pengerjaan
  harga: Record<JenisMotor, number | null>; // rupiah; null = tidak berlaku
  khusus?: string; // keterangan saat harga null
};

const layanan = {
  oli: { nama: "Ganti oli", menit: 20, harga: { matic: 65000, bebek: 60000, sport: 110000 } },
  cvt: { nama: "Servis CVT", menit: 60, harga: { matic: 85000, bebek: null, sport: null }, khusus: "Khusus matic" },
  rem: { nama: "Rem", menit: 30, harga: { matic: 75000, bebek: 70000, sport: 120000 } },
  rantai: {
    nama: "Setel rantai",
    menit: 20,
    harga: { matic: null, bebek: 35000, sport: 45000 },
    khusus: "Bebek dan sport",
  },
  ban: { nama: "Pasang ban", menit: 30, harga: { matic: 30000, bebek: 25000, sport: 50000 } },
  tuneup: { nama: "Tune up", menit: 60, harga: { matic: 75000, bebek: 70000, sport: 130000 } },
} satisfies Record<string, DataLayanan>;

export type IdLayanan = keyof typeof layanan;
export const LAYANAN: Record<IdLayanan, DataLayanan> = layanan;
export const ID_LAYANAN = Object.keys(layanan) as IdLayanan[];
