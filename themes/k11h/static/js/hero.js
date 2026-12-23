/* k11h hero: canvas animation for the start page, the gear of the logo hunts a beetle in a hex dump,
   snaps shut and turns it into the prompt.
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

  /* ---------- find the bug, remove it, build the logo ---------- */
  function particles() {
    var RING = [[GREY, 'M42.2 246.0A214 214 0 0 1 42.8 237.3L10.7 219.3A248 248 0 0 1 25.3 165.1L62.1 165.6A214 214 0 0 1 80.7 133.3L61.9 101.6A248 248 0 0 1 101.6 61.9L133.3 80.7A214 214 0 0 1 165.6 62.1L165.1 25.3A248 248 0 0 1 219.3 10.7L237.3 42.8A214 214 0 0 1 246.0 42.2L246.0 106.3A150 150 0 0 0 106.3 246.0Z'], [RED], [ORANGE], [TEAL]];
    var N = 3000, parts, wall, P = 14;
    var T = de ? { seek: 'suche Bugs …', got: 'Bug gefunden', gone: 'Bug beseitigt' } : { seek: 'looking for bugs …', got: 'bug found', gone: 'bug removed' };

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
      var bug = sample(function (c) { c.translate(128, 136); c.scale(3.1, 3.1); beetle(c, '#f00', '#000', 0); }, N, r);
      for (i = bug.length - 1; i > 0; i--) { q = Math.floor(r() * (i + 1)); var s = bug[i]; bug[i] = bug[q]; bug[q] = s; }
      out.forEach(function (p, i) { var b = bug[i]; p.bx = b[0]; p.by = b[1]; p.bd = b[2] < 128 ? 5 : 1; p.hx = r(); p.hy = r(); p.d = r(); p.a = r() * TAU; p.z = .7 + r() * .7; });
      out.sort(function (a, b) { return a.c - b.c; });
      return out;
    }
    /* hex dump wall; formed 0..1 clears the middle for the logo */
    function wall(c, t, W, H, e, cx, cy, formed, COL) {
      var cw = 27, ch = 21, k = Math.floor(t * 7);
      c.font = '500 12.5px ' + MONO; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (var y = 0; y * ch < H + ch; y++) for (var x = 0; x * cw < W + cw; x++) {
        var id = x * 71 + y * 131, turn = k + id * 13 % 97, v = ((id * 7919 + Math.floor(turn / 97) * 4751) >>> 0) % 256, fresh = turn % 97 < 4;
        var X = x * cw + 13, Y = y * ch + 11, near = e.mk * Math.max(0, 1 - Math.hypot(X - e.mx, Y - e.my) / 90);
        var edge = mix(1, clamp(Math.hypot(X - cx, (Y - cy) * 1.1) / 190, .12, 1), formed);
        c.globalAlpha = clamp((fresh ? .8 : e.dark ? .27 : .24) * edge + near * .7, 0, 1); c.fillStyle = near > .1 || fresh ? COL[id % 4] : (e.dark ? '#8fa3b5' : '#5b6b7a');
        c.fillText((v < 16 ? '0' : '') + v.toString(16), X, Y);
      }
      c.globalAlpha = 1;
    }
    /* status line: [from, to] for seek, got, gone */
    function status(c, f, cx, y, times) {
      times.forEach(function (w, i) {
        if (f < w[0] || f > w[1]) return;
        var txt = [T.seek, T.got, T.gone][i], pop = i ? 1 + .18 * (1 - ease(ramp(f, w[0], w[0] + .25))) : 1;
        c.globalAlpha = ramp(f, w[0], w[0] + .15) * (i === 2 ? 1 - ramp(f, w[1] - .2, w[1]) : 1);
        c.font = '700 13px ' + MONO; var tw = c.measureText(txt).width + 26;
        c.save(); c.translate(cx, y); c.scale(pop, pop); c.fillStyle = ['#46525e', '#b93a38', '#1d6377'][i];
        c.beginPath(); c.roundRect(-tw / 2, -13, tw, 26, 13); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, .5); c.restore(); c.globalAlpha = 1;
      });
    }
    /* the beetle scurries from the left to the centre, with stops */
    function runner(f, t, cx, cy, W, panic) {
      var L = Math.min(W * .36, 270);
      function at(u) { return [cx - L * (1 - u), cy + Math.sin(u * TAU * 1.1) * 46 * (1 - u)]; }
      var u = .4 * ease(ramp(f, 1, 1.8)) + .34 * ease(ramp(f, 2.3, 3)) + .26 * ease(ramp(f, 3.5, 4.1)), a = at(u), b = at(u - .02);
      var runs = (f > 1 && f < 1.8) || (f > 2.3 && f < 3) || (f > 3.5 && f < 4.1), h = Math.atan2(a[1] - b[1], a[0] - b[0]) + Math.PI / 2;
      h += runs ? Math.sin(t * 22) * .07 : panic ? Math.sin(t * 30) * .11 : Math.sin(t * 3) * .05;
      return { x: a[0], y: a[1], c: Math.cos(h), s: Math.sin(h), step: runs ? 34 : panic ? 26 : 5 };
    }
    function onBug(p, b, t) {
      var ay = p.by + (Math.abs(p.bx) > .4 ? Math.sin(t * b.step + p.by * 7 + (p.bx > 0 ? 2 : 0)) * .05 : 0);
      return [b.x + (p.bx * b.c - ay * b.s) * 63, b.y + (p.bx * b.s + ay * b.c) * 63];
    }
    function dot(c, e, x, y, z) {
      if (e.mk > .01) { var dx = x - e.mx, dy = y - e.my, dd = Math.hypot(dx, dy) + .01; if (dd < 62) { var push = (62 - dd) * e.mk * .8 / dd; x += dx * push; y += dy * push; } }
      c.fillRect(x - z / 2, y - z / 2, z, z);
    }
    function follow(K, f) {
      var x = K[0][1], y = K[0][2];
      for (var i = 1; i < K.length; i++) { var k = ease(ramp(f, K[i - 1][0] + .15, K[i][0])); x = mix(x, K[i][1], k); y = mix(y, K[i][2], k); }
      return [x, y];
    }

    /* the gear of the logo hunts the beetle, snaps shut and turns it into the prompt */
    function hunt(c, t, W, H, e, COL) {
      var f = t % P, cx = W / 2, cy = H / 2 - 11, R = 122, SNAP = 4.75, MILL = 6.1, i, L = Math.min(W * .36, 270);
      var b = runner(f, t, cx, cy, W, f > 4.4), a = f - SNAP;
      var shake = a > 0 ? Math.exp(-a * 11) * 4 : 0;
      c.save(); c.translate(0, Math.cos(f * 75) * shake);
      wall(c, t, W, H, e, cx, cy, Math.max(1 - ease(ramp(f, 0, .9)), ease(ramp(f, 4.2, 5))), COL);
      var pos = follow([[0, cx, cy], [1.5, cx + L * .72, cy - 40], [2.7, cx - L * .2, cy + 52], [3.4, cx + L * .22, cy - 34], [4.25, cx, cy]], f);
      var small = ease(ramp(f, .1, 1.2)) * (1 - ease(ramp(f, 3.7, 4.4))), scale = 1 - small * .42;
      var gap = small * 9 + 34 * ease(ramp(f, 3.9, 4.45)) * (1 - Math.pow(ramp(f, 4.6, SNAP), 2)) + (a > 0 ? Math.exp(-a * 9) * Math.abs(Math.sin(a * 26)) * 8 : 0);
      var spin = ease(ramp(f, 0, 4.3)) * Math.PI + ease(ramp(f, 5.5, 11.5)) * 3 * Math.PI, co = Math.cos(spin), si = Math.sin(spin), blink = Math.floor(t * 1.8) % 2, last = -1;
      var DIR = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (i = 0; i < parts.length; i++) {
        var p = parts[i], d = p.d * .5, x, y, form = 1, col = p.c, z = 3.1;
        if (p.ring) {
          var g = DIR[p.c], ox = p.x * R * scale + g[0] * gap * .7, oy = p.y * R * scale + g[1] * gap * .7;
          x = pos[0] + ox * co - oy * si; y = pos[1] + ox * si + oy * co; z = 3.1 * mix(1, .74, small);
        } else {
          var ang = p.a + t * .25, hx = p.hx * W + Math.cos(ang) * 14, hy = p.hy * H + Math.sin(ang * 1.3) * 10, on = ease(ramp(f, .1 + d, .7 + d)), q = onBug(p, b, t);
          x = mix(hx, q[0], on); y = mix(hy, q[1], on); form = on; col = p.bd; z = 3.7;
          if (f > MILL) {
            /* milled: swirls around inside the gear, then settles as the prompt */
            var m = f - MILL, sw = ease(ramp(m, d * .8, d * .8 + .45)), an = p.a + m * 7.5, rr = 22 + p.z * 26, logo = ease(ramp(m, 1.1 + d, 1.9 + d)), out = ease(ramp(f, 12.1 + d, 13.2 + d));
            x = mix(x, cx + Math.cos(an) * rr, sw); y = mix(y, cy + Math.sin(an) * rr, sw);
            x = mix(mix(x, cx + p.x * R, logo), hx, out); y = mix(mix(y, cy + p.y * R, logo), hy, out);
            form = 1 - out; col = m > d * .8 + .5 + d ? p.c : p.bd; z = mix(3.7, 3.1, logo);
            if (p.cur && logo > .98 && out < .02 && blink) continue;
          }
        }
        if (col !== last) { c.fillStyle = COL[col]; last = col; }
        c.globalAlpha = mix(.4, 1, form); dot(c, e, x, y, mix(1.8, z, form) * p.z);
      }
      c.globalAlpha = 1;
      var w = ramp(a, 0, .35);
      if (w > 0 && w < 1) for (i = 0; i < 4; i++) { /* snap marks at the four gaps */
        var an2 = i * TAU / 4 + spin, r1 = R + 8 + w * 14, r2 = r1 + 18 * (1 - w); line(c, [cx + Math.cos(an2) * r1, cy + Math.sin(an2) * r1, cx + Math.cos(an2) * r2, cy + Math.sin(an2) * r2], RED, 4);
      }
      c.restore();
      status(c, f, cx, H - 20, [[.7, 4.4], [4.4, MILL + .35], [MILL + .35, 9.8]]);
    }

    return {
      label: de ? 'Animation: Das Zahnrad aus dem k11h-Logo fängt in einem Hexdump einen Käfer und macht daraus die Eingabeaufforderung im Logo.' : 'Animation: the gear of the k11h logo catches a beetle in a hex dump and turns it into the prompt of the logo.',
      still: 11.65,
      draw: function (c, t, W, H, e) {
        parts = parts || init();
        var ink = e.dark ? '#e8ebef' : '#2b2f36', COL = [e.dark ? '#928da0' : GREY, RED, ORANGE, e.dark ? TEAL : '#4f9bb1', ink, e.dark ? '#ff9a8f' : '#6e2430'];
        box(c, 0, 0, W, H, e.bg);
        hunt(c, t, W, H, e, COL);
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
