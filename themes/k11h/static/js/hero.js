/* k11h hero: canvas animation for the start page, a beetle out of a hex dump turns into the logo.
   No libraries, no requests. Stops when off screen, respects prefers-reduced-motion.
   The scene is a pure function of time: draw(c, t, W, H, env). */
(function () {
  'use strict';
  var root = document.documentElement;
  var de = (root.lang || 'de').indexOf('de') === 0;
  var TAU = Math.PI * 2;
  var GREY = '#706c7a', RED = '#cd5252', ORANGE = '#eaa258', TEAL = '#72aec0';
  var MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function ramp(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function ease(x) { return x * x * (3 - 2 * x); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function line(c, pts, col, w) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    for (var i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
  }

  /* a beetle, about 60 units long, centred on 0/0, head up */
  function beetle(c, body, dark, legs) {
    for (var s = -1; s <= 1; s += 2) for (var i = 0; i < 3; i++) {
      var y = -8 + i * 12, k = Math.sin(legs + i * 2 + s) * 3;
      line(c, [s * 12, y, s * 23, y - 5 + i * 4 + k, s * 28, y + 2 + i * 6 + k], dark, 3.4);
    }
    line(c, [-5, -26, -9, -35, -15, -37], dark, 2.6); line(c, [5, -26, 9, -35, 15, -37], dark, 2.6);
    disc(c, 0, -20, 9.5, dark);
    c.fillStyle = body; c.beginPath(); c.ellipse(0, 6, 17, 23, 0, 0, TAU); c.fill();
    line(c, [0, -15, 0, 27], dark, 2.4);
    disc(c, -8, 0, 3, dark); disc(c, 8, 0, 3, dark); disc(c, -7, 13, 2.6, dark); disc(c, 7, 13, 2.6, dark);
  }

  /* ---------- from bug to logo: particles out of a hex dump ---------- */
  function particles() {
    var RING = [[GREY, 'M42.2 246.0A214 214 0 0 1 42.8 237.3L10.7 219.3A248 248 0 0 1 25.3 165.1L62.1 165.6A214 214 0 0 1 80.7 133.3L61.9 101.6A248 248 0 0 1 101.6 61.9L133.3 80.7A214 214 0 0 1 165.6 62.1L165.1 25.3A248 248 0 0 1 219.3 10.7L237.3 42.8A214 214 0 0 1 246.0 42.2L246.0 106.3A150 150 0 0 0 106.3 246.0Z'], [RED], [ORANGE], [TEAL]];
    var N = 3000, parts, wall, P = 13, size = 0;

    function sample(paint, count, r) {
      var o = document.createElement('canvas'); o.width = o.height = 256; var c = o.getContext('2d', { willReadFrequently: true }); paint(c);
      var d = c.getImageData(0, 0, 256, 256).data, pts = [], x, y;
      for (y = 0; y < 256; y++) for (x = 0; x < 256; x++) { var i = (y * 256 + x) * 4; if (d[i + 3] > 128) pts.push([x / 128 - 1, y / 128 - 1, d[i], d[i + 1]]); }
      var out = []; for (i = 0; i < count; i++) { var p = pts[Math.floor((i + r()) * pts.length / count)]; out.push([p[0] + (r() - .5) / 128, p[1] + (r() - .5) / 128, p[2], p[3]]); }
      return out;
    }
    function init() {
      var r = rng(3), g = new Path2D(RING[0][1]), out = [], q, i;
      for (q = 0; q < 4; q++) sample(function (c) { c.scale(.5, .5); c.translate(256, 256); c.rotate(q * Math.PI / 2); c.translate(-256, -256); c.fill(g); }, 600, r).forEach(function (p) { out.push({ c: q, x: p[0], y: p[1], ring: 1 }); });
      sample(function (c) { c.scale(.5, .5); c.lineWidth = 32; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D('M188 206L240 256L188 306')); }, 380, r).forEach(function (p) { out.push({ c: 4, x: p[0], y: p[1] }); });
      sample(function (c) { c.scale(.5, .5); c.lineWidth = 32; c.lineCap = 'round'; c.stroke(new Path2D('M262 312H330')); }, 220, r).forEach(function (p) { out.push({ c: 4, x: p[0], y: p[1], cur: 1 }); });
      var bug = sample(function (c) { c.translate(128, 136); c.rotate(.35); c.scale(3.1, 3.1); beetle(c, '#f00', '#000', 0); }, N, r);
      for (i = bug.length - 1; i > 0; i--) { q = Math.floor(r() * (i + 1)); var s = bug[i]; bug[i] = bug[q]; bug[q] = s; }
      out.forEach(function (p, i) { var b = bug[i]; p.bx = b[0]; p.by = b[1]; p.bd = b[2] < 128 ? 5 : 1; p.hx = r(); p.hy = r(); p.d = r(); p.a = r() * TAU; p.z = .7 + r() * .7; });
      out.sort(function (a, b) { return a.c - b.c; });
      return out;
    }
    return {
      label: de ? 'Animation: Aus einem Hexdump formt sich ein Käfer, der sich in das k11h-Logo verwandelt.' : 'Animation: a beetle forms out of a hex dump and turns into the k11h logo.',
      still: 9.2,
      draw: function (c, t, W, H, e) {
        parts = parts || init();
        var bg = e.bg, ink = e.dark ? '#e8ebef' : '#2b2f36', deep = e.dark ? '#ff9a8f' : '#6e2430';
        var COL = [e.dark ? '#928da0' : GREY, RED, ORANGE, e.dark ? TEAL : '#4f9bb1', ink, deep];
        box(c, 0, 0, W, H, bg);
        /* hex dump wall */
        var cw = 27, ch = 21, x, y, k = Math.floor(t * 7); c.font = '500 12.5px ' + MONO; c.textAlign = 'center'; c.textBaseline = 'middle';
        var f = t % P, A = [1.0, 2.7, 5.0, 7.1, 11.2, 12.8], cx = W / 2, cy = H / 2, R = 132;
        var mx = e.mx, my = e.my, mk = e.mk;
        for (y = 0; y * ch < H + ch; y++) for (x = 0; x * cw < W + cw; x++) {
          var id = x * 71 + y * 131, tick = Math.floor((k + id * 13 % 97) / 97), v = ((id * 7919 + tick * 4751) >>> 0) % 256, fresh = (k + id * 13 % 97) % 97 < 4;
          var X = x * cw + 13, Y = y * ch + 11, near = mk * Math.max(0, 1 - Math.hypot(X - mx, Y - my) / 90), edge = clamp(Math.hypot(X - cx, (Y - cy) * 1.1) / 190, .12, 1);
          c.globalAlpha = clamp((fresh ? .8 : e.dark ? .27 : .24) * edge + near * .7, 0, 1); c.fillStyle = near > .1 || fresh ? COL[id % 4] : (e.dark ? '#8fa3b5' : '#5b6b7a');
          c.fillText((v < 16 ? '0' : '') + v.toString(16), X, Y);
        }
        /* chaos -> bug -> chaos -> logo -> chaos */
        var spin = ease(ramp(f, 6.6, 11.2)) * TAU, blink = Math.floor(t * 1.8) % 2, last = -1;
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i], d = p.d * .55;
          var toBug = ease(ramp(f, A[0] + d - .5, A[1] + d - .5)), off = ease(ramp(f, A[2] + d * .4, A[2] + .8 + d * .4)), logo = ease(ramp(f, A[2] + .7 + d, A[3] + d - .3)), out = ease(ramp(f, A[4] + d, A[5] + d - .4));
          var ang = p.a + t * .25, hx = p.hx * W + Math.cos(ang) * 14, hy = p.hy * H + Math.sin(ang * 1.3) * 10;
          var wig = Math.sin(t * 9 + p.by * 4) * .012, bx = cx + (p.bx + wig * (Math.abs(p.bx) > .4 ? 2.4 : .4)) * R, by = cy + p.by * R;
          var co = Math.cos(spin), si = Math.sin(spin), gx = p.ring ? p.x * co - p.y * si : p.x, gy = p.ring ? p.x * si + p.y * co : p.y;
          var qx = mix(hx, bx, toBug), qy = mix(hy, by, toBug);
          var ex = cx + p.bx * R * 2.1 + Math.cos(p.a) * 60, ey = cy + p.by * R * 1.15 + Math.sin(p.a) * 26;
          qx = mix(qx, ex, off); qy = mix(qy, ey, off);
          qx = mix(qx, cx + gx * R, logo); qy = mix(qy, cy + gy * R, logo); qx = mix(qx, hx, out); qy = mix(qy, hy, out);
          var form = Math.max(toBug * (1 - off), logo * (1 - out));
          if (mk > .01) { var dx = qx - mx, dy = qy - my, dd = Math.hypot(dx, dy) + .01; if (dd < 62) { var u = (62 - dd) * mk * .8 / dd; qx += dx * u; qy += dy * u; } }
          if (p.cur && logo > .98 && out < .02 && blink) continue;
          var col = f > A[2] + .5 + p.d * .5 ? p.c : p.bd; if (col !== last) { c.fillStyle = COL[col]; last = col; }
          c.globalAlpha = mix(.45, 1, form); var s = mix(1.7, 3.3, form) * p.z; c.fillRect(qx - s / 2, qy - s / 2, s, s);
        }
        c.globalAlpha = 1;
      }
    };
  }

  /* ---------- player ---------- */
  function mount(el) {
    var scene = particles(), cv = document.createElement('canvas'), c = cv.getContext('2d'), btn = document.createElement('button');
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, play = !calm, seen = true, t = calm ? scene.still : 0, prev = 0, raf = 0;
    var env = { mx: 0, my: 0, mk: 0, on: 0 }, W, H = 320;
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', scene.label);
    btn.type = 'button'; btn.className = 'hero__pause'; el.replaceChildren(cv, btn);
    function size() {
      var w = el.clientWidth, h = el.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); env.s = h / H; env.scale = env.s * dpr; W = w / env.s; paint();
    }
    function paint() {
      var st = getComputedStyle(root);
      env.dark = st.colorScheme === 'dark';
      env.bg = (st.getPropertyValue('--surface') || st.getPropertyValue('--bg-2')).trim() || (env.dark ? '#151a21' : '#fff');
      c.setTransform(env.scale, 0, 0, env.scale, 0, 0); c.globalAlpha = 1; scene.draw(c, t, W, H, env);
    }
    function tick(now) {
      raf = 0;
      var dt = Math.min((now - prev) / 1000, .1); prev = now; t += dt; env.mk += (env.on - env.mk) * Math.min(1, dt * 7);
      paint(); go();
    }
    function go() { if (!raf && play && seen) raf = requestAnimationFrame(tick); }
    function label() {
      var s = play ? (de ? 'Animation anhalten' : 'Pause animation') : (de ? 'Animation abspielen' : 'Play animation');
      btn.setAttribute('aria-label', s); btn.title = s;
      btn.innerHTML = '<span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="' + (play ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2.5 1l8 5-8 5z') + '"/></svg></span>';
    }
    btn.onclick = function () { play = !play; prev = performance.now(); label(); go(); };
    cv.onpointermove = function (ev) { var b = cv.getBoundingClientRect(); env.mx = (ev.clientX - b.left) / env.s; env.my = (ev.clientY - b.top) / env.s; env.on = 1; };
    cv.onpointerleave = cv.onpointercancel = function () { env.on = 0; };
    var ro = new ResizeObserver(size), io = new IntersectionObserver(function (x) { seen = x[0].isIntersecting; prev = performance.now(); go(); });
    var mo = new MutationObserver(function () { setTimeout(paint, 60); });
    ro.observe(el); io.observe(el); mo.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-skin'] });
    label(); size(); prev = performance.now(); go();
  }
  document.querySelectorAll('.hero').forEach(mount);
})();
