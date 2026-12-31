import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, JetBrains_Mono } from "next/font/google";
import { SpriteIkon } from "@/components/Ikon";
import { BENGKEL } from "@/lib/bengkel";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: `${BENGKEL.nama} | Bengkel motor dengan biaya jelas sejak awal`,
  description:
    "Bengkel motor untuk matic, bebek, dan sport. Motor dicek dulu, biayanya Anda setujui, baru dikerjakan. Hitung perkiraan biaya servis dan booking lewat WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#071C16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body>
        <SpriteIkon />
        {children}
      </body>
    </html>
  );
}
