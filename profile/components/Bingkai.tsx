import Image, { type StaticImageData } from "next/image";

type Props = { src: StaticImageData; alt: string; sizes: string; coret?: boolean; utama?: boolean };

/** Jendela browser berisi mockup desktop. */
export function Jendela({ src, alt, sizes, coret, utama }: Props) {
  return (
    <div className={coret ? "jendela coret" : "jendela"}>
      <div className="jendela__bar">
        <i />
        <i />
        <i />
      </div>
      <Image src={src} alt={alt} sizes={sizes} preload={utama} />
    </div>
  );
}

/** Ponsel berisi mockup mobile. alas: warna strip di atas layar, disamakan dengan warna aplikasinya. */
export function Ponsel({ src, alt, sizes, coret, utama, alas = "#fff" }: Props & { alas?: string }) {
  return (
    <div className={coret ? "ponsel coret" : "ponsel"}>
      <div className="ponsel__badan" style={{ background: alas }}>
        <i />
        <Image src={src} alt={alt} sizes={sizes} preload={utama} />
      </div>
    </div>
  );
}
