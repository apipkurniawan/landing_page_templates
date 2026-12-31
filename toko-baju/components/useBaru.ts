"use client";

import { useEffect, useState } from "react";

/** Menandai "barang baru saja masuk" selama 1,4 detik. */
export function useBaru() {
  const [n, setN] = useState(0);
  const [baru, setBaru] = useState(false);
  useEffect(() => {
    if (!n) return;
    const t = setTimeout(() => setBaru(false), 1400);
    return () => clearTimeout(t);
  }, [n]);
  return [baru, () => { setBaru(true); setN((x) => x + 1); }] as const;
}
