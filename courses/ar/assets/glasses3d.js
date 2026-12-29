/* glasses3d.js: a smooth 3D model of AR glasses, drawn with three.js. Shape made for this course; not a model of any product.
   Millimetres: x to the wearer's right, y up, -z forward to the world. Falls back to glasses-flat.js when WebGL is missing. */
(function () {
  var T = window.THREE, D = Math.PI / 180, V = null, flat = window.drawGlasses;
  function v3(x, y, z) { return new T.Vector3(x, y, z); }
  /* lens outline of the wearer's right lens, relative to its centre; mirrored for the left */
  var OUT = [[-22, 9], [-14, 16.5], [0, 18.6], [15, 17.4], [25, 12], [26.6, 2], [22.5, -10], [12, -18], [-2, -19.4], [-14, -15], [-20.5, -5]];
  function outline(n, grow, m) {
    var c = new T.CatmullRomCurve3(OUT.map(function (p) { return v3(p[0], p[1], 0); }), true, 'centripetal'), a = c.getSpacedPoints(n), o = [], i;
    a.pop(); for (i = 0; i < a.length; i++) { var p = a[(i + a.length - 1) % a.length], q = a[(i + 1) % a.length], tx = q.x - p.x, ty = q.y - p.y, L = Math.hypot(tx, ty), g = grow * (a[i].y > 8 ? 1.25 : 1); o.push([m * (a[i].x - g * ty / L * 1), a[i].y + g * tx / L]); }
    return o;                       /* the list runs clockwise, so (-ty, tx) points outwards */
  }
  function wrapZ(x) { return 0.0011 * x * x; }          /* gentle face curve: the temples sit further back */
  function rim(m) {
    var N = 160, a = outline(N, 0.2, m), b = outline(N, 3.4, m), M = 14, pos = [], idx = [], i, j;
    for (i = 0; i < N; i++) for (j = 0; j < M; j++) { var t = j / M * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), u = 0.5 + 0.5 * Math.sign(c) * Math.pow(Math.abs(c), 0.6), w = 2.1 * Math.sign(s) * Math.pow(Math.abs(s), 0.6), x = a[i][0] + (b[i][0] - a[i][0]) * u, y = a[i][1] + (b[i][1] - a[i][1]) * u; pos.push(x, y, w + wrapZ(x + 32 * m) - wrapZ(32)); }
    for (i = 0; i < N; i++) for (j = 0; j < M; j++) { var p = i * M + j, q = ((i + 1) % N) * M + j, r = i * M + (j + 1) % M, k = ((i + 1) % N) * M + (j + 1) % M; if (m > 0) idx.push(p, r, q, q, r, k); else idx.push(p, q, r, q, k, r); }
    return geo(pos, idx);
  }
  function geo(pos, idx, uv) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  /* a dome or flat plate with the lens outline: sag in mm at the centre, thickness th */
  function pane(scale, sag, th, m) {
    var N = 120, R = 14, a = outline(N, 0, m), pos = [], idx = [], s, i, j;
    [0, 1].forEach(function (f) { for (j = 0; j <= R; j++) for (i = 0; i < N; i++) { var r = j / R; pos.push(a[i][0] * r * scale, a[i][1] * r * scale, -sag * (1 - r * r) + (f ? th : 0)); } });
    var K = (R + 1) * N; for (s = 0; s < 2; s++) for (j = 0; j < R; j++) for (i = 0; i < N; i++) { var p = s * K + j * N + i, q = s * K + j * N + (i + 1) % N, r = p + N, k = q + N; if (s) idx.push(p, r, q, q, r, k); else idx.push(p, q, r, q, k, r); }
    for (i = 0; i < N; i++) { var e = R * N + i, h = R * N + (i + 1) % N; idx.push(e, h, e + K, h, h + K, e + K); }
    return geo(pos, idx);
  }
  /* soft-edged bar swept along points; w, h give width and height at each point */
  function sweep(P, w, h, ref) { ref = ref || v3(1, 0, 0);
    var c = new T.CatmullRomCurve3(P, false, 'centripetal'), N = 90, M = 20, pos = [], idx = [], i, j;
    function at(A, t) { var u = t * (A.length - 1), k = Math.min(A.length - 2, Math.floor(u)), f = u - k; f = f * f * (3 - 2 * f); return A[k] * (1 - f) + A[k + 1] * f; }
    for (i = 0; i <= N; i++) { var t = i / N, p = c.getPointAt(t), d = c.getTangentAt(t), side = ref.clone().addScaledVector(d, -ref.dot(d)).normalize(), up = new T.Vector3().crossVectors(d, side).normalize(), cap = Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(1 - Math.min(1, Math.min(t, 1 - t) / 0.025), 2)))); for (j = 0; j < M; j++) { var q = j / M * 2 * Math.PI, a = Math.cos(q), b = Math.sin(q), x = Math.sign(a) * Math.pow(Math.abs(a), 0.7) * at(w, t) / 2 * cap, y = Math.sign(b) * Math.pow(Math.abs(b), 0.7) * at(h, t) / 2 * cap; pos.push(p.x + side.x * x + up.x * y, p.y + side.y * x + up.y * y, p.z + side.z * x + up.z * y); } }
    for (i = 0; i < N; i++) for (j = 0; j < M; j++) { var e = i * M + j, f = i * M + (j + 1) % M, g = e + M, k = f + M; idx.push(e, f, g, f, k, g); }
    return geo(pos, idx);
  }
  function block(w, h, d, r) { var s = new T.Shape(), x = w / 2 - r, y = h / 2 - r; s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI); s.absarc(-x, -y, r, Math.PI, 1.5 * Math.PI); s.absarc(x, -y, r, 1.5 * Math.PI, 2 * Math.PI); var g = new T.ExtrudeGeometry(s, { depth: d - 1.2, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.5, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, -d / 2 + 0.6); return g; }
  function canvas(w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
  function lines(col, ang, round) { return canvas(256, 256, function (g, w, h) { if (round) { g.beginPath(); g.arc(128, 128, 126, 0, 7); g.clip(); } g.fillStyle = col; g.globalAlpha = 0.42; g.fillRect(0, 0, w, h); g.globalAlpha = 0.95; g.translate(128, 128); g.rotate(ang); g.strokeStyle = col; g.lineWidth = 5; for (var i = -200; i < 200; i += 13) { g.beginPath(); g.moveTo(i, -200); g.lineTo(i, 200); g.stroke(); } }); }
  function iris() { return canvas(512, 512, function (g) {
    var q = g.createRadialGradient(256, 256, 70, 256, 256, 250); q.addColorStop(0, '#6b4a22'); q.addColorStop(0.35, '#5d8a86'); q.addColorStop(0.8, '#3a6b7c'); q.addColorStop(0.95, '#173542'); q.addColorStop(1, '#0e2530'); g.fillStyle = q; g.beginPath(); g.arc(256, 256, 254, 0, 7); g.fill();
    for (var i = 0; i < 420; i++) { var a = i * 2.39996, r1 = 84 + (i * 37 % 40), r2 = 170 + (i * 53 % 74); g.strokeStyle = i % 3 ? 'rgba(210,235,225,.17)' : 'rgba(20,40,45,.28)'; g.lineWidth = 1 + i % 3; g.beginPath(); g.moveTo(256 + r1 * Math.cos(a), 256 + r1 * Math.sin(a)); g.quadraticCurveTo(256 + (r1 + r2) / 2 * Math.cos(a + 0.03), 256 + (r1 + r2) / 2 * Math.sin(a + 0.03), 256 + r2 * Math.cos(a), 256 + r2 * Math.sin(a)); g.stroke(); }
    g.fillStyle = '#050505'; g.beginPath(); g.arc(256, 256, 88, 0, 7); g.fill(); }); }

  function make() {
    var r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 0.95; r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.setSize(1000, 580, false);
    var cv = r.domElement; cv.style.cssText = 'width:100%;height:auto;display:block;cursor:grab;touch-action:pan-y'; cv.setAttribute('role', 'img');
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1000 / 580, 10, 2000), g = new T.Group(), parts = {}, mats = []; cam.position.set(0, 0, 430); sc.add(g);
    /* a small studio: soft boxes that show up as reflections */
    var st = new T.Scene(), rm = new T.Mesh(new T.SphereGeometry(50, 24, 16), new T.MeshBasicMaterial({ color: 0x2b2f34, side: T.BackSide })); st.add(rm);
    [[0, 40, 10, 40, 22, 2.6], [-40, 8, 10, 12, 40, 1.7], [38, 12, 16, 9, 34, 1.4], [0, 8, 45, 44, 8, 1.1]].forEach(function (b) { var m = new T.Mesh(new T.PlaneGeometry(b[3], b[4]), new T.MeshBasicMaterial({ color: new T.Color(b[5], b[5], b[5]), side: T.DoubleSide })); m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); st.add(m); });
    var pm = new T.PMREMGenerator(r); sc.environment = pm.fromScene(st, 0.03).texture;
    var key = new T.DirectionalLight(0xffffff, 0.75); key.position.set(-120, 220, 240); sc.add(key);
    function mat(o) { return new T.MeshPhysicalMaterial(o); }
    function put(id, geom, m, x, y, z, order) { var q = new T.Mesh(geom, m); q.position.set(x || 0, y || 0, z || 0); q.userData.part = id; q.renderOrder = order || 0; if (!parts[id]) parts[id] = new T.Group(); parts[id].add(q); g.add(parts[id]); return q; }
    var ink = mat({ color: 0x1c2026, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }), CX = 32, ZF = 0;
    function glass(col, op) { return mat({ color: col, roughness: 0.05, transparent: true, opacity: op, side: T.DoubleSide, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.03 }); }
    [1, -1].forEach(function (m) {
      put('frame', rim(m), ink, m * CX, 0, ZF);
      put('frame', sweep([v3(m * 58, 10.5, 0.8), v3(m * 63.5, 10.5, 1.5), v3(m * 67, 10, 7), v3(m * 68, 9.6, 22), v3(m * 69, 9, 62), v3(m * 68.5, 7, 98), v3(m * 67, -3, 120), v3(m * 65, -19, 134)], [3.6, 3.8, 3.8, 3.6, 3.2, 3, 3.2, 3.4], [9, 9.6, 10, 9.6, 7.6, 6, 6, 6.6]), ink);
      var pad = new T.SphereGeometry(1, 24, 16); pad.scale(1.6, 4.8, 2.8); var pd = put('frame', pad, mat({ color: 0xe9e4dc, roughness: 0.25, transparent: true, opacity: 0.75 }), m * 9.5, -5.5, 6.5); pd.rotation.set(0.25, m * 0.5, -m * 0.28);
      put('frame', new T.TubeGeometry(new T.CatmullRomCurve3([v3(m * 11.5, -2, 1), v3(m * 11.3, -3.5, 4), v3(m * 10, -5, 6)]), 16, 0.5, 8), mat({ color: 0xb9bcc2, metalness: 1, roughness: 0.25 }));
    });
    put('frame', sweep([v3(-11.5, 7.5, 0.3), v3(-6, 10, -1.2), v3(0, 10.8, -1.8), v3(6, 10, -1.2), v3(11.5, 7.5, 0.3)], [7, 5.4, 5, 5.4, 7].map(function (q) { return q * 0.62; }), [7, 5.4, 5, 5.4, 7], v3(0, 0, 1)), ink);
    put('frame', pane(1, 1.5, 1.2, -1), glass(0xcfe6ee, 0.22), -CX, 0, 0, 1);
    put('eyelens', pane(0.99, 1.6, 1.3, 1), glass(0x5b9cf0, 0.3), CX, 0, 0, 3);
    put('plate', pane(0.985, 0, 0.8, 1), glass(0x7fe0d4, 0.36), CX, 0, 0, 2);
    put('worldlens', pane(0.99, 2.4, 1.3, 1), glass(0x62d39a, 0.28), CX, 0, 0, 1);
    function patch(id, ge, tex, x, y, z) { put(id, ge, new T.MeshBasicMaterial({ map: tex, transparent: true, side: T.DoubleSide, depthWrite: false, toneMapped: false }), x, y, z, 4); }
    patch('icg', new T.CircleGeometry(3.4, 48), lines('#6a55e8', 0, true), CX + 19, 8.5, 0.95); patch('ope', new T.PlaneGeometry(15, 10), lines('#f0a000', Math.PI / 4), CX + 5, 9, 0.95); patch('epe', new T.PlaneGeometry(26, 15), lines('#f06a35', Math.PI / 2), CX - 1.5, -5, 0.95);
    /* light engine: housing, barrel, glass */
    var al = mat({ color: 0xd9423c, roughness: 0.3, metalness: 0.25, clearcoat: 0.7 }), steel = mat({ color: 0xc9ced6, metalness: 1, roughness: 0.22 });
    put('engine', block(9, 9, 11, 2), al, CX + 19, 8.5, 12); var br = new T.CylinderGeometry(3.6, 3.9, 5, 48); br.rotateX(Math.PI / 2); put('engine', br, steel, CX + 19, 8.5, 4.4); var le = new T.SphereGeometry(3.1, 32, 20); le.scale(1, 1, 0.35); put('engine', le, mat({ color: 0x9fd0ff, roughness: 0.03, clearcoat: 1 }), CX + 19, 8.5, 1.9);
    /* electronics in the left temple */
    put('compute', block(2.6, 7, 28, 0.9), mat({ color: 0x2f8f5b, roughness: 0.45 }), -65, 9.5, 28); [18, 28, 37].forEach(function (z, i) { put('compute', block(1.2, 4.6, i === 1 ? 7 : 4.5, 0.3), mat({ color: 0x22262c, roughness: 0.35 }), -63.3, 9.5, z); });
    put('battery', block(3, 6.6, 34, 1.4), mat({ color: 0xe5a723, roughness: 0.35, clearcoat: 0.5 }), -65.5, 8.6, 66);
    var cy = new T.CylinderGeometry(2.9, 3.1, 3.4, 40); cy.rotateX(Math.PI / 2); put('sensors', cy, steel, -56, 13.2, -2); var cg = new T.SphereGeometry(2.1, 32, 20); cg.scale(1, 1, 0.5); put('sensors', cg, mat({ color: 0x0a1a33, roughness: 0.02, clearcoat: 1 }), -56, 13.2, -3.6);
    /* eye */
    var eye = put('eye', new T.SphereGeometry(12, 64, 48), mat({ color: 0xf6f1ec, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }), CX, -4, 34); var ir = new T.CircleGeometry(5.9, 64); ir.rotateY(Math.PI); put('eye', ir, new T.MeshStandardMaterial({ map: iris(), roughness: 0.5 }), CX, -4, 21.95);
    var co = new T.SphereGeometry(7.8, 48, 24, 0, Math.PI * 2, 0, 0.88); co.rotateX(-Math.PI / 2); put('eye', co, mat({ color: 0xffffff, roughness: 0.01, transparent: true, opacity: 0.2, depthWrite: false, clearcoat: 1 }), CX, -4, 27.5, 5);
    var nv = new T.TubeGeometry(new T.CatmullRomCurve3([v3(CX, -4, 45), v3(CX - 2, -4.4, 51), v3(CX - 6, -5, 57)]), 20, 2, 16); put('eye', nv, mat({ color: 0xd9a08c, roughness: 0.5 }));
    var light = new T.Group(); g.add(light);
    Object.keys(parts).forEach(function (k) { parts[k].children.forEach(function (m) { if (m.material.emissive) { m.material = m.material.clone(); } }); });
    return { r: r, cv: cv, sc: sc, cam: cam, g: g, parts: parts, light: light, ray: new T.Raycaster() };
  }
  function beam(G, a, b, w) { var d = new T.Vector3().subVectors(b, a), c = new T.CylinderGeometry(w, w, d.length(), 12), m = new T.Mesh(c, new T.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false })); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.renderOrder = 6; G.add(m); }

  window.drawGlasses = function (host, o) {
    if (V === null) { try { V = T ? make() : false; } catch (e) { V = false; } }
    if (!V) return flat(host, o);
    var P = V.parts, e = o.open, NAMES = window.GLASSES_PARTS; if (V.cv.parentNode !== host) { host.innerHTML = ''; host.style.position = 'relative'; host.appendChild(V.cv); V.tag = document.createElement('div'); V.tag.className = 'gl-tag'; V.tag.style.cssText = 'position:absolute;left:0;right:0;top:8px;text-align:center;font:700 18px var(--font-ui);color:var(--accent);pointer-events:none'; host.appendChild(V.tag); }
    V.g.rotation.set(o.tilt * D, o.turn * D, 0, 'XYZ'); V.g.children.forEach(function (c) { c.position.set(0, 0, 0); });
    var zEye = 22 * e, zEng = 30 * e, zW = -46 * e, zP = -20 * e; P.eyelens.position.z = 3.2 + zEye; P.worldlens.position.z = -3.2 + zW; P.plate.position.z = -0.4 + zP; P.icg.position.z = P.ope.position.z = P.epe.position.z = zP; P.engine.position.set(8 * e, 9 * e, 6 + zEng); P.eye.position.z = 44 * e; P.compute.position.set(26 * e, 4 * e, 0); P.battery.position.set(26 * e, 4 * e, 6 * e); P.sensors.position.set(-4 * e, 5 * e, -22 * e);
    V.g.position.set(0, -4, 0); V.g.updateMatrixWorld(true); var c = v3(0, 0, 46 - 4 * e).applyEuler(V.g.rotation); V.g.position.sub(c);
    while (V.light.children.length) { var m = V.light.children[0]; V.light.remove(m); m.geometry.dispose(); m.material.dispose(); }
    if (o.light) { var x0 = 51, y0 = 8.5, z = 0.6 + zP, eng = v3(x0 + 8 * e, y0 + 9 * e, 8 + zEng); beam(V.light, eng, v3(x0, y0, z), 0.55); beam(V.light, v3(x0, y0, z), v3(33, y0, z), 0.5); [42, 37.5, 33].forEach(function (x) { beam(V.light, v3(x, y0, z), v3(x, -10, z), 0.32); [0, -4.5, -9].forEach(function (y) { beam(V.light, v3(x, y, z), v3(32 + (x - 37.5) * 0.36, -4 + (y + 4.5) * 0.36, 20 + 44 * e), 0.22); }); }); }
    /* the chosen part glows in its own colour, everything else fades */
    var sel = P[o.part] ? o.part : null;
    Object.keys(P).forEach(function (k) { var on = k === sel, dim = sel && !on; P[k].children.forEach(function (m) { var a = m.material, u = m.userData; if (u.op === undefined) { u.op = a.opacity; u.tr = a.transparent; u.dw = a.depthWrite; }
      var tr = u.tr || !!dim; if (a.transparent !== tr) { a.transparent = tr; a.needsUpdate = true; } a.depthWrite = dim ? false : u.dw; a.opacity = dim ? u.op * (u.tr ? 0.45 : 0.2) : on && u.tr && u.op < 0.5 ? 0.62 : u.op;
      if (a.emissive) { if (on) { var c = a.color, sum = c.r + c.g + c.b, dark = sum < 0.35 || sum > 2.2; if (dark) a.emissive.setHex(0x1b7fae); else a.emissive.copy(c); a.emissiveIntensity = dark ? 0.55 : 0.4; } else { a.emissive.setHex(0); a.emissiveIntensity = 0; } }
      if (k === 'icg' || k === 'ope' || k === 'epe') m.scale.setScalar(on ? 1.12 : 1); }); });
    /* o.real: as in daily life: clear glass, nothing coloured, no eye (used by the videos) */
    var R = !!o.real; Object.keys(P).forEach(function (k) { P[k].visible = !R || /^(frame|eyelens|plate|worldlens)$/.test(k); }); if (R || V.wasReal) ['eyelens', 'plate', 'worldlens'].forEach(function (k) { P[k].children.forEach(function (m) { if (R) m.material.opacity = 0.05; }); }); V.wasReal = R;
    V.cam.fov = 16.5 + 3.3 * e; V.cam.position.z = 430 + 330 * Math.sin(Math.max(0, o.tilt - 18) * D); V.cam.updateProjectionMatrix(); V.r.render(V.sc, V.cam); V.tag.textContent = ((NAMES || {})[o.part] || [''])[0]; V.cv.setAttribute('aria-label', '3D model of AR glasses. Selected part: ' + V.tag.textContent);
    return V.cv;
  };
  /* which part is under the pointer; small parts win over lens, frame and eye. With `now` selected, the next part behind it is returned */
  window.pickGlasses = function (ev, now) {
    if (!V) return ev.target.getAttribute && ev.target.getAttribute('data-part');
    var b = V.cv.getBoundingClientRect(); V.ray.setFromCamera({ x: (ev.clientX - b.left) / b.width * 2 - 1, y: 1 - (ev.clientY - b.top) / b.height * 2 }, V.cam);
    var big = { eyelens: 1, worldlens: 1, plate: 1, frame: 1, eye: 1 }, A = [], B = [];
    V.ray.intersectObjects(Object.keys(V.parts).map(function (k) { return V.parts[k]; }), true).forEach(function (h) { var k = h.object.userData.part, q = big[k] ? B : A; if (q.indexOf(k) < 0) q.push(k); });
    A = A.concat(B); return A.length ? A[(A.indexOf(now) + 1) % A.length] : null;
  };
})();
