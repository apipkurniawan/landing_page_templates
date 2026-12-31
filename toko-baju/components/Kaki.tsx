"use client";

import { useState } from "react";
import { tautanWa, TOKO } from "@/lib/toko";

export default function Kaki() {
  const [nama, setNama] = useState("");
  return (
    <footer className="kaki">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.open(tautanWa(`Halo ${TOKO.nama}, saya ${nama.trim()}. Tolong kabari kalau ada koleksi baru.`), "_blank", "noopener");
        }}
      >
        <h2>Kabari saya koleksi baru</h2>
        <p className="redup">Tulis nama Anda, lalu kirim pesannya lewat WhatsApp.</p>
        <div>
          <label htmlFor="nama">Nama</label>
          <input id="nama" name="nama" autoComplete="given-name" required maxLength={60} value={nama} onChange={(e) => setNama(e.target.value)} />
          <button type="submit">Buka WhatsApp</button>
        </div>
      </form>
      <div className="kaki-bawah">
        <a className="logo" href="#atas">
          {TOKO.nama}
        </a>
        <nav aria-label="Bawah">
          <a href="#look">Look</a>
          <a href="#produk">Produk</a>
          <a href="#ukuran">Panduan ukuran</a>
        </nav>
      </div>
    </footer>
  );
}
