"use client";

import Image from "next/image";
import { NAMA_JENIS, PRODUK } from "@/lib/produk";
import { gantiSuka, useSimpanan } from "@/lib/simpanan";
import { rupiah } from "@/lib/toko";
import Ikon from "./Ikon";
import Rel from "./Rel";
import { useToko, type Saring } from "./Toko";

const PILIHAN: { nilai: Saring; teks: string }[] = [
  { nilai: "semua", teks: "Semua" },
  { nilai: "baju", teks: "Baju" },
  { nilai: "celana", teks: "Celana" },
  { nilai: "tas", teks: "Tas" },
  { nilai: "suka", teks: "Disukai" },
];

export default function SemuaProduk() {
  const { saring, setSaring, bukaProduk } = useToko();
  const { suka } = useSimpanan();
  const daftar = PRODUK.filter((p) => saring === "semua" || (saring === "suka" ? suka.includes(p.id) : p.jenis === saring));

  return (
    <section className="sek" id="produk" aria-labelledby="judul-produk">
      <Rel
        label="Produk"
        kelas="rel-produk"
        kunci={saring}
        kepala={
          <>
            <h2 id="judul-produk">Baju, celana, dan tas satuan</h2>
            <div className="saring" role="group" aria-label="Saring produk">
              {PILIHAN.map((f) => (
                <button key={f.nilai} type="button" aria-pressed={saring === f.nilai} onClick={() => setSaring(f.nilai)}>
                  {f.teks}
                </button>
              ))}
            </div>
          </>
        }
      >
        {daftar.length === 0 && (
          <li className="rel-kosong">
            <p>Belum ada yang disukai. Tekan ikon hati di foto produk untuk menyimpannya di sini.</p>
            <button type="button" className="tombol-garis" onClick={() => setSaring("semua")}>
              Lihat semua produk
            </button>
          </li>
        )}
        {daftar.map((p) => {
          const disukai = suka.includes(p.id);
          return (
            <li key={p.id} className="kartu">
              <button type="button" className="kartu-buka" onClick={() => bukaProduk(p.id)}>
                <span className="kartu-foto">
                  <Image src={p.foto} alt="" sizes="(max-width: 719px) 44vw, (max-width: 1100px) 25vw, 280px" />
                </span>
                <strong>{p.nama}</strong>
                <span className="redup">
                  {NAMA_JENIS[p.jenis]}, {p.warna.toLowerCase()}
                </span>
                <span className="angka">{rupiah(p.harga)}</span>
              </button>
              <button type="button" className="suka" aria-pressed={disukai} aria-label={`Sukai ${p.nama}`} onClick={() => gantiSuka(p.id)}>
                <Ikon n="hati" u={20} isi={disukai} />
              </button>
            </li>
          );
        })}
      </Rel>
    </section>
  );
}
