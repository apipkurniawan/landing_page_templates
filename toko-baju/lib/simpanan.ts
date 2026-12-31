import { useSyncExternalStore } from "react";
import { PRODUK } from "./produk";

/** Keranjang dan daftar suka, disimpan di browser pembeli supaya tidak hilang saat halaman dimuat ulang. */
export type Baris = { id: string; ukuran: string; jumlah: number };
type Simpanan = { keranjang: Baris[]; suka: string[] };

const KUNCI = "toko-baju";
const KOSONG: Simpanan = { keranjang: [], suka: [] };
let kini: Simpanan | null = null;
const pendengar = new Set<() => void>();

const ada = (id: unknown) => PRODUK.some((p) => p.id === id);

function baca(): Simpanan {
  if (kini) return kini;
  try {
    const d = JSON.parse(localStorage.getItem(KUNCI) ?? "null");
    kini = {
      keranjang: (d?.keranjang ?? []).filter((b: Baris) => ada(b.id) && b.jumlah > 0 && typeof b.ukuran === "string"),
      suka: (d?.suka ?? []).filter(ada),
    };
  } catch {
    kini = KOSONG;
  }
  return kini;
}

function tulis(baru: Simpanan) {
  kini = baru;
  try {
    localStorage.setItem(KUNCI, JSON.stringify(baru));
  } catch {
    // mode privat: tetap jalan, hanya tidak tersimpan
  }
  pendengar.forEach((f) => f());
}

const langganan = (f: () => void) => {
  pendengar.add(f);
  return () => pendengar.delete(f);
};

export const useSimpanan = () => useSyncExternalStore(langganan, baca, () => KOSONG);

export function tambah(barang: { id: string; ukuran: string }[]) {
  const s = baca();
  const keranjang = s.keranjang.map((b) => ({ ...b }));
  for (const { id, ukuran } of barang) {
    const b = keranjang.find((x) => x.id === id && x.ukuran === ukuran);
    if (b) b.jumlah++;
    else keranjang.push({ id, ukuran, jumlah: 1 });
  }
  tulis({ ...s, keranjang });
}

export function ubahJumlah(id: string, ukuran: string, beda: number) {
  const s = baca();
  tulis({
    ...s,
    keranjang: s.keranjang
      .map((b) => (b.id === id && b.ukuran === ukuran ? { ...b, jumlah: b.jumlah + beda } : b))
      .filter((b) => b.jumlah > 0),
  });
}

export function gantiSuka(id: string) {
  const s = baca();
  tulis({ ...s, suka: s.suka.includes(id) ? s.suka.filter((x) => x !== id) : [...s.suka, id] });
}

/** true bila pengunjung meminta gerakan dikurangi. */
export const useKurangiGerak = () =>
  useSyncExternalStore(
    (f) => {
      const m = matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", f);
      return () => m.removeEventListener("change", f);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
