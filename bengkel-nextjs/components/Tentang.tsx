import { BENGKEL } from "@/lib/bengkel";

export function Tentang() {
  return (
    <section className="sec bone" id="tentang">
      <div className="wrap">
        <article className="surat">
          <h2>
            Bengkel ini dibuat karena satu kalimat: <span className="hl">“Lho, kok jadi segini?”</span>
          </h2>
          <p>
            Hampir semua orang pernah mengalaminya. Datang untuk ganti oli, pulang membawa nota yang panjangnya tidak
            disangka. Bukan soal mahalnya. Soal tidak pernah ditanya.
          </p>
          <p>
            {BENGKEL.nama} kami jalankan dengan urutan yang dibalik.{" "}
            <mark>Motor dicek, temuannya ditunjukkan, biayanya disepakati, baru dikerjakan.</mark> Kalau di tengah jalan
            ada yang lain, kami berhenti dan menghubungi Anda dulu.
          </p>
          <p>
            Kami menangani motor harian: matic yang dipakai antar anak sekolah, bebek yang dipakai kerja, sport yang
            dipakai akhir pekan. Semuanya diperlakukan sama, dengan daftar cek yang sama.
          </p>
          <dl>
            <div>
              <dt>Yang kami kejar</dt>
              <dd>Pemilik motor paham kondisi motornya sendiri, tanpa harus mengerti mesin.</dd>
            </div>
            <div>
              <dt>Yang kami jaga</dt>
              <dd>Tidak ada pekerjaan tanpa persetujuan, dan tidak ada part yang diganti diam-diam.</dd>
            </div>
          </dl>
          <p className="paraf">
            Kepala bengkel,
            <br />
            {BENGKEL.nama}
          </p>
        </article>
      </div>
    </section>
  );
}
