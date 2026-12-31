import Image from "next/image";

// Lebar dan tinggi disetel supaya semua logo tampak sama besar, meski bentuknya berbeda.
const MEREK = [
  { nama: "Honda", file: "honda", lebar: 70, tinggi: 56 },
  { nama: "Yamaha", file: "yamaha", lebar: 56, tinggi: 56 },
  { nama: "Suzuki", file: "suzuki", lebar: 52, tinggi: 52 },
  { nama: "Kawasaki", file: "kawasaki", lebar: 139, tinggi: 22 },
  { nama: "Vespa", file: "vespa", lebar: 107, tinggi: 37 },
  { nama: "TVS", file: "tvs", lebar: 133, tinggi: 24 },
];

export function Merek() {
  return (
    <section className="merek" aria-label="Merek yang kami tangani">
      <div className="wrap">
        <p>Biasa kami tangani</p>
        <div className="merek__jalan">
          <div className="merek__run">
            {/* tiga salinan supaya putarannya tidak terputus; hanya yang pertama dibaca pembaca layar */}
            {[0, 1, 2].map((n) => (
              <ul key={n} aria-hidden={n > 0 || undefined}>
                {MEREK.map((m) => (
                  <li key={m.file}>
                    <Image
                      src={`/merek/${m.file}.svg`}
                      alt={n === 0 ? m.nama : ""}
                      width={m.lebar}
                      height={m.tinggi}
                      loading="eager"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
