import { cacheLife } from "next/cache";
import { BENGKEL } from "@/lib/bengkel";
import { TAUTAN_PETA } from "@/lib/format";
import { Ikon } from "./Ikon";
import { TabelJam } from "./TabelJam";
import { TombolKecil, TombolUtama } from "./Tombol";

const MENU = [
  ["#tentang", "Tentang"],
  ["#layanan", "Layanan"],
  ["#cara", "Cara kerja"],
  ["#biaya", "Hitung biaya"],
  ["#tim", "Tim"],
  ["#tanya", "Tanya jawab"],
];

/** Tahun ikut di HTML statis dan diperbarui sekali sehari, bukan di setiap kunjungan. */
async function Tahun() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Kontak() {
  return (
    <section className="tutup" id="kontak">
      <div className="wrap tutup__atas">
        <h2>
          Ada bunyi yang <span className="hl">mengganggu?</span>
          <br />
          Bawa saja ke sini.
        </h2>
        <div className="ajak">
          <TombolUtama>Booking servis</TombolUtama>
          <p>Ceritakan keluhannya, kami balas pada jam buka.</p>
        </div>
      </div>
      <div className="kubah">
        <div className="wrap">
          <div className="alamat">
            <div>
              <h3>Datang langsung</h3>
              <address>{BENGKEL.alamat}</address>
              <p>WhatsApp {BENGKEL.telepon}</p>
              <TombolKecil href={TAUTAN_PETA}>Buka peta</TombolKecil>
            </div>
            <TabelJam />
          </div>
          <footer className="kaki">
            <div className="kaki__atas">
              <p>{BENGKEL.nama}, tempat servis motor harian.</p>
              <nav aria-label="Kaki halaman">
                {MENU.map(([href, teks]) => (
                  <a key={href} href={href}>
                    {teks}
                  </a>
                ))}
              </nav>
            </div>
            <div className="tanda" aria-hidden="true">
              <Ikon nama="mur" />
              <span>{BENGKEL.nama}</span>
            </div>
            <p className="hak">
              © <Tahun /> {BENGKEL.nama}
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
