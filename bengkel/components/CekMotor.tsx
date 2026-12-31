"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

// x dan y: letak titik di atas gambar motor
const TITIK = [
  {
    id: "oli",
    label: "Oli mesin",
    x: "48.9%",
    y: "71.9%",
    isi: "Volume dan warnanya dilihat. Kalau hitam pekat atau berbau hangus, kami tunjukkan dulu ke Anda.",
  },
  {
    id: "busi",
    label: "Busi",
    x: "48.4%",
    y: "51.7%",
    isi: "Dilepas dan dilihat warna ujungnya. Dari situ ketahuan apakah pembakarannya terlalu boros atau terlalu kering.",
  },
  {
    id: "rantai",
    label: "Rantai",
    x: "32.5%",
    y: "66.4%",
    isi: "Kendurnya diukur di tengah bentangan. Terlalu kencang sama buruknya dengan terlalu kendur.",
  },
  {
    id: "ban",
    label: "Ban",
    x: "22.2%",
    y: "58%",
    isi: "Kedalaman alur dan tekanan angin dicek, termasuk retak halus di dinding ban.",
  },
  {
    id: "rem",
    label: "Rem",
    x: "77.1%",
    y: "77.5%",
    isi: "Tebal kampas dan piringan diukur dengan jangka sorong, bukan dikira-kira.",
  },
  {
    id: "lampu",
    label: "Lampu",
    x: "72%",
    y: "38.7%",
    isi: "Lampu utama, sein, rem, dan tegangan aki dicek dengan mesin mati dan menyala.",
  },
];

/** children: gambar motornya. Bagian yang dipilih dianimasikan lewat [data-part] di globals.css. */
export function CekMotor({ children }: { children: ReactNode }) {
  const [aktif, setAktif] = useState(TITIK[0]);
  return (
    <div className="bay" data-part={aktif.id}>
      <div className="bay__in">
        {/* <p className="petunjuk">Pilih satu titik untuk melihat apa yang kami cek</p> */}
        <div className="motor-kotak">
          {children}
          {TITIK.map((t, i) => (
            <button
              key={t.id}
              className="titik"
              type="button"
              style={{ "--x": t.x, "--y": t.y, "--i": i } as CSSProperties}
              aria-pressed={t === aktif}
              onClick={() => setAktif(t)}
            >
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="baca" aria-live="polite">
        <b>{aktif.label}</b>
        <p>{aktif.isi}</p>
      </div>
    </div>
  );
}
