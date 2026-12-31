"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cariProduk, isiLook, LOOK, NAMA_JENIS, SATU_UKURAN, totalLook, type Produk } from "@/lib/produk";
import { tambah, useKurangiGerak } from "@/lib/simpanan";
import { rupiah } from "@/lib/toko";
import Ikon from "./Ikon";
import PilihUkuran from "./PilihUkuran";
import { useToko } from "./Toko";
import { useBaru } from "./useBaru";

const N = LOOK.length;
const rasio = LOOK.map((l) => l.foto.width / l.foto.height);
const totalRasio = rasio.reduce((a, b) => a + b, 0);
/** Posisi tengah tiap model saat berjajar, -50 sampai 50, sebanding dengan lebar badannya. */
const JAJAR = rasio.map((r, i) => ((rasio.slice(0, i).reduce((a, b) => a + b, 0) + r / 2) / totalRasio - 0.5) * 100);

const nomor = (i: number) => String(i + 1).padStart(2, "0");

export default function Panggung() {
  const { look: aktif, fokus, pilihLook } = useToko();
  const kurangiGerak = useKurangiGerak();
  const [jeda, setJeda] = useState(false);
  const [terlihat, setTerlihat] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const l = LOOK[aktif];
  const berjalan = !jeda && !fokus && !kurangiGerak && terlihat;

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setTerlihat(e.isIntersecting), { threshold: 0.35 });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!berjalan) return;
    const t = setTimeout(() => pilihLook((aktif + 1) % N, false), 4500);
    return () => clearTimeout(t);
  });

  const geser = (d: number) => pilihLook((aktif + d + N) % N, fokus);

  return (
    <section className="coba" id="look" aria-labelledby="judul-look">
      <div className="panggung" ref={ref} data-fokus={fokus || undefined}>
        <div className="panggung-kepala">
          <h2 id="judul-look" hidden={fokus}>
            Coba satu look
          </h2>
          {fokus ? (
            <button type="button" className="tombol-garis" onClick={() => pilihLook(aktif, false)}>
              <Ikon n="kiri" u={18} /> Kembali ke semua look
            </button>
          ) : (
            <p className="redup">Pilih satu orang untuk melihat yang ia pakai.</p>
          )}
        </div>

        <div className="barisan">
          {LOOK.map((x, i) => {
            const jarak = ((i - aktif + N + N / 2) % N) - N / 2;
            const ini = i === aktif;
            return (
              <div
                key={x.id}
                className="model"
                data-aktif={ini || undefined}
                data-jauh={Math.abs(jarak) > 1 || undefined}
                style={{ "--r": rasio[i], "--jajar": JAJAR[i], "--jarak": jarak } as CSSProperties}
              >
                <button
                  type="button"
                  className="model-foto"
                  onClick={() => pilihLook(i, true)}
                  tabIndex={fokus ? -1 : undefined}
                  aria-hidden={fokus && !ini ? true : undefined}
                  aria-label={`Look ${nomor(i)}, ${x.nama}`}
                >
                  <Image src={x.foto} alt={x.alt} sizes="(max-width: 719px) 70vw, 460px" loading="eager" />
                </button>
                {fokus &&
                  ini &&
                  x.titik.map((t, n) => <TitikProduk key={t.id} {...t} n={n} />)}
              </div>
            );
          })}
        </div>

        <div className="panggung-navigasi">
          <button type="button" className="bulat" onClick={() => geser(-1)} aria-label="Look sebelumnya">
            <Ikon n="kiri" u={20} />
          </button>
          <ol>
            {LOOK.map((x, i) => (
              <li key={x.id}>
                <button type="button" aria-current={i === aktif || undefined} aria-label={`Look ${nomor(i)}, ${x.nama}`} onClick={() => pilihLook(i, fokus)}>
                  <span>{nomor(i)}</span>
                  <span className="nama-look">
                    <span>{x.nama}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="bulat" onClick={() => geser(1)} aria-label="Look berikutnya">
            <Ikon n="kanan" u={20} />
          </button>
          {!kurangiGerak && !fokus && (
            <button type="button" className="bulat" onClick={() => setJeda(!jeda)} aria-label={jeda ? "Lanjutkan pergantian look" : "Jeda pergantian look"}>
              <Ikon n={jeda ? "main" : "jeda"} u={20} />
            </button>
          )}
        </div>
      </div>

      <PanelLook key={l.id} indeks={aktif} />
    </section>
  );
}

function TitikProduk({ id, x, y, sisi, n }: { id: string; x: number; y: number; sisi: string; n: number }) {
  const { bukaProduk } = useToko();
  const p = cariProduk(id);
  return (
    <div className={`titik titik-${sisi}`} style={{ "--x": x, "--y": y, "--n": n } as CSSProperties}>
      <button type="button" className="titik-nomor" onClick={() => bukaProduk(id)} aria-label={`${p.nama}, ${rupiah(p.harga)}`}>
        {n + 1}
      </button>
      <span className="titik-garis" />
      {/* kartu mengulang tombol nomor, jadi disembunyikan dari pembaca layar dan urutan Tab */}
      <button type="button" className="titik-kartu" onClick={() => bukaProduk(id)} tabIndex={-1} aria-hidden="true">
        <Image src={p.foto} alt="" sizes="56px" />
        <span>
          <strong>{p.nama}</strong>
          <span className="angka">{rupiah(p.harga)}</span>
        </span>
      </button>
    </div>
  );
}

function PanelLook({ indeks }: { indeks: number }) {
  const { ukuran } = useToko();
  const l = LOOK[indeks];
  const isi = isiLook(l);
  const [kurang, setKurang] = useState({ baju: 0, celana: 0 });
  const [baru, tandai] = useBaru();
  const [satuan, setSatuan] = useState<string | null>(null);
  const [satuanBaru, tandaiSatuan] = useBaru();

  /** Mengembalikan false dan menggoyang pilihan ukuran bila ada yang belum dipilih. */
  const masukkan = (barang: Produk[]) => {
    const kosong = (["baju", "celana"] as const).filter((j) => !ukuran[j] && barang.some((p) => p.jenis === j));
    if (kosong.length) {
      setKurang((k) => ({ baju: k.baju + (kosong.includes("baju") ? 1 : 0), celana: k.celana + (kosong.includes("celana") ? 1 : 0) }));
      return false;
    }
    tambah(barang.map((p) => ({ id: p.id, ukuran: p.jenis === "tas" ? SATU_UKURAN : ukuran[p.jenis]! })));
    return true;
  };

  return (
    <div className="panel">
      <div className="panel-isi">
        <h3>
          <span className="redup">{nomor(indeks)}</span> {l.nama}
        </h3>
        <p className="redup">{l.kalimat}</p>
        <ul className="panel-daftar">
          {isi.map((p) => {
            const masuk = satuanBaru && satuan === p.id;
            return (
              <li key={p.id}>
                <span className="kecil-foto">
                  <Image src={p.foto} alt="" sizes="72px" />
                </span>
                <div>
                  <strong>{p.nama}</strong>
                  <span className="redup">
                    {NAMA_JENIS[p.jenis]}, {p.warna.toLowerCase()}
                    {p.id === l.pelengkap && " (pelengkap, tidak ada di foto)"}
                  </span>
                  <span className="angka">{rupiah(p.harga)}</span>
                </div>
                <button
                  type="button"
                  className="tambah"
                  data-baru={masuk || undefined}
                  aria-label={masuk ? `${p.nama} sudah masuk keranjang` : `Tambah ${p.nama} ke keranjang`}
                  onClick={() => {
                    if (!masukkan([p])) return;
                    setSatuan(p.id);
                    tandaiSatuan();
                  }}
                >
                  <Ikon n={masuk ? "centang" : "plus"} u={18} />
                </button>
              </li>
            );
          })}
        </ul>
        <PilihUkuran jenis="baju" peringatan={kurang.baju} />
        <PilihUkuran jenis="celana" peringatan={kurang.celana} />
        <a className="tautan-kecil" href="#ukuran">
          Lihat panduan ukuran
        </a>
      </div>
      <div className="panel-kaki">
        <p className="total">
          Total {isi.length} barang <strong>{rupiah(totalLook(l))}</strong>
        </p>
        <button type="button" className="tombol" data-baru={baru || undefined} onClick={() => masukkan(isi) && tandai()}>
          {baru && <Ikon n="centang" u={18} />}
          <span aria-live="polite">{baru ? "Sudah masuk keranjang" : "Tambah Semua ke Keranjang"}</span>
        </button>
      </div>
    </div>
  );
}
