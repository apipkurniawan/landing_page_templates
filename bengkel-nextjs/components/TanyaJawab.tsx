import { Ikon } from "./Ikon";
import { Kepala } from "./Kepala";

const TANYA = [
  {
    t: "Harus booking dulu?",
    j: "Tidak harus. Yang booking dikerjakan sesuai jam pilihannya, yang datang langsung mengikuti antrean hari itu.",
  },
  {
    t: "Kalau biayanya tidak cocok, bagaimana?",
    j: "Motor boleh langsung dibawa pulang. Cek awal gratis selama belum ada yang dibongkar. Kalau perlu dibongkar untuk mencari penyebabnya, biaya bongkarnya kami sebutkan sebelum mulai.",
  },
  {
    t: "Boleh bawa oli atau part sendiri?",
    j: "Boleh, Anda cukup membayar jasanya. Garansi berlaku untuk pengerjaan, sedangkan part yang dibawa sendiri mengikuti garansi tokonya.",
  },
  {
    t: "Bisa ditinggal lalu diambil sore?",
    j: "Bisa. Kami kabari lewat WhatsApp saat motor selesai. Motor disimpan di dalam dan bisa diambil sampai jam tutup.",
  },
  {
    t: "Motor mogok, bisa dijemput?",
    j: "Bisa untuk area sekitar bengkel. Kirim lokasi Anda lewat WhatsApp, nanti kami sebutkan ongkos jemputnya sebelum berangkat.",
  },
  { t: "Bayarnya pakai apa saja?", j: "Tunai, QRIS, dan transfer bank. Pembayaran dilakukan setelah motor Anda coba." },
];

export function TanyaJawab() {
  return (
    <section className="sec mist" id="tanya">
      <div className="wrap">
        <Kepala judul="Yang biasa" sorot="ditanyakan dulu" />
        <div className="faq">
          {TANYA.map(({ t, j }, i) => (
            <details key={t} open={i === 0}>
              <summary>
                {t}
                <i>
                  <Ikon nama="plus" />
                </i>
              </summary>
              <p>{j}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
