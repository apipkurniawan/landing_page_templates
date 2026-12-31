import type { CSSProperties } from "react";

const pusat = (x: number, y: number) => ({ "--cx": `${x}px`, "--cy": `${y}px` }) as CSSProperties;

/** Motor yang melaju. Gerakannya (roda, jalan, bodi, asap) diatur di globals.css bagian "Motor melaju". */
export function GambarMotor() {
  return (
    <svg
      className="motor"
      viewBox="0 0 900 480"
      role="img"
      aria-label="Ilustrasi motor tampak samping dengan enam titik pengecekan"
    >
      <defs>
        <linearGradient id="sorot" x1="0" x2="1">
          <stop offset="0" stopColor="#D8FF3D" stopOpacity=".6" />
          <stop offset="1" stopColor="#D8FF3D" stopOpacity="0" />
        </linearGradient>
        <clipPath id="karter">
          <path d="M362 292h120q22 0 22 22v22q0 34-34 34H372q-34 0-34-34v-20q0-24 24-24z" />
        </clipPath>
      </defs>
      <path className="jalan" d="M-292 464H2044" stroke="#2B5A4F" strokeWidth="5" strokeDasharray="70 76" strokeLinecap="round" />

      <g className="laju">
      <ellipse cx="452" cy="446" rx="350" ry="10" fill="#071C16" opacity=".6" />
      <path className="beam" d="M642 168L900 96v200L642 202z" fill="url(#sorot)" />

      <g className="asap" fill="#CFDDD6">
        <circle cx="158" cy="370" r="9" />
        <circle cx="158" cy="370" r="9" />
        <circle cx="158" cy="370" r="9" />
      </g>

      {/* roda belakang */}
      <g className="roda" style={pusat(255, 350)}>
        <circle cx="255" cy="350" r="80" fill="none" stroke="#050F0C" strokeWidth="26" />
        <circle
          className="tapak"
          cx="255"
          cy="350"
          r="90"
          fill="none"
          stroke="#2B5A4F"
          strokeWidth="5"
          strokeDasharray="10 8.85"
        />
        <circle cx="255" cy="350" r="64" fill="none" stroke="#9DB7AD" strokeWidth="6" />
        <path d="M255 288v124M201.300 319l107.400 62M201.300 381l107.400-62" stroke="#9DB7AD" strokeWidth="7" />
        <circle cx="255" cy="350" r="31" fill="#183D35" stroke="#CFDDD6" strokeWidth="7" strokeDasharray="6 4.820" />
      </g>
      <circle cx="255" cy="350" r="10" fill="#F6F4F1" />

      {/* roda depan */}
      <g className="roda" style={pusat(660, 350)}>
        <circle cx="660" cy="350" r="80" fill="none" stroke="#050F0C" strokeWidth="26" />
        <circle
          className="tapak"
          cx="660"
          cy="350"
          r="90"
          fill="none"
          stroke="#2B5A4F"
          strokeWidth="5"
          strokeDasharray="10 8.85"
        />
        <circle cx="660" cy="350" r="64" fill="none" stroke="#9DB7AD" strokeWidth="6" />
        <path d="M660 288v124M606.300 319l107.400 62M606.300 381l107.400-62" stroke="#9DB7AD" strokeWidth="7" />
      </g>
      <g className="cakram">
        <circle cx="660" cy="350" r="40" fill="none" stroke="#CFDDD6" strokeWidth="13" />
        <circle className="roda" style={pusat(660, 350)} cx="660" cy="350" r="40" fill="none" stroke="#12332D" strokeWidth="5" strokeDasharray="5 10.700" />
      </g>
      <path d="M618 316q-16 24-8 50l19-6q-5-18 6-34z" fill="#F6F4F1" />
      <circle cx="660" cy="350" r="10" fill="#F6F4F1" />

      {/* lengan ayun dan rantai */}
      <path d="M255 350L402 326" stroke="#F6F4F1" strokeWidth="15" strokeLinecap="round" />
      <path
        className="rantai"
        d="M253 319L398 311M398 341L257 381"
        stroke="#A7BDB4"
        strokeWidth="6"
        strokeDasharray="7 4"
        fill="none"
      />

      <g className="bodi">
      {/* rangka */}
      <path
        d="M558 176L494 356M558 176L372 226L398 322M372 226L230 196"
        stroke="#F6F4F1"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* sokbreker belakang */}
      <path d="M340 224L298 338" stroke="#CFDDD6" strokeWidth="8" strokeLinecap="round" />
      <path d="M334 240L303 324" stroke="#D8FF3D" strokeWidth="21" strokeDasharray="5 5" />

      {/* knalpot */}
      <path
        d="M474 262q52 8 38 64-12 58-74 62H340"
        stroke="#9DB7AD"
        strokeWidth="15"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M352 374L176 358q-12 0-13 13t11 16l176 15z" fill="#CFDDD6" />
      <path d="M330 378l-128-10" stroke="#6E9488" strokeWidth="5" strokeLinecap="round" />

      {/* mesin */}
      <g>
        <path d="M400 296l-6-74q0-8 8-9l66-8q9 0 10 8l8 83z" fill="#46766A" />
        <path
          d="M388 230l100-12M389 246l101-11M391 262l101-11M392 278l102-10"
          stroke="#C3D4CC"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M362 292h120q22 0 22 22v22q0 34-34 34H372q-34 0-34-34v-20q0-24 24-24z" fill="#2B5A4F" />
        <g clipPath="url(#karter)">
          <rect className="oli" x="330" y="288" width="180" height="90" fill="#D8FF3D" />
        </g>
        <path
          d="M362 292h120q22 0 22 22v22q0 34-34 34H372q-34 0-34-34v-20q0-24 24-24z"
          fill="none"
          stroke="#6E9488"
          strokeWidth="4"
        />
        <circle cx="458" cy="331" r="29" fill="#12332D" stroke="#CFDDD6" strokeWidth="5" />
        <circle cx="458" cy="331" r="12" fill="none" stroke="#6E9488" strokeWidth="4" />
        <circle className="roda gir" style={pusat(398, 326)} cx="398" cy="326" r="17" fill="#12332D" stroke="#CFDDD6" strokeWidth="6" strokeDasharray="5 3.900" />
      </g>

      {/* garpu depan, spatbor */}
      <path d="M660 350L590 150" stroke="#F6F4F1" strokeWidth="14" strokeLinecap="round" />
      <path d="M660 350L631 266" stroke="#9DB7AD" strokeWidth="21" strokeLinecap="round" />
      <path d="M588 276a104 104 0 0 1 150 4" stroke="#D8FF3D" strokeWidth="13" fill="none" strokeLinecap="round" />

      {/* jok, buntut, tangki */}
      <path d="M196 176q-8-16 10-15 60 8 106 20l74 14-2 32-126-10q-42-6-62-41z" fill="#050F0C" />
      <path d="M212 206q20 16 48 20l114 10-2-18-116-9q-26-2-44-3z" fill="#D8FF3D" />
      <path d="M192 170l-12 6 8 20 14 0z" fill="#E2604A" />
      <path
        d="M368 190c14-46 60-62 112-58 48 3 80 18 92 40 6 14-6 32-28 36l-60 10-104 8c-14-4-18-18-12-36z"
        fill="#D8FF3D"
      />
      <path d="M392 188c20-26 56-32 96-30 34 1 56 8 68 18-30 14-94 22-164 12z" fill="#0B0B0C" opacity=".9" />
      <circle cx="468" cy="129" r="11" fill="#0B0B0C" stroke="#CFDDD6" strokeWidth="4" />

      {/* busi */}
      <path d="M436 248q-2-20-22-26" stroke="#050F0C" strokeWidth="6" fill="none" />
      <circle cx="436" cy="248" r="12" fill="#F6F4F1" stroke="#050F0C" strokeWidth="5" />
      <path
        className="api"
        d="M408 234l-18-10M405 256l-20 5M464 234l18-10M467 256l20 5M424 276l-8 16M448 276l8 16"
        stroke="#D8FF3D"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* stang dan lampu */}
      <path
        d="M590 152l-14-42-46-12"
        stroke="#F6F4F1"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M546 102l-34-9" stroke="#050F0C" strokeWidth="17" strokeLinecap="round" />
      <path d="M582 108l-14-36" stroke="#CFDDD6" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="562" cy="62" rx="24" ry="13" fill="#050F0C" stroke="#CFDDD6" strokeWidth="4" />
      <path d="M606 154q30-6 40 10v40q-10 14-38 8-16-8-14-30 2-20 12-28z" fill="#0B0B0C" />
      <path className="kaca" d="M634 158q12 2 14 12v28q-3 10-14 11z" fill="#CFDDD6" />
      </g>
      </g>
    </svg>
  );
}
