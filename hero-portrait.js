/* "Portrait -> process" background.
   The original particle portrait follows scrolling and reverses on return, within the desktop hero only.
   Canvas 2D only, no dependencies, decorative (aria-hidden, pointer-events:none). Honors prefers-reduced-motion. */
(function initPortrait() {
  'use strict';
  var D = window.PF_PORTRAIT;
  if (!D || !document.createElement('canvas').getContext) return;
  var cv = document.createElement('canvas');
  cv.id = 'magic-bg'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'display:block;width:100%;aspect-ratio:5/3;pointer-events:none';
  var desktop = window.matchMedia('(min-width:1000px)');
  var host = document.getElementById('hero-root');
  if (!host) {
    if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', initPortrait, { once: true });
    return;
  }
  var ctx = cv.getContext('2d');
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var W = 0, H = 0, dpr = 1;

  /* ---- BPMN layout in a 1000x600 logical space ---- */
  var LW = 1000, LH = 600;
  var shapes = [
    { k: 'c', x: 70, y: 300, r: 22 },                               /* 0 start */
    { k: 'r', x: 150, y: 268, w: 140, h: 64 },                      /* 1 task  */
    { k: 'd', x: 360, y: 300, r: 36 },                              /* 2 gateway split */
    { k: 'r', x: 450, y: 150, w: 150, h: 64 },                      /* 3 task up */
    { k: 'r', x: 450, y: 386, w: 150, h: 64 },                      /* 4 task down */
    { k: 'd', x: 690, y: 300, r: 36 },                              /* 5 gateway join */
    { k: 'r', x: 770, y: 268, w: 130, h: 64 },                      /* 6 task */
    { k: 'c', x: 950, y: 300, r: 22, thick: true }                  /* 7 end */
  ];
  var paths = [
    [[92, 300], [150, 300]], [[290, 300], [324, 300]],
    [[360, 264], [360, 182], [450, 182]], [[360, 336], [360, 418], [450, 418]],
    [[600, 182], [690, 182], [690, 264]], [[600, 418], [690, 418], [690, 336]],
    [[726, 300], [770, 300]], [[900, 300], [928, 300]]
  ];
  var main = [[92, 300], [324, 300], [360, 300], [360, 182], [450, 182], [600, 182], [690, 182], [690, 300], [770, 300], [900, 300], [928, 300]];
  var lower = [[360, 300], [360, 418], [450, 418], [600, 418], [690, 418], [690, 300]];

  function polyPts(poly, step, out) {
    for (var i = 0; i < poly.length - 1; i++) {
      var a = poly[i], b = poly[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step));
      for (var j = 0; j < n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
  }
  function targets(n) {
    var all = [], per = 0, step = 5;
    for (var tries = 0; tries < 14; tries++) {
      all = [];
      shapes.forEach(function (s) {
        var ring = [];
        if (s.k === 'c') { var m = Math.max(12, Math.round(2 * Math.PI * s.r / step)); for (var i = 0; i < m; i++) ring.push([s.x + s.r * Math.cos(i / m * 6.2832), s.y + s.r * Math.sin(i / m * 6.2832)]); if (s.thick) for (i = 0; i < m; i++) ring.push([s.x + (s.r - 5) * Math.cos(i / m * 6.2832), s.y + (s.r - 5) * Math.sin(i / m * 6.2832)]); }
        else if (s.k === 'd') polyPts([[s.x, s.y - s.r], [s.x + s.r, s.y], [s.x, s.y + s.r], [s.x - s.r, s.y], [s.x, s.y - s.r]], step, ring);
        else polyPts([[s.x, s.y], [s.x + s.w, s.y], [s.x + s.w, s.y + s.h], [s.x, s.y + s.h], [s.x, s.y]], step, ring);
        if (s.k === 'd') { polyPts([[s.x - 12, s.y], [s.x + 12, s.y]], step, ring); polyPts([[s.x, s.y - 12], [s.x, s.y + 12]], step, ring); }
        all = all.concat(ring);
      });
      paths.forEach(function (p) { polyPts(p, step, all); });
      /* arrow heads */
      paths.forEach(function (p) { var e = p[p.length - 1], q = p[p.length - 2], dx = Math.sign(e[0] - q[0]), dy = Math.sign(e[1] - q[1]); for (var i = 1; i <= 3; i++) { all.push([e[0] - dx * i * 3, e[1] - dy * i * 3 + (dx ? i * 1.6 : 0)]); all.push([e[0] - dx * i * 3, e[1] - dy * i * 3 - (dx ? i * 1.6 : 0)]); } });
      /* task "text lines" */
      [1, 3, 4, 6].forEach(function (id) { var s = shapes[id]; polyPts([[s.x + 18, s.y + 24], [s.x + s.w - 18, s.y + 24]], step, all); polyPts([[s.x + 18, s.y + 40], [s.x + s.w * 0.6, s.y + 40]], step, all); });
      if (all.length >= n) break; step *= 0.82;
    }
    var out = [];
    for (var i = 0; i < n; i++) out.push(all[Math.floor(i * all.length / n)]);
    return out;
  }

  /* ---- particles ---- */
  var P = [], N = 0, seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function build() {
    var src = D.p;
    N = src.length / 3;
    var pts = [];
    for (var i = 0; i < N; i++) { var k = i * 3; pts.push({ x: src[k], y: src[k + 1], s: src[k + 2] }); }
    var tg = targets(N);
    pts.sort(function (a, b) { return (a.x + a.y * 0.35) - (b.x + b.y * 0.35); });
    var tgs = tg.slice().sort(function (a, b) { return (a[0] + a[1] * 0.35) - (b[0] + b[1] * 0.35); });
    P = pts.map(function (q, i) {
      return { px: q.x / D.w, py: q.y / D.h, s: q.s / 255, tx: tgs[i][0] / LW, ty: tgs[i][1] / LH, ph: rnd() * 6.283, d: rnd(), az: rnd() < 0.42 };
    });
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (W && H && !P.length) build();
  }

  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  var mNow = 0, mTarget = 0, pending = 0, visible = true, lastFrame = 0;
  var activityUntil = 0;

  function readScroll() {
    var hero = host.getBoundingClientRect();
    var range = Math.max(155, Math.min(320, hero.height * 0.53));
    mTarget = mq.matches ? 0 : ease((-hero.top + 40) / range);
    activityUntil = performance.now() + 800;
    schedule();
  }

  function frame(ts) {
    pending = 0;
    if (!cv.isConnected || !desktop.matches || document.hidden || !visible || !W || !H) return;
    var dt = lastFrame ? Math.min(50, ts - lastFrame) : 16;
    lastFrame = ts;
    var delta = mTarget - mNow;
    mNow = mq.matches || Math.abs(delta) < 0.003 ? mTarget : mNow + delta * (1 - Math.exp(-dt / 64));
    var still = mq.matches || (ts > activityUntil && mNow === mTarget);
    draw(still ? 0 : ts / 1000, still);
    if (!still) schedule(); else lastFrame = 0;
  }
  function schedule() { if (!pending && cv.isConnected && visible) pending = requestAnimationFrame(frame); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { lastFrame = 0; readScroll(); }
    }).observe(host);
  }

  function draw(t, still) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var m = mNow;
    /* portrait frame */
    var ps = Math.min(H * 0.98, W * 0.82);
    var pcx = W * 0.5, pcy = H * 0.49;
    var pw = ps * D.w / D.h * 1, ph = ps;
    var pxo = pcx - pw / 2, pyo = pcy - ph / 2;
    /* flow frame */
    var fs = Math.min(W * 0.94 / LW, H * 0.8 / LH), fw = LW * fs, fh = LH * fs;
    var fxo = (W - fw) / 2, fyo = (H - fh) / 2;
    var amp = (1 - Math.abs(2 * m - 1)) * 0.06 * Math.min(W, H); /* swirl in mid-transition */
    var sz = Math.max(0.95, Math.min(1.45, W / 280));
    for (var i = 0; i < N; i++) {
      var q = P[i];
      var mm = ease((m - q.d * 0.28) / 0.72);
      var x0 = pxo + q.px * pw, y0 = pyo + q.py * ph, x1 = fxo + q.tx * fw, y1 = fyo + q.ty * fh;
      var x = x0 + (x1 - x0) * mm, yy = y0 + (y1 - y0) * mm;
      if (!still) {
        var j = (1 - mm) * 1.3 + mm * 0.5;
        x += Math.sin(t * 0.9 + q.ph) * j + Math.sin(mm * 3.1416 + q.ph) * amp * (q.d - 0.5);
        yy += Math.cos(t * 0.8 + q.ph * 1.3) * j + Math.cos(mm * 3.1416 + q.ph) * amp * (q.d - 0.5);
      }
      var a = (1 - mm) * (0.08 + q.s * q.s * 0.74) + mm * 0.46;
      var r = sz * (0.75 + 0.55 * (mm < 0.5 ? q.s : 0.55));
      ctx.fillStyle = q.az ? 'rgba(90,165,235,' + a.toFixed(3) + ')' : 'rgba(25,195,173,' + a.toFixed(3) + ')';
      ctx.fillRect(x - r / 2, yy - r / 2, r, r);
    }
    /* tokens travelling the BPMN flow */
    if (m > 0.7 && !still) {
      var ta = (m - 0.7) / 0.3;
      token(main, (t * 0.085) % 1, fxo, fyo, fs, ta); token(main, (t * 0.085 + 0.5) % 1, fxo, fyo, fs, ta * 0.8);
      token(lower, (t * 0.12 + 0.2) % 1, fxo, fyo, fs, ta * 0.8);
      /* task pulses */
      var k = Math.floor(t * 0.9) % shapes.length, s = shapes[k], pr = (t * 0.9) % 1;
      ctx.strokeStyle = 'rgba(18,170,150,' + (0.35 * (1 - pr) * ta).toFixed(3) + ')'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (s.k === 'r') ctx.rect(fxo + (s.x - pr * 8) * fs, fyo + (s.y - pr * 8) * fs, (s.w + pr * 16) * fs, (s.h + pr * 16) * fs);
      else ctx.arc(fxo + s.x * fs, fyo + s.y * fs, (s.r + pr * 14) * fs, 0, 6.2832);
      ctx.stroke();
    }
  }
  function token(poly, u, ox, oy, s, a) {
    var L = 0, i, seg = [];
    for (i = 0; i < poly.length - 1; i++) { var l = Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]); seg.push(l); L += l; }
    var d = u * L;
    for (i = 0; i < seg.length && d > seg[i]; i++) d -= seg[i];
    if (i >= seg.length) return;
    var f = d / seg[i], x = poly[i][0] + (poly[i + 1][0] - poly[i][0]) * f, y = poly[i][1] + (poly[i + 1][1] - poly[i][1]) * f;
    var g = ctx.createRadialGradient(ox + x * s, oy + y * s, 0, ox + x * s, oy + y * s, 14 * s + 4);
    g.addColorStop(0, 'rgba(200,164,92,' + (0.9 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(200,164,92,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox + x * s, oy + y * s, 14 * s + 4, 0, 6.2832); ctx.fill();
  }

  function mount() {
    var panel = host.querySelector('.hero-process');
    if (!panel || !desktop.matches) { if (cv.isConnected) cv.remove(); return; }
    var placeholder = panel.querySelector('svg');
    if (placeholder) placeholder.remove();
    var fresh = !panel.contains(cv);
    if (fresh) {
      panel.appendChild(cv);
      panel.style.background = 'none';
      panel.style.borderColor = 'transparent';
    }
    resize();
    readScroll();
  }
  new MutationObserver(mount).observe(host, { childList: true });
  window.addEventListener('resize', mount);
  window.addEventListener('scroll', readScroll, { passive: true });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && desktop.matches) schedule(); });
  if (mq.addEventListener) mq.addEventListener('change', readScroll);
  mount();
  window.PF_magic = { state: function () { return { m: mNow, n: N, off: !cv.isConnected }; } };
})();
