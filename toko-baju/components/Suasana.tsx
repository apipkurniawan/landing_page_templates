import Image from "next/image";
import jalan from "@/public/foto/suasana-1.jpg";
import atap from "@/public/foto/suasana-2.jpg";
import pulang from "@/public/foto/suasana-3.jpg";
import Rel from "./Rel";

const FOTO = [
  { src: jalan, nama: "Jalan kaki di kota tua", alt: "Perempuan bersweter putih dan celana hitam membetulkan sepatunya di trotoar, dengan tas cokelat di bahu" },
  { src: atap, nama: "Sore di atap parkiran", alt: "Laki-laki berkaus krem berjalan di atap gedung parkir sambil membawa tas hitam kecil" },
  { src: pulang, nama: "Pulang kerja", alt: "Laki-laki berkaus biru muda dan celana cokelat berjalan melewati rolling door sambil membawa tas kanvas" },
];

export default function Suasana() {
  return (
    <section className="sek" aria-labelledby="judul-suasana">
      <Rel
        label="Foto suasana"
        kelas="rel-suasana"
        kepala={
          <>
            <h2 id="judul-suasana">Dipakai di luar rumah</h2>
            <p>Inspirasi padu padan. Barang di foto ini tidak semuanya ada di toko.</p>
          </>
        }
      >
        {FOTO.map((f) => (
          <li key={f.nama} className="kartu-suasana">
            <div>
              <Image src={f.src} alt={f.alt} sizes="(max-width: 719px) 78vw, 450px" />
            </div>
            <h3>{f.nama}</h3>
          </li>
        ))}
      </Rel>
    </section>
  );
}
