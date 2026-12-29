// Home background: a silicon photonic chip with moving light, and the AR-glasses model from the AR course. No text.
(function () {
  var stage = document.querySelector('.stage'), cv = document.getElementById('chip'), g = cv.getContext('2d');
  var host = document.getElementById('glasses'), btn = document.getElementById('pause');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, on = !still, seen = true, t = 0, last = 0;
  var W, H, base, paths, glow = {};

  function sprite(rgb) { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(0.18, 'rgba(' + rgb + ',.9)'); q.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return c; }
  glow.t = sprite('31,200,192'); glow.o = sprite('255,178,56'); glow.b = sprite('91,156,255');

  // A path is a list of points; bends are sampled as cubic curves.
  function path(col, speed) { var p = { pts: [], col: col, speed: speed }; paths.push(p); return p; }
  function lineTo(p, x, y) { var a = p.pts[p.pts.length - 1], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 6)), i; for (i = 1; i <= n; i++) p.pts.push([a[0] + (x - a[0]) * i / n, a[1] + (y - a[1]) * i / n]); }
  function sbend(p, x, y) { var a = p.pts[p.pts.length - 1], mx = (a[0] + x) / 2, i; for (i = 1; i <= 40; i++) { var u = i / 40, v = 1 - u; p.pts.push([v * v * v * a[0] + 3 * v * v * u * mx + 3 * v * u * u * mx + u * u * u * x, v * v * v * a[1] + 3 * v * v * u * a[1] + 3 * v * u * u * y + u * u * u * y]); } }
  function ring(cx, cy, r, col) { var p = path(col, 0.9), i; for (i = 0; i <= 80; i++) p.pts.push([cx + r * Math.cos(Math.PI / 2 + i / 80 * 2 * Math.PI), cy + r * Math.sin(Math.PI / 2 + i / 80 * 2 * Math.PI)]); p.ring = true; }

  function layout() {
    paths = [];
    var R = Math.max(16, Math.min(34, W / 40)), x0 = W > 900 ? W * 0.54 : 0, span = W - x0;
    [0.63, 0.77, 0.90].forEach(function (f, k) {
      var y = H * f, p = path(k % 2 ? 't' : 'b', 1.2 + 0.25 * k); p.pts.push([x0, y]);
      if (k === 0) {                      // Mach-Zehnder interferometer
        var a0 = x0 + span * 0.18, w = span * 0.60, d = R * 1.5, q = path(p.col, p.speed);
        lineTo(p, a0, y); q.pts.push([a0, y]);
        [[p, -d], [q, d]].forEach(function (a) { sbend(a[0], a0 + w * 0.25, y + a[1]); lineTo(a[0], a0 + w * 0.75, y + a[1]); sbend(a[0], a0 + w, y); });
      }
      lineTo(p, W + 20, y);
      if (k === 1) ring(x0 + span * 0.72, y - R - 5, R, 't');
      if (k === 2) ring(x0 + span * 0.34, y - R - 5, R, 'o');
    });
  }

  function size() {
    var d = Math.min(2, window.devicePixelRatio || 1); W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); layout();
    base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height; var b = base.getContext('2d'); b.setTransform(d, 0, 0, d, 0, 0); b.lineJoin = b.lineCap = 'round';
    var rgb = { t: '31,200,192', o: '255,178,56', b: '91,156,255' };
    paths.forEach(function (p) { [[12, 0.07], [5, 0.18], [1.6, 0.75]].forEach(function (s) { b.strokeStyle = 'rgba(' + rgb[p.col] + ',' + s[1] + ')'; b.lineWidth = s[0]; b.beginPath(); p.pts.forEach(function (q, i) { i ? b.lineTo(q[0], q[1]) : b.moveTo(q[0], q[1]); }); b.stroke(); }); });
    if (W > 900) { var q = b.createLinearGradient(W * 0.54, 0, W * 0.66, 0); q.addColorStop(0, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); b.globalCompositeOperation = 'destination-out'; b.fillStyle = q; b.fillRect(0, 0, W * 0.66, H); }
    draw();
  }

  function draw() {
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.drawImage(base, 0, 0, W, H); g.globalCompositeOperation = 'lighter';
    paths.forEach(function (p, k) {
      var n = p.pts.length, count = p.ring ? 1 : Math.max(2, Math.round(n / 150)), i, j;
      for (i = 0; i < count; i++) for (j = 0; j < 14; j++) {
        var at = Math.floor((t * 60 * p.speed + i * n / count - j * 2.2) % n); if (at < 0) at += n;
        var q = p.pts[at], s = 26 * (1 - j / 16); g.globalAlpha = (1 - j / 14) * (W > 900 ? Math.max(0, Math.min(1, (q[0] - W * 0.54) / (W * 0.12))) : 1); g.drawImage(glow[p.col], q[0] - s / 2, q[1] - s / 2, s, s);
      }
    });
    g.globalAlpha = 1;
    if (window.drawGlasses) try {
      var open = 0.35 - 0.35 * Math.cos(t * 0.45);
      window.drawGlasses(host, { open: open, turn: -142 + 28 * Math.sin(t * 0.25), tilt: 14 + 6 * Math.sin(t * 0.33), light: true, part: null });
    } catch (e) { window.drawGlasses = null; host.textContent = ''; }
  }

  function tick(now) { var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; if (on && seen) { t += dt; draw(); } requestAnimationFrame(tick); }
  btn.onclick = function () { on = !on; btn.textContent = on ? 'Pause animation' : 'Play animation'; };
  if (still) btn.textContent = 'Play animation';
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(stage);
  t = 3; size(); addEventListener('resize', size); requestAnimationFrame(tick);
})();
