/* PROWL - Kucing hitam di atas banner
   Alur: kucing naik & duduk (sekali) -> diam sebentar -> menjilat cakar -> diam -> ulang.
   Gambar: images/cat-sprite.webp (151 frame, transparan). Berhenti otomatis saat banner
   tidak terlihat / tab disembunyikan agar hemat baterai. */
(function () {
  var hero = document.getElementById('batHero');
  var box = hero && hero.querySelector('.bh-cat');
  if (!box) return;
  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  if (!ctx) return;

  var COLS = 14, CW = 223, CH = 240;
  // lama tampil tiap frame (ms)
  var INTRO = [83, 41, 83, 41, 83, 125, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 83, 83, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 83, 125, 125, 125, 125, 41, 41];
  var CYCLE = [125, 125, 83, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 83, 83, 83, 83, 41, 41, 41, 41, 41, 41, 83, 83, 125, 83, 83, 41, 83, 83, 125, 83, 83, 83, 125, 125, 125, 83, 83, 83, 83, 83, 83, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 83, 83, 125, 125, 125, 83, 41];
  var DUR = INTRO.concat(CYCLE),
      N_INTRO = INTRO.length,
      REST = DUR.length - 1;            // frame terakhir = pose duduk diam

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var img = new Image(), ready = false;
  var state = 'intro', cur = 0, acc = 0, prev = 0, raf = 0, timer = 0, vis = true;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function draw(i) {
    ctx.clearRect(0, 0, CW, CH);
    ctx.drawImage(img, (i % COLS) * CW, ((i / COLS) | 0) * CH, CW, CH, 0, 0, CW, CH);
  }

  function stop() { cancelAnimationFrame(raf); clearTimeout(timer); raf = 0; timer = 0; }

  function hold(ms) {
    state = 'hold'; draw(REST);
    clearTimeout(timer);
    timer = setTimeout(function () { state = 'cycle'; cur = N_INTRO; acc = 0; run(); }, ms);
  }

  function tick(t) {
    var dt = Math.min(t - prev, 100); prev = t;
    acc += dt;
    var last = state === 'intro' ? N_INTRO - 1 : REST, moved = false;
    while (acc >= DUR[cur]) {
      acc -= DUR[cur]; moved = true;
      if (cur >= last) {
        if (state === 'intro') hold(rnd(1800, 3500)); else hold(rnd(3500, 7500));
        return;
      }
      cur++;
    }
    if (moved) draw(cur);
    raf = requestAnimationFrame(tick);
  }

  function run() {
    stop();
    if (state === 'hold') { hold(rnd(1500, 3000)); return; }
    draw(cur);
    prev = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function start() {
    ready = true;
    if (reduce) { draw(REST); return; }   // tanpa gerak: kucing duduk diam saja
    if (vis && !document.hidden) run(); else draw(cur);
  }

  function load() {
    img.onload = function () { (img.decode ? img.decode() : Promise.resolve()).then(start, start); };
    img.src = 'images/cat-sprite.webp';
  }
  // muat setelah halaman utama selesai agar tidak menghambat tampilan awal
  if (document.readyState === 'complete') setTimeout(load, 200);
  else window.addEventListener('load', function () { setTimeout(load, 200); });

  function sync() {
    if (!ready || reduce) return;
    if (vis && !document.hidden) run(); else stop();
  }
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sync(); }, { threshold: .01 }).observe(hero);
  }
})();
