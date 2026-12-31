import type { ReactNode } from "react";
import { TAUTAN_BOOKING } from "@/lib/format";
import { Ikon } from "./Ikon";

type Props = { children: ReactNode; href?: string };

/** Tombol utama. Tanpa href, membuka WhatsApp dengan pesan booking. */
export function TombolUtama({ children, href = TAUTAN_BOOKING }: Props) {
  return (
    <a className="cta" href={href} target="_blank" rel="noopener">
      <span>{children}</span>
      <i>
        <Ikon nama="panah" />
      </i>
    </a>
  );
}

export function TombolKecil({ children, href = TAUTAN_BOOKING, lime }: Props & { lime?: boolean }) {
  return (
    <a className={lime ? "btn-s lime" : "btn-s"} href={href} target="_blank" rel="noopener">
      {children}
      <i>
        <Ikon nama="panah" />
      </i>
    </a>
  );
}
