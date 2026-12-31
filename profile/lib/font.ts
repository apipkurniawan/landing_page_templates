import { Caveat, Google_Sans, Google_Sans_Code } from "next/font/google";

const sans = Google_Sans({ subsets: ["latin"], variable: "--font-gs", adjustFontFallback: false });
const mono = Google_Sans_Code({ subsets: ["latin"], variable: "--font-gsc", preload: false, adjustFontFallback: false });
const pena = Caveat({ subsets: ["latin"], variable: "--font-pena", preload: false });

export const KELAS_FONT = `${sans.variable} ${mono.variable} ${pena.variable}`;
