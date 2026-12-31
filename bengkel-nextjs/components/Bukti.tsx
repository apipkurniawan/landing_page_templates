import { Kepala } from "./Kepala";

// Isi berkas di bagian ini adalah contoh, dan ditandai "Contoh" di halaman.
const CEK = [
  { nama: "Oli mesin", aman: true },
  { nama: "Lampu dan klakson", aman: true },
  { nama: "Aki", aman: true },
  { nama: "Kampas rem depan", aman: false },
  { nama: "Tekanan ban", aman: true },
  { nama: "Kabel gas", aman: true },
  { nama: "Filter udara", aman: false },
];

export function Bukti() {
  return (
    <section className="sec bone" id="bukti">
      <div className="wrap">
        <Kepala judul="Semua yang kami lakukan" sorot="ada kertasnya">
          Ini contoh berkas yang Anda terima setiap kali motor masuk.
        </Kepala>
        <div className="papan">
          <article className="kertas k1">
            <h3>Daftar cek</h3>
            <ul className="cek">
              {CEK.map((c) => (
                <li key={c.nama} className={c.aman ? "ok" : "awas"}>
                  {c.nama}
                </li>
              ))}
            </ul>
            <p className="ket">Contoh, 7 dari 12 titik</p>
          </article>
          <article className="kertas k2">
            <h3>Nota servis</h3>
            <table>
              <tbody>
                <tr>
                  <td>Ganti oli</td>
                  <td>65.000</td>
                </tr>
                <tr>
                  <td>Kampas rem depan</td>
                  <td>75.000</td>
                </tr>
                <tr className="coret">
                  <td>Filter udara</td>
                  <td>45.000</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  <td>140.000</td>
                </tr>
              </tfoot>
            </table>
            <p className="pena">filter bulan depan saja, ok</p>
            <p className="ket">Contoh, pekerjaan yang ditunda dicoret</p>
          </article>
          <article className="kertas k3 gelap">
            <h3>Ada temuan di tengah jalan?</h3>
            <p className="chat">
              Halo Kak, piringan remnya tipis, 2,8 mm. Batasnya 3 mm. Mau sekalian diganti atau dicatat dulu?
            </p>
            <p className="chat balas">Dicatat dulu, minggu depan saya balik.</p>
            <p className="ket">Contoh percakapan</p>
          </article>
          <article className="kertas k4">
            <svg viewBox="0 0 260 150" role="img" aria-label="Kampas rem lama yang sudah tipis di samping kampas baru">
              <rect width="260" height="150" rx="10" fill="#E3ECE7" />
              <g>
                <rect x="26" y="52" width="88" height="14" rx="4" fill="#46766A" />
                <rect x="34" y="66" width="72" height="8" rx="2" fill="#0B0B0C" />
              </g>
              <g>
                <rect x="146" y="52" width="88" height="14" rx="4" fill="#46766A" />
                <rect x="154" y="66" width="72" height="34" rx="3" fill="#0B0B0C" />
              </g>
              <text x="70" y="126" textAnchor="middle" fontSize="14" fontWeight="600" fill="#12332D">
                Lama
              </text>
              <text x="190" y="126" textAnchor="middle" fontSize="14" fontWeight="600" fill="#12332D">
                Baru
              </text>
            </svg>
            <h3>Part lama Anda pulang bersama Anda</h3>
          </article>
          <article className="kertas k5 lime">
            <h3>Garansi servis</h3>
            <p className="besar">30 hari</p>
            <p>Keluhan yang sama muncul lagi, bawa notanya. Jasanya tidak dihitung dua kali.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
