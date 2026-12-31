"use client";

import { useState } from "react";
import { PROFIL, tautanWa } from "@/lib/profil";
import { Tombol } from "./Tombol";

const BUTUH = ["Website usaha", "Toko online", "Aplikasi", "Konsultasi IT"];

export function Kontak() {
  const [butuh, setButuh] = useState(BUTUH[0]);
  const [nama, setNama] = useState("");
  const [cerita, setCerita] = useState("");

  const pesan = [
    `Halo ${PROFIL.panggilan}${nama.trim() ? `, saya ${nama.trim()}` : ""}.`,
    `Saya butuh ${butuh[0].toLowerCase()}${butuh.slice(1)}.`,
    cerita.trim() || "Boleh ngobrol dulu?",
  ].join(" ");

  return (
    <section className="kubah" id="kontak">
      <div className="wrap">
        <div className="kontak">
          <div className="kontak__isi">
            <h2>Usaha Anda perlu dibantu apa?</h2>
            <fieldset>
              <legend>Saya butuh</legend>
              {BUTUH.map((b) => (
                <label key={b}>
                  <input type="radio" name="butuh" checked={b === butuh} onChange={() => setButuh(b)} />
                  <span>{b}</span>
                </label>
              ))}
            </fieldset>
            <label className="kolom">
              <span>Nama Anda</span>
              <input type="text" autoComplete="name" value={nama} onChange={(e) => setNama(e.target.value)} />
            </label>
            <label className="kolom">
              <span>Ceritakan singkat</span>
              <textarea
                rows={3}
                placeholder="Misalnya: saya punya toko kue dan pesanan sering tercecer di chat."
                value={cerita}
                onChange={(e) => setCerita(e.target.value)}
              />
            </label>
          </div>
          <div className="kontak__chat">
            <p>Pesan yang akan terkirim</p>
            <blockquote>{pesan}</blockquote>
            <Tombol href={tautanWa(pesan)}>Kirim lewat WhatsApp</Tombol>
          </div>
        </div>
        <footer>
          <ul>
            <li>
              <a href="#template">Template</a>
            </li>
            <li>
              <a href="#layanan">Layanan</a>
            </li>
            <li>
              <a href="#ui-ux">UI dan UX</a>
            </li>
            <li>
              <a href="#arsitektur">Arsitektur sistem</a>
            </li>
            <li>
              <a href="#tanya">Tanya jawab</a>
            </li>
          </ul>
          <p className="wordmark">{PROFIL.nama}</p>
        </footer>
      </div>
    </section>
  );
}
