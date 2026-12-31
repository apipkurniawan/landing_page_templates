# My Bengkel (Next.js)

Landing page bengkel motor. Next.js App Router, TypeScript, tanpa pustaka tampilan tambahan.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # versi produksi
npm start
```

## Yang biasanya diganti

| Apa | Di mana |
|---|---|
| Nama, WhatsApp, alamat, peta, jam buka | `BENGKEL` di `lib/bengkel.ts` |
| Harga dan lama pengerjaan | `LAYANAN` di `lib/bengkel.ts` (dipakai kartu layanan dan Hitung biaya) |
| Teks tiap bagian | `components/`, satu file per bagian |
| Warna, ukuran, animasi | `app/globals.css` |

## Susunan

- `app/page.tsx` menyusun bagian halaman; `app/layout.tsx` memuat font dan metadata.
- Komponen yang berjalan di browser hanya `StatusBuka`, `CekMotor`, `HitungBiaya`, `TabelJam`, dan `BarMobile`. Sisanya HTML statis.
- Jam buka dihitung di browser lewat `lib/useMenit.ts`, karena HTML-nya sudah jadi sejak build.
