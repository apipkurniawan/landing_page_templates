const LANGKAH = [
  { judul: "Ngobrol", isi: "Ceritakan usaha dan masalahnya. Tidak perlu tahu istilah teknis." },
  { judul: "Dirancang", isi: "Alur dan tampilannya Anda lihat dulu, sebelum saya menulis kode." },
  { judul: "Dibangun", isi: "Hasilnya bisa dibuka dan dicoba selama pengerjaan berjalan." },
  { judul: "Serah terima", isi: "Website online. Akses dan kodenya Anda yang pegang." },
];

export function Langkah() {
  return (
    <section className="sec pola" id="cara-kerja">
      <div className="wrap">
        <div className="kepala">
          <h2>
            Dari obrolan pertama <span className="hl">sampai serah terima</span>
          </h2>
        </div>
        <ol className="langkah">
          {LANGKAH.map((l) => (
            <li key={l.judul}>
              <h3>{l.judul}</h3>
              <p>{l.isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
