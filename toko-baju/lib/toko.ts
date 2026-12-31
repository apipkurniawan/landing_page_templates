// Ganti isi berkas ini dengan data toko Anda.
export const TOKO = {
  nama: "Serasi",
  // Kode negara tanpa tanda plus, misalnya 62812xxxxxxx.
  // Selama kosong, tombol tetap membuka WhatsApp tetapi pembeli harus memilih kontaknya sendiri.
  whatsapp: "",
};

export const tautanWa = (pesan: string) => `https://wa.me/${TOKO.whatsapp}?text=${encodeURIComponent(pesan)}`;

export const rupiah = (n: number) => `Rp ${n.toString().replace(/\B(?=(\d{3})+$)/g, ".")}`;
