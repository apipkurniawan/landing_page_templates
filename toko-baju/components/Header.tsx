"use client";

import { useEffect, useRef, useState } from "react";
import { useSimpanan } from "@/lib/simpanan";
import { TOKO } from "@/lib/toko";
import Dialog from "./Dialog";
import Ikon from "./Ikon";
import { useToko, type Saring } from "./Toko";

const MENU: { teks: string; ke: string; saring?: Saring }[] = [
  { teks: "Look", ke: "#look" },
  { teks: "Baju", ke: "#produk", saring: "baju" },
  { teks: "Celana", ke: "#produk", saring: "celana" },
  { teks: "Tas", ke: "#produk", saring: "tas" },
  { teks: "Ukuran", ke: "#ukuran" },
];

export default function Header() {
  const { setSaring, bukaKeranjang } = useToko();
  const { keranjang, suka } = useSimpanan();
  const [turun, setTurun] = useState(false);
  const [menu, setMenu] = useState(false);
  const tanda = useRef<HTMLDivElement>(null);
  const jumlah = keranjang.reduce((n, b) => n + b.jumlah, 0);

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setTurun(!e.isIntersecting));
    o.observe(tanda.current!);
    return () => o.disconnect();
  }, []);

  const tautan = MENU.map((m) => (
    <a
      key={m.teks}
      href={m.ke}
      onClick={() => {
        if (m.saring) setSaring(m.saring);
        setMenu(false);
      }}
    >
      {m.teks}
    </a>
  ));

  return (
    <>
      <div ref={tanda} className="tanda-atas" />
      <header className="kepala" data-turun={turun || undefined}>
        <p className="pengumuman">Pesan lewat WhatsApp, bayar setelah stok dan ongkir jelas</p>
        <div className="kepala-baris">
          <nav className="kepala-menu" aria-label="Utama">
            {tautan}
          </nav>
          <button type="button" className="ikon-tombol hanya-hp" onClick={() => setMenu(true)} aria-label="Buka menu">
            <Ikon n="menu" />
          </button>
          <a className="logo" href="#atas">
            {TOKO.nama}
          </a>
          <div className="kepala-ikon">
            <a className="ikon-tombol" href="#produk" onClick={() => setSaring("suka")} aria-label={`Disukai, ${suka.length} barang`}>
              <Ikon n="hati" />
              {suka.length > 0 && <span className="lencana">{suka.length}</span>}
            </a>
            <button type="button" className="ikon-tombol" onClick={bukaKeranjang} aria-label={`Keranjang, ${jumlah} barang`}>
              <Ikon n="tas" />
              {jumlah > 0 && <span className="lencana">{jumlah}</span>}
            </button>
          </div>
        </div>
      </header>
      <Dialog buka={menu} tutup={() => setMenu(false)} kelas="laci laci-kiri" label="Menu">
        <h2>Menu</h2>
        <nav className="menu-hp" aria-label="Menu">
          {tautan}
        </nav>
      </Dialog>
    </>
  );
}
