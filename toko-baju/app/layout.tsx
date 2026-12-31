import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { TOKO } from "@/lib/toko";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", weight: "400", adjustFontFallback: false });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", adjustFontFallback: false });

export const metadata: Metadata = {
  title: `${TOKO.nama} | Baju, celana, dan tas yang sudah serasi`,
  description: "Pilih satu look lengkap atau beli satuannya. Baju, celana, dan tas untuk pria dan wanita, pesan lewat WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#202020" };

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
