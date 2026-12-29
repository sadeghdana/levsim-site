// Live demos. Scalar textbook relations, ideal and lossless unless stated; drawings are schematic.
(function () {
  var cv = document.getElementById('cv'), g = cv.getContext('2d'), W = 880, H = 360;
  var out = document.getElementById('out'), eq = document.getElementById('eq'), note = document.getElementById('note');
  var sub = document.getElementById('modes'), box = document.getElementById('sliders'), tabs = document.querySelectorAll('[data-mode]');
  var O = '#ffb238', T = '#1fc8c0', G = '#7bd99a', B = '#5b9cff', I = '#f6f7fb', D = '#27345f';
  var v = {}, inputs = {}, cur, t = 0, touched = false, seen = true;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = 2 * Math.PI, deg = 180 / Math.PI;

  function line(x1, y1, x2, y2, c, w) { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  function text(s, x, y, c) { g.fillStyle = c || I; g.font = '15px sans-serif'; g.fillText(s, x, y); }
  function ray(pts, c, w) { g.setLineDash([14, 8]); g.lineDashOffset = -t * 40; for (var i = 1; i < pts.length; i++) line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c, w || 3); g.setLineDash([]); }
  function plot(x0, x1, y0, h, fn, c, n) { g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); for (var i = 0; i <= n; i++) { var y = y0 - h * Math.max(0, Math.min(1, fn(i / n))); i ? g.lineTo(x0 + (x1 - x0) * i / n, y) : g.moveTo(x0, y); } g.stroke(); }
  // a glowing guide: wide faint strokes under a bright core; a = brightness 0..1
  function guide(path, rgb, a) { [[18, 0.10], [9, 0.28], [3, 1]].forEach(function (s) { g.strokeStyle = 'rgba(' + rgb + ',' + s[1] * (0.12 + 0.88 * a) + ')'; g.lineWidth = s[0]; g.lineCap = 'round'; g.beginPath(); path(); g.stroke(); }); }
  function pulses(at, n, a, rgb) { for (var i = 0; i < n; i++) for (var j = 0; j < 8; j++) { var u = ((t * 0.35 + i / n - j * 0.006) % 1 + 1) % 1, p = at(u); g.fillStyle = 'rgba(' + rgb + ',' + a * (1 - j / 8) + ')'; g.beginPath(); g.arc(p[0], p[1], 6 - j * 0.6, 0, TAU); g.fill(); } }

  // A travelling wave field: complex amplitude per pixel, computed once per setting, then animated.
  var fc = document.createElement('canvas'), fg = fc.getContext('2d');
  function field(nx, ny, layers) { // layers: [{rgb, f(i, j, acc) -> fills acc[0]=re, acc[1]=im}]
    var data = layers.map(function (L) { var re = new Float32Array(nx * ny), im = new Float32Array(nx * ny), acc = [0, 0], i, j, m = 1e-9;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { acc[0] = acc[1] = 0; L.f(i, j, acc); re[j * nx + i] = acc[0]; im[j * nx + i] = acc[1]; }
      var mags = []; for (i = 0; i < nx * ny; i += 7) mags.push(Math.hypot(re[i], im[i])); mags.sort(function (a, b) { return a - b; }); m = mags[Math.floor(mags.length * 0.985)] || 1;
      return { re: re, im: im, m: L.m || m, pos: L.pos, neg: L.neg }; });
    fc.width = nx; fc.height = ny; return { nx: nx, ny: ny, data: data, img: fg.createImageData(nx, ny) };
  }
  function paintField(F, x, y, w, h, speed) {
    var c = Math.cos(t * speed), s = Math.sin(t * speed), p = F.img.data, n = F.nx * F.ny, i, k;
    for (i = 0; i < n; i++) { var r = 11, gr = 20, b = 48;
      for (k = 0; k < F.data.length; k++) { var d = F.data[k], u = (d.re[i] * c + d.im[i] * s) / d.m; u = u > 1 ? 1 : u < -1 ? -1 : u; var col = u > 0 ? d.pos : d.neg, a = Math.abs(u); r += col[0] * a; gr += col[1] * a; b += col[2] * a; }
      p[4 * i] = r; p[4 * i + 1] = gr; p[4 * i + 2] = b; p[4 * i + 3] = 255; }
    fg.putImageData(F.img, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(fc, x, y, w, h);
  }
  var WARM = { pos: [244, 140, 50], neg: [30, 110, 200] }, COOL = { pos: [90, 210, 130], neg: [120, 60, 190] };

  // ---- metasurfaces: every post radiates with its own phase (2-D Huygens sum) ----
  var F = null, MW = 40, MH = 13; // window size in wavelengths
  function meta(phaseSets) {
    var NX = 260, NY = 86, src = [], x;
    for (x = -15; x <= 15; x += 0.3) src.push(x);
    return field(NX, NY, phaseSets.map(function (set) {
      var k = TAU / set.lambda, ph = src.map(set.phase), amp = set.amp === undefined ? 1 : set.amp;
      return { pos: set.col.pos, neg: set.col.neg, m: set.norm, f: function (i, j, acc) {
        var px = (i / (NX - 1) - 0.5) * MW, py = (1 - j / (NY - 1)) * MH + 0.4, n, r, a;
        for (n = 0; n < src.length; n++) { var dx = px - src[n]; r = Math.sqrt(dx * dx + py * py); a = amp * py / (r * Math.sqrt(r)); var p = k * r + ph[n]; acc[0] += a * Math.cos(p); acc[1] += a * Math.sin(p); }
      } };
    }));
  }
  function posts(phase) { // post width encodes the phase it must give
    var y = H - 58, x; g.fillStyle = D; g.fillRect(0, y + 24, W, 8);
    for (x = -15; x <= 15; x += 0.6) { var w = ((phase(x) / TAU) % 1 + 1) % 1, px = W / 2 + x / MW * W; g.fillStyle = T; g.fillRect(px - (2 + 9 * w) / 2, y, 2 + 9 * w, 24); }
    for (x = 80; x < W; x += 180) ray([[x, H], [x, y + 34]], O, 2);
  }
  function focus(x0, f, k) { return function (x) { return -k * (Math.sqrt((x - x0) * (x - x0) + f * f) - f); }; }
  function metaMode(build, readout) {
    return { init: function () { var b = build(); F = meta(b.sets); this.phase = b.sets[0].phase; }, draw: function () { paintField(F, 0, 0, W, H - 58, 4); posts(this.phase); return readout(); } };
  }
  function M(name, sliders, eqs, notes, more) { var o = { name: name, s: sliders, eq: eqs, note: notes }, k; for (k in more) o[k] = more[k]; return o; }

  var TABS = {
    rf: [
      M('Antenna array', [['f', 'Phase step', -150, 150, 5, 60, '°'], ['d', 'Spacing d/λ', 0.3, 0.8, 0.05, 0.5, ''], ['a', 'Amplitude taper', 0, 1, 0.1, 0, '']],
        'sin θ = Δφ / (360° · d/λ)', 'Antenna arrays: I designed and built a 4 × 4 patch array. Phase steers the beam; amplitude taper lowers the side lobes.', {
        draw: function () {
          var N = 4, w = [1, 1 + 2 * v.a, 1 + 2 * v.a, 1], sum = 4 + 4 * v.a, df = v.f / deg, cx = W / 2, y0 = 312, R = 285, i, a;
          [1, 0.66, 0.33].forEach(function (q) { g.strokeStyle = D; g.lineWidth = 1; g.beginPath(); g.arc(cx, y0, R * q, Math.PI, TAU); g.stroke(); });
          var F_ = function (a) { var p = TAU * v.d * Math.sin(a) - df, re = 0, im = 0, k; for (k = 0; k < N; k++) { re += w[k] * Math.cos(k * p); im += w[k] * Math.sin(k * p); } return Math.hypot(re, im) / sum; };
          function lobes() { g.beginPath(); g.moveTo(cx, y0); for (i = -180; i <= 180; i++) { a = i / 2 / deg; var r = R * F_(a); g.lineTo(cx + r * Math.sin(a), y0 - r * Math.cos(a)); } g.closePath(); }
          var q = g.createRadialGradient(cx, y0, 0, cx, y0, R); q.addColorStop(0, 'rgba(255,178,56,.05)'); q.addColorStop(1, 'rgba(255,178,56,.55)'); lobes(); g.fillStyle = q; g.fill(); g.strokeStyle = O; g.lineWidth = 2.5; g.stroke();
          var s = v.f / (360 * v.d), th = Math.asin(Math.max(-1, Math.min(1, s)));
          for (i = 0; i < 6; i++) { var rr = ((t * 90 + i * R / 6) % R); g.strokeStyle = 'rgba(31,200,192,' + 0.7 * (1 - rr / R) + ')'; g.lineWidth = 3; g.beginPath(); g.arc(cx, y0, rr, th - Math.PI / 2 - 0.18, th - Math.PI / 2 + 0.18); g.stroke(); }
          for (i = 0; i < N; i++) { var ex = cx + (i - 1.5) * v.d * 90, side = 18 * Math.sqrt(w[i] / w[1]); g.fillStyle = T; g.fillRect(ex - side / 2, y0 + 2, side, side); text(Math.round(i * v.f) + '°', ex - 12, y0 + 38, G); }
          return 'main beam at θ = ' + (th * deg).toFixed(1) + '°';
        } }),
      M('Microwave filter', [['n', 'Order (poles)', 3, 7, 1, 5, ''], ['b', 'Bandwidth', 1, 8, 0.2, 2.6, '%'], ['r', 'Pass-band ripple', 0.01, 0.5, 0.01, 0.01, 'dB']],
        '|S21|² = 1 / (1 + ε² Tₙ²(Ω)),   Ω = (f/f₀ − f₀/f) / FBW', 'Microwave filters: coupled-line and resonator filters. This is a Chebyshev band-pass at 2.6 GHz, like the 5-pole microstrip filter I designed.', {
        draw: function () {
          var e2 = Math.pow(10, v.r / 10) - 1, x0 = 60, x1 = 850, y0 = 250, h = 210;
          function S21(u) { var f = 2.4 + 0.4 * u, O_ = (f / 2.6 - 2.6 / f) / (v.b / 100), a = Math.abs(O_), Tn = a <= 1 ? Math.cos(v.n * Math.acos(a)) : Math.cosh(v.n * Math.acosh(a)); return 1 / (1 + e2 * Tn * Tn); }
          function dB(p) { return 1 + 10 * Math.log10(p + 1e-12) / 60; }
          [0, -20, -40, -60].forEach(function (d) { var y = y0 - h * (1 + d / 60); line(x0, y, x1, y, D, 1); text(d + ' dB', 8, y + 5); });
          plot(x0, x1, y0, h, function (u) { return dB(S21(u)); }, G, 600); plot(x0, x1, y0, h, function (u) { return dB(1 - S21(u)); }, O, 600);
          text('2.4 GHz', x0, 270); text('2.6', (x0 + x1) / 2 - 10, 270); text('2.8 GHz', x1 - 56, 270); text('S21 (passed)', 68, 60, G); text('S11 (reflected)', 180, 60, O);
          var n = +v.n + 1, sw = 560 / n, i; line(40, 322, 160, 322, O, 5); // coupled resonators
          for (i = 0; i < n; i++) { var x = 150 + i * sw, y = 318 - i * 3; guide(function () { g.moveTo(x, y); g.lineTo(x + sw * 1.25, y); }, '255,178,56', 0.5 + 0.5 * Math.sin(t * 6 - i)); }
          return v.n + '-pole filter, ' + (26 * v.b).toFixed(0) + ' MHz wide';
        } }),
      M('Phase shifter', [['u', 'Bias (liquid-crystal tuning)', 0, 1, 0.05, 0.6, ''], ['l', 'Line length', 5, 40, 1, 20, 'mm'], ['f', 'Frequency', 26, 40, 1, 30, 'GHz']],
        'Δφ = 360° · f · L · (√ε(V) − √ε(0)) / c,   ε: 2.5 → 3.3', 'Phase shifters for Ka-band arrays (liquid crystal and BST), my Master’s research. A bias voltage changes the permittivity, so the wave arrives later.', {
        draw: function () {
          var e = 2.5 + 0.8 * v.u, dphi = TAU * v.f * 1e9 * v.l * 1e-3 * (Math.sqrt(e) - Math.sqrt(2.5)) / 3e8, x0 = 260, x1 = 620, k = TAU / 110;
          g.fillStyle = 'rgba(123,217,154,' + (0.08 + 0.3 * v.u) + ')'; g.fillRect(x0, 40, x1 - x0, 280); text('tunable section', x0 + 120, 34, G);
          function wave(yc, total, c) { g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (var x = 30; x <= 850; x += 3) { var frac = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))), y = yc + 42 * Math.sin(k * x - t * 7 + total * frac); x > 30 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
          wave(110, 0, D); wave(110, 0, B); text('no bias', 30, 52, B); wave(250, dphi, O); text('biased', 30, 192, O);
          return 'extra phase Δφ = ' + (dphi * deg).toFixed(0) + '°';
        } }),
      M('Waveguide coupler', [['l', 'Slot length', 2, 40, 0.5, 14, 'mm'], ['f', 'Frequency', 27, 40, 0.5, 32, 'GHz']],
        'cross power = sin²((β₁ − β₂) L / 2),   βₘ = √(k² − (mπ/2a)²)', 'Short-slot couplers: remove part of the wall between two waveguides and two modes beat, moving power across. (Ideal model, a = 7.1 mm.)', {
        init: function () {
          var a = 7.1, k = TAU * v.f / 299.8, b1 = Math.sqrt(k * k - Math.pow(Math.PI / (2 * a), 2)), b2 = Math.sqrt(k * k - Math.pow(Math.PI / a, 2)), L = +v.l, NX = 260, NY = 70, x0 = 22 - L / 2;
          F = field(NX, NY, [{ pos: WARM.pos, neg: WARM.neg, m: 2, f: function (i, j, acc) {
            var x = i / (NX - 1) * 44, y = (j + 0.5) / NY * 2 * a, u = Math.max(0, Math.min(L, x - x0)), pre = b1 * Math.min(x, x0) + b1 * Math.max(0, x - x0 - L), dB = (b1 - b2) * u, mean = pre + (b1 + b2) / 2 * u;
            var lower = y > a, s = Math.sin(Math.PI * (y % a) / a), c = Math.cos(dB / 2), sn = Math.sin(dB / 2);
            if (x >= x0 && x <= x0 + L) { var p1 = Math.sin(Math.PI * y / (2 * a)), p2 = Math.sin(Math.PI * y / a); acc[0] = p1 * Math.cos(pre + b1 * u) - p2 * Math.cos(pre + b2 * u); acc[1] = p1 * Math.sin(pre + b1 * u) - p2 * Math.sin(pre + b2 * u); acc[0] *= 1.15; acc[1] *= 1.15; return; }
            var amp = x < x0 ? (lower ? 2 : 0) : (lower ? 2 * Math.abs(c) : 2 * Math.abs(sn)), ph = x < x0 ? pre : mean + (lower ? (c < 0 ? Math.PI : 0) : (sn < 0 ? -Math.PI / 2 : Math.PI / 2));
            acc[0] = amp * s * Math.cos(ph); acc[1] = amp * s * Math.sin(ph); } }]);
          this.cross = Math.pow(Math.sin((b1 - b2) * L / 2), 2); this.x0 = x0; this.L = L;
        },
        draw: function () {
          paintField(F, 20, 60, 840, 230, 7); var X = function (x) { return 20 + x / 44 * 840; };
          g.strokeStyle = I; g.lineWidth = 3; g.strokeRect(20, 60, 840, 230); line(20, 175, X(this.x0), 175, I, 4); line(X(this.x0 + this.L), 175, 860, 175, I, 4);
          text('in →', 26, 310, O); text('through →', 780, 310, O); text('← coupled output', 730, 48, O);
          return 'coupled: ' + (this.cross * 100).toFixed(0) + '%   through: ' + ((1 - this.cross) * 100).toFixed(0) + '%';
        } })
    ],
    meta: [
      M('Beam steering', [['a', 'Angle', -40, 40, 2, 24, '°']], 'φ(x) = −k x sin θ', 'A phase ramp across the nanoposts tilts the wavefront. Post width sets the phase.',
        metaMode(function () { var k = TAU / 1.6, s = Math.sin(v.a / deg); return { sets: [{ lambda: 1.6, col: WARM, phase: function (x) { return -k * s * x; } }] }; }, function () { return 'beam leaves at ' + v.a + '°'; })),
      M('Focusing lens', [['f', 'Focal length', 4, 11, 0.5, 7, 'λ'], ['x', 'Focus position', -10, 10, 1, 0, 'λ']], 'φ(x) = −k (√((x − x₀)² + f²) − f)', 'A flat lens: each post gives the delay that makes all paths meet at one point.',
        metaMode(function () { return { sets: [{ lambda: 1.2, col: WARM, phase: focus(+v.x, +v.f, TAU / 1.2) }] }; }, function () { return 'focus at f = ' + v.f + ' λ'; })),
      M('Polarization split', [['a', 'Input polarization', 0, 90, 5, 45, '°']], 'x-polarized → right (cos² α),   y-polarized → left (sin² α)', 'Shaped posts give the two polarizations different phase ramps, sending them opposite ways (ideal case).',
        metaMode(function () { var k = TAU / 1.6, s = Math.sin(26 / deg), a = v.a / deg; return { sets: [{ lambda: 1.6, col: WARM, amp: Math.cos(a), norm: 2.3, phase: function (x) { return -k * s * x; } }, { lambda: 1.6, col: COOL, amp: Math.sin(a), norm: 2.3, phase: function (x) { return k * s * x; } }] }; },
          function () { var c = Math.pow(Math.cos(v.a / deg), 2); return Math.round(c * 100) + '% right (x, orange), ' + Math.round(100 - c * 100) + '% left (y, green)'; })),
      M('Color sorting', [['s', 'Separation', 0, 11, 1, 8, 'λ']], 'one surface, two target phases: φ(x, λ₁) and φ(x, λ₂)', 'Two colors, two focal spots. Real designs do this with posts engineered for both wavelengths (ideal case here).',
        metaMode(function () { return { sets: [{ lambda: 1.5, col: WARM, norm: 2.6, phase: focus(-v.s, 7, TAU / 1.5) }, { lambda: 1.05, col: COOL, norm: 2.6, phase: focus(+v.s, 7, TAU / 1.05) }] }; }, function () { return 'two wavelengths focused ' + 2 * v.s + ' λ apart'; }))
    ],
    sip: [
      M('Eye diagram', [['m', 'Levels (2 = NRZ, 4 = PAM4)', 2, 4, 2, 4, ''], ['bw', 'Link bandwidth', 12, 60, 1, 32, 'GHz'], ['n', 'Noise', 0, 8, 0.5, 2, '% rms'], ['j', 'Jitter', 0, 8, 0.5, 2, '% of a symbol']],
        '53.125 GBd,  two-pole low-pass channel,  Gaussian noise and jitter', 'What a link receives: thousands of symbols drawn on top of each other. Open eyes can be read; less bandwidth or more noise closes them.', {
        init: function () {
          this.pc = this.pc || document.createElement('canvas'); this.pc.width = W; this.pc.height = H; this.pg = this.pc.getContext('2d');
          var SPU = 32, N = 2000, M = +v.m, seed = 7;
          function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
          function gauss() { return Math.sqrt(-2 * Math.log(rnd())) * Math.cos(TAU * rnd()); }
          var fc = v.bw / 0.644, al = 1 - Math.exp(-TAU * fc / (53.125 * SPU)), y1 = 0, y2 = 0, w = new Float32Array(N * SPU), s, k, lvl = 0;
          for (s = 0; s < N; s++) { var prev = lvl, shift = Math.round(gauss() * v.j / 100 * SPU); lvl = Math.floor(rnd() * M) / (M - 1);
            for (k = 0; k < SPU; k++) { var x = k < shift ? prev : lvl; y1 += al * (x - y1); y2 += al * (y1 - y2); w[s * SPU + k] = y2; } }
          for (k = 0; k < w.length; k++) w[k] += gauss() * v.n / 100;
          this.w = w; this.at = 0; this.pg.clearRect(0, 0, W, H); this.traces(420);
        },
        traces: function (count) { // each trace is two symbols long
          var p = this.pg, w = this.w, SPU = 32, i, k, total = w.length / SPU - 3;
          p.globalCompositeOperation = 'lighter'; p.lineWidth = 1.2; p.strokeStyle = 'rgba(31,200,192,.11)';
          for (i = 0; i < count; i++) { var a = (this.at++ % total + 1) * SPU + SPU / 2; p.beginPath();
            for (k = 0; k <= 2 * SPU; k++) { var x = 60 + k / (2 * SPU) * 780, y = 300 - w[a + k] * 240; k ? p.lineTo(x, y) : p.moveTo(x, y); } p.stroke(); }
          p.globalCompositeOperation = 'source-over';
        },
        draw: function () {
          if (this.last !== t) { this.last = t; this.pg.globalCompositeOperation = 'destination-out'; this.pg.fillStyle = 'rgba(0,0,0,.035)'; this.pg.fillRect(0, 0, W, H); this.traces(10); }
          line(60, 330, 840, 330, D); line(60, 30, 60, 330, D); g.drawImage(this.pc, 0, 0);
          text('time: two symbols (18.8 ps each)', 340, 352); text('signal', 8, 24);
          return (v.m == 4 ? 'PAM4, 106 Gb/s: three eyes' : 'NRZ, 53 Gb/s: one eye');
        } }),
      M('Ring resonator', [['dT', 'Heater (sweeps by itself until you move it)', 0, 80, 0.5, 40, 'K'], ['r', 'Self-coupling r', 0.8, 0.97, 0.01, 0.9, '']],
        'T = (a² − 2ar cos φ + r²) / (1 − 2ar cos φ + a²r²),   φ = 2π n_eff L / λ', 'A 10 µm silicon ring (n_eff 2.4, group index 4.2, round-trip amplitude a = 0.9). On resonance the light builds up inside the ring and the output goes dark. r = 0.9 is critical coupling.', {
        sweep: 'dT',
        draw: function () {
          var a = 0.9, r = +v.r, L = TAU * 10000, lam = 1546.28;
          function phi(l, dT) { return TAU * (2.4 - 1.8 * (l - 1550) / 1550 + 1.86e-4 * dT) * L / l; }
          function Tr(l) { var c = Math.cos(phi(l, +v.dT)); return (a * a - 2 * a * r * c + r * r) / (1 - 2 * a * r * c + a * a * r * r); }
          var c = Math.cos(phi(lam, +v.dT)), now = Tr(lam), inside = (1 - r * r) / (1 - 2 * a * r * c + a * a * r * r), most = (1 - r * r) / Math.pow(1 - a * r, 2), k = inside / most;
          var cx = 190, cy = 168, R = 92, yb = 292;
          guide(function () { g.moveTo(20, yb); g.lineTo(cx, yb); }, '255,178,56', 1);
          guide(function () { g.moveTo(cx, yb); g.lineTo(370, yb); }, '255,178,56', now);
          guide(function () { g.arc(cx, cy + 22, R, 0, TAU); }, '31,200,192', k);
          g.strokeStyle = 'rgba(255,90,60,' + (0.15 + v.dT / 95) + ')'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy + 22, R - 24, -2.6, -0.55); g.stroke();
          pulses(function (u) { return [20 + u * 170, yb]; }, 3, 1, '255,225,160');
          pulses(function (u) { return [cx + u * 180, yb]; }, 3, now, '255,225,160');
          pulses(function (u) { var q = Math.PI / 2 - u * TAU; return [cx + R * Math.cos(q), cy + 22 + R * Math.sin(q)]; }, 5, k, '200,255,250');
          text('in', 22, yb + 30); text('out', 340, yb + 30); text('heater', cx - 22, cy - 20, O);
          var x0 = 430, x1 = 855, y0 = 292, h = 220;
          line(x0, y0, x1, y0, D); line(x0, y0, x0, y0 - h, D); text('output vs wavelength', x0 + 6, 40);
          plot(x0, x1, y0, h, function (u) { return Tr(1538 + 18 * u); }, G, 700);
          var x = x0 + (x1 - x0) * (lam - 1538) / 18; line(x, y0, x, y0 - h, O, 1); g.fillStyle = O; g.beginPath(); g.arc(x, y0 - h * now, 7, 0, TAU); g.fill();
          text('laser', x + 8, 66, O); text('1538 nm', x0, 314); text('1556 nm', x1 - 58, 314);
          return 'light at the output: ' + (now * 100).toFixed(0) + '%';
        } }),
      M('Mach-Zehnder modulator', [['p', 'Phase difference (sweeps by itself until you move it)', 0, 360, 2, 90, '°']], 'P_out / P_in = cos²(Δφ / 2)', 'Split the light, delay one arm, recombine: in phase the light passes, out of phase it cancels. This is how data gets onto light.', {
        sweep: 'p',
        draw: function () {
          var P = Math.pow(Math.cos(v.p / deg / 2), 2), k = TAU / 60;
          function arm(s) { g.moveTo(180, 180); g.bezierCurveTo(240, 180, 240, 180 + s * 90, 300, 180 + s * 90); g.lineTo(580, 180 + s * 90); g.bezierCurveTo(640, 180 + s * 90, 640, 180, 700, 180); }
          guide(function () { g.moveTo(20, 180); g.lineTo(180, 180); }, '255,178,56', 1); guide(function () { arm(-1); }, '91,156,255', 0.6); guide(function () { arm(1); }, '91,156,255', 0.6);
          guide(function () { g.moveTo(700, 180); g.lineTo(860, 180); }, '255,178,56', P);
          g.fillStyle = 'rgba(255,90,60,.35)'; g.fillRect(350, 56, 180, 12); text('phase shifter', 396, 48, O);
          [[-1, v.p / deg], [1, 0]].forEach(function (s) { g.strokeStyle = I; g.lineWidth = 2; g.beginPath(); for (var x = 310; x <= 570; x += 3) { var f = Math.max(0, Math.min(1, (x - 350) / 180)), y = 180 + s[0] * 90 + 22 * Math.sin(k * x - t * 8 + s[1] * f); x > 310 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
          g.beginPath(); for (var x = 710; x <= 855; x += 3) { var y = 180 + 44 * Math.cos(v.p / deg / 2) * Math.sin(k * x - t * 8); x > 710 ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = O; g.lineWidth = 3; g.stroke();
          return 'light at the output: ' + (P * 100).toFixed(0) + '%';
        } })
    ],
    ar: [
      M('Diffractive waveguide', [['p', 'Grating period Λ', 250, 650, 5, 400, 'nm'], ['n', 'Glass index n', 1.5, 2.0, 0.05, 1.8, '']],
        'sin θ = λ / (n Λ),   guided when θ > arcsin(1/n)   (λ = 532 nm, normal incidence)', 'How AR glasses carry an image: a grating bends light into the glass, total internal reflection keeps it there, a second grating lets it out.', {
        draw: function () {
          var s = 532 / (v.n * v.p), top = 150, bot = 230, x = 110, msg, i, exit = 768, onTop = false;
          g.fillStyle = 'rgba(31,200,192,.15)'; g.fillRect(40, top, 800, bot - top); g.strokeStyle = T; g.lineWidth = 2; g.strokeRect(40, top, 800, bot - top);
          function grating(cx, atTop) { for (i = -4; i <= 4; i++) line(cx + i * 7, atTop ? top - 7 : bot, cx + i * 7, atTop ? top : bot + 7, O); }
          grating(x, true); ray([[x, 20], [x, top]], G);
          if (s >= 1) { ray([[x, top], [x, H]], G); msg = 'no diffracted order: the period is too fine'; grating(exit, onTop); }
          else {
            var th = Math.asin(s), dx = (bot - top) * Math.tan(th), crit = Math.asin(1 / v.n);
            if (th <= crit) { var air = Math.asin(Math.min(1, v.n * s)); ray([[x, top], [x + dx, bot], [x + dx + (H - bot) * Math.tan(air), H]], G); msg = 'θ = ' + (th * deg).toFixed(1) + '°: light leaks out'; grating(exit, onTop); }
            else if (x + dx > 800) { ray([[x, top], [840, top + (840 - x) / Math.tan(th)]], G); exit = null; msg = 'θ = ' + (th * deg).toFixed(1) + '°: guided, too shallow to bounce within this plate'; }
            else { var pts = [[x, top]], down = true, px = x; while (px + dx <= 800) { px += dx; pts.push([px, down ? bot : top]); down = !down; }
              exit = px; onTop = down; pts.push([exit, onTop ? 20 : H]); ray(pts, G); grating(exit, onTop); msg = 'θ = ' + (th * deg).toFixed(1) + '°: guided'; }
          }
          text('in-coupling grating', x + 14, 130); if (exit !== null) text('out-coupling grating', exit - 160, onTop ? 130 : 264);
          return msg;
        } })
    ]
  };

  function paint() { g.clearRect(0, 0, W, H); var s = cur.draw(); if (out.textContent !== s) out.textContent = s; }
  function label(c) { return c[1] + ': ' + v[c[0]] + ' ' + c[6]; }
  function setMode(m) {
    cur = m; v = {}; inputs = {}; touched = false; box.textContent = '';
    m.s.forEach(function (c) {
      var lab = document.createElement('label'), span = document.createElement('span'), inp = document.createElement('input');
      inp.type = 'range'; inp.min = c[2]; inp.max = c[3]; inp.step = c[4]; inp.value = v[c[0]] = c[5];
      inp.oninput = function () { touched = true; v[c[0]] = +inp.value; span.textContent = label(c); if (m.init) m.init(); paint(); };
      span.textContent = label(c); lab.append(span, inp); box.append(lab); inputs[c[0]] = { inp: inp, span: span, c: c };
    });
    Array.prototype.forEach.call(sub.children, function (b) { b.setAttribute('aria-pressed', b.textContent === m.name); });
    eq.textContent = m.eq; note.textContent = m.note; if (m.init) m.init(); paint();
  }
  function setTab(k) {
    tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === k); });
    sub.textContent = '';
    if (TABS[k].length > 1) TABS[k].forEach(function (m) { var b = document.createElement('button'); b.type = 'button'; b.textContent = m.name; b.onclick = function () { setMode(m); }; sub.append(b); });
    setMode(TABS[k][0]);
  }
  tabs.forEach(function (b) { b.onclick = function () { setTab(b.dataset.mode); }; });
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(cv);
  window.levsimDemo = { tab: setTab, mode: function (i) { setMode(TABS[document.querySelector('[data-mode][aria-pressed=true]').dataset.mode][i]); } };
  setTab('rf');
  // Tour: move to the next demo every few seconds, until the visitor touches the panel.
  var tour = true, shown = 0, lab = cv.closest('.lab');
  ['pointerdown', 'keydown', 'input'].forEach(function (e) { lab.addEventListener(e, function () { tour = false; }, true); });
  function next() {
    var k = document.querySelector('[data-mode][aria-pressed=true]').dataset.mode, keys = Object.keys(TABS), i = TABS[k].indexOf(cur) + 1;
    if (i < TABS[k].length) setMode(TABS[k][i]); else setTab(keys[(keys.indexOf(k) + 1) % keys.length]);
  }
  var last = 0;
  if (!still) requestAnimationFrame(function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (seen) {
      t += dt;
      if (tour && (shown += dt) > 7) { shown = 0; next(); }
      if (cur.sweep && !touched) { var s = inputs[cur.sweep], lo = +s.c[2], hi = +s.c[3]; v[cur.sweep] = Math.round(lo + (hi - lo) * (0.5 - 0.5 * Math.cos(t * 0.45 + 1.4))); s.inp.value = v[cur.sweep]; s.span.textContent = label(s.c); }
      paint();
    }
    requestAnimationFrame(tick);
  });
})();
