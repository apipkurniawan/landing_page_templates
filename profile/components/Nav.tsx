import { PROFIL } from "@/lib/profil";
import { Ikon } from "./Ikon";
import { Tombol } from "./Tombol";

export function Nav() {
  return (
    <header className="nav">
      <a className="logo" href="#isi">
        <i>
          <Ikon nama="kode" />
        </i>
        {PROFIL.nama}
      </a>
      <nav aria-label="Utama">
        <a className="kedua" href="#template">
          Coba template
        </a>
        <Tombol jenis="kecil">Mulai proyek</Tombol>
      </nav>
    </header>
  );
}
