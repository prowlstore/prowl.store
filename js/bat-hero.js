/* PROWL - Bat Hero Banner: kelelawar terbang, ledakan dari bulan, bara api */
(function () {
  var hero = document.getElementById('batHero');
  if (!hero) return;
  var layer = hero.querySelector('.bh-bats'),
      moon = hero.querySelector('.bh-moon'),
      scene = hero.querySelector('.bh-scene'),
      reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches,
      BAT = '<svg viewBox="0 0 64 30" aria-hidden="true">' +
        '<path class="l" d="M32 15C26 8 16 4 2 6C7 9 8 13 9 18C12 15 15 15 18 18C20 15 24 15 27 19C29 18 31 17 32 15Z"/>' +
        '<path class="r" d="M32 15C38 8 48 4 62 6C57 9 56 13 55 18C52 15 49 15 46 18C44 15 40 15 37 19C35 18 33 17 32 15Z"/>' +
        '<path d="M29 11L29.5 5L32 8.5L34.5 5L35 11C36 15 35 20 32 23C29 20 28 15 29 11Z"/></svg>',
      anims = [], timer = null, vis = true, rt = null;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function mk(w) {
    var d = document.createElement('div');
    d.className = 'bh-bat';
    d.style.width = w + 'px';
    d.style.setProperty('--f', rnd(.2, .34).toFixed(2) + 's');
    d.innerHTML = BAT;
    layer.appendChild(d);
    return d;
  }

  // kelelawar melintas bergelombang
  function cross(W, H, k) {
    var dir = Math.random() < .5 ? 1 : -1, y0 = rnd(.08, .8) * H, amp = rnd(8, 22),
        ph = rnd(0, 6.28), fr = rnd(1.5, 3), b = mk(rnd(18, 40) * k), kf = [], i, t, x;
    for (i = 0; i <= 10; i++) {
      t = i / 10;
      x = dir > 0 ? -60 + t * (W + 120) : W + 60 - t * (W + 120);
      kf.push({ transform: 'translate(' + x + 'px,' + (y0 + Math.sin(ph + t * fr * 6.28) * amp) + 'px)' });
    }
    anims.push(b.animate(kf, { duration: rnd(7000, 13000), delay: -rnd(0, 9000), iterations: Infinity }));
  }

  // ledakan kelelawar keluar dari titik (x,y)
  function burst(x, y, n, k) {
    var R = Math.max(hero.clientWidth, hero.clientHeight) * .7;
    for (var i = 0; i < n; i++) {
      (function () {
        var b = mk(rnd(12, 22) * k), a = rnd(0, 6.28), d = rnd(.5, 1) * R,
            c = 'translate(-50%,-50%) ', s = rnd(1.8, 3);
        var an = b.animate([
          { transform: 'translate(' + x + 'px,' + y + 'px) ' + c + 'scale(.3)', opacity: 0 },
          { opacity: 1, offset: .15 },
          { transform: 'translate(' + (x + Math.cos(a) * d) + 'px,' + (y + Math.sin(a) * d) + 'px) ' + c + 'scale(' + s + ')', opacity: 0 }
        ], { duration: rnd(1500, 2400), easing: 'cubic-bezier(.3,.1,.6,1)' });
        an.onfinish = function () { b.remove(); };
      })();
    }
  }

  function moonPos() {
    var m = moon.getBoundingClientRect(), r = hero.getBoundingClientRect();
    return { x: m.left - r.left + m.width / 2, y: m.top - r.top + m.height / 2 };
  }

  function build() {
    anims.forEach(function (a) { a.cancel(); });
    anims = []; layer.innerHTML = '';
    var W = hero.clientWidth, H = parseFloat(getComputedStyle(hero).paddingTop) || hero.clientHeight * .5, k = Math.max(.8, W / 380), i;
    if (reduce) { // tanpa gerak: beberapa kelelawar diam
      [[.12,.2],[.3,.1],[.72,.16],[.86,.34],[.58,.42]].forEach(function (p) {
        var b = mk(26 * k); b.style.transform = 'translate(' + p[0] * W + 'px,' + p[1] * H + 'px)';
      });
      return;
    }
    for (i = 0; i < (W < 500 ? 6 : 9); i++) cross(W, H, k);
  }

  function loop() {
    if (!document.hidden && vis) { var c = moonPos(); burst(c.x, c.y, 7 + (Math.random() * 5 | 0), Math.max(.8, hero.clientWidth / 380)); }
    timer = setTimeout(loop, rnd(6500, 10500));
  }

  // bara api melayang
  if (!reduce) {
    for (var i = 0; i < 14; i++) {
      var e = document.createElement('i');
      e.className = 'bh-ember';
      e.style.cssText = '--x:' + rnd(3, 97).toFixed(0) + '%;--s:' + rnd(2, 4.5).toFixed(1) + 'px;--d:' + rnd(5, 10).toFixed(1) + 's;--dl:-' + rnd(0, 9).toFixed(1) + 's;--dx:' + rnd(-30, 30).toFixed(0) + 'px';
      scene.appendChild(e);
    }
  }

  build();
  if (!reduce) {
    timer = setTimeout(loop, 1800);
    // ketuk banner = kelelawar menyembur dari titik sentuhan
    hero.addEventListener('click', function (ev) {
      if (ev.target.closest('a,button,.promo-slider-container')) return;
      var r = hero.getBoundingClientRect();
      burst(ev.clientX - r.left, ev.clientY - r.top, 8, Math.max(.8, r.width / 380));
    });
  }

  // hemat baterai: berhenti saat banner tidak terlihat
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      vis = en[0].isIntersecting;
      hero.classList.toggle('bh-off', !vis);
      anims.forEach(function (a) { vis ? a.play() : a.pause(); });
    }, { threshold: .01 }).observe(hero);
  }

  // geser jari kiri/kanan pada banner slide
  var sl = hero.querySelector('.promo-slider-container'), sx = 0, sy = 0;
  if (sl && typeof showSlide === 'function') {
    sl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    sl.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) showSlide(currentIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 250); });
})();
