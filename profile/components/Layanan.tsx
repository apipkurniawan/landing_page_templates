import { tautanWa } from "@/lib/profil";
import { Ikon } from "./Ikon";
import { Tombol } from "./Tombol";

const JASA = [
  {
    kelas: "lime",
    judul: "Saya butuh website",
    isi: "Untuk Anda yang sudah tahu mau punya apa, dan butuh orang yang mengerjakannya sampai selesai.",
    daftar: ["Profil usaha dan landing page", "Toko online", "Aplikasi kasir, booking, atau stok", "Tampilan yang nyaman di HP dan desktop"],
    tombol: "Pesan website",
    pesan: "Halo Apip, saya butuh website untuk usaha saya. Boleh minta rincian biayanya?",
  },
  {
    kelas: "hutan",
    judul: "Saya butuh arahan",
    isi: "Untuk Anda yang bingung mulai dari mana, atau sudah punya sistem tetapi sering bermasalah.",
    daftar: ["Memeriksa sistem yang sudah berjalan", "Menyusun arsitektur sebelum dibangun", "Memilih teknologi dan vendor", "Mendampingi tim selama pengerjaan"],
    tombol: "Minta konsultasi",
    pesan: "Halo Apip, saya ingin konsultasi IT untuk usaha saya. Kapan bisa ngobrol?",
  },
];

export function Layanan() {
  return (
    <section className="sec bone" id="layanan">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Anda ada di <span className="hl">posisi yang mana?</span>
          </h2>
        </div>
        <ul className="jasa">
          {JASA.map((j) => (
            <li key={j.judul} className={j.kelas}>
              <h3>{j.judul}</h3>
              <p>{j.isi}</p>
              <ul>
                {j.daftar.map((d) => (
                  <li key={d}>
                    <Ikon nama="cek" />
                    {d}
                  </li>
                ))}
              </ul>
              <Tombol jenis={j.kelas === "lime" ? "kecil" : "kecil lime"} href={tautanWa(j.pesan)}>
                {j.tombol}
              </Tombol>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
