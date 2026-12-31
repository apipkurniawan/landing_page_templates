"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Jenis } from "@/lib/produk";
import Keranjang from "./Keranjang";
import LembarProduk from "./LembarProduk";

export type Saring = "semua" | Jenis | "suka";
export type UkuranPilihan = { baju?: string; celana?: string };
type Panel = null | { jenis: "keranjang" } | { jenis: "produk" };

type Nilai = {
  saring: Saring;
  setSaring: (s: Saring) => void;
  /** Ukuran yang dipilih ikut terbawa ke look dan produk lain. */
  ukuran: UkuranPilihan;
  setUkuran: (jenis: "baju" | "celana", u: string) => void;
  look: number;
  fokus: boolean;
  pilihLook: (i: number, fokus: boolean) => void;
  bukaKeranjang: () => void;
  bukaProduk: (id: string) => void;
};

const Konteks = createContext<Nilai | null>(null);
export const useToko = () => useContext(Konteks)!;

export default function Toko({ children }: { children: ReactNode }) {
  const [saring, setSaring] = useState<Saring>("semua");
  const [ukuran, setUkuranSemua] = useState<UkuranPilihan>({});
  const [{ look, fokus }, setLook] = useState({ look: 0, fokus: false });
  const [panel, setPanel] = useState<Panel>(null);
  // id terakhir disimpan supaya isi lembar tidak hilang saat animasi menutup
  const [produk, setProduk] = useState<string | null>(null);

  // panel yang sudah digantikan panel lain tidak boleh ikut menutup penggantinya
  const tutup = (jenis: "produk" | "keranjang") => setPanel((p) => (p?.jenis === jenis ? null : p));

  return (
    <Konteks
      value={{
        saring,
        setSaring,
        ukuran,
        setUkuran: (j, u) => setUkuranSemua((s) => ({ ...s, [j]: u })),
        look,
        fokus,
        pilihLook: (i, f) => setLook({ look: i, fokus: f }),
        bukaKeranjang: () => setPanel({ jenis: "keranjang" }),
        bukaProduk: (id) => {
          setProduk(id);
          setPanel({ jenis: "produk" });
        },
      }}
    >
      {children}
      <LembarProduk key={produk} id={produk} buka={panel?.jenis === "produk"} tutup={() => tutup("produk")} />
      <Keranjang buka={panel?.jenis === "keranjang"} tutup={() => tutup("keranjang")} />
    </Konteks>
  );
}
