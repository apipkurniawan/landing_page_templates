import Link from "next/link";

export default function TidakAda() {
  return (
    <main className="tidak-ada">
      <h1>Halaman ini tidak ada</h1>
      <p className="redup">Mungkin tautannya salah ketik, atau barangnya sudah tidak dijual.</p>
      <Link className="tombol" href="/">
        Kembali ke toko
      </Link>
    </main>
  );
}
