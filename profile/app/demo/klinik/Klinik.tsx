"use client";

import { useState } from "react";

const DOKTER = [
  { id: "umum", poli: "Umum", nama: "dr. Rani", isi: "Demam, batuk, tekanan darah", rambut: "#2B2A33", baju: "#1F5EFF", panjang: true },
  { id: "gigi", poli: "Gigi", nama: "drg. Bimo", isi: "Tambal, cabut, bersihkan karang", rambut: "#5A3A28", baju: "#0C9BA8", panjang: false },
  { id: "anak", poli: "Anak", nama: "dr. Sekar", isi: "Imunisasi dan tumbuh kembang", rambut: "#7A4B2A", baju: "#F2704F", panjang: true },
];
const HARI = [
  { id: "sen", hari: "Sen", tgl: 12 },
  { id: "sel", hari: "Sel", tgl: 13 },
  { id: "rab", hari: "Rab", tgl: 14 },
  { id: "kam", hari: "Kam", tgl: 15 },
  { id: "jum", hari: "Jum", tgl: 16 },
];
const JAM = ["08.00", "08.30", "09.00", "09.30", "10.00", "13.00", "13.30", "14.00"];
const PENUH = ["08.00", "09.30", "13.30"];

function Wajah({ rambut, baju, panjang }: { rambut: string; baju: string; panjang: boolean }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#DCE8FF" />
      {panjang && <path d="M16 50V28q0-17 16-17t16 17v22q-16 6-32 0z" fill={rambut} />}
      <path d="M10 64q2-20 22-20t22 20z" fill={baju} />
      <path d="M27 44l5 8 5-8z" fill="#fff" />
      <circle cx="32" cy="29" r="13" fill="#EDBE97" />
      <path d="M18 30q-2-18 14-18t14 18q-4-9-14-9t-14 9z" fill={rambut} />
    </svg>
  );
}

export function Klinik() {
  const [dokter, setDokter] = useState(DOKTER[0]);
  const [hari, setHari] = useState(HARI[1]);
  const [jam, setJam] = useState("09.00");
  const [jadi, setJadi] = useState(false);

  if (jadi)
    return (
      <main className="klinik tiket-saja">
        <section className="tiket" role="status">
          <h1>Janji temu tercatat</h1>
          <p className="nomor">A-07</p>
          <dl>
            <dt>Dokter</dt>
            <dd>{dokter.nama}</dd>
            <dt>Hari</dt>
            <dd>
              {hari.hari}, {hari.tgl} Januari
            </dd>
            <dt>Jam</dt>
            <dd>{jam}</dd>
          </dl>
          <button className="kl-kedua" type="button" onClick={() => setJadi(false)}>
            Ubah jadwal
          </button>
        </section>
      </main>
    );

  return (
    <main className="klinik">
      <section className="kl-pilih">
        <h1>Mau periksa apa?</h1>
        <div className="kl-dokter" role="group" aria-label="Pilih dokter">
          {DOKTER.map((d) => (
            <button key={d.id} type="button" aria-pressed={d === dokter} onClick={() => setDokter(d)}>
              <Wajah rambut={d.rambut} baju={d.baju} panjang={d.panjang} />
              <span>
                <b>{d.poli}</b>
                <span>{d.nama}</span>
                <small>{d.isi}</small>
              </span>
            </button>
          ))}
        </div>
        <h2>Hari</h2>
        <div className="kl-hari" role="group" aria-label="Pilih hari">
          {HARI.map((h) => (
            <button key={h.id} type="button" aria-pressed={h === hari} onClick={() => setHari(h)}>
              <span>{h.hari}</span>
              <b>{h.tgl}</b>
            </button>
          ))}
        </div>
        <h2>Jam</h2>
        <div className="kl-jam" role="group" aria-label="Pilih jam">
          {JAM.map((j) => (
            <button key={j} type="button" disabled={PENUH.includes(j)} aria-pressed={j === jam} onClick={() => setJam(j)}>
              {j}
            </button>
          ))}
        </div>
      </section>
      <aside className="kl-ringkas">
        <p>
          <b>
            {dokter.nama}, poli {dokter.poli.toLowerCase()}
          </b>
          <span>
            {hari.hari}, {hari.tgl} Januari pukul {jam}
          </span>
        </p>
        <button type="button" onClick={() => setJadi(true)}>
          Buat janji temu
        </button>
      </aside>
    </main>
  );
}
