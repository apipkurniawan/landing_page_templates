import { BENGKEL } from "./bengkel";

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

/** 8.5 -> "08.30" */
export const pukul = (jam: number) =>
  `${String(Math.floor(jam)).padStart(2, "0")}.${String(Math.round((jam % 1) * 60)).padStart(2, "0")}`;

/** 80 -> "1 jam 20 menit" */
export function lama(menit: number) {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return [jam && `${jam} jam`, sisa && `${sisa} menit`].filter(Boolean).join(" ");
}

export const tautanWa = (pesan: string) => `https://wa.me/${BENGKEL.whatsapp}?text=${encodeURIComponent(pesan)}`;

export const TAUTAN_BOOKING = tautanWa(
  `Halo ${BENGKEL.nama}, saya mau booking servis.\nMotor: \nKeluhan: \nHari dan jam: `,
);

export const TAUTAN_PETA =
  BENGKEL.peta || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BENGKEL.alamat)}`;
