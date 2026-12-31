"use client";

import { BENGKEL } from "@/lib/bengkel";
import { pukul } from "@/lib/format";
import { HARI, waktuBengkel } from "@/lib/jam";
import { useMenit } from "@/lib/useMenit";

export function TabelJam() {
  const menit = useMenit();
  const hariIni = menit === null ? null : waktuBengkel(menit).hari;
  return (
    <table className="jam">
      <caption>Jam buka</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => {
          const jam = BENGKEL.jam[d];
          return (
            <tr key={d} className={d === hariIni ? "kini" : undefined}>
              <th scope="row">
                {HARI[d]}
                {d === hariIni && " (hari ini)"}
              </th>
              <td>{jam ? `${pukul(jam[0])}-${pukul(jam[1])}` : "Tutup"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
