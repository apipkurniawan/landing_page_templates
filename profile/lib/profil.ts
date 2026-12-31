export const PROFIL = {
  nama: "Apip Kurniawan",
  panggilan: "Apip",
  peran: "Software developer dan konsultan IT",
  // Isi nomor WhatsApp dengan kode negara tanpa tanda plus, misalnya 62812xxxxxxx.
  // Selama kosong, tombol tetap membuka WhatsApp tetapi pengirim harus memilih kontaknya sendiri.
  whatsapp: "",
};

export const tautanWa = (pesan: string) => `https://wa.me/${PROFIL.whatsapp}?text=${encodeURIComponent(pesan)}`;

export const SAPA = "Halo Apip, saya ingin membuat website. Boleh ngobrol dulu?";
