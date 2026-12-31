import type { Metadata } from "next";
import { Stok } from "./Stok";
import "./stok.css";

export const metadata: Metadata = { title: "Stok gudang" };

export default function HalamanStok() {
  return <Stok />;
}
