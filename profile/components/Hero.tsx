import { PROFIL } from "@/lib/profil";
import { Panggung } from "./Panggung";
import { Tombol } from "./Tombol";

export function Hero() {
  return (
    <section className="hero pola">
      <div className="wrap">
        <p className="pill">{PROFIL.peran}</p>
        <h1>
          Ceritakan ide website Anda, saya bangun <span className="hl">sampai online</span>
        </h1>
        <p className="sub">
          Saya {PROFIL.nama}. Tampilannya saya rancang, sistemnya saya susun, dan Anda ikut mencobanya sebelum jadi.
        </p>
        <Panggung />
        <div className="ajak" id="ajak-hero">
          <Tombol>Ngobrol dulu</Tombol>
          <a className="teks" href="#template">
            atau coba template aplikasinya
          </a>
        </div>
      </div>
    </section>
  );
}
