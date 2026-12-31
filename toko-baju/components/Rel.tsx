"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Ikon from "./Ikon";

/** Deretan kartu yang bisa digeser, dengan tombol panah di desktop. `kunci` mengembalikan rel ke awal. */
export default function Rel({ kepala, kelas = "", label, kunci, children }: { kepala: ReactNode; kelas?: string; label: string; kunci?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [ujung, setUjung] = useState({ kiri: true, kanan: false });

  useEffect(() => {
    const el = ref.current!;
    const cek = () => setUjung({ kiri: el.scrollLeft < 4, kanan: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    el.scrollLeft = 0;
    cek();
    el.addEventListener("scroll", cek, { passive: true });
    const o = new ResizeObserver(cek);
    o.observe(el);
    return () => {
      el.removeEventListener("scroll", cek);
      o.disconnect();
    };
  }, [kunci]);

  const geser = (d: number) => ref.current!.scrollBy({ left: d * ref.current!.clientWidth * 0.8 });

  return (
    <>
      <div className="rel-kepala">
        <div>{kepala}</div>
        <div className="rel-panah" hidden={ujung.kiri && ujung.kanan}>
          <button type="button" className="bulat" disabled={ujung.kiri} onClick={() => geser(-1)} aria-label={`${label} sebelumnya`}>
            <Ikon n="kiri" u={20} />
          </button>
          <button type="button" className="bulat" disabled={ujung.kanan} onClick={() => geser(1)} aria-label={`${label} berikutnya`}>
            <Ikon n="kanan" u={20} />
          </button>
        </div>
      </div>
      <ul ref={ref} className={`rel ${kelas}`} aria-label={label}>
        {children}
      </ul>
    </>
  );
}
