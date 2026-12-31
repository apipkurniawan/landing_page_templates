const MEREK = ["Honda", "Yamaha", "Suzuki", "Kawasaki", "Vespa", "TVS"];

export function Merek() {
  return (
    <section className="merek" aria-label="Merek yang kami tangani">
      <div className="wrap">
        <p>Biasa kami tangani</p>
        <ul>
          {MEREK.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
