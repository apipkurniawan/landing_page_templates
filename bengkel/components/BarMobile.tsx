"use client";

import { useEffect, useState } from "react";
import { TombolKecil } from "./Tombol";

/** Bar bawah di layar kecil: muncul setelah tombol di hero terlewati, hilang di bagian penutup. */
export function BarMobile() {
  const [lewatHero, setLewatHero] = useState(false);
  const [diPenutup, setDiPenutup] = useState(false);

  useEffect(() => {
    const hero = new IntersectionObserver(([e]) => setLewatHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    const penutup = new IntersectionObserver(([e]) => setDiPenutup(e.isIntersecting || e.boundingClientRect.top < 0));
    hero.observe(document.getElementById("ajak-hero")!);
    penutup.observe(document.getElementById("kontak")!);
    return () => {
      hero.disconnect();
      penutup.disconnect();
    };
  }, []);

  const tampil = lewatHero && !diPenutup;
  return (
    <div className={tampil ? "mbar on" : "mbar"} inert={!tampil}>
      <p>
        <b>Cek awal gratis</b>
        <small>Biaya disepakati dulu</small>
      </p>
      <TombolKecil lime>Booking servis</TombolKecil>
    </div>
  );
}
