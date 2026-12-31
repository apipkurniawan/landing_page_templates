const JALUR = {
  panah: "M5 12h14M13 6l6 6-6 6",
  geser: "M9 6l-6 6 6 6M15 6l6 6-6 6",
  cek: "M5 12.500l4.500 4.500L19 7.500",
  plus: "M12 5v14M5 12h14",
  kode: "M8.500 6L3 12l5.500 6M15.500 6l5.500 6-5.500 6",
};

export function Ikon({ nama }: { nama: keyof typeof JALUR }) {
  return (
    <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={JALUR[nama]} />
    </svg>
  );
}
