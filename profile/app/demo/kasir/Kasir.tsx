"use client";

import { useState } from "react";
import { rupiah } from "@/lib/format";
import { GambarMenu, type Bentuk } from "./GambarMenu";

type Menu = { id: string; nama: string; harga: number; jenis: "Minuman" | "Makanan" | "Camilan"; bentuk: Bentuk; warna: string };

const MENU: Menu[] = [
  { id: "aren", nama: "Kopi susu aren", harga: 18000, jenis: "Minuman", bentuk: "gelas", warna: "#A5673F" },
  { id: "nasgor", nama: "Nasi goreng", harga: 25000, jenis: "Makanan", bentuk: "piring", warna: "#D98A2B" },
  { id: "matcha", nama: "Matcha latte", harga: 22000, jenis: "Minuman", bentuk: "gelas", warna: "#8DB255" },
  { id: "pisang", nama: "Pisang goreng", harga: 13000, jenis: "Camilan", bentuk: "potong", warna: "#E9B44C" },
  { id: "americano", nama: "Americano", harga: 16000, jenis: "Minuman", bentuk: "cangkir", warna: "#4A2C20" },
  { id: "mi", nama: "Mi goreng", harga: 20000, jenis: "Makanan", bentuk: "piring", warna: "#C4622D" },
  { id: "jeruk", nama: "Es jeruk", harga: 12000, jenis: "Minuman", bentuk: "gelas", warna: "#F2A027" },
  { id: "roti", nama: "Roti bakar", harga: 17000, jenis: "Camilan", bentuk: "potong", warna: "#B87333" },
  { id: "teh", nama: "Teh tarik", harga: 14000, jenis: "Minuman", bentuk: "cangkir", warna: "#C98A55" },
];
const JENIS = ["Semua", "Minuman", "Makanan", "Camilan"] as const;
const BAYAR = ["Tunai", "QRIS"] as const;

export function Kasir() {
  const [jenis, setJenis] = useState<(typeof JENIS)[number]>("Semua");
  const [cari, setCari] = useState("");
  const [isi, setIsi] = useState<Record<string, number>>({ aren: 2, nasgor: 1, pisang: 1 });
  const [bayar, setBayar] = useState<(typeof BAYAR)[number]>("QRIS");
  const [buka, setBuka] = useState(false);
  const [selesai, setSelesai] = useState<number | null>(null);

  const tampil = MENU.filter(
    (m) => (jenis === "Semua" || m.jenis === jenis) && m.nama.toLowerCase().includes(cari.trim().toLowerCase()),
  );
  const pesanan = MENU.filter((m) => isi[m.id]);
  const jumlah = pesanan.reduce((n, m) => n + isi[m.id], 0);
  const total = pesanan.reduce((n, m) => n + isi[m.id] * m.harga, 0);

  const ubah = (id: string, d: number) => {
    setSelesai(null);
    setIsi((s) => ({ ...s, [id]: Math.max(0, (s[id] ?? 0) + d) }));
  };

  return (
    <main className={buka ? "kasir buka" : "kasir"}>
      <section className="k-menu">
        <header>
          <h1>Kedai Contoh</h1>
          <label className="k-cari">
            <span className="sr">Cari menu</span>
            <input type="search" placeholder="Cari menu" value={cari} onChange={(e) => setCari(e.target.value)} />
          </label>
        </header>
        <div className="k-jenis" role="group" aria-label="Jenis menu">
          {JENIS.map((j) => (
            <button key={j} type="button" aria-pressed={j === jenis} onClick={() => setJenis(j)}>
              {j}
            </button>
          ))}
        </div>
        <ul className="k-daftar">
          {tampil.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => ubah(m.id, 1)} aria-label={`Tambah ${m.nama}, ${rupiah(m.harga)}`}>
                <span className="k-gambar">
                  <GambarMenu bentuk={m.bentuk} warna={m.warna} />
                </span>
                <b>{m.nama}</b>
                <span>{rupiah(m.harga)}</span>
                {isi[m.id] ? <em>{isi[m.id]}</em> : null}
              </button>
            </li>
          ))}
        </ul>
        {tampil.length === 0 && <p className="k-kosong">Tidak ada menu dengan nama itu. Coba kata lain.</p>}
      </section>

      <aside className="k-pesan" aria-label="Pesanan">
        <header>
          <h2>Meja 4</h2>
          <button className="k-tutup" type="button" onClick={() => setBuka(false)}>
            Tutup
          </button>
        </header>
        {selesai !== null ? (
          <div className="k-selesai" role="status">
            <b>Lunas</b>
            <p>
              {rupiah(selesai)} diterima lewat {bayar}.
            </p>
            <button type="button" onClick={() => setSelesai(null)}>
              Pesanan baru
            </button>
          </div>
        ) : (
          <>
            {pesanan.length === 0 && <p className="k-kosong">Belum ada pesanan. Ketuk menu untuk menambahkan.</p>}
            <ul className="k-isi">
              {pesanan.map((m) => (
                <li key={m.id}>
                  <div>
                    <b>{m.nama}</b>
                    <span>{rupiah(m.harga * isi[m.id])}</span>
                  </div>
                  <div className="k-jumlah">
                    <button type="button" onClick={() => ubah(m.id, -1)} aria-label={`Kurangi ${m.nama}`}>
                      −
                    </button>
                    <span>{isi[m.id]}</span>
                    <button type="button" onClick={() => ubah(m.id, 1)} aria-label={`Tambah ${m.nama} lagi`}>
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <footer>
              <div className="k-bayar" role="group" aria-label="Cara bayar">
                {BAYAR.map((b) => (
                  <button key={b} type="button" aria-pressed={b === bayar} onClick={() => setBayar(b)}>
                    {b}
                  </button>
                ))}
              </div>
              <p className="k-total">
                <span>Total</span>
                <b>{rupiah(total)}</b>
              </p>
              <button
                className="k-utama"
                type="button"
                disabled={!total}
                onClick={() => {
                  setSelesai(total);
                  setIsi({});
                }}
              >
                Terima pembayaran
              </button>
            </footer>
          </>
        )}
      </aside>

      <button className="k-bar" type="button" onClick={() => setBuka(true)}>
        <span>{jumlah} pesanan</span>
        <b>{rupiah(total)}</b>
      </button>
    </main>
  );
}
