"use client";

import { useEffect, useState } from "react";
import { Tombol } from "./Tombol";

/** Bar bawah di layar kecil: muncul setelah tombol di hero terlewati, hilang di bagian kontak. */
export function BarMobile() {
  const [lewatHero, setLewatHero] = useState(false);
  const [diKontak, setDiKontak] = useState(false);

  useEffect(() => {
    const hero = new IntersectionObserver(([e]) => setLewatHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    const kontak = new IntersectionObserver(([e]) => setDiKontak(e.isIntersecting || e.boundingClientRect.top < 0));
    hero.observe(document.getElementById("ajak-hero")!);
    kontak.observe(document.getElementById("kontak")!);
    return () => {
      hero.disconnect();
      kontak.disconnect();
    };
  }, []);

  const tampil = lewatHero && !diKontak;
  return (
    <div className={tampil ? "mbar on" : "mbar"} inert={!tampil}>
      <p>Punya ide website?</p>
      <Tombol jenis="kecil lime">Ngobrol dulu</Tombol>
    </div>
  );
}
