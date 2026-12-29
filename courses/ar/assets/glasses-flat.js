/* glasses3d.js: a 3D schematic of AR glasses in plain SVG. Made for this course; not a model of any product.
   Axes in mm: x to the wearer's right, y forward to the world, z up. */
(function () {
  var D = Math.PI / 180, NS = 'http://www.w3.org/2000/svg';
  var PARTS = window.GLASSES_PARTS = {
    engine: ['Light engine', 'A tiny projector near the hinge. It makes the image and sends every image point out as a parallel beam. It must be small, bright and cool.', ['B1', 'B2', 'B3', 'B4', 'B5']],
    icg: ['In-coupler (ICG)', 'A small grating. It bends the projector light so steeply that the plate traps it.', ['E2', 'E9']],
    ope: ['First expander (OPE)', 'It turns the light towards the eye area, a little at a time, and copies the beam along one direction.', ['E4']],
    epe: ['Second expander and out-coupler (EPE)', 'It sends the light to the eye, again a little at a time, and copies the beam along the other direction. You also look at the world through it.', ['E3', 'E5', 'E6', 'E7']],
    plate: ['Waveguide plate', 'A thin, clear, very flat plate. The image travels inside it by total internal reflection. Together with its gratings it is the combiner: it adds the image to the view of the world.', ['A5', 'A6', 'D1', 'E1']],
    eyelens: ['Eye-side lens', 'It carries the wearer\u2019s prescription. It can also bring the virtual image closer than infinity.', ['#lenses', 'A8', 'J4']],
    worldlens: ['World-side lens', 'It protects the plate, and cancels the extra power of the eye-side lens, so the real world keeps its true distance.', ['#lenses', 'A8', 'J4']],
    sensors: ['Cameras and sensors', 'They see what you see and feel how the head moves. An AI assistant needs them to know what you are asking about.', ['A1']],
    compute: ['Processor and radio', 'It runs small tasks itself and sends large ones to a phone or to the cloud. Its heat sits against your skin.', ['A1']],
    battery: ['Battery', 'It must be light enough for the ear and nose, so every milliwatt of the display counts.', ['B5', 'A4']],
    frame: ['Frame', 'It holds the optics in the right place in front of each eye. If it bends, the two images no longer match.', ['C5', 'J4']],
    eye: ['Eye', 'The last component, and the one we can not redesign. It turns, it moves, and its pupil is only a few millimetres wide.', ['A2']]
  };
  function rim(cx, y, k) { var p = []; for (var i = 0; i < 48; i++) { var t = i * 7.5 * D, c = Math.cos(t), s = Math.sin(t); p.push([cx + 25 * k * Math.sign(c) * Math.pow(Math.abs(c), 0.62), y, 19 * k * Math.sign(s) * Math.pow(Math.abs(s), 0.62)]); } return p; }
  function disc(cx, y, cz, r) { var p = []; for (var i = 0; i < 28; i++) p.push([cx + r * Math.cos(i * 2 * Math.PI / 28), y, cz + r * Math.sin(i * 2 * Math.PI / 28)]); return p; }
  function box(a, b) { var x = [a[0], b[0]], y = [a[1], b[1]], z = [a[2], b[2]], v = function (i, j, k) { return [x[i], y[j], z[k]]; };
    return [[v(0,0,0),v(1,0,0),v(1,0,1),v(0,0,1)],[v(0,1,0),v(1,1,0),v(1,1,1),v(0,1,1)],[v(0,0,0),v(0,1,0),v(0,1,1),v(0,0,1)],[v(1,0,0),v(1,1,0),v(1,1,1),v(1,0,1)],[v(0,0,0),v(1,0,0),v(1,1,0),v(0,1,0)],[v(0,0,1),v(1,0,1),v(1,1,1),v(0,1,1)]]; }
  /* o: { turn, tilt, open 0..1, part, light, pick(fn) } */
  window.drawGlasses = function (host, o) {
    var e = o.open, ca = Math.cos(o.turn * D), sa = Math.sin(o.turn * D), cb = Math.cos(o.tilt * D), sb = Math.sin(o.tilt * D), W = 860, H = 500, K = 5 - 0.6 * e, F = [];
    function pr(p) { var x = p[0], y = p[1] + 38, X = x * ca - y * sa, d = x * sa + y * ca, f = 1 / (1 + (d + 40) / 900); return [W / 2 + K * f * X, H / 2 - 6 - K * f * (p[2] * cb + d * sb), d * cb - p[2] * sb]; }
    function add(id, pts, fill, op, sw, open, bias) { var q = pts.map(pr), z = 0; q.forEach(function (a) { z += a[2]; }); F.push({ id: id, q: q, z: z / q.length + (bias || 0), fill: fill, op: op, sw: sw || 1, open: open }); }
    function solid(id, a, b, fill) { box(a, b).forEach(function (f) { add(id, f, fill, 0.95, 0.8); }); }
    var cx = 32, yp = 18, ye = 14 - 20 * e, yw = 22 + 24 * e, yE = -20 - 34 * e, gx = 50, gz = 9;
    /* frame */
    [-32, 32].forEach(function (c) { add('frame', rim(c, yp, 1.05), 'none', 1, 6); });
    add('frame', [[-8, yp, 6], [-3, yp + 2, 9], [3, yp + 2, 9], [8, yp, 6]], 'none', 1, 6, true);
    [-1, 1].forEach(function (s) { var a = s < 0 ? [-63, -66, 1] : [60, -66, 1], b = s < 0 ? [-60, 16, 8] : [63, 16, 8]; solid('frame', a, b, 'var(--ink-2)'); solid('frame', s < 0 ? [-63, -100, -12] : [60, -100, -12], s < 0 ? [-60, -66, 6] : [63, -66, 6], 'var(--ink-2)'); });
    /* plain left lens */
    add('frame', rim(-32, yp, 1), 'var(--m-glass)', 0.25, 0.8);
    /* right side: the optical stack */
    add('eyelens', rim(cx, ye, 1), 'var(--s1)', 0.2, 1.4);
    add('worldlens', rim(cx, yw, 1), 'var(--s3)', 0.2, 1.4);
    add('plate', rim(cx, yp, 0.99), 'var(--m-ln)', 0.45, 1.2);
    add('icg', disc(gx, yp - 0.4, gz, 3.6), 'var(--c-ctrl)', 0.9, 1, false, -0.8);
    add('ope', [[31, yp - 0.4, 14.5], [44, yp - 0.4, 13], [44, yp - 0.4, 5], [31, yp - 0.4, 3.5]], 'var(--s4)', 0.8, 1, false, -0.7);
    add('epe', [[20, yp - 0.4, 2], [44, yp - 0.4, 2], [44, yp - 0.4, -14], [20, yp - 0.4, -14]], 'var(--s2)', 0.7, 1, false, -0.6);
    var en = yp - 5 - 32 * e; solid('engine', [gx - 4.5, en - 14, gz - 4.5], [gx + 4.5, en, gz + 4.5], 'var(--s8)');
    solid('sensors', [-61, 15, 9], [-53, 22 + 8 * e, 16], 'var(--s6)');
    solid('compute', [-60 + 14 * e, -30, 0], [-57 + 14 * e, 4, 9], 'var(--s7)');
    solid('battery', [-60 + 14 * e, -64, 0], [-57 + 14 * e, -36, 9], 'var(--s4)');
    /* eye */
    var c0 = pr([cx, yE, -6]), r0 = K * 11;
    F.push({ id: 'eye', eye: true, c: c0, r: r0, z: c0[2] });
    /* light */
    if (o.light) {
      var L = function (a, bias) { add('light', a, 'none', 1, 2.2, true, bias); };
      L([[gx, en, gz], [gx, yp, gz]], -2); L([[gx, yp - 0.8, gz], [40.5, yp - 0.8, gz], [33.5, yp - 0.8, gz]], -2);
      [41, 37.5, 34].forEach(function (x) { L([[x, yp - 0.8, gz], [x, yp - 0.8, -11]], -2); [-1, -6, -11].forEach(function (z) { L([[x, yp - 0.8, z], [x, yp - 0.8 - (yp - 0.8 - yE - 11) * (x === 37.5 && z === -6 ? 1 : 0.8), z]], -3); }); });
    }
    F.sort(function (a, b) { return b.z - a.z; });
    host.innerHTML = ''; var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', '3D schematic of AR glasses. Selected part: ' + (PARTS[o.part] || ['none'])[0]); svg.style.cssText = 'width:100%;height:auto;display:block;touch-action:pan-y;cursor:grab'; host.appendChild(svg);
    function S(n, a) { var q = document.createElementNS(NS, n); for (var k in a) q.setAttribute(k, a[k]); svg.appendChild(q); return q; }
    F.forEach(function (f) {
      var on = f.id === o.part, n;
      if (f.eye) { n = S('circle', { cx: f.c[0], cy: f.c[1], r: f.r, style: 'fill:var(--surface);stroke:' + (on ? 'var(--accent)' : 'var(--ink-3)') + ';stroke-width:' + (on ? 4 : 1.5) }); var i = pr([cx, yE + 11, -6]); if (i[2] < f.c[2] + 4) S('circle', { cx: i[0], cy: i[1], r: 9, style: 'fill:var(--s1);stroke:var(--ink);stroke-width:5;pointer-events:none' }); }
      else { var line = f.id === 'light' ? 'var(--c-opt)' : on ? 'var(--accent)' : f.id === 'frame' ? 'var(--ink-2)' : 'var(--ink-3)';
        n = S('path', { d: 'M' + f.q.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + (f.open ? '' : 'Z'), style: 'fill:' + f.fill + ';fill-opacity:' + (on ? Math.min(1, f.op + 0.3) : f.op) + ';stroke:' + line + ';stroke-width:' + (on ? Math.max(3, f.sw) : f.sw) + ';stroke-linejoin:round;stroke-linecap:round' + (f.id === 'light' ? ';pointer-events:none' : '') }); }
      if (f.id !== 'light') n.setAttribute('data-part', f.id);
    });
    var me = F.filter(function (f) { return f.id === o.part; });
    if (me.length) { var x = 0, y = 1e9, n = 0; me.forEach(function (f) { (f.eye ? [[f.c[0], f.c[1] - f.r]] : f.q).forEach(function (p) { x += p[0]; n++; y = Math.min(y, p[1]); }); }); x = W / 2; y = 30;
      var t = S('text', { x: x, y: y, 'text-anchor': 'middle', style: 'font:700 19px var(--font-ui);fill:var(--accent);stroke:var(--surface);stroke-width:5;paint-order:stroke;pointer-events:none' }); t.textContent = PARTS[o.part][0]; }
    return svg;
  };
})();
