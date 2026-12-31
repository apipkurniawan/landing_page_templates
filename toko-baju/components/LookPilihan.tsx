"use client";

import Image from "next/image";
import { isiLook, LOOK, totalLook } from "@/lib/produk";
import { rupiah } from "@/lib/toko";
import Rel from "./Rel";
import { useToko } from "./Toko";

export default function LookPilihan() {
  const { pilihLook } = useToko();
  return (
    <section className="sek" aria-labelledby="judul-pilihan">
      <Rel
        label="Set look"
        kelas="rel-look"
        kepala={
          <>
            <h2 id="judul-pilihan">Satu acara, satu set</h2>
            <p>Harga di bawah ini untuk semua barang dalam look. Barangnya tetap bisa dibeli satuan.</p>
          </>
        }
      >
        {LOOK.map((l, i) => (
          <li key={l.id} className="kartu-look">
            <div className="kartu-look-foto">
              <Image src={l.foto} alt={l.alt} sizes="(max-width: 719px) 60vw, 300px" />
            </div>
            <h3>{l.nama}</h3>
            <p className="redup">{l.kalimat}</p>
            <p className="angka">
              {isiLook(l).length} barang, {rupiah(totalLook(l))}
            </p>
            <a className="tombol-garis" href="#look" onClick={() => pilihLook(i, true)} aria-label={`Coba look ${l.nama}`}>
              Coba Look Ini
            </a>
          </li>
        ))}
      </Rel>
    </section>
  );
}
