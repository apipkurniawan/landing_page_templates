"use client";

import { useSyncExternalStore } from "react";

const MENIT = 60_000;

function langganan(segarkan: () => void) {
  const id = setInterval(segarkan, MENIT / 4);
  return () => clearInterval(id);
}
const sekarang = () => Math.floor(Date.now() / MENIT) * MENIT;
const diServer = () => null;

/**
 * Waktu sekarang, dibulatkan ke menit. Nilainya null saat prerender dan hydration,
 * karena HTML dibuat saat build dan belum tahu jam berapa halaman akan dibuka.
 */
export const useMenit = () => useSyncExternalStore<number | null>(langganan, sekarang, diServer);
