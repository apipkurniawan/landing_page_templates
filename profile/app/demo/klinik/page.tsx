import type { Metadata } from "next";
import { Klinik } from "./Klinik";
import "./klinik.css";

export const metadata: Metadata = { title: "Janji temu klinik" };

export default function HalamanKlinik() {
  return <Klinik />;
}
