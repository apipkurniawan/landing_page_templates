import bengkelDesktop from "@/public/mockup/bengkel-desktop.jpg";
import bengkelPonsel from "@/public/mockup/bengkel-ponsel.jpg";
import kasirDesktop from "@/public/mockup/kasir-desktop.jpg";
import kasirPonsel from "@/public/mockup/kasir-ponsel.jpg";
import klinikPonsel from "@/public/mockup/klinik-ponsel.jpg";
import klinikTiket from "@/public/mockup/klinik-tiket.jpg";
import stokDesktop from "@/public/mockup/stok-desktop.jpg";
import stokPonsel from "@/public/mockup/stok-ponsel.jpg";
import { Jendela, Ponsel } from "./Bingkai";
import { Ikon } from "./Ikon";

const LEBAR = "(max-width: 900px) 95vw, 620px";
const KECIL = "(max-width: 700px) 42vw, 210px";

const KARTU = [
  {
    id: "kasir",
    judul: "Kasir toko",
    isi: "Pilih menu, hitung total, terima tunai atau QRIS. Di HP, pesanannya pindah ke bawah layar supaya terjangkau jempol.",
    demo: "/demo/kasir",
    gambar: (
      <>
        <Jendela src={kasirDesktop} alt="Kasir toko di desktop: daftar menu dan pesanan meja 4" sizes={LEBAR} />
        <Ponsel src={kasirPonsel} alt="Kasir toko di ponsel" sizes={KECIL} alas="#FFF6EF" />
      </>
    ),
  },
  {
    id: "klinik",
    judul: "Janji temu klinik",
    isi: "Pasien memilih dokter, hari, dan jam dalam satu layar, lalu langsung mendapat nomor antrean.",
    demo: "/demo/klinik",
    gambar: (
      <>
        <Ponsel src={klinikPonsel} alt="Memilih dokter, hari, dan jam di ponsel" sizes={KECIL} alas="#EDF3FF" />
        <Ponsel src={klinikTiket} alt="Janji temu tercatat dengan nomor antrean A-07" sizes={KECIL} alas="#EDF3FF" />
      </>
    ),
  },
  {
    id: "bengkel",
    judul: "Landing page bengkel",
    isi: "Pengunjung menghitung sendiri biaya servisnya, lalu booking lewat WhatsApp dengan rincian yang sudah terisi.",
    gambar: (
      <>
        <Jendela src={bengkelDesktop} alt="Landing page My Bengkel di desktop" sizes={LEBAR} />
        <Ponsel src={bengkelPonsel} alt="Landing page My Bengkel di ponsel" sizes={KECIL} />
      </>
    ),
  },
  {
    id: "stok",
    judul: "Stok gudang",
    isi: "Yang hampir habis disebut paling atas, lengkap dengan tombol pesan ulang. Grafiknya menunjukkan hari tersibuk.",
    demo: "/demo/stok",
    gambar: (
      <>
        <Jendela src={stokDesktop} alt="Dashboard stok gudang di desktop: tiga barang hampir habis" sizes={LEBAR} />
        <Ponsel src={stokPonsel} alt="Stok gudang di ponsel" sizes={KECIL} alas="#1C1A17" />
      </>
    ),
  },
];

export function Template() {
  return (
    <section className="sec" id="template">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Jangan cuma dilihat, <span className="hl">silakan dicoba</span>
          </h2>
          <p>Template ini bisa jadi titik awal website Anda. Nama usaha dan datanya hanya contoh.</p>
        </div>
        <ul className="karya">
          {KARTU.map((k) => (
            <li key={k.id} className={`karya__${k.id}`}>
              <div className="karya__alas">{k.gambar}</div>
              <div className="karya__isi">
                <h3>{k.judul}</h3>
                <p>{k.isi}</p>
                {k.demo && (
                  <a className="kedua" href={k.demo}>
                    Coba {k.judul.toLowerCase()}
                    <Ikon nama="panah" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
