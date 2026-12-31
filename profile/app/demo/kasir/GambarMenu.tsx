export type Bentuk = "gelas" | "cangkir" | "piring" | "potong";

export function GambarMenu({ bentuk, warna }: { bentuk: Bentuk; warna: string }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      {bentuk === "gelas" && (
        <>
          <path d="M66 4l-6 26" stroke="#E5482D" strokeWidth="5" strokeLinecap="round" />
          <path d="M38 18h44l-6 62q-1 6-7 6H51q-6 0-7-6z" fill="#fff" />
          <path d="M41 36h38l-4 42q-1 4-5 4H50q-4 0-5-4z" fill={warna} />
          <rect x="47" y="40" width="12" height="12" rx="3" fill="#fff" opacity=".5" transform="rotate(-10 53 46)" />
          <rect x="61" y="46" width="12" height="12" rx="3" fill="#fff" opacity=".35" transform="rotate(14 67 52)" />
        </>
      )}
      {bentuk === "cangkir" && (
        <>
          <ellipse cx="58" cy="78" rx="42" ry="7" fill="#fff" />
          <path d="M82 38h8q12 0 12 12t-14 12h-8" fill="none" stroke="#fff" strokeWidth="7" />
          <path d="M28 30h60v18q0 28-30 28T28 48z" fill="#fff" />
          <ellipse cx="58" cy="31" rx="30" ry="8" fill={warna} />
          <path d="M50 18q-5-6 0-12M64 18q-5-6 0-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
      {bentuk === "piring" && (
        <>
          <ellipse cx="60" cy="58" rx="52" ry="24" fill="#fff" />
          <path d="M24 54q6-34 38-34t34 34q-12 12-36 12T24 54z" fill={warna} />
          <circle cx="68" cy="34" r="13" fill="#fff" />
          <circle cx="68" cy="34" r="6" fill="#FFC53D" />
          <path d="M34 50l10-6M48 58l9-3M82 54l8-5" stroke="#5E8C31" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {bentuk === "potong" && (
        <>
          <ellipse cx="60" cy="66" rx="50" ry="17" fill="#fff" />
          <rect x="22" y="38" width="44" height="22" rx="10" fill={warna} transform="rotate(-12 44 49)" />
          <rect x="52" y="42" width="44" height="22" rx="10" fill={warna} transform="rotate(10 74 53)" />
          <rect x="38" y="22" width="44" height="22" rx="10" fill={warna} />
          <path d="M46 30h20M32 52l20-5M64 52l20 4" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        </>
      )}
    </svg>
  );
}
