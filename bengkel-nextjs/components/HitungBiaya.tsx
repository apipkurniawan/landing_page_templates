"use client";

import { useState } from "react";
import { BENGKEL, ID_LAYANAN, JENIS_MOTOR, LAYANAN, type IdLayanan, type JenisMotor } from "@/lib/bengkel";
import { lama, rupiah, tautanWa } from "@/lib/format";
import { Ikon } from "./Ikon";
import { Kepala } from "./Kepala";
import { TombolUtama } from "./Tombol";

export function HitungBiaya() {
  const [jenis, setJenis] = useState<JenisMotor>("matic");
  const [dipilih, setDipilih] = useState<IdLayanan[]>(["oli", "cvt"]);

  function gantiJenis(baru: JenisMotor) {
    setJenis(baru);
    // pekerjaan yang tidak berlaku untuk motor ini ikut dilepas
    setDipilih((d) => d.filter((id) => LAYANAN[id].harga[baru] !== null));
  }
  const gantiKerja = (id: IdLayanan) => setDipilih((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const pilihan = ID_LAYANAN.filter((id) => dipilih.includes(id)).map((id) => ({
    id,
    nama: LAYANAN[id].nama,
    menit: LAYANAN[id].menit,
    harga: LAYANAN[id].harga[jenis] ?? 0,
  }));
  const total = pilihan.reduce((a, p) => a + p.harga, 0);
  const menit = pilihan.reduce((a, p) => a + p.menit, 0);
  const rincian = pilihan.length
    ? `Pekerjaan: ${pilihan.map((p) => p.nama).join(", ")}\nPerkiraan: ${rupiah(total)}\n`
    : "Keluhan: \n";
  const pesan = `Halo ${BENGKEL.nama}, saya mau booking servis.\nMotor: ${jenis}\n${rincian}Hari dan jam: `;

  return (
    <section className="sec forest" id="biaya">
      <div className="wrap">
        <Kepala judul="Kira-kira" sorot="habis berapa?">
          Pilih motor dan pekerjaannya. Perkiraan ini ikut terkirim saat Anda booking.
        </Kepala>
        <form className="hitung" onSubmit={(e) => e.preventDefault()}>
          <div className="pilih">
            <fieldset>
              <legend>Motor Anda</legend>
              <div className="jenis">
                {(Object.keys(JENIS_MOTOR) as JenisMotor[]).map((j) => (
                  <label key={j}>
                    <input type="radio" name="jenis" value={j} checked={j === jenis} onChange={() => gantiJenis(j)} />
                    <span>{JENIS_MOTOR[j]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Yang mau dikerjakan</legend>
              <div className="kerja">
                {ID_LAYANAN.map((id) => {
                  const harga = LAYANAN[id].harga[jenis];
                  return (
                    <label key={id}>
                      <input
                        type="checkbox"
                        name="kerja"
                        value={id}
                        checked={dipilih.includes(id)}
                        disabled={harga === null}
                        onChange={() => gantiKerja(id)}
                      />
                      <span>
                        <i>
                          <Ikon nama="cek" />
                        </i>
                        {LAYANAN[id].nama}
                        <small>{harga === null ? LAYANAN[id].khusus : rupiah(harga)}</small>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <div className="struk">
            <h3>Perkiraan biaya</h3>
            <ul>
              {pilihan.map((p) => (
                <li key={p.id}>
                  <span>{p.nama}</span>
                  <span>{rupiah(p.harga)}</span>
                </li>
              ))}
              {pilihan.length === 0 && (
                <li className="kosong">
                  Belum ada yang dipilih. Centang satu pekerjaan, atau booking saja dan kami cek di tempat.
                </li>
              )}
            </ul>
            <div className="total" aria-live="polite">
              <span>Total</span>
              <b>{rupiah(total)}</b>
            </div>
            <p>{menit ? `Sekitar ${lama(menit)} pengerjaan.` : "Cek awal gratis."}</p>
            <TombolUtama href={tautanWa(pesan)}>Booking servis</TombolUtama>
            <p className="kecil">Angka pasti ditulis di nota setelah motor dicek.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
