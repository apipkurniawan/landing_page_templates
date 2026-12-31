"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Ikon from "./Ikon";

type Props = { buka: boolean; tutup: () => void; kelas: string; label: string; children: ReactNode };

/** Panel di atas halaman. Fokus, tombol Esc, dan latar belakang diurus <dialog> bawaan browser. */
export default function Dialog({ buka, tutup, kelas, label, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (buka && !d.open) d.showModal();
    if (!buka && d.open) d.close();
  }, [buka]);

  return (
    <dialog ref={ref} className={`dialog ${kelas}`} aria-label={label} onClose={tutup} onClick={(e) => e.target === e.currentTarget && tutup()}>
      <div className="dialog-isi">
        <button type="button" className="bulat dialog-tutup" onClick={tutup} aria-label="Tutup">
          <Ikon n="tutup" u={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
