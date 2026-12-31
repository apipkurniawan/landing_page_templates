import { CekMotor } from "./CekMotor";
import { GambarMotor } from "./GambarMotor";
import { StatusBuka } from "./StatusBuka";
import { TombolUtama } from "./Tombol";

export function Hero() {
  return (
    <section className="hero pola">
      <div className="wrap">
        <StatusBuka />
        <h1>
          Motor beres, <span className="hl">biayanya jelas</span> <br className="lebar" />
          sebelum dikerjakan
        </h1>
        <p className="hero__sub">Kami cek dulu, Anda setujui biayanya, baru kunci pas bergerak.</p>
        <CekMotor>
          <GambarMotor />
        </CekMotor>
        <div className="ajak" id="ajak-hero">
          <TombolUtama>Booking servis</TombolUtama>
          {/* <p>
            <b>Cek awal gratis.</b> Batal sebelum dikerjakan tidak dikenai biaya.
          </p> */}
        </div>
      </div>
    </section>
  );
}
