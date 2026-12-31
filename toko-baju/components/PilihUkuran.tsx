"use client";

import { useEffect, useRef } from "react";
import { UKURAN } from "@/lib/produk";
import { useToko } from "./Toko";

/** `peringatan` naik setiap kali tombol beli ditekan tanpa ukuran, sehingga goyangannya terulang. */
export default function PilihUkuran({ jenis, peringatan }: { jenis: "baju" | "celana"; peringatan: number }) {
  const { ukuran, setUkuran } = useToko();
  const dipilih = ukuran[jenis];
  const kurang = peringatan > 0 && !dipilih;
  const ref = useRef<HTMLFieldSetElement>(null);
  // di layar pendek pilihannya bisa berada di luar panel yang sedang digulir
  useEffect(() => {
    if (kurang) ref.current!.scrollIntoView({ block: "nearest" });
  }, [kurang, peringatan]);
  return (
    <fieldset ref={ref} className="ukuran" data-kurang={kurang || undefined}>
      <legend>
        Ukuran {jenis} <span role="status">{kurang ? "Pilih ukuran dulu" : ""}</span>
      </legend>
      <div key={kurang ? peringatan : 0} className="ukuran-baris">
        {UKURAN.map((u) => (
          <button key={u} type="button" aria-pressed={dipilih === u} onClick={() => setUkuran(jenis, u)}>
            {u}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
