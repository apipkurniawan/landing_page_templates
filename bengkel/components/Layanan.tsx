import type { ReactNode } from "react";
import { ID_LAYANAN, LAYANAN, type IdLayanan } from "@/lib/bengkel";
import { lama, rupiah } from "@/lib/format";
import { FotoLayanan } from "./FotoLayanan";
import { Kepala } from "./Kepala";

const KARTU: Record<IdLayanan, { judul?: string; isi: ReactNode }> = {
  oli: { isi: "Oli mesin baru, baut dan saringan diperiksa." },
  cvt: { isi: "Bersihkan rumah CVT, cek roller dan v-belt." },
  rem: { judul: "Rem depan atau belakang", isi: "Kampas diukur, piringan dan minyak rem dicek." },
  rantai: { isi: "Tegangan disetel, rantai dibersihkan dan dilumasi." },
  ban: { isi: "Jasa bongkar pasang dan atur tekanan. Ban dihitung terpisah." },
  tuneup: { isi: "Busi, filter udara, klep, dan putaran mesin disetel ulang." },
};

const hargaTermurah = (id: IdLayanan) => Math.min(...Object.values(LAYANAN[id].harga).filter((h) => h !== null));

export function Layanan() {
  return (
    <section className="sec" id="layanan">
      <div className="wrap">
        <Kepala judul="Enam pekerjaan yang" sorot="paling sering masuk">
          Harga di bawah sudah termasuk jasa. Kerusakan lain tetap bisa dicek di tempat.
        </Kepala>
        <ul className="layanan">
          {ID_LAYANAN.map((id) => (
            <li key={id}>
              <FotoLayanan id={id} />
              <h3>{KARTU[id].judul ?? LAYANAN[id].nama}</h3>
              <p>{KARTU[id].isi}</p>
              <div className="harga">
                <b>Mulai {rupiah(hargaTermurah(id))}</b>
                <span>{lama(LAYANAN[id].menit)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
