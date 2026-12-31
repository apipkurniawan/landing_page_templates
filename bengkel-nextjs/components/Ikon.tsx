type NamaIkon = "panah" | "plus" | "cek" | "mur";

/** Dipasang sekali di layout; Ikon hanya merujuk ke sini. */
export function SpriteIkon() {
  return (
    <svg width="0" height="0" className="defs" aria-hidden="true">
      <symbol id="i-panah" viewBox="0 0 24 24">
        <path
          d="M5 12h14M13 6l6 6-6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </symbol>
      <symbol id="i-cek" viewBox="0 0 24 24">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-mur" viewBox="0 0 40 40">
        <rect width="40" height="40" rx="11" fill="#D8FF3D" />
        <path d="M20 7l11.3 6.5v13L20 33 8.7 26.5v-13z" fill="#0B0B0C" />
        <circle cx="20" cy="20" r="5.5" fill="#D8FF3D" />
      </symbol>
    </svg>
  );
}

export function Ikon({ nama }: { nama: NamaIkon }) {
  return (
    <svg>
      <use href={`#i-${nama}`} />
    </svg>
  );
}
