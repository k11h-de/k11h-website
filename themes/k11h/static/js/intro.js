/* k11h intro: runs once on arrival on top of the page. The gear leaves the logo in the menu,
   hunts a beetle, snaps shut, turns it into the prompt and returns to its place.
   No libraries, no requests. Not shown with prefers-reduced-motion. */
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

    var RING = [[GREY, 'M42.2 246.0A214 214 0 0 1 42.8 237.3L10.7 219.3A248 248 0 0 1 25.3 165.1L62.1 165.6A214 214 0 0 1 80.7 133.3L61.9 101.6A248 248 0 0 1 101.6 61.9L133.3 80.7A214 214 0 0 1 165.6 62.1L165.1 25.3A248 248 0 0 1 219.3 10.7L237.3 42.8A214 214 0 0 1 246.0 42.2L246.0 106.3A150 150 0 0 0 106.3 246.0Z'], [RED], [ORANGE], [TEAL]];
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
      sample(function (c) { c.scale(.5, .5); c.lineWidth = 32; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D('M188 206L240 256L188 306')); }, 950, r).forEach(function (p) { out.push({ c: 4, x: p[0], y: p[1] }); });
      sample(function (c) { c.scale(.5, .5); c.lineWidth = 32; c.lineCap = 'round'; c.stroke(new Path2D('M262 312H330')); }, 550, r).forEach(function (p) { out.push({ c: 4, x: p[0], y: p[1], cur: 1 }); });
      var bug = sample(function (c) { c.translate(128, 136); c.scale(3.1, 3.1); beetle(c, '#f00', '#000', 0); }, out.length, r);
      for (i = bug.length - 1; i > 0; i--) { q = Math.floor(r() * (i + 1)); var s = bug[i]; bug[i] = bug[q]; bug[q] = s; }
      out.forEach(function (p, i) { var b = bug[i]; p.bx = b[0]; p.by = b[1]; p.bd = b[2] < 128 ? 5 : 1; p.hx = r(); p.hy = r(); p.d = r(); p.a = r() * TAU; p.z = .7 + r() * .7; });
      out.sort(function (a, b) { return a.c - b.c; });
      return out;
    }

  var T = de ? { got: 'Bug gefunden', gone: 'Bug beseitigt', skip: 'Überspringen' } : { got: 'bug found', gone: 'bug removed', skip: 'Skip' };
  var DIR = [[-1, -1], [1, -1], [1, 1], [-1, 1]], parts, stop;

  /* transparent layer, the page below stays readable and usable */
  function play() {
    if (stop) stop();
    var logo = document.querySelector('.side .logo'); if (!logo) return;
    parts = parts || init();
    var lay = document.createElement('div'), cv = document.createElement('canvas'), c = cv.getContext('2d'), btn = document.createElement('button');
    var W, H, dpr, t = 0, prev = performance.now(), raf, END = 6.9, HOME = 5.95, SNAP = 3.55, MILL = 4.15;
    lay.style.cssText = 'position:fixed;inset:0;z-index:50;pointer-events:none';
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; cv.setAttribute('aria-hidden', 'true');
    btn.type = 'button'; btn.textContent = T.skip;
    btn.style.cssText = 'position:absolute;right:1rem;bottom:1rem;min-height:44px;padding:0 1.1rem;border:0;border-radius:22px;background:#33404d;color:#fff;font:600 14px/1 system-ui,sans-serif;cursor:pointer;pointer-events:auto';
    lay.append(cv, btn); document.body.appendChild(lay); logo.style.opacity = 0;

    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = lay.clientWidth; H = lay.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }
    function key(ev) { if (ev.key === 'Escape') stop(); }
    stop = function () { cancelAnimationFrame(raf); lay.remove(); logo.style.opacity = ''; removeEventListener('resize', size); removeEventListener('keydown', key); stop = null; };
    btn.onclick = function () { stop(); };
    addEventListener('resize', size); addEventListener('keydown', key); size();

    function follow(K, f) {
      var x = K[0][1], y = K[0][2];
      for (var i = 1; i < K.length; i++) { var k = ease(ramp(f, K[i - 1][0] + .08, K[i][0])); x = mix(x, K[i][1], k); y = mix(y, K[i][2], k); }
      return [x, y];
    }
    function draw(f) {
      var st = getComputedStyle(root), dark = st.colorScheme === 'dark', paper = (st.getPropertyValue('--surface') || st.getPropertyValue('--bg-2')).trim() || '#fff';
      var COL = [dark ? '#928da0' : GREY, RED, ORANGE, dark ? TEAL : '#4f9bb1', st.getPropertyValue('--logo-ink').trim() || '#2b2f36', dark ? '#ff9a8f' : '#6e2430'];
      var i, R = Math.min(112, W * .27, H * .24), cx = W * (W < 700 ? .5 : .56), cy = H * .5, L = Math.min(W * .42, 520);
      var lr = logo.getBoundingClientRect(), hx = lr.left + lr.width / 2, hy = lr.top + lr.height / 2, seen = lr.bottom > 0 && lr.top < H, home = ease(ramp(f, HOME, END - .12)), a = f - SNAP;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      /* gear: from the logo, around, over the beetle, back */
      var pos = follow([[.15, hx, hy], [1.25, cx - L * .45, cy - R * .9], [2.1, cx + L * .42, cy + R * .7], [2.6, cx + L * .1, cy - R * .5], [3.1, cx, cy]], f);
      var small = 1 - ease(ramp(f, 2.6, 3.2)), rad = R * (1 - small * .4), fromR = lr.width / 2; rad = mix(fromR, rad, ease(ramp(f, .15, .95)));
      if (seen) { pos = [mix(pos[0], hx, home), mix(pos[1], hy, home) - Math.sin(home * Math.PI) * H * .05]; rad = mix(rad, lr.width / 2, home); }
      var fade = seen ? 1 : 1 - home;
      var gap = R / 122 * (small * 9 * ramp(f, .2, .9) + 36 * ease(ramp(f, 2.75, 3.25)) * (1 - Math.pow(ramp(f, 3.4, SNAP), 2)) + (a > 0 ? Math.exp(-a * 9) * Math.abs(Math.sin(a * 26)) * 8 : 0));
      var spin = ease(ramp(f, .15, 3.1)) * Math.PI + ease(ramp(f, 3.9, END - .1)) * 3 * Math.PI, co = Math.cos(spin), si = Math.sin(spin), last = -1, unit = rad / 122;
      /* beetle: runs in from the right, with stops */
      function at(u) { return [mix(W + R, cx, u), cy + Math.sin(u * 7) * R * .9 * (1 - u)]; }
      var u = .42 * ease(ramp(f, .25, 1.1)) + .33 * ease(ramp(f, 1.45, 2.1)) + .25 * ease(ramp(f, 2.4, 2.95)), b = at(u), was = at(u - .02);
      var runs = (f > .25 && f < 1.1) || (f > 1.45 && f < 2.1) || (f > 2.4 && f < 2.95), h = Math.atan2(b[1] - was[1], b[0] - was[0]) + Math.PI / 2 + (runs ? Math.sin(f * 24) * .07 : f > 2.95 ? Math.sin(f * 30) * .11 : 0);
      var ch = Math.cos(h), sh = Math.sin(h), step = runs ? 34 : f > 2.95 ? 26 : 5, B = R * .52, m = f - MILL;
      /* backing, so that text below does not disturb the picture */
      c.globalAlpha = (.35 * ramp(f, .3, .9) + .6 * ease(ramp(f, 3.1, SNAP))) * (1 - home);
      disc(c, pos[0], pos[1], rad * .93 + gap * .6, paper); c.globalAlpha = 1;
      for (i = 0; i < parts.length; i++) {
        var p = parts[i], d = p.d * .35, X, Y, col = p.c, z = 3.2 * unit;
        c.globalAlpha = fade;
        if (p.ring) {
          var ox = p.x * rad + DIR[p.c][0] * gap * .7, oy = p.y * rad + DIR[p.c][1] * gap * .7; X = pos[0] + ox * co - oy * si; Y = pos[1] + ox * si + oy * co;
        } else if (m < 0 || m < d * .8) {
          var by = p.by + (Math.abs(p.bx) > .4 ? Math.sin(f * step + p.by * 7 + (p.bx > 0 ? 2 : 0)) * .05 : 0);
          X = b[0] + (p.bx * ch - by * sh) * B; Y = b[1] + (p.bx * sh + by * ch) * B; col = p.bd; z = 3 * R / 122;
        } else {
          var sw = ease(ramp(m, d * .8, d * .8 + .35)), an = p.a + m * 9, rr = (22 + p.z * 26) * unit, set = ease(ramp(m, .5 + d, 1 + d));
          X = b[0] + (p.bx * ch - p.by * sh) * B; Y = b[1] + (p.bx * sh + p.by * ch) * B;
          X = mix(X, pos[0] + Math.cos(an) * rr, sw); Y = mix(Y, pos[1] + Math.sin(an) * rr, sw); X = mix(X, pos[0] + p.x * rad, set); Y = mix(Y, pos[1] + p.y * rad, set);
          col = m > .35 + d ? p.c : p.bd; z = 3 * unit;
        }
        if (col !== last) { c.fillStyle = COL[col]; last = col; }
        z = Math.max(z, .9) * p.z; c.fillRect(X - z / 2, Y - z / 2, z, z);
      }
      c.globalAlpha = 1;
      var w = ramp(a, 0, .3);
      if (w > 0 && w < 1) for (i = 0; i < 4; i++) { var q = i * TAU / 4 + spin, r1 = R * 1.07 + w * 14, r2 = r1 + 18 * (1 - w); line(c, [cx + Math.cos(q) * r1, cy + Math.sin(q) * r1, cx + Math.cos(q) * r2, cy + Math.sin(q) * r2], RED, 4); }
      /* label under the gear */
      [[3.2, MILL + .3, T.got, '#b93a38'], [MILL + .3, HOME + .15, T.gone, '#1d6377']].forEach(function (s, n) {
        if (f < s[0] || f > s[1]) return;
        var pop = 1 + .18 * (1 - ease(ramp(f, s[0], s[0] + .2))); c.globalAlpha = ramp(f, s[0], s[0] + .1) * (n ? 1 - ramp(f, s[1] - .2, s[1]) : 1);
        c.font = '700 14px ' + MONO; var tw = c.measureText(s[2]).width + 28; c.save(); c.translate(cx, cy + R + 30); c.scale(pop, pop); c.fillStyle = s[3]; c.beginPath(); c.roundRect(-tw / 2, -14, tw, 28, 14); c.fill();
        c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s[2], 0, .5); c.restore(); c.globalAlpha = 1;
      });
      btn.style.visibility = f > HOME ? 'hidden' : '';
    }
    function tick(now) {
      t += Math.min((now - prev) / 1000, .1); prev = now;
      if (t >= END) { if (stop) stop(); return; }
      draw(t); raf = requestAnimationFrame(tick);
    }
    draw(0); raf = requestAnimationFrame(tick);
  }
  window.k11hIntro = play;

  /* Only when someone arrives: not on reload, back/forward, or when coming from another page of this site.
     Decided from referrer and navigation type, so nothing is stored in the browser. */
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var arrives = (!nav || nav.type === 'navigate') && document.referrer.indexOf(location.origin + '/') !== 0;
  if (arrives && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(function () { if (!document.hidden && scrollY < 80) play(); }, 700);
})();
