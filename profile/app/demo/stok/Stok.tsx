"use client";

import { useState } from "react";
import { rupiah } from "@/lib/format";

const BARANG = [
  { kode: "BR-014", nama: "Beras 5 kg", rak: "A1", sisa: 128, batas: 40, harga: 72000 },
  { kode: "MY-002", nama: "Minyak goreng 1 L", rak: "A2", sisa: 18, batas: 36, harga: 19500 },
  { kode: "GL-007", nama: "Gula pasir 1 kg", rak: "A3", sisa: 84, batas: 30, harga: 17500 },
  { kode: "TP-021", nama: "Tepung terigu 1 kg", rak: "B1", sisa: 9, batas: 24, harga: 13000 },
  { kode: "KP-011", nama: "Kopi bubuk 200 g", rak: "B2", sisa: 56, batas: 20, harga: 24000 },
  { kode: "SB-005", nama: "Sabun cuci 800 g", rak: "C1", sisa: 14, batas: 20, harga: 16500 },
  { kode: "TL-009", nama: "Telur 1 rak", rak: "C2", sisa: 33, batas: 15, harga: 54000 },
];
const KELUAR = [
  { hari: "Senin", n: 42 },
  { hari: "Selasa", n: 58 },
  { hari: "Rabu", n: 37 },
  { hari: "Kamis", n: 64 },
  { hari: "Jumat", n: 88 },
  { hari: "Sabtu", n: 96 },
  { hari: "Minggu", n: 51 },
];
const PUNCAK = 100;

export function Stok() {
  const [cari, setCari] = useState("");
  const [menipis, setMenipis] = useState(false);
  const [dipesan, setDipesan] = useState<string[]>([]);

  const tipis = BARANG.filter((b) => b.sisa < b.batas);
  const nilai = BARANG.reduce((n, b) => n + b.sisa * b.harga, 0);
  const tampil = (menipis ? tipis : BARANG).filter((b) =>
    `${b.nama} ${b.kode}`.toLowerCase().includes(cari.trim().toLowerCase()),
  );

  return (
    <main className="stok">
      <nav aria-label="Menu aplikasi">
        <b className="s-logo">Gudang Contoh</b>
        <ul>
          <li aria-current="page">Stok</li>
          <li>Barang masuk</li>
          <li>Barang keluar</li>
          <li>Pemasok</li>
          <li>Laporan</li>
        </ul>
      </nav>
      <div className="s-isi">
        <h1>
          {tipis.length} barang <span>hampir habis</span>
        </h1>
        <div className="s-atas">
          <dl className="s-angka">
            <div>
              <dt>Nilai stok</dt>
              <dd>{rupiah(nilai)}</dd>
            </div>
            <div>
              <dt>Jenis barang</dt>
              <dd>{BARANG.length}</dd>
            </div>
            <div>
              <dt>Sudah dipesan ulang</dt>
              <dd>
                {dipesan.length} dari {tipis.length}
              </dd>
            </div>
          </dl>
          <figure className="s-grafik">
            <figcaption>Barang keluar minggu ini</figcaption>
            <ul>
              {KELUAR.map((k) => (
                <li key={k.hari} tabIndex={0} aria-label={`${k.hari}, ${k.n} barang`}>
                  <span className="s-tip">
                    {k.hari}, {k.n} barang
                  </span>
                  <span className="s-batang" style={{ height: `${(k.n / PUNCAK) * 100}%` }}>
                    {k.n === 96 && <b>{k.n}</b>}
                  </span>
                  <small>{k.hari.slice(0, 3)}</small>
                </li>
              ))}
            </ul>
          </figure>
        </div>
        <div className="s-saring">
          <label>
            <span className="sr">Cari barang</span>
            <input type="search" placeholder="Cari barang" value={cari} onChange={(e) => setCari(e.target.value)} />
          </label>
          <button type="button" aria-pressed={menipis} onClick={() => setMenipis(!menipis)}>
            Hampir habis
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Barang</th>
              <th>Rak</th>
              <th>Sisa</th>
              <th>
                <span className="sr">Tindakan</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {tampil.map((b) => {
              const kurang = b.sisa < b.batas;
              const sudah = dipesan.includes(b.kode);
              return (
                <tr key={b.kode}>
                  <td>
                    <b>{b.nama}</b>
                    <small>{b.kode}</small>
                  </td>
                  <td>{b.rak}</td>
                  <td className={kurang ? "s-kurang" : undefined}>
                    {kurang && (
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 1.500l7 12.500H1z" fill="currentColor" />
                        <path d="M8 6v4M8 12v.1" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" />
                      </svg>
                    )}
                    {b.sisa}
                    {kurang && <small> dari batas {b.batas}</small>}
                  </td>
                  <td>
                    {kurang ? (
                      <button type="button" disabled={sudah} onClick={() => setDipesan((d) => [...d, b.kode])}>
                        {sudah ? "Sudah dipesan" : "Pesan ulang"}
                      </button>
                    ) : (
                      <span className="s-cukup">Cukup</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {tampil.length === 0 && <p className="s-kosong">Tidak ada barang yang cocok. Hapus kata pencarian untuk melihat semua.</p>}
      </div>
    </main>
  );
}
