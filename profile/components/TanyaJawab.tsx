import { Ikon } from "./Ikon";

const TANYA = [
  {
    t: "Berapa biayanya?",
    j: "Tergantung isinya, karena landing page jauh lebih sederhana daripada aplikasi stok. Ceritakan dulu kebutuhannya, lalu saya tuliskan rincian pekerjaan dan biayanya sebelum mulai.",
  },
  { t: "Berapa lama pengerjaannya?", j: "Tergantung jumlah halaman dan fiturnya. Perkiraan waktunya saya tulis bersama rincian biaya, jadi Anda bisa menimbang keduanya." },
  { t: "Apakah template tadi bisa langsung dipakai?", j: "Bisa jadi titik awal supaya lebih cepat. Warna, isi, dan alurnya tetap disesuaikan dengan cara kerja usaha Anda." },
  { t: "Saya belum punya logo, foto, atau teks. Bisa mulai?", j: "Bisa. Kita mulai dari alur dan susunan halamannya, lalu saya beri daftar bahan yang perlu Anda siapkan." },
  { t: "Website saya sudah ada, bisa diperbaiki?", j: "Bisa. Saya periksa dulu kondisinya, lalu saya sampaikan apakah lebih masuk akal diperbaiki atau dibuat ulang." },
  { t: "Domain dan hosting atas nama siapa?", j: "Atas nama Anda. Dengan begitu website tetap milik Anda, siapa pun yang merawatnya nanti." },
];

export function TanyaJawab() {
  return (
    <section className="sec mist" id="tanya">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Yang biasanya <span className="hl">ditanyakan dulu</span>
          </h2>
        </div>
        <div className="tanya">
          {TANYA.map((x, i) => (
            <details key={x.t} open={i === 0}>
              <summary>
                {x.t}
                <i>
                  <Ikon nama="plus" />
                </i>
              </summary>
              <p>{x.j}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
