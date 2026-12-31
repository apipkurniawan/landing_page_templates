import { Arsitektur } from "@/components/Arsitektur";
import { BarMobile } from "@/components/BarMobile";
import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Langkah } from "@/components/Langkah";
import { Layanan } from "@/components/Layanan";
import { Nav } from "@/components/Nav";
import { Surat } from "@/components/Surat";
import { TanyaJawab } from "@/components/TanyaJawab";
import { Template } from "@/components/Template";
import { UiUx } from "@/components/UiUx";

export default function Beranda() {
  return (
    <>
      <a className="lompat" href="#isi">
        Langsung ke isi
      </a>
      <Nav />
      <main id="isi">
        <Hero />
        <Surat />
        <Template />
        <Layanan />
        <UiUx />
        <Arsitektur />
        <Langkah />
        <TanyaJawab />
        <Kontak />
      </main>
      <BarMobile />
    </>
  );
}
