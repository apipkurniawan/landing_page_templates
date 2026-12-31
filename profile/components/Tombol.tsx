import type { ReactNode } from "react";
import { SAPA, tautanWa } from "@/lib/profil";
import { Ikon } from "./Ikon";

type Props = { children: ReactNode; href?: string; jenis?: "cta" | "kecil" | "kecil lime" };

/** Tombol dengan kotak panah. Tanpa href, membuka WhatsApp dengan pesan sapaan. */
export function Tombol({ children, href = tautanWa(SAPA), jenis = "cta" }: Props) {
  const luar = href.startsWith("http");
  return (
    <a className={jenis} href={href} {...(luar && { target: "_blank", rel: "noopener" })}>
      <span>{children}</span>
      <i>
        <Ikon nama="panah" />
      </i>
    </a>
  );
}
