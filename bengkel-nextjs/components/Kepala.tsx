import type { ReactNode } from "react";

/** Judul bagian: bagian akhirnya disorot, dengan satu kalimat penjelas bila perlu. */
export function Kepala({ judul, sorot, children }: { judul: string; sorot: string; children?: ReactNode }) {
  return (
    <div className="kepala">
      <h2>
        {judul} <span className="hl">{sorot}</span>
      </h2>
      {children && <p>{children}</p>}
    </div>
  );
}
