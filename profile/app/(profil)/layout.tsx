import type { Metadata, Viewport } from "next";
import { KELAS_FONT } from "@/lib/font";
import { PROFIL } from "@/lib/profil";
import "./profil.css";

export const metadata: Metadata = {
  title: `${PROFIL.nama} | Jasa pembuatan website dan konsultan IT`,
  description:
    "Apip Kurniawan, software developer. Merancang tampilan, menyusun arsitektur sistem, dan membangun website atau aplikasi untuk usaha Anda. Coba template aplikasinya langsung.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function ProfilLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={KELAS_FONT}>
      <body>{children}</body>
    </html>
  );
}
