import type { Metadata } from "next";
import { Kasir } from "./Kasir";
import "./kasir.css";

export const metadata: Metadata = { title: "Kasir toko" };

export default function HalamanKasir() {
  return <Kasir />;
}
