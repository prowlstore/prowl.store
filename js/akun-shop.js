// Helper fitur akun: format harga, kunci 30 menit, kartu akun
function formatRupiah(n) {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}
function akunById(id) {
  return AAQ_AKUN.find(a => a.id === id);
}
function akunTerkunci(id) {
  const t = parseInt(localStorage.getItem("lock_" + id) || "0", 10);
  return t > Date.now() ? t : 0;
}
function kunciAkun(id) {
  const sampai = Date.now() + 30 * 60 * 1000;
  localStorage.setItem("lock_" + id, String(sampai));
  return sampai;
}
function kartuAkunHTML(a) {
  const terkunci = akunTerkunci(a.id) > 0;
  const terjual = a.status === "terjual";
  const badge = terjual ? '<span class="akun-badge terjual">Terjual</span>'
    : terkunci ? '<span class="akun-badge terkunci">Dikunci</span>' : "";
  const coret = a.hargaCoret && a.hargaCoret > a.harga
    ? '<div class="akun-harga-coret">' + formatRupiah(a.hargaCoret) + "</div>" : "";
  return '<a class="akun-card" href="detail-akun.html?id=' + a.id + '">'
    + '<div class="akun-card-foto"><img src="' + a.foto[0] + '" alt="' + a.judul + '">'
    + '<span class="akun-game-tag">' + a.gameNama + "</span>" + badge + "</div>"
    + '<div class="akun-card-body">'
    + '<div class="akun-judul">' + a.judul + "</div>"
    + '<div class="akun-level">Lv ' + a.level + "</div>"
    + '<div class="akun-harga">' + formatRupiah(a.harga) + "</div>" + coret
    + "</div></a>";
}
function renderAkunGrid(gameKey, elId) {
  const el = document.getElementById(elId);
  const daftar = AAQ_AKUN.filter(a => a.game === gameKey);
  el.innerHTML = daftar.length
    ? daftar.map(kartuAkunHTML).join("")
    : '<div class="empty-state" style="grid-column:1/-1">Belum ada akun yang tersedia saat ini. Silakan cek kembali nanti!</div>';
}
