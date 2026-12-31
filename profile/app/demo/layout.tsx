import type { Metadata } from "next";
import { KELAS_FONT } from "@/lib/font";
import "./demo.css";

export const metadata: Metadata = {
  title: { template: "%s | Template oleh Apip Kurniawan", default: "Template oleh Apip Kurniawan" },
  robots: { index: false },
};

export default function DemoLayout({ children }: LayoutProps<"/demo">) {
  return (
    <html lang="id" className={KELAS_FONT}>
      <body>
        <p className="pita">
          {/* root layout berbeda, jadi memang memuat ulang halaman */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#template">Kembali</a>
          <span>Template contoh, datanya bukan data asli</span>
        </p>
        {children}
      </body>
    </html>
  );
}
