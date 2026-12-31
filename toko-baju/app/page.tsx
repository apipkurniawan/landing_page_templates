import Image from "next/image";
import Header from "@/components/Header";
import Kaki from "@/components/Kaki";
import LookPilihan from "@/components/LookPilihan";
import Panggung from "@/components/Panggung";
import SemuaProduk from "@/components/SemuaProduk";
import Suasana from "@/components/Suasana";
import Toko from "@/components/Toko";
import Ukuran from "@/components/Ukuran";
import { TOKO, tautanWa } from "@/lib/toko";
import hero from "@/public/foto/hero.jpg";

export default function Beranda() {
  return (
    <Toko>
      <a className="lompat" href="#isi">
        Langsung ke isi
      </a>
      <div id="atas" />
      <Header />
      <main id="isi">
        <section className="hero">
          <Image
            src={hero}
            alt="Perempuan bersweter cokelat muda dan jeans berdiri di samping laki-laki bersweter krem dan celana hitam, di depan papan oranye bata"
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            preload
          />
          <div className="hero-teks">
            <h1>Baju, celana, dan tas yang sudah serasi.</h1>
            <p>
              <a href="#look">Coba look</a>
              <a href="#produk">Lihat satuan</a>
            </p>
          </div>
        </section>
        <Panggung />
        <LookPilihan />
        <SemuaProduk />
        <Suasana />
        <Ukuran />
        <section className="sek bantuan" aria-labelledby="judul-bantuan">
          <h2 id="judul-bantuan">Masih bingung pilih ukuran?</h2>
          <p>Kirim tinggi dan berat badan Anda, kami bantu carikan ukurannya.</p>
          <a className="tautan-besar" href={tautanWa(`Halo ${TOKO.nama}, saya bingung pilih ukuran. Tinggi saya ... cm, berat ... kg.`)} target="_blank" rel="noreferrer">
            Tanya lewat WhatsApp
          </a>
        </section>
      </main>
      <Kaki />
    </Toko>
  );
}
