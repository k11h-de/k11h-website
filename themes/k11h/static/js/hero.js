/* k11h hero: canvas animation for the start page, a magnifier finds a beetle in a hex dump and
   squashes it, the remains turn into the logo.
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

  /* ---------- find the bug, squash it, build the logo from what is left ---------- */
  function particles() {
    var RING = [[GREY, 'M42.2 246.0A214 214 0 0 1 42.8 237.3L10.7 219.3A248 248 0 0 1 25.3 165.1L62.1 165.6A214 214 0 0 1 80.7 133.3L61.9 101.6A248 248 0 0 1 101.6 61.9L133.3 80.7A214 214 0 0 1 165.6 62.1L165.1 25.3A248 248 0 0 1 219.3 10.7L237.3 42.8A214 214 0 0 1 246.0 42.2L246.0 106.3A150 150 0 0 0 106.3 246.0Z'], [RED], [ORANGE], [TEAL]];
    var N = 3000, parts, wall, P = 14;
    var T = de ? { seek: 'suche Bugs …', got: 'Bug gefunden', gone: 'Bug beseitigt' } : { seek: 'looking for bugs …', got: 'bug found', gone: 'bug removed' };
    var HIT = 6.35, LENS = 78;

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
    return {
      label: de ? 'Animation: Eine Lupe findet in einem Hexdump einen Käfer und zerquetscht ihn. Aus den Resten entsteht das k11h-Logo.' : 'Animation: a magnifier finds a beetle in a hex dump and squashes it. The remains form the k11h logo.',
      still: 11.65,
      draw: function (c, t, W, H, e) {
        parts = parts || init();
        var ink = e.dark ? '#e8ebef' : '#2b2f36', deep = e.dark ? '#ff9a8f' : '#6e2430';
        var COL = [e.dark ? '#928da0' : GREY, RED, ORANGE, e.dark ? TEAL : '#4f9bb1', ink, deep];
        var f = t % P, cx = W / 2, cy = H / 2 - 11, R = 122, L = Math.min(W * .36, 270), i;
        var mx = e.mx, my = e.my, mk = e.mk;

        /* beetle: scurries from the left to the centre, with stops */
        function path(u) { return [cx - L * (1 - u), cy + Math.sin(u * TAU * 1.1) * 46 * (1 - u)]; }
        var u = .4 * ease(ramp(f, 1, 1.8)) + .34 * ease(ramp(f, 2.3, 3)) + .26 * ease(ramp(f, 3.5, 4.1));
        var bug = path(u), was = path(u - .02), head = Math.atan2(bug[1] - was[1], bug[0] - was[0]) + Math.PI / 2;
        var runs = (f > 1 && f < 1.8) || (f > 2.3 && f < 3) || (f > 3.5 && f < 4.1), found = f > 4.4 && f < HIT, hit = f >= HIT;
        head += runs ? Math.sin(t * 22) * .07 : found ? Math.sin(t * 30) * .1 : Math.sin(t * 3) * .05;

        /* magnifier: looks around, spots the beetle, lifts, strikes */
        var K = [[.5, W + 130, -70], [1.7, cx + L * .55, cy - 34], [2.9, cx - L * .5, cy + 34], [4.1, cx, cy]], lx = K[0][1], ly = K[0][2];
        for (i = 1; i < 4; i++) { var kk = ease(ramp(f, K[i - 1][0] + .2, K[i][0])); lx = mix(lx, K[i][1], kk); ly = mix(ly, K[i][2], kk); }
        var lift = ease(ramp(f, 5.5, 6.05)) * (1 - Math.pow(ramp(f, 6.2, HIT), 2)), gone = ease(ramp(f, HIT + .6, HIT + 1.2));
        var lens = f > .5 && gone < 1, zoom = 1 + .5 * ramp(f, .7, 1) * (1 - ramp(f, 5.45, 5.7)), glass = LENS * (hit ? 1 : 1 + lift * .3);
        var quake = hit ? Math.exp(-(f - HIT) * 9) * 7 : 0;

        box(c, 0, 0, W, H, e.bg);
        c.save(); c.translate(Math.sin(f * 90) * quake * .5, Math.cos(f * 75) * quake);

        /* hex dump wall, enlarged under the glass */
        var formed = ease(ramp(f, HIT + .6, HIT + 1.9)) * (1 - ease(ramp(f, 12.2, 13.4))), cw = 27, ch = 21, x, y, k = Math.floor(t * 7), big = [];
        c.font = '500 12.5px ' + MONO; c.textAlign = 'center'; c.textBaseline = 'middle';
        for (y = 0; y * ch < H + ch; y++) for (x = 0; x * cw < W + cw; x++) {
          var id = x * 71 + y * 131, turn = k + id * 13 % 97, v = ((id * 7919 + Math.floor(turn / 97) * 4751) >>> 0) % 256, fresh = turn % 97 < 4;
          var X = x * cw + 13, Y = y * ch + 11, near = mk * Math.max(0, 1 - Math.hypot(X - mx, Y - my) / 90), s = (v < 16 ? '0' : '') + v.toString(16);
          var ld = Math.hypot(X - lx, Y - ly);
          if (lens && zoom > 1.02 && ld < LENS + 8) { if (ld * zoom < LENS - 4) big.push(s, lx + (X - lx) * zoom, ly + (Y - ly) * zoom); continue; }
          var edge = mix(1, clamp(Math.hypot(X - cx, (Y - cy) * 1.1) / 190, .12, 1), formed);
          c.globalAlpha = clamp((fresh ? .8 : e.dark ? .27 : .24) * edge + near * .7, 0, 1); c.fillStyle = near > .1 || fresh ? COL[id % 4] : (e.dark ? '#8fa3b5' : '#5b6b7a');
          c.fillText(s, X, Y);
        }
        c.globalAlpha = 1;
        if (lens && !hit) {
          c.fillStyle = e.dark ? 'rgba(114,174,192,.13)' : 'rgba(114,174,192,.16)'; c.beginPath(); c.arc(lx, ly, LENS * (1 - lift * .25), 0, TAU); c.fill();
          c.font = '500 ' + 12.5 * zoom + 'px ' + MONO; c.fillStyle = e.dark ? '#8fa3b5' : '#5b6b7a'; c.globalAlpha = .4;
          for (i = 0; i < big.length; i += 3) c.fillText(big[i], big[i + 1], big[i + 2]);
          c.globalAlpha = 1;
        }

        /* particles: dust -> beetle -> flat -> splash -> logo -> dust */
        var spin = ease(ramp(f, HIT + .6, 12)) * TAU, blink = Math.floor(t * 1.8) % 2, last = -1, B = 63;
        var ch2 = Math.cos(head), sh2 = Math.sin(head), co = Math.cos(spin), si = Math.sin(spin);
        for (i = 0; i < parts.length; i++) {
          var p = parts[i], d = p.d * .5;
          var ang = p.a + t * .25, hx = p.hx * W + Math.cos(ang) * 14, hy = p.hy * H + Math.sin(ang * 1.3) * 10;
          var toBug = ease(ramp(f, .1 + d, .7 + d)), leg = Math.abs(p.bx) > .4 ? Math.sin(t * (runs ? 34 : found ? 26 : 5) + p.by * 7 + (p.bx > 0 ? 2 : 0)) * .05 : 0;
          var ax = p.bx, ay = p.by + leg;
          var qx = mix(hx, bug[0] + (ax * ch2 - ay * sh2) * B, toBug), qy = mix(hy, bug[1] + (ax * sh2 + ay * ch2) * B, toBug), form = toBug;
          if (hit) {
            /* flat blot for a moment, then the splash, then the logo */
            var a = f - HIT, blot = ease(ramp(a, 0, .07)), far = (1 - Math.exp(-Math.max(0, a - .36) * 4.5)) * (30 + p.d * p.d * 190), dir = Math.atan2(qy - cy, qx - cx) + (p.z - 1.05) * .9;
            var th = p.a, rad = Math.sqrt(p.d) * (62 + 9 * Math.sin(th * 5 + 1) + 7 * Math.sin(th * 9)) * (p.z > 1.34 ? 1.55 : 1) * (1 + .1 * ramp(a, .07, .36));
            qx = mix(qx, cx + Math.cos(th) * rad * 1.15, blot); qy = mix(qy, cy + Math.sin(th) * rad * .95, blot);
            qx += Math.cos(dir) * far * 1.25; qy += Math.sin(dir) * far * .75;
            var logo = ease(ramp(a, .8 + d, 1.75 + d)), out = ease(ramp(f, 12.1 + d, 13.4 + d));
            var gx = p.ring ? p.x * co - p.y * si : p.x, gy = p.ring ? p.x * si + p.y * co : p.y;
            qx = mix(mix(qx, cx + gx * R, logo), hx, out); qy = mix(mix(qy, cy + gy * R, logo), hy, out);
            form = Math.max(1 - ramp(a, .36, .75) * .5, logo) * (1 - out);
            if (p.cur && logo > .98 && out < .02 && blink) continue;
          } else if (lens && zoom > 1.02) {
            var zx = qx - lx, zy = qy - ly, zd = Math.hypot(zx, zy);
            if (zd < LENS) { if (zd * zoom > LENS - 3) continue; qx = lx + zx * zoom; qy = ly + zy * zoom; }
          }
          if (mk > .01) { var dx = qx - mx, dy = qy - my, dd = Math.hypot(dx, dy) + .01; if (dd < 62) { var push = (62 - dd) * mk * .8 / dd; qx += dx * push; qy += dy * push; } }
          var col = f > HIT + .65 + p.d * .5 ? p.c : p.bd; if (col !== last) { c.fillStyle = COL[col]; last = col; }
          c.globalAlpha = mix(.4, 1, form); var sz = mix(1.6, hit ? 3.1 : 2.5, form) * p.z; c.fillRect(qx - sz / 2, qy - sz / 2, sz, sz);
        }
        c.globalAlpha = 1;

        /* impact lines */
        var w = ramp(f, HIT, HIT + .4);
        if (w > 0 && w < 1) for (i = 0; i < 12; i++) {
          var an = i / 12 * TAU + .2, r1 = 92 + w * 46, r2 = r1 + 24 * (1 - w);
          line(c, [cx + Math.cos(an) * r1, cy + Math.sin(an) * r1, cx + Math.cos(an) * r2, cy + Math.sin(an) * r2], i % 2 ? ORANGE : RED, 4);
        }

        /* the magnifier itself */
        if (lens) {
          var hot = found || (hit && gone < 1), rim = hot ? RED : ink, ox = lx + lift * 26, oy = ly - lift * 30;
          c.globalAlpha = 1 - gone;
          if (lift > .02) { c.fillStyle = 'rgba(10,16,24,' + .2 * lift + ')'; c.beginPath(); c.ellipse(lx, ly + 6, LENS * .9, LENS * .8, 0, 0, TAU); c.fill(); }
          c.save(); c.translate(ox, oy); c.rotate(lift * .3); c.scale(glass / LENS, glass / LENS);
          var h1 = (LENS + 6) * .7071, h2 = h1 + 13, h3 = h1 + 58;
          line(c, [h1, h1, h2 + 4, h2 + 4], e.dark ? '#aab4be' : '#87919b', 10); line(c, [h2 + 4, h2 + 4, h3, h3], hot ? RED : (e.dark ? '#4f9bb1' : '#2a8099'), 19);
          c.strokeStyle = rim; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, LENS + 2, 0, TAU); c.stroke();
          c.strokeStyle = 'rgba(255,255,255,' + (e.dark ? .3 : .85) + ')'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, LENS - 13, 3.5, 4.4); c.stroke();
          c.restore(); c.globalAlpha = 1;
        }
        c.restore();

        /* status line */
        var step = f > .7 && f < 4.4 ? 0 : found ? 1 : hit && f < 10 ? 2 : -1;
        if (step >= 0) {
          var st = [.7, 4.4, HIT][step], en = [4.4, HIT, 10][step], txt = [T.seek, T.got, T.gone][step];
          c.globalAlpha = ramp(f, st, st + .15) * (step === 1 ? 1 : 1 - ramp(f, en - .2, en));
          c.font = '700 13px ' + MONO; var tw = c.measureText(txt).width + 26, pop = step ? 1 + .18 * (1 - ease(ramp(f, st, st + .25))) : 1;
          c.save(); c.translate(cx, H - 20); c.scale(pop, pop); c.fillStyle = ['#46525e', '#b93a38', '#1d6377'][step];
          c.beginPath(); c.roundRect(-tw / 2, -13, tw, 26, 13); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, .5); c.restore(); c.globalAlpha = 1;
        }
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
