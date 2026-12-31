import type { ReactNode } from "react";
import type { IdLayanan } from "@/lib/bengkel";

export const SAMPUL: Record<IdLayanan, ReactNode> = {
  oli: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#12332D" />
      <path d="M60 170V74q0-12 12-12h30l14-22h38l8 22q12 4 12 18v90z" fill="#D8FF3D" />
      <rect x="118" y="24" width="34" height="20" rx="5" fill="#0B0B0C" />
      <rect x="78" y="92" width="78" height="58" rx="9" fill="#0B0B0C" />
      <text x="117" y="130" textAnchor="middle" fontWeight="700" fontSize="25" fill="#D8FF3D">
        10W
      </text>
      <path d="M242 44c22 30 34 46 34 64a34 34 0 0 1-68 0c0-18 12-34 34-64z" fill="#F5B83D" />
      <path d="M226 110a17 17 0 0 0 15 17" stroke="#FFFEF9" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  ),
  cvt: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#D8FF3D" />
      <path d="M102 38L236 51M102 132L236 119" stroke="#0B0B0C" strokeWidth="15" />
      <circle cx="100" cy="85" r="47" fill="none" stroke="#0B0B0C" strokeWidth="15" />
      <circle cx="100" cy="85" r="34" fill="#F6F4F1" />
      <circle cx="100" cy="85" r="24" fill="none" stroke="#0B0B0C" strokeWidth="5" strokeDasharray="12 13.130" />
      <circle cx="100" cy="85" r="9" fill="#0B0B0C" />
      <circle cx="236" cy="85" r="34" fill="#12332D" stroke="#0B0B0C" strokeWidth="15" />
      <circle cx="236" cy="85" r="9" fill="#D8FF3D" />
    </svg>
  ),
  rem: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#C3D4CC" />
      <circle cx="165" cy="96" r="66" fill="none" stroke="#F6F4F1" strokeWidth="34" />
      <circle cx="165" cy="96" r="72" fill="none" stroke="#12332D" strokeWidth="7" strokeDasharray="7 21.270" />
      <circle cx="165" cy="96" r="58" fill="none" stroke="#12332D" strokeWidth="7" strokeDasharray="7 23.370" />
      <circle cx="165" cy="96" r="34" fill="#12332D" />
      <circle cx="165" cy="96" r="11" fill="#C3D4CC" />
      <path d="M212 26q42 18 48 66l-38 6q-4-26-28-38z" fill="#0B0B0C" />
      <circle cx="234" cy="62" r="7" fill="#D8FF3D" />
    </svg>
  ),
  rantai: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#0B0B0C" />
      <circle cx="90" cy="85" r="48" fill="#D8FF3D" />
      <circle cx="90" cy="85" r="51" fill="none" stroke="#D8FF3D" strokeWidth="13" strokeDasharray="8 8.020" />
      <g fill="#0B0B0C">
        <circle cx="90" cy="59" r="8" />
        <circle cx="90" cy="111" r="8" />
        <circle cx="64" cy="85" r="8" />
        <circle cx="116" cy="85" r="8" />
        <circle cx="90" cy="85" r="10" />
      </g>
      <path
        d="M92 24L340 52M92 146L340 118"
        stroke="#C3D4CC"
        strokeWidth="13"
        strokeDasharray="20 5"
        strokeLinecap="butt"
      />
      <path
        d="M92 24L340 52M92 146L340 118"
        stroke="#0B0B0C"
        strokeWidth="5"
        strokeDasharray="5 20"
        strokeDashoffset="-7.500"
      />
    </svg>
  ),
  ban: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#2B5A4F" />
      <rect x="104" y="-30" width="122" height="230" rx="46" fill="#0B0B0C" />
      <path d="M165-10V190" stroke="#2B5A4F" strokeWidth="7" />
      <path
        d="M152 6l-36-20M152 40l-38-20M152 74l-38-20M152 108l-38-20M152 142l-38-20M152 176l-38-20M178 6l36-20M178 40l38-20M178 74l38-20M178 108l38-20M178 142l38-20M178 176l38-20"
        stroke="#6E9488"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M250 54l38 0M250 85h50M250 116h38M80 54H42M80 85H30M80 116H42"
        stroke="#D8FF3D"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  ),
  tuneup: (
    <svg className="sampul" viewBox="0 0 330 170" aria-hidden="true">
      <rect width="330" height="170" fill="#F6F4F1" />
      <g transform="translate(28 85)">
        <rect x="0" y="-13" width="26" height="26" rx="6" fill="#0B0B0C" />
        <path d="M26-19h86q8 0 8 8v22q0 8-8 8H26z" fill="#FFF" stroke="#0B0B0C" strokeWidth="5" />
        <path d="M46-18v36M62-18v36M78-18v36" stroke="#0B0B0C" strokeWidth="5" />
        <rect x="120" y="-31" width="40" height="62" rx="7" fill="#12332D" />
        <rect x="160" y="-21" width="50" height="42" fill="#9DB7AD" />
        <path d="M170-21v42M182-21v42M194-21v42" stroke="#12332D" strokeWidth="5" />
        <path d="M210 0h13M210-17h28V-5" stroke="#0B0B0C" strokeWidth="7" fill="none" />
        <path d="M248-8l24-12M252 5h30M246 18l22 13" stroke="#5E7700" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  ),
};
