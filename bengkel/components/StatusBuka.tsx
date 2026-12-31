"use client";

import { BENGKEL } from "@/lib/bengkel";
import { statusBuka } from "@/lib/jam";
import { useMenit } from "@/lib/useMenit";

export function StatusBuka() {
  const menit = useMenit();
  const { buka, teks } = menit === null ? { buka: false, teks: BENGKEL.ringkasanJam } : statusBuka(menit);
  return (
    <p className={buka ? "pill buka" : "pill"}>
      <i className="lampu" />
      <span>{teks}</span>
    </p>
  );
}
