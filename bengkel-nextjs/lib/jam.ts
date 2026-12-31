import { BENGKEL } from "./bengkel";
import { pukul } from "./format";

export const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const formatWaktu = new Intl.DateTimeFormat("en-US", {
  timeZone: BENGKEL.zonaWaktu,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Hari (0 = Minggu) dan jam desimal di zona waktu bengkel, bukan zona waktu pengunjung. */
export function waktuBengkel(waktu: number) {
  const p = Object.fromEntries(formatWaktu.formatToParts(waktu).map((x) => [x.type, x.value]));
  return {
    hari: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday),
    jam: Number(p.hour) + Number(p.minute) / 60,
  };
}

export function statusBuka(waktu: number): { buka: boolean; teks: string } {
  const { hari, jam } = waktuBengkel(waktu);
  const hariIni = BENGKEL.jam[hari];
  if (hariIni && jam >= hariIni[0] && jam < hariIni[1])
    return { buka: true, teks: `Buka sekarang, tutup pukul ${pukul(hariIni[1])}` };
  if (hariIni && jam < hariIni[0]) return { buka: false, teks: `Buka hari ini pukul ${pukul(hariIni[0])}` };
  for (let i = 1; i <= 7; i++) {
    const n = (hari + i) % 7;
    const h = BENGKEL.jam[n];
    if (h) return { buka: false, teks: `Sedang tutup, buka ${i === 1 ? "besok" : HARI[n]} pukul ${pukul(h[0])}` };
  }
  return { buka: false, teks: "Sedang tutup" };
}
