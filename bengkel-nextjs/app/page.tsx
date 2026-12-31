import { BarMobile } from "@/components/BarMobile";
import { Bukti } from "@/components/Bukti";
import { CaraKerja } from "@/components/CaraKerja";
import { Hero } from "@/components/Hero";
import { HitungBiaya } from "@/components/HitungBiaya";
import { Kontak } from "@/components/Kontak";
import { Layanan } from "@/components/Layanan";
import { Merek } from "@/components/Merek";
import { Nav } from "@/components/Nav";
import { TanyaJawab } from "@/components/TanyaJawab";
import { Tentang } from "@/components/Tentang";
import { Ticker } from "@/components/Ticker";
import { Tim } from "@/components/Tim";

export default function Beranda() {
  return (
    <>
      <a className="lompat" href="#isi">
        Langsung ke isi
      </a>
      <Ticker />
      <Nav />
      <main id="isi">
        <Hero />
        <Merek />
        <Tentang />
        <Layanan />
        <CaraKerja />
        <HitungBiaya />
        <Bukti />
        <Tim />
        <TanyaJawab />
        <Kontak />
      </main>
      <BarMobile />
    </>
  );
}
