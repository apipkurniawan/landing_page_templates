"use client";

import { useState, type CSSProperties } from "react";
import desktop from "@/public/mockup/kasir-desktop.jpg";
import desktopCoret from "@/public/mockup/kasir-desktop-coretan.jpg";
import ponsel from "@/public/mockup/kasir-ponsel.jpg";
import ponselCoret from "@/public/mockup/kasir-ponsel-coretan.jpg";
import { Jendela, Ponsel } from "./Bingkai";
import { Ikon } from "./Ikon";

const LEBAR = "(max-width: 700px) 130vw, 760px";
const KECIL = "(max-width: 700px) 45vw, 230px";
const AWAL = 46;

/** Aplikasi yang sama dalam bentuk coretan dan jadi, dibandingkan dengan digeser. */
export function Panggung() {
  const [x, setX] = useState<number | null>(null);
  return (
    <div
      className={x === null ? "panggung sapu" : "panggung"}
      style={x === null ? undefined : ({ "--x": `${x}%` } as CSSProperties)}
    >
      <div className="lapis kertas">
        <Jendela src={desktopCoret} alt="Coretan rancangan aplikasi kasir di layar desktop" sizes={LEBAR} coret utama />
        <Ponsel src={ponselCoret} alt="Coretan rancangan aplikasi kasir di ponsel" sizes={KECIL} alas="#FFFEF9" coret utama />
      </div>
      <div className="lapis jadi">
        <Jendela src={desktop} alt="Aplikasi kasir yang sudah jadi di layar desktop" sizes={LEBAR} utama />
        <Ponsel src={ponsel} alt="Aplikasi kasir yang sudah jadi di ponsel" sizes={KECIL} alas="#FFF6EF" utama />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={x ?? AWAL}
        aria-label="Geser untuk membandingkan coretan dan hasil jadi"
        onPointerDown={() => setX((v) => v ?? AWAL)}
        onChange={(e) => setX(Number(e.target.value))}
      />
      <span className="gagang">
        <Ikon nama="geser" />
      </span>
    </div>
  );
}
