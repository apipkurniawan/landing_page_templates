import Image from "next/image";
import badan from "@/public/foto/ukur.webp";

// Angka contoh dalam cm. Ganti dengan ukuran barang Anda.
const BAJU = { kepala: ["Lingkar dada", "Panjang", "Bahu"], isi: { S: [96, 66, 43], M: [102, 69, 45], L: [108, 72, 47], XL: [114, 75, 49] } };
const CELANA = { kepala: ["Lingkar pinggang", "Lingkar pinggul", "Panjang"], isi: { S: [70, 94, 96], M: [76, 100, 98], L: [82, 106, 100], XL: [88, 112, 102] } };

function Tabel({ judul, kepala, isi }: { judul: string; kepala: string[]; isi: Record<string, number[]> }) {
  return (
    <table>
      <caption>{judul} (cm)</caption>
      <thead>
        <tr>
          <th scope="col">Ukuran</th>
          {kepala.map((k) => (
            <th key={k} scope="col">
              {k}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Object.entries(isi).map(([u, angka]) => (
          <tr key={u}>
            <th scope="row">{u}</th>
            {angka.map((a, i) => (
              <td key={i}>{a}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Ukuran() {
  return (
    <section className="sek" id="ukuran" aria-labelledby="judul-ukuran">
      <h2 id="judul-ukuran">Panduan ukuran</h2>
      <p>Ukur badan Anda dengan pita meteran, lalu cocokkan dengan tabel. Ragu di antara dua ukuran? Pilih yang lebih besar.</p>
      <div className="ukur">
        <figure className="ukur-badan">
          <div className="ukur-foto">
            <Image src={badan} alt="Laki-laki berdiri tegak menghadap depan dengan garis ukur di dada, pinggang, baju, dan celana" sizes="(max-width: 719px) 50vw, 260px" />
            {/* viewBox sama dengan foto aslinya, 704 x 2228 */}
            <svg viewBox="0 0 704 2228" aria-hidden="true">
              <path d="M-20 590H610M-20 1175H585" />
              <path d="M750 375v850M730 375h40M730 1225h40M-20 1175v900M-40 1175h40M-40 2075h40" />
            </svg>
            <span className="kiri" style={{ top: "26.5%" }}>Dada</span>
            <span className="kiri" style={{ top: "52.7%" }}>Pinggang</span>
            <span className="kiri" style={{ top: "73%" }}>Panjang celana</span>
            <span className="kanan" style={{ top: "36%" }}>Panjang baju</span>
          </div>
        </figure>
        <div className="ukur-tabel">
          <Tabel judul="Baju" {...BAJU} />
          <Tabel judul="Celana" {...CELANA} />
        </div>
      </div>
    </section>
  );
}
