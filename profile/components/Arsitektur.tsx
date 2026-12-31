"use client";

import { useState, type CSSProperties } from "react";

// d dan m: letak titik (persen) di desktop dan mobile
const BAGIAN = {
  pengunjung: { nama: "Pengunjung", isi: "HP atau laptop", d: [9, 50], m: [50, 7] },
  pintu: { nama: "Pintu masuk", isi: "HTTPS dan cache", d: [29.5, 50], m: [50, 24] },
  web: { nama: "Website", isi: "Halaman yang dilihat", d: [50, 50], m: [50, 41] },
  berkas: { nama: "Berkas", isi: "Foto dan dokumen", d: [50, 14], m: [17, 41] },
  pantau: { nama: "Pemantauan", isi: "Kabar saat gangguan", d: [50, 86], m: [83, 41] },
  api: { nama: "API", isi: "Aturan bisnis", d: [70.5, 50], m: [50, 62] },
  login: { nama: "Login", isi: "Hak akses per orang", d: [70.5, 14], m: [17, 62] },
  notifikasi: { nama: "Notifikasi", isi: "WhatsApp atau email", d: [70.5, 86], m: [83, 62] },
  database: { nama: "Database", isi: "Data yang disimpan", d: [91, 50], m: [50, 83] },
  bayar: { nama: "Pembayaran", isi: "QRIS dan transfer", d: [91, 14], m: [17, 83] },
  cadangan: { nama: "Cadangan", isi: "Salinan tiap hari", d: [91, 86], m: [83, 83] },
} as const;
type Id = keyof typeof BAGIAN;

const JALUR: [Id, Id][] = [
  ["pengunjung", "pintu"],
  ["pintu", "web"],
  ["web", "berkas"],
  ["web", "pantau"],
  ["web", "api"],
  ["api", "login"],
  ["api", "notifikasi"],
  ["api", "database"],
  ["api", "bayar"],
  ["database", "cadangan"],
];

const KASUS: { nama: string; judul: string; isi: string; pakai: Id[] }[] = [
  {
    nama: "Profil usaha",
    judul: "Cukup lima bagian",
    isi: "Isinya jarang berubah, jadi tidak perlu database maupun login. Halamannya terbuka cepat dan perawatannya ringan.",
    pakai: ["pengunjung", "pintu", "web", "berkas", "pantau"],
  },
  {
    nama: "Aplikasi internal",
    judul: "Delapan bagian, tanpa pembayaran",
    isi: "Yang penting adalah siapa boleh melihat apa, dan datanya tidak hilang. Karena itu login dan cadangan harian wajib ada.",
    pakai: ["pengunjung", "pintu", "web", "api", "login", "database", "cadangan", "pantau"],
  },
  {
    nama: "Toko online",
    judul: "Sebelas bagian, semuanya terpakai",
    isi: "Ada uang dan pesanan yang lewat. Pembayaran, notifikasi, dan cadangan data disiapkan sejak awal, bukan ditambal belakangan.",
    pakai: Object.keys(BAGIAN) as Id[],
  },
];

export function Arsitektur() {
  const [kasus, setKasus] = useState(KASUS[1]);
  const aktif = (id: Id) => kasus.pakai.includes(id);
  return (
    <section className="sec forest" id="arsitektur">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Sistemnya <span className="hl">seperlunya</span>, tidak dilebih-lebihkan
          </h2>
          <p>Pilih jenis website. Bagian yang menyala adalah yang benar-benar perlu dibangun.</p>
        </div>
        <div className="pilah gelap" role="group" aria-label="Pilih jenis website">
          {KASUS.map((k) => (
            <button key={k.nama} type="button" aria-pressed={k === kasus} onClick={() => setKasus(k)}>
              {k.nama}
            </button>
          ))}
        </div>
        <div className="peta">
          {(["d", "m"] as const).map((v) => (
            <svg key={v} className={`peta__${v}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {JALUR.map(([a, b]) => (
                <path
                  key={a + b}
                  className={aktif(a) && aktif(b) ? "on" : undefined}
                  d={`M${BAGIAN[a][v].join(" ")}L${BAGIAN[b][v].join(" ")}`}
                />
              ))}
            </svg>
          ))}
          <ul>
            {(Object.keys(BAGIAN) as Id[]).map((id) => {
              const { nama, isi, d, m } = BAGIAN[id];
              return (
                <li
                  key={id}
                  className={aktif(id) ? "on" : undefined}
                  style={{ "--dx": `${d[0]}%`, "--dy": `${d[1]}%`, "--mx": `${m[0]}%`, "--my": `${m[1]}%` } as CSSProperties}
                >
                  <b>{nama}</b>
                  <span>{aktif(id) ? isi : "Tidak perlu"}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="peta__isi" aria-live="polite">
          <h3>{kasus.judul}</h3>
          <p>{kasus.isi}</p>
        </div>
      </div>
    </section>
  );
}
