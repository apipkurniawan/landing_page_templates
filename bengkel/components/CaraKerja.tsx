import { Kepala } from "./Kepala";

// Gerak tiap ikon (class gerak-*) diatur di globals.css, bergiliran mengikuti urutan langkah.
const LANGKAH = [
  {
    judul: "Dicek",
    isi: "12 titik diperiksa di depan Anda.",
    ikon: (
      <svg className="gerak-cek" viewBox="0 0 24 24">
        <circle cx="10.500" cy="10.500" r="6" />
        <path d="M15 15l5 5" />
      </svg>
    ),
  },
  {
    judul: "Disepakati",
    isi: "Biaya dan waktu tertulis di nota.",
    ikon: (
      <svg className="gerak-nota" viewBox="0 0 24 24">
        <path d="M6 3.500h12v17l-3-2-3 2-3-2-3 2z" />
        <path className="tulis" pathLength={1} d="M9.500 8.500h5" />
        <path className="tulis" pathLength={1} d="M9.500 12.500h5" />
      </svg>
    ),
  },
  {
    judul: "Dikerjakan",
    isi: "Boleh ditunggu dan dilihat.",
    ikon: (
      <svg className="gerak-putar" viewBox="0 0 24 24">
        <path d="M14.500 6.200a4.300 4.300 0 0 1 5.200-2.300l-2.600 2.600 1.200 2.400 2.500.400 0 0a4.300 4.300 0 0 1-5.900 3.700L8 20a2.300 2.300 0 0 1-3.600-3l7.300-6.500a4.300 4.300 0 0 1 2.800-4.300z" />
      </svg>
    ),
  },
  {
    judul: "Dibawa pulang",
    isi: "Dites jalan, part lama dikembalikan.",
    ikon: (
      <svg className="gerak-kunci" viewBox="0 0 24 24">
        <circle cx="8" cy="8" r="4.500" />
        <path d="M11.300 11.300L20 20M16.500 16.500l2.500-2.500" />
      </svg>
    ),
  },
];

export function CaraKerja() {
  return (
    <section className="sec pola" id="cara">
      <div className="wrap">
        <Kepala judul="Kunci motor diserahkan," sorot="lalu begini urutannya">
          Tidak ada langkah berikutnya sebelum Anda bilang lanjut.
        </Kepala>
        <ol className="langkah">
          {LANGKAH.map((l, i) => (
            <li key={l.judul} className={i === LANGKAH.length - 1 ? "puncak" : undefined}>
              <i>{l.ikon}</i>
              <div>
                <h3>{l.judul}</h3>
                <p>{l.isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
