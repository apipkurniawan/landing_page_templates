import { BENGKEL } from "@/lib/bengkel";
import { Ikon } from "./Ikon";
import { TombolKecil } from "./Tombol";

export function Nav() {
  return (
    <header className="nav wrap" id="atas">
      <a className="logo" href="#atas" aria-label={`${BENGKEL.nama}, ke atas`}>
        <Ikon nama="mur" />
        {BENGKEL.nama}
      </a>
      <nav aria-label="Utama">
        <a className="btn-2" href="#biaya">
          Hitung biaya
        </a>
        <TombolKecil>Booking servis</TombolKecil>
      </nav>
    </header>
  );
}
