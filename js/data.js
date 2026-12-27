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
      {"id": 1, "nama": "Explore Map 100% - All Map", "harga": 400000, "isi": ""},
      {"id": 2, "nama": "Explore Map 100% - UMI Branch Quarter", "harga": 18000, "isi": ""},
      {"id": 3, "nama": "Explore Map 100% - Sentinel", "harga": 24500, "isi": ""},
      {"id": 4, "nama": "Explore Map 100% - Finance Quarter", "harga": 26000, "isi": ""},
      {"id": 5, "nama": "Explore Map 100% - First Crown", "harga": 29000, "isi": ""},
      {"id": 6, "nama": "Explore Map 100% - Bridgehead", "harga": 32500, "isi": ""},
      {"id": 7, "nama": "Explore Map 100% - Riverside", "harga": 32500, "isi": ""},
      {"id": 8, "nama": "Explore Map 100% - Meadow", "harga": 32500, "isi": ""},
      {"id": 9, "nama": "Explore Map 100% - Boutique", "harga": 35000, "isi": ""},
      {"id": 10, "nama": "Explore Map 100% - North Church Quarter", "harga": 35500, "isi": ""},
      {"id": 11, "nama": "Explore Map 100% - South Church Quarter", "harga": 39000, "isi": ""},
      {"id": 12, "nama": "Explore Map 100% - Felix", "harga": 45000, "isi": ""},
      {"id": 13, "nama": "Explore Map 100% - Central Toroid", "harga": 48500, "isi": ""},
      {"id": 14, "nama": "Account Piloting - Daily", "harga": 5000, "isi": ""},
      {"id": 15, "nama": "Account Piloting - Weekly", "harga": 38000, "isi": ""},
      {"id": 16, "nama": "Account Piloting - Monthly", "harga": 150000, "isi": ""},
      {"id": 17, "nama": "VIP Package - Weekly", "harga": 50000, "isi": ""},
      {"id": 18, "nama": "VIP Package - Monthly", "harga": 250000, "isi": ""},
      {"id": 19, "nama": "Ultimate Package (Full Service) - Monthly", "harga": 900000, "isi": ""},
      {"id": 20, "nama": "Main Quest (per quest)", "harga": 30000, "isi": ""}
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
