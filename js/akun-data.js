// ============================================================
// DATA AKUN GAME - PROWL Store
// Tambah akun baru: salin satu blok { ... }, ganti isinya.
// game: "undawn" | "nte" | "silverpalace" | "vampir"
// foto: daftar gambar (foto pertama jadi sampul)
// status: "tersedia" | "terjual"
// ============================================================
const AAQ_AKUN = [
  {
    id: "contoh-ud-001",
    kode: "UD-001",
    game: "undawn",
    gameNama: "Garena Undawn",
    judul: "CONTOH | Akun Undawn Lv 60 | Senjata SSR | Server SEA",
    level: 60,
    server: "SEA",
    loginVia: "Email",
    harga: 150000,
    hargaCoret: 200000,
    foto: ["images/banner1.jpg", "images/banner2.jpg"],
    spesifikasi: [
      "Birthday: Unset",
      "Login via: Email",
      "Server: SEA",
      "Level: 60"
    ],
    deskripsi: "Ini akun contoh untuk melihat tampilan fitur. Hapus atau ganti dengan akun aslimu di js/akun-data.js.",
    status: "tersedia"
  }
];

// Kode promo: { "KODE": persenDiskon }
const AAQ_PROMO = {
  // "PROWL10": 10
};

// Metode pembayaran checkout akun
// feePersen: persen dari harga, feeTetap: rupiah tetap
const AAQ_PAYMENT_METHODS = [
  { id: "shopeepay", nama: "ShopeePay", feePersen: 3, feeTetap: 0 },
  { id: "ovo", nama: "OVO", feePersen: 3, feeTetap: 0 },
  { id: "dana", nama: "DANA", feePersen: 2, feeTetap: 0 },
  { id: "qris", nama: "QRIS", feePersen: 0.7, feeTetap: 500 },
  { id: "mandiri", nama: "MANDIRI", feePersen: 0, feeTetap: 4500 },
  { id: "bca", nama: "BCA", feePersen: 0, feeTetap: 4500 },
  { id: "bni", nama: "BNI", feePersen: 0, feeTetap: 3500 },
  { id: "bri", nama: "BRI", feePersen: 0, feeTetap: 3500 },
  { id: "indomaret", nama: "Indomaret", feePersen: 0, feeTetap: 3500 },
  { id: "alfamart", nama: "Alfamart", feePersen: 0, feeTetap: 3500 }
];

// Nomor WhatsApp admin (untuk nego harga)
const AAQ_WA_ADMIN = "6285137997544";
