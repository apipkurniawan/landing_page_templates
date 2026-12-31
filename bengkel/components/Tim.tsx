import { Kepala } from "./Kepala";

const TIM = [
  { peran: "Kepala mekanik", tugas: "Memeriksa ulang setiap motor sebelum diserahkan." },
  { peran: "Mekanik mesin", tugas: "Oli, tune up, CVT, dan suara yang tidak wajar." },
  { peran: "Mekanik kaki-kaki", tugas: "Rem, ban, rantai, dan sokbreker." },
  { peran: "Penerima servis", tugas: "Mencatat keluhan dan menghubungi Anda." },
];

export function Tim() {
  return (
    <section className="sec" id="tim">
      <div className="wrap">
        <Kepala judul="Satu motor," sorot="satu penanggung jawab">
          Nama mekaniknya tertulis di nota, jadi Anda tahu harus bertanya ke siapa.
        </Kepala>
        <div className="bento">
          <article className="b-tim">
            <h3>Yang memegang motor Anda</h3>
            <ul>
              {TIM.map((t) => (
                <li key={t.peran}>
                  <b>{t.peran}</b>
                  <span>{t.tugas}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="b-lihat">
            <svg viewBox="0 0 400 210" aria-hidden="true">
              <path d="M20 210V36q0-16 16-16h328q16 0 16 16v174z" fill="#12332D" />
              <path d="M20 60h360M20 84h360" stroke="#1F4A40" strokeWidth="4" />
              <path d="M200 20v26" stroke="#CFDDD6" strokeWidth="4" />
              <path d="M168 62q0-18 32-18t32 18z" fill="#F6F4F1" />
              <path d="M168 62h64l52 148H116z" fill="#D8FF3D" opacity=".2" />
              <g fill="none" stroke="#F6F4F1" strokeWidth="7">
                <circle cx="146" cy="164" r="25" />
                <circle cx="256" cy="164" r="25" />
              </g>
              <path
                d="M146 164l42-6 26 0 22-48M178 132l-44-12M182 134h42"
                stroke="#D8FF3D"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <rect x="96" y="193" width="208" height="17" fill="#CFDDD6" />
              <g fill="none" stroke="#6E9488" strokeWidth="6" strokeLinecap="round">
                <path d="M50 106v44M66 106v30M82 106v52M326 106v30M342 106v52M358 106v38" />
              </g>
            </svg>
            <h3>Area kerja terbuka</h3>
            <p>Ruang tunggu menghadap langsung ke tempat motor dikerjakan.</p>
          </article>
          <article className="b-tunggu">
            <h3>Sambil menunggu</h3>
            <ul>
              <li>Wi-Fi dan colokan</li>
              <li>Air minum dan kopi</li>
              <li>Musala dan toilet</li>
            </ul>
          </article>
          <article className="b-part">
            <h3>Pilih sendiri part-nya</h3>
            <p>
              Untuk part yang harus diganti, kami sebutkan pilihannya beserta selisih harganya. Anda yang menentukan.
            </p>
            <ul>
              <li>Asli pabrikan</li>
              <li>Setara asli</li>
              <li>Bawa sendiri</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
