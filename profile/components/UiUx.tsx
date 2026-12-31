"use client";

import { useState } from "react";

const UBAH = [
  { judul: "Isian", lama: "Delapan kolom, termasuk yang tidak dipakai.", baru: "Tiga kolom. Sisanya ditanyakan saat bertemu." },
  { judul: "Teks", lama: "11px abu-abu di atas putih, sulit dibaca di luar ruangan.", baru: "16px gelap, terbaca di bawah matahari." },
  { judul: "Pesan salah", lama: "“Error 422”. Pengguna tidak tahu harus apa.", baru: "Menyebut kolomnya dan cara memperbaikinya." },
  { judul: "Tombol", lama: "“Submit”, kecil, dan jauh dari jempol.", baru: "“Pesan meja”, selebar layar." },
];

export function UiUx() {
  const [baru, setBaru] = useState(false);
  return (
    <section className="sec" id="ui-ux">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Tampilan bagus itu yang <span className="hl">tidak bikin bingung</span>
          </h2>
          <p>Ini formulir yang sama, sebelum dan sesudah alurnya dirapikan.</p>
        </div>
        <div className="pilah" role="group" aria-label="Pilih versi formulir">
          <button type="button" aria-pressed={!baru} onClick={() => setBaru(false)}>
            Sebelum
          </button>
          <button type="button" aria-pressed={baru} onClick={() => setBaru(true)}>
            Sesudah
          </button>
        </div>
        <div className="ux">
          <div className="ux__alas">
            <div className="ponsel" role="img" aria-label={baru ? "Formulir sesudah dirapikan" : "Formulir sebelum dirapikan"}>
              <div className="ponsel__badan">
                <i />
                {baru ? (
                  <div className="form-baru" key="baru">
                    <b>Pesan meja</b>
                    <span>Nama</span>
                    <em>Dewi</em>
                    <span>Nomor WhatsApp</span>
                    <em className="salah">0812 9352 8605</em>
                    <small>Nomornya kurang lengkap. Tambahkan angka yang tertinggal.</small>
                    <span>Untuk berapa orang?</span>
                    <div>
                      <u>2</u>
                      <u className="on">4</u>
                      <u>6</u>
                      <u>8+</u>
                    </div>
                    <strong>Pesan meja</strong>
                  </div>
                ) : (
                  <div className="form-lama" key="lama">
                    <b>FORM RESERVASI</b>
                    <small>Error 422</small>
                    {["Nama depan", "Nama belakang", "Email", "Konfirmasi email", "No. telepon", "Alamat", "Kode pos", "Jumlah tamu"].map((k) => (
                      <span key={k}>
                        {k}*<em />
                      </span>
                    ))}
                    <strong>Submit</strong>
                  </div>
                )}
              </div>
            </div>
          </div>
          <dl className={baru ? "ux__isi baru" : "ux__isi"} aria-live="polite">
            {UBAH.map((u) => (
              <div key={u.judul}>
                <dt>{u.judul}</dt>
                <dd>{baru ? u.baru : u.lama}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
