import type { Metadata } from "next";
import { KELAS_FONT } from "@/lib/font";
import "./(profil)/profil.css";

export const metadata: Metadata = { title: "Halaman tidak ditemukan | Apip Kurniawan" };

export default function TidakDitemukan() {
  return (
    <html lang="id" className={KELAS_FONT}>
      <body>
        <main className="sec wrap kepala">
          <h1>Halaman ini tidak ada</h1>
          <p>Mungkin alamatnya salah ketik atau halamannya sudah dipindah.</p>
          <p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- halaman ini di luar kedua root layout */}
            <a className="kecil" href="/">
              Kembali ke beranda
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
