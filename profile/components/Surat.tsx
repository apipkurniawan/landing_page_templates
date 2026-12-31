import { PROFIL } from "@/lib/profil";
import { TandaTangan } from "./TandaTangan";

export function Surat() {
  return (
    <section className="sec bone" id="tentang">
      <div className="wrap">
        <article className="surat">
          <h2>Tidak semua usaha butuh website yang rumit</h2>
          <p>
            Halo, saya {PROFIL.nama}, software developer. Saya membuat website dan aplikasi, dan membantu usaha mengambil
            keputusan soal IT.
          </p>
          <p>
            Sebelum menulis kode, saya bertanya dulu: siapa yang akan membukanya, apa yang ingin mereka selesaikan, dan apa yang
            terjadi setelah itu. <mark>Dari jawabannya baru ketahuan apa yang perlu dibangun, dan apa yang tidak.</mark>
          </p>
          <p>
            Saya mengerjakan dua sisinya sekaligus, yaitu tampilan yang dilihat pelanggan Anda dan sistem yang bekerja di
            belakangnya. Jadi tombol yang enak ditekan juga tersambung ke data yang benar.
          </p>
          <div className="paraf">
            <TandaTangan />
            {/* <b>{PROFIL.nama}</b>
            <span>{PROFIL.peran}</span> */}
          </div>
        </article>
      </div>
    </section>
  );
}
