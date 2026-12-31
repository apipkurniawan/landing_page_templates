const JALUR = {
  menu: "M4 8h16M4 16h16",
  tutup: "M6 6l12 12M18 6 6 18",
  hati: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z",
  tas: "M5.5 8.5h13l.9 11.5H4.6zM8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5",
  plus: "M12 6v12M6 12h12",
  kurang: "M6 12h12",
  kiri: "M14.5 6l-6 6 6 6",
  kanan: "M9.5 6l6 6-6 6",
  jeda: "M9 7v10M15 7v10",
  main: "M9 6.5v11l8.5-5.5z",
  centang: "M5.5 12.5l4.3 4.3 8.7-9.3",
};

export default function Ikon({ n, u = 24, isi }: { n: keyof typeof JALUR; u?: number; isi?: boolean }) {
  return (
    <svg width={u} height={u} viewBox="0 0 24 24" fill={isi ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={JALUR[n]} />
    </svg>
  );
}
