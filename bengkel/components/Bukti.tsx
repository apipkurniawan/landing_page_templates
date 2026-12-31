import Image from "next/image";
import busiBaru from "@/public/part/busi-baru.jpg";
import busiBekas from "@/public/part/busi-bekas.jpg";
import { Kepala } from "./Kepala";

// Gambar busi dari Unsplash (https://unsplash.com/license), rasio 5:6:
// bekas oleh shraga kopstein (@sfkopstein), baru oleh ObjectType RAW (@objecttyperaw, render 3D).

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

const CHAT = [
  { isi: "Halo Kak, motornya sudah selesai dicek. Ada satu temuan di rem depan." },
  { isi: "Piringan remnya tipis, 2,8 mm. Batasnya 3 mm. Mau sekalian diganti atau dicatat dulu?" },
  { isi: "Kalau diganti sekarang, lama tidak?", balas: true },
  { isi: "Tambah sekitar 30 menit. Biayanya kami tulis di nota dulu, baru dikerjakan." },
  { isi: "Dicatat dulu, minggu depan saya balik.", balas: true },
  { isi: "Siap, sudah dicatat di nota. Jangan lewat minggu depan ya, Kak." },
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
            <div className="layar">
              <div className="gulir">
                {CHAT.map((c) => (
                  <p key={c.isi} className={c.balas ? "chat balas" : "chat"}>
                    {c.isi}
                  </p>
                ))}
              </div>
            </div>
            <p className="ket">Contoh percakapan</p>
          </article>
          <article className="kertas k4">
            <div className="banding">
              <figure>
                <Image src={busiBekas} alt="Tumpukan busi bekas yang gosong dan berkarat" placeholder="blur" sizes="(max-width: 700px) 45vw, 220px" />
                <figcaption className="bekas">Bekas</figcaption>
              </figure>
              <figure>
                <Image src={busiBaru} alt="Busi baru yang masih mengilap" placeholder="blur" sizes="(max-width: 700px) 45vw, 220px" />
                <figcaption>Baru</figcaption>
              </figure>
            </div>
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
