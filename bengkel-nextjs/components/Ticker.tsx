const ISI = [
  "Matic, bebek, dan sport",
  "Part lama dikembalikan",
  "Boleh lihat pengerjaannya",
  "Servis bergaransi 30 hari",
];

export function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker__run">
        {/* tiga salinan supaya putarannya tidak terputus; hanya yang pertama dibaca pembaca layar */}
        {[0, 1, 2].map((n) => (
          <p key={n} aria-hidden={n > 0 || undefined}>
            <b>Biaya disepakati sebelum dikerjakan</b>
            {ISI.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
