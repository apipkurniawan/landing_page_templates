import Image, { type StaticImageData } from "next/image";
import type { IdLayanan } from "@/lib/bengkel";
import ban from "@/public/layanan/ban.jpg";
import cvt from "@/public/layanan/cvt.jpg";
import oli from "@/public/layanan/oli.jpg";
import rantai from "@/public/layanan/rantai.jpg";
import rem from "@/public/layanan/rem.jpg";
import tuneup from "@/public/layanan/tuneup.jpg";

// Foto dari Unsplash (bebas dipakai komersial, https://unsplash.com/license), rasio 8:5.
// Untuk mengganti dengan foto bengkel sendiri, timpa filenya di public/layanan.
const FOTO: Record<IdLayanan, { src: StaticImageData; alt: string }> = {
  oli: { src: oli, alt: "Oli dituang dari botol ke mesin motor" }, // setengah limasore, @ahmadfarisandy
  cvt: { src: cvt, alt: "Rumah CVT motor matic dibuka, terlihat puli dan v-belt" }, // Mufid Majnun, @mufidpwt
  rem: { src: rem, alt: "Piringan dan kaliper rem depan motor" }, // Ronnzy Moto, @ronnzymoto
  rantai: { src: rantai, alt: "Tangan mekanik mengecek kendur rantai motor" }, // hendra kurniawan, @heyndraa13
  ban: { src: ban, alt: "Ban motor dilepas dari peleknya" }, // Irfan Erika, @irfanerika
  tuneup: { src: tuneup, alt: "Mekanik memegang karburator yang sedang dibersihkan" }, // herdika danarko, @herdika
};

export function FotoLayanan({ id }: { id: IdLayanan }) {
  return (
    <Image
      className="sampul"
      {...FOTO[id]}
      alt={FOTO[id].alt}
      placeholder="blur"
      sizes="(max-width: 900px) 50vw, 340px"
    />
  );
}
