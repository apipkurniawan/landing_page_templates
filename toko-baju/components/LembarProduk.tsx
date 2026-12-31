"use client";

import Image from "next/image";
import { useState } from "react";
import { cariProduk, NAMA_JENIS, SATU_UKURAN } from "@/lib/produk";
import { tambah } from "@/lib/simpanan";
import { rupiah } from "@/lib/toko";
import Dialog from "./Dialog";
import Ikon from "./Ikon";
import PilihUkuran from "./PilihUkuran";
import { useToko } from "./Toko";
import { useBaru } from "./useBaru";

export default function LembarProduk({ id, buka, tutup }: { id: string | null; buka: boolean; tutup: () => void }) {
  const { ukuran, bukaKeranjang } = useToko();
  const [peringatan, setPeringatan] = useState(0);
  const [sudah, setSudah] = useState(false);
  const [baru, tandai] = useBaru();
  if (!id) return null;
  const p = cariProduk(id);

  const beli = () => {
    const u = p.jenis === "tas" ? SATU_UKURAN : ukuran[p.jenis];
    if (!u) return setPeringatan((n) => n + 1);
    tambah([{ id, ukuran: u }]);
    setSudah(true);
    tandai();
  };

  return (
    <Dialog buka={buka} tutup={tutup} kelas="lembar" label={p.nama}>
      <div className="lembar-foto">
        <Image src={p.foto} alt={`${p.nama}, ${p.warna.toLowerCase()}`} sizes="(max-width: 719px) 60vw, 400px" />
      </div>
      <div className="lembar-teks">
        <h2>{p.nama}</h2>
        <p className="redup">
          {NAMA_JENIS[p.jenis]}, {p.warna.toLowerCase()}
        </p>
        <p className="harga">{rupiah(p.harga)}</p>
        <p>{p.isi}</p>
        {p.jenis === "tas" ? (
          <p className="redup">{SATU_UKURAN}</p>
        ) : (
          <>
            <PilihUkuran jenis={p.jenis} peringatan={peringatan} />
            <a className="tautan-kecil" href="#ukuran" onClick={tutup}>
              Lihat panduan ukuran
            </a>
          </>
        )}
        <button type="button" className="tombol" data-baru={baru || undefined} onClick={beli}>
          {baru && <Ikon n="centang" u={18} />}
          <span aria-live="polite">{baru ? "Sudah masuk keranjang" : "Tambah ke Keranjang"}</span>
        </button>
        {sudah && (
          <button type="button" className="tautan-kecil" onClick={bukaKeranjang}>
            Lihat keranjang
          </button>
        )}
      </div>
    </Dialog>
  );
}
