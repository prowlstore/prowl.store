// =====================================================
// DATA KATALOG PROWL (satu-satunya sumber data game)
// Dipakai oleh games.html (daftar game) dan detail-game.html (halaman detail).
// Untuk menambah game baru: salin satu blok game di bawah, ganti key,
// title, icon, urls, dan isi produknya.
// =====================================================
const AAQ_CATALOG = {
  undawn: {
    title: "Garena Undawn",
    icon: "images/icon.jpg",
    urls: {
      currency: "undawn-gold.html",
      joki: "jasa-joki-undawn.html",
      item: "item-game-undawn.html",
      akun: "akun-undawn.html"
    },
    currency: [],
    joki: [],
    item: [],
    akun: []
  },
  nte: {
    title: "Neverness to Everness",
    icon: "images/nte-icon.jpg",
    urls: {
      currency: null,
      joki: "jasa-joki-nte.html",
      item: "item-game-nte.html",
      akun: "akun-nte.html"
    },
    currency: [],
    joki: [],
    item: [],
    akun: []
  }
,
  silverpalace: {
    title: "Silver Palace",
    icon: "images/silverpalace-icon.jpg",
    currencyLabel: "Silver Palace Crystal",
    currencyUnit: "/paket",
    urls: {
      currency: "silverpalace-topup.html",
      joki: "jasa-joki-silverpalace.html",
      item: "item-game-silverpalace.html",
      akun: "akun-silverpalace.html"
    },
    currency: [],
    joki: [
      {"id": 1, "nama": "Explore Map 100% - Morgue Street (4 Map)", "harga": 85000, "dollar": "$5", "isi": "", "img": "images/district-morgue-street.jpg"},
      {"id": 2, "nama": "Explore Map 100% - Four Crowns Street (6 Map)", "harga": 125000, "dollar": "$7", "isi": "", "img": "images/district-four-crowns-street.jpg"},
      {"id": 3, "nama": "Explore Map 100% - Dayfair Way (2 Map)", "harga": 45000, "dollar": "$3", "isi": "", "img": "images/district-dayfair-way.jpg"},
      {"id": 4, "nama": "Explore Map 100% - All Map", "harga": 250000, "dollar": "$14", "isi": ""},
      {"id": 5, "nama": "Account Piloting - Daily", "harga": 5000, "dollar": "$1", "isi": ""},
      {"id": 6, "nama": "Account Piloting - Weekly", "harga": 40000, "dollar": "$3", "isi": ""},
      {"id": 7, "nama": "Account Piloting - Monthly", "harga": 150000, "dollar": "$9", "isi": ""},
      {"id": 8, "nama": "VIP Package - Weekly", "harga": 50000, "dollar": "$3", "isi": ""},
      {"id": 9, "nama": "VIP Package - Monthly", "harga": 250000, "dollar": "$14", "isi": ""},
      {"id": 10, "nama": "Ultimate Package (Full Service) - Monthly", "harga": 650000, "dollar": "$36", "isi": ""},
      {"id": 11, "nama": "Main Quest (per quest)", "harga": 30000, "dollar": "$2", "isi": ""}
    ],
    item: [],
    akun: []
  }
,
  vampir: {
    title: "Vampir",
    icon: "images/vampir-icon.jpg",
    currencyLabel: "Vampir Diamond",
    currencyUnit: "/paket",
    urls: {
      currency: "vampir-topup.html",
      joki: "jasa-joki-vampir.html",
      item: "item-game-vampir.html",
      akun: "akun-vampir.html"
    },
    currency: [],
    joki: [],
    item: [],
    akun: []
  }
};
