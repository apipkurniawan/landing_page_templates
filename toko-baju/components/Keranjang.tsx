"use client";

import Image from "next/image";
import { cariProduk } from "@/lib/produk";
import { ubahJumlah, useSimpanan } from "@/lib/simpanan";
import { rupiah, tautanWa, TOKO } from "@/lib/toko";
import Dialog from "./Dialog";
import Ikon from "./Ikon";

export default function Keranjang({ buka, tutup }: { buka: boolean; tutup: () => void }) {
  const { keranjang } = useSimpanan();
  const total = keranjang.reduce((n, b) => n + cariProduk(b.id).harga * b.jumlah, 0);
  const pesan = [
    `Halo ${TOKO.nama}, saya ingin pesan:`,
    ...keranjang.map((b, i) => {
      const p = cariProduk(b.id);
      return `${i + 1}. ${p.nama} (${p.warna}), ${b.ukuran}, ${b.jumlah} x ${rupiah(p.harga)}`;
    }),
    `Total barang: ${rupiah(total)}`,
    "Mohon info stok dan ongkirnya.",
  ].join("\n");

  return (
    <Dialog buka={buka} tutup={tutup} kelas="laci laci-kanan" label="Keranjang">
      <h2>Keranjang</h2>
      {keranjang.length === 0 ? (
        <div className="kosong">
          <p>Belum ada barang di sini. Mulai dari satu look lengkap, atau pilih satuannya.</p>
          <a className="tombol" href="#look" onClick={tutup}>
            Lihat look
          </a>
        </div>
      ) : (
        <>
          <ul className="keranjang-daftar">
            {keranjang.map((b) => {
              const p = cariProduk(b.id);
              return (
                <li key={b.id + b.ukuran}>
                  <span className="kecil-foto">
                    <Image src={p.foto} alt="" sizes="72px" />
                  </span>
                  <div>
                    <strong>{p.nama}</strong>
                    <span className="redup">
                      {p.warna}, {b.ukuran === "Satu ukuran" ? "satu ukuran" : `ukuran ${b.ukuran}`}
                    </span>
                    <div className="jumlah">
                      <button type="button" onClick={() => ubahJumlah(b.id, b.ukuran, -1)} aria-label={`Kurangi ${p.nama}`}>
                        <Ikon n="kurang" u={16} />
                      </button>
                      <span>{b.jumlah}</span>
                      <button type="button" onClick={() => ubahJumlah(b.id, b.ukuran, 1)} aria-label={`Tambah ${p.nama}`}>
                        <Ikon n="plus" u={16} />
                      </button>
                    </div>
                  </div>
                  <span className="angka">{rupiah(p.harga * b.jumlah)}</span>
                </li>
              );
            })}
          </ul>
          <div className="keranjang-kaki">
            <p className="total">
              Total barang <strong>{rupiah(total)}</strong>
            </p>
            <a className="tombol" href={tautanWa(pesan)} target="_blank" rel="noreferrer">
              Pesan lewat WhatsApp
            </a>
            <p className="redup">Belum ada pembayaran di halaman ini. Stok, ongkir, dan cara bayar kami sampaikan di WhatsApp sebelum Anda membayar.</p>
          </div>
        </>
      )}
    </Dialog>
  );
}
