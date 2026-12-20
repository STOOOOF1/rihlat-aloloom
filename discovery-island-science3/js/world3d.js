/* world3d.js — جزيرة الاكتشاف ثلاثية الأبعاد (three.js r159):
   ٧ مناطق بلافتات عربية، مشي وطيران بمنظور الشخص الأول (تيار هواء أبيض وغيوم مضيئة على الحواف، بلا كائن طائر)،
   محطات المهام، وواجهة برمجية للبوابات والمنارات والحلقات والكنوز. بلا وجوه أو كائنات حية أو آلات موسيقية. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var T = window.THREE;

  var ZONE_POS = {
    plaza: [0, 0], observatory: [0, -78], physics: [68, -40], lab: [68, 40], oasis: [0, 80], valley: [-68, 40], garden: [-68, -40]
  };
  var ISLAND_R = 128;

  var W = {
    ready: false, flying: false, paused: false,
    yaw: Math.PI, pitch: -0.05, pos: null, vel: null,
    keys: {}, touch: { x: 0, y: 0, lookDX: 0, lookDY: 0 },
    stations: [], task: [], labels: [], zoneSigns: [],
    opts: {}
  };
  var COLLIDERS = []; // {x, z, r, h}
  var renderer, scene, camera, clock, airflow, airflowPos, glowTex, nearStation = null, lastSpace = 0;

  /* ---------- أدوات ---------- */
  function mat(c, extra) { return new T.MeshLambertMaterial(Object.assign({ color: c }, extra || {})); }
  function mesh(geo, m, x, y, z, parent) { var o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); (parent || scene).add(o); return o; }
  function fontFamily() { return '"Tajawal", "Noto Kufi Arabic", "Segoe UI", Tahoma, Arial, sans-serif'; }
  // لافتة نصية عربية من canvas
  function label(text, opts) {
    opts = opts || {};
    var size = opts.size || 56, pad = 22;
    var c = document.createElement('canvas'), g = c.getContext('2d');
    g.font = '700 ' + size + 'px ' + fontFamily();
    var lines = String(text).split('\n');
    var w = Math.max.apply(null, lines.map(function (l) { return g.measureText(l).width; })) + pad * 2;
    var h = lines.length * size * 1.25 + pad * 1.4;
    c.width = Math.ceil(w); c.height = Math.ceil(h);
    g = c.getContext('2d');
    g.direction = 'rtl';
    g.fillStyle = opts.bg || 'rgba(255,255,255,0.92)';
    roundRect(g, 0, 0, c.width, c.height, 22); g.fill();
    if (opts.border) { g.lineWidth = 8; g.strokeStyle = opts.border; roundRect(g, 4, 4, c.width - 8, c.height - 8, 20); g.stroke(); }
    g.fillStyle = opts.color || '#1d3557';
    g.font = '700 ' + size + 'px ' + fontFamily();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach(function (l, i) { g.fillText(l, c.width / 2, pad * 0.7 + size * 0.62 + i * size * 1.25); });
    var tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    var scale = (opts.scale || 1) * 0.012;
    sp.scale.set(c.width * scale, c.height * scale, 1);
    sp.userData.text = text;
    return sp;
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function makeGlowTex() {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d'); var gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  function glow(color, size) {
    var s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: color, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    s.scale.set(size, size, 1); return s;
  }
  // نبات بسيط (شجرة) — النباتات مسموح بها
  function tree(x, z, s, fruit) {
    s = s || 1;
    var g = new T.Group();
    mesh(new T.CylinderGeometry(0.25 * s, 0.35 * s, 2.4 * s, 6), mat(0x8d6e63), 0, 1.2 * s, 0, g);
    mesh(new T.SphereGeometry(1.5 * s, 8, 6), mat(0x52b788), 0, 3.1 * s, 0, g);
    if (fruit) for (var i = 0; i < 5; i++) { var a = i * 1.25; mesh(new T.SphereGeometry(0.22 * s, 6, 5), mat(fruit), Math.cos(a) * 1.3 * s, 2.8 * s + (i % 2) * 0.5, Math.sin(a) * 1.3 * s, g); }
    g.position.set(x, 0, z); scene.add(g); return g;
  }
  function palm(x, z) {
    var g = new T.Group();
    mesh(new T.CylinderGeometry(0.2, 0.32, 4.5, 6), mat(0xa47148), 0, 2.25, 0, g);
    for (var i = 0; i < 6; i++) {
      var leaf = mesh(new T.ConeGeometry(0.35, 2.6, 4), mat(0x40916c), 0, 4.6, 0, g);
      leaf.rotation.z = Math.PI / 2.6; leaf.rotation.y = i * Math.PI / 3; leaf.position.x = Math.cos(i * Math.PI / 3) * 0.9; leaf.position.z = -Math.sin(i * Math.PI / 3) * 0.9;
    }
    g.position.set(x, 0, z); scene.add(g); return g;
  }

  /* ---------- بناء الجزيرة ---------- */
  function buildIsland() {
    scene.background = new T.Color(0xbfe3ff);
    scene.fog = new T.Fog(0xbfe3ff, 90, 260);
    scene.add(new T.HemisphereLight(0xffffff, 0x88aa77, 0.95));
    var sunL = new T.DirectionalLight(0xffffff, 1.1); sunL.position.set(-60, 120, 40); scene.add(sunL);

    // البحر واليابسة
    mesh(new T.CircleGeometry(600, 48), mat(0x4cc9f0), 0, -0.6, 0).rotation.x = -Math.PI / 2;
    var sand = mesh(new T.CylinderGeometry(ISLAND_R + 8, ISLAND_R + 14, 1.2, 64), mat(0xf1dca7), 0, -0.6, 0);
    sand.userData.ground = true;
    var grass = mesh(new T.CylinderGeometry(ISLAND_R, ISLAND_R + 2, 1, 64), mat(0x95d5b2), 0, -0.45, 0);
    grass.userData.ground = true;

    // ممرات من الساحة إلى كل منطقة
    Object.keys(ZONE_POS).forEach(function (id) {
      if (id === 'plaza') return;
      var p = ZONE_POS[id], len = Math.hypot(p[0], p[1]);
      var path = mesh(new T.PlaneGeometry(5, len - 18), mat(0xe9d8a6), p[0] / 2, 0.06, p[1] / 2);
      path.rotation.x = -Math.PI / 2; path.rotation.z = -Math.atan2(p[0], p[1]);
    });

    // غيوم ناعمة في السماء
    for (var i = 0; i < 18; i++) {
      var a = i / 18 * Math.PI * 2, r = 70 + (i % 4) * 30;
      var cg = glow(0xffffff, 26 + (i % 3) * 8); cg.position.set(Math.cos(a) * r, 38 + (i % 5) * 5, Math.sin(a) * r); cg.material.opacity = 0.85; scene.add(cg);
    }
    // أشجار متفرقة
    for (var k = 0; k < 40; k++) {
      var aa = k * 2.4, rr = 30 + (k * 37) % 90;
      var x = Math.cos(aa) * rr, z = Math.sin(aa) * rr;
      if (nearZone(x, z, 24) || Math.abs(Math.atan2(x, z)) % (Math.PI / 3) < 0.08) continue;
      tree(x, z, 0.8 + (k % 3) * 0.2);
    }
    buildZones();
  }
  function nearZone(x, z, r) {
    return Object.keys(ZONE_POS).some(function (k) { var p = ZONE_POS[k]; return Math.hypot(p[0] - x, p[1] - z) < r; });
  }
  function platform(id, color) {
    var p = ZONE_POS[id];
    var pl = mesh(new T.CylinderGeometry(21, 22, 0.5, 40), mat(new T.Color(color).lerp(new T.Color(0xffffff), 0.55)), p[0], 0.05, p[1]);
    var ring = mesh(new T.TorusGeometry(21.5, 0.35, 6, 48), mat(color), p[0], 0.35, p[1]); ring.rotation.x = -Math.PI / 2;
    return pl;
  }
  function zoneSign(id, name, color) {
    var p = ZONE_POS[id];
    // نضع اللافتة على حافة المنصة المواجهة للساحة
    var len = Math.hypot(p[0], p[1]) || 1;
    var sx = id === 'plaza' ? -14 : p[0] - p[0] / len * 19, sz = id === 'plaza' ? 9 : p[1] - p[1] / len * 19;
    mesh(new T.CylinderGeometry(0.2, 0.2, 5, 6), mat(0x6d4c41), sx, 2.5, sz);
    var s = label(name, { border: color, size: 64, scale: 1.3 }); s.position.set(sx, 6, sz); scene.add(s);
    W.zoneSigns.push({ id: id, sprite: s });
  }
  function buildZones() {
    var zones = W.opts.zones || [];
    var color = {}; zones.forEach(function (z) { color[z.id] = z.color; });
    zones.forEach(function (z) { platform(z.id, z.color); zoneSign(z.id, z.name, z.color); });
    var P = ZONE_POS;

    // الساحة: المنارة الكبرى ومنصة الإطلاق
    (function () {
      var p = P.plaza;
      mesh(new T.CylinderGeometry(2.2, 3.2, 22, 12), mat(0xffffff), p[0], 11, p[1]);
      COLLIDERS.push({ x: p[0], z: p[1], r: 4.2, h: 29 });
      for (var i = 0; i < 4; i++) mesh(new T.CylinderGeometry(2.25 + 0.05, 2.35 + i * 0.25, 1.4, 12), mat(0xe63946), p[0], 3 + i * 5, p[1]);
      mesh(new T.CylinderGeometry(2.6, 2.6, 3, 12), mat(0xfff3b0, { emissive: 0xffd166, emissiveIntensity: 0.7 }), p[0], 23.5, p[1]);
      mesh(new T.ConeGeometry(3, 3, 12), mat(0x1d3557), p[0], 26.5, p[1]);
      var lg = glow(0xffe08a, 18); lg.position.set(p[0], 23.5, p[1]); scene.add(lg);
      W.lighthouseGlow = lg;
      var pad = mesh(new T.CylinderGeometry(4, 4, 0.4, 24), mat(0xf2c14e), 10, 0.3, 8);
      mesh(new T.TorusGeometry(3, 0.25, 6, 24), mat(0xffffff), 10, 0.55, 8).rotation.x = -Math.PI / 2;
      void pad;
    })();
    // المرصد: برج الأرصاد بقبة، وقبة المرايا
    (function () {
      var p = P.observatory;
      mesh(new T.CylinderGeometry(3, 3.5, 14, 12), mat(0xf8f9fa), p[0] - 8, 7, p[1]);
      COLLIDERS.push({ x: p[0] - 8, z: p[1], r: 5, h: 19 }, { x: p[0] + 8, z: p[1] - 2, r: 6.6, h: 6.5 });
      mesh(new T.CylinderGeometry(4.5, 4.5, 0.6, 16), mat(0x5b8def), p[0] - 8, 14, p[1]);
      mesh(new T.CylinderGeometry(0.12, 0.12, 4, 6), mat(0x495057), p[0] - 8, 16.3, p[1]);
      var vane = mesh(new T.BoxGeometry(2.4, 0.15, 0.4), mat(0xe76f51), p[0] - 8, 18, p[1]); W.vane = vane;
      mesh(new T.SphereGeometry(6, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xcfe1ff, { transparent: true, opacity: 0.75 }), p[0] + 8, 0.3, p[1] - 2);
      mesh(new T.CylinderGeometry(0.1, 0.1, 3, 6), mat(0x495057), p[0] + 2, 1.5, p[1] + 6);
      mesh(new T.ConeGeometry(0.9, 1.6, 3), mat(0xbde0fe, { transparent: true, opacity: 0.8 }), p[0] + 2, 3.6, p[1] + 6);
    })();
    // الواحة: بحيرة وشلال غيوم ونخيل
    (function () {
      var p = P.oasis;
      var lake = mesh(new T.CircleGeometry(9, 32), mat(0x48cae4, { transparent: true, opacity: 0.9 }), p[0] + 4, 0.35, p[1] + 4); lake.rotation.x = -Math.PI / 2;
      mesh(new T.BoxGeometry(8, 10, 3), mat(0xb7b7a4), p[0] - 10, 5, p[1] + 10);
      COLLIDERS.push({ x: p[0] - 10, z: p[1] + 10, r: 4.6, h: 10.5 });
      var fall = mesh(new T.PlaneGeometry(4, 9), mat(0x90e0ef, { transparent: true, opacity: 0.7, side: T.DoubleSide }), p[0] - 10, 4.6, p[1] + 8.4); void fall;
      [[-14, -6], [14, -4], [12, 12], [-4, 16]].forEach(function (q) { palm(p[0] + q[0], p[1] + q[1]); });
      var c1 = glow(0xffffff, 10); c1.position.set(p[0] - 10, 12, p[1] + 10); scene.add(c1);
    })();
    // الوادي: تلال وملاجئ ومحجر
    (function () {
      var p = P.valley;
      [[-12, 8, 6], [-6, 14, 5], [10, 12, 7], [14, -6, 5]].forEach(function (h) { mesh(new T.ConeGeometry(h[2], h[2] * 1.4, 7), mat(0xc9773b), p[0] + h[0], h[2] * 0.7, p[1] + h[1]); });
      mesh(new T.BoxGeometry(5, 3, 4), mat(0x6c757d), p[0] - 8, 1.5, p[1] - 10);
      mesh(new T.ConeGeometry(4, 2, 4), mat(0x495057), p[0] - 8, 4, p[1] - 10).rotation.y = Math.PI / 4;
      mesh(new T.BoxGeometry(6, 1, 6), mat(0x8d6e63), p[0] + 6, 0.5, p[1] - 4);
    })();
    // حديقة الحياة: بستان رمان وأجنحة الفصول الأربعة وسفح جبلي
    (function () {
      var p = P.garden;
      for (var i = 0; i < 6; i++) tree(p[0] - 12 + (i % 3) * 5, p[1] + 8 + Math.floor(i / 3) * 5, 0.9, 0xc1121f);
      var seasons = [[0xe0fbfc, -10, -10], [0xffd166, 0, -14], [0x95d5b2, 10, -10], [0xf4a261, 14, 2]];
      seasons.forEach(function (s) { mesh(new T.BoxGeometry(4, 3, 4), mat(s[0]), p[0] + s[1], 1.5, p[1] + s[2]); mesh(new T.ConeGeometry(3.2, 2, 4), mat(0xffffff), p[0] + s[1], 4, p[1] + s[2]).rotation.y = Math.PI / 4; });
      mesh(new T.ConeGeometry(9, 16, 6), mat(0x8a9a5b), p[0] - 18, 8, p[1] - 4);
      COLLIDERS.push({ x: p[0] - 18, z: p[1] - 4, r: 8, h: 14 });
      var pool = mesh(new T.CircleGeometry(3, 20), mat(0x48cae4), p[0] + 6, 0.36, p[1] + 10); pool.rotation.x = -Math.PI / 2;
    })();
    // مختبر المواد: مبنى زجاجي ودوارق
    (function () {
      var p = P.lab;
      mesh(new T.BoxGeometry(12, 7, 8), mat(0xe2d4f0), p[0] + 6, 3.5, p[1] + 8);
      COLLIDERS.push({ x: p[0] + 6, z: p[1] + 8, r: 7.2, h: 8 });
      mesh(new T.BoxGeometry(12.4, 0.6, 8.4), mat(0x9b6bd3), p[0] + 6, 7.2, p[1] + 8);
      for (var i = 0; i < 3; i++) {
        mesh(new T.CylinderGeometry(0.7, 1.4, 2.4, 10), mat([0x90e0ef, 0xffd166, 0xb7e4c7][i], { transparent: true, opacity: 0.85 }), p[0] - 10 + i * 3, 1.5, p[1] - 10);
      }
      mesh(new T.BoxGeometry(8, 1, 3), mat(0x8d6e63), p[0] - 7, 0.9, p[1] - 10);
    })();
    // حديقة الفيزياء: سطح مائل، رافعة، بكرة، ممر الصدى، محطة دوائر
    (function () {
      var p = P.physics;
      var ramp = mesh(new T.BoxGeometry(8, 0.5, 3), mat(0xe0604f), p[0] - 10, 1.6, p[1] - 8); ramp.rotation.z = 0.35;
      mesh(new T.ConeGeometry(0.8, 1.2, 3), mat(0x495057), p[0] + 2, 0.8, p[1] - 12);
      var lever = mesh(new T.BoxGeometry(7, 0.3, 0.6), mat(0xffd166), p[0] + 2, 1.5, p[1] - 12); lever.rotation.z = -0.15;
      mesh(new T.BoxGeometry(0.4, 6, 0.4), mat(0x6d4c41), p[0] + 10, 3, p[1] - 6); mesh(new T.BoxGeometry(4, 0.4, 0.4), mat(0x6d4c41), p[0] + 10, 6, p[1] - 6);
      mesh(new T.TorusGeometry(0.7, 0.15, 6, 16), mat(0x495057), p[0] + 11.4, 5.2, p[1] - 6);
      var tunnel = mesh(new T.CylinderGeometry(3, 3, 10, 16, 1, true, 0, Math.PI), mat(0xf4a261, { side: T.DoubleSide }), p[0] - 6, 0, p[1] + 10); tunnel.rotation.z = Math.PI / 2; tunnel.rotation.y = Math.PI / 2;
      mesh(new T.BoxGeometry(3, 2, 3), mat(0x2a9d8f), p[0] + 10, 1, p[1] + 10);
      mesh(new T.SphereGeometry(0.8, 10, 8), mat(0xfff3b0, { emissive: 0xffd166, emissiveIntensity: 0.6 }), p[0] + 10, 2.8, p[1] + 10);
    })();
  }

  /* ---------- محطات المهام ---------- */
  function buildStations() {
    var list = W.opts.missions || [];
    var byZone = {};
    list.forEach(function (m) { (byZone[m.zone] = byZone[m.zone] || []).push(m); });
    Object.keys(byZone).forEach(function (zid) {
      var arr = byZone[zid], p = ZONE_POS[zid] || [0, 0];
      var len = Math.hypot(p[0], p[1]) || 1;
      // نوزّع المحطات على قوس مواجه للساحة
      var base = zid === 'plaza' ? Math.PI / 2 : Math.atan2(-p[1] / len, -p[0] / len);
      arr.forEach(function (m, i) {
        var a = base + (i - (arr.length - 1) / 2) * 0.55;
        var r = zid === 'plaza' ? 11 : 9;
        var x = p[0] + Math.cos(a) * r, z = p[1] + Math.sin(a) * r;
        var g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
        var padM = mat(0xffffff, { emissive: 0x000000 });
        var pad = mesh(new T.CylinderGeometry(1.8, 1.8, 0.3, 24), padM, 0, 0.35, 0, g);
        var crystalM = mat(0xffffff, { emissive: 0x333333, transparent: true, opacity: 0.92 });
        var crystal = mesh(new T.OctahedronGeometry(0.9, 0), crystalM, 0, 2.4, 0, g);
        var gl = glow(0xffffff, 4.5); gl.position.y = 2.4; g.add(gl);
        var st = { id: m.id, mission: m, group: g, pad: pad, crystal: crystal, glow: gl, x: x, z: z, label: null };
        W.stations.push(st);
      });
    });
    refreshStations();
  }
  function refreshStations() {
    W.stations.forEach(function (st) {
      var s = W.opts.statusOf ? W.opts.statusOf(st.id) : { unlocked: true, stars: 0 };
      var color = s.unlocked ? (s.stars > 0 ? 0xffd166 : 0x7bdff2) : 0x9aa5b1;
      st.crystal.material.color.setHex(color);
      st.crystal.material.emissive.setHex(s.unlocked ? (s.stars > 0 ? 0x806010 : 0x1d6f80) : 0x222222);
      st.pad.material.color.setHex(s.unlocked ? 0xffffff : 0xced4da);
      st.glow.material.color.setHex(color); st.glow.visible = s.unlocked;
      var stars = s.stars > 0 ? '\n' + '★'.repeat(s.stars) + '☆'.repeat(3 - s.stars) : '';
      var text = (s.unlocked ? '' : '🔒 ') + st.mission.title + stars;
      if (!st.label || st.label.userData.text !== text) {
        if (st.label) { st.group.remove(st.label); st.label.material.map.dispose(); st.label.material.dispose(); }
        st.label = label(text, { size: 44, scale: 0.75, border: s.unlocked ? '#f2c14e' : '#9aa5b1', color: s.unlocked ? '#1d3557' : '#6c757d' });
        st.label.position.y = 4.4; st.group.add(st.label);
      }
      st.unlocked = s.unlocked;
    });
  }

  /* ---------- تيار الهواء الأبيض أثناء الطيران ---------- */
  function buildAirflow() {
    var N = 70, geo = new T.BufferGeometry(); airflowPos = new Float32Array(N * 6);
    for (var i = 0; i < N; i++) resetStreak(i, true);
    geo.setAttribute('position', new T.BufferAttribute(airflowPos, 3));
    airflow = new T.LineSegments(geo, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    airflow.frustumCulled = false;
    camera.add(airflow); scene.add(camera);
  }
  function resetStreak(i, initial) {
    var a = Math.random() * Math.PI * 2, r = 1.2 + Math.random() * 3.2;
    var x = Math.cos(a) * r, y = Math.sin(a) * r * 0.7, z = initial ? -Math.random() * 30 : -30;
    var o = i * 6;
    airflowPos[o] = x; airflowPos[o + 1] = y; airflowPos[o + 2] = z;
    airflowPos[o + 3] = x; airflowPos[o + 4] = y; airflowPos[o + 5] = z - 1.6;
  }
  function updateAirflow(dt, speed) {
    var target = W.flying ? Math.min(0.75, 0.25 + speed / 30) : 0;
    airflow.material.opacity += (target - airflow.material.opacity) * Math.min(1, dt * 4);
    if (airflow.material.opacity < 0.01) return;
    var adv = (8 + speed * 2.2) * dt;
    for (var i = 0; i < airflowPos.length / 6; i++) {
      var o = i * 6; airflowPos[o + 2] += adv; airflowPos[o + 5] += adv;
      if (airflowPos[o + 2] > 0.5) resetStreak(i, false);
    }
    airflow.geometry.attributes.position.needsUpdate = true;
  }

  /* ---------- الإدخال ---------- */
  function bindInput(canvas) {
    window.addEventListener('keydown', function (e) {
      if (isTyping(e)) return;
      var k = e.code;
      W.keys[k] = true;
      if (k === 'KeyF') toggleFlight();
      if (k === 'Space') {
        var now = performance.now();
        if (now - lastSpace < 320) { toggleFlight(); lastSpace = 0; } else lastSpace = now;
        e.preventDefault();
      }
      if (k === 'KeyE' || k === 'Enter') { if (!W.paused) interact(); }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(k) >= 0 && !W.paused) e.preventDefault();
    });
    window.addEventListener('keyup', function (e) { W.keys[e.code] = false; });
    window.addEventListener('blur', function () { W.keys = {}; });
    // النظر بالسحب بالفأرة/اللمس على المشهد
    var drag = null;
    canvas.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; DI.sfx && DI.sfx.unlock(); });
    window.addEventListener('pointermove', function (e) {
      if (!drag || drag.id !== e.pointerId || W.paused) return;
      W.yaw -= (e.clientX - drag.x) * 0.005; W.pitch -= (e.clientY - drag.y) * 0.004;
      W.pitch = Math.max(-1.2, Math.min(1.0, W.pitch));
      drag.x = e.clientX; drag.y = e.clientY;
    });
    window.addEventListener('pointerup', function (e) { if (drag && drag.id === e.pointerId) drag = null; });
    window.addEventListener('pointercancel', function () { drag = null; });
    bindTouchControls();
  }
  function isTyping(e) { var t = e.target; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable); }
  function bindTouchControls() {
    var stick = document.getElementById('joystick'), knob = stick && stick.querySelector('i');
    if (stick) {
      var sid = null, cx = 0, cy = 0;
      stick.addEventListener('pointerdown', function (e) { sid = e.pointerId; var r = stick.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; stick.setPointerCapture(e.pointerId); move(e); e.stopPropagation(); });
      stick.addEventListener('pointermove', function (e) { if (e.pointerId === sid) move(e); });
      var end = function (e) { if (e.pointerId !== sid) return; sid = null; W.touch.x = 0; W.touch.y = 0; knob.style.transform = ''; };
      stick.addEventListener('pointerup', end); stick.addEventListener('pointercancel', end);
      function move(e) {
        var dx = e.clientX - cx, dy = e.clientY - cy, m = 46, d = Math.hypot(dx, dy);
        if (d > m) { dx = dx / d * m; dy = dy / d * m; }
        knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        W.touch.x = dx / m; W.touch.y = dy / m;
      }
    }
    var fly = document.getElementById('btn-fly'); if (fly) fly.addEventListener('click', function () { toggleFlight(); });
    var act = document.getElementById('btn-act'); if (act) act.addEventListener('click', function () { interact(); });
    var up = document.getElementById('btn-up'), down = document.getElementById('btn-down');
    [[up, 'TouchUp'], [down, 'TouchDown']].forEach(function (p) {
      if (!p[0]) return;
      p[0].addEventListener('pointerdown', function (e) { W.keys[p[1]] = true; e.stopPropagation(); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { p[0].addEventListener(ev, function () { W.keys[p[1]] = false; }); });
    });
  }
  function toggleFlight(force) {
    if (W.paused) return;
    W.flying = typeof force === 'boolean' ? force : !W.flying;
    if (W.flying) { W.pos.y = Math.max(W.pos.y, 4); W.pitch = Math.max(W.pitch, -0.2); }
    document.body.classList.toggle('flying', W.flying);
    var b = document.getElementById('btn-fly'); if (b) b.setAttribute('aria-pressed', W.flying ? 'true' : 'false');
    if (DI.sfx) { DI.sfx.gust(); if (!W.flying) DI.sfx.flightWind(0); }
    if (W.opts.onFlight) W.opts.onFlight(W.flying);
  }
  function interact() {
    if (W.paused) return;
    if (nearStation && W.opts.onStation) W.opts.onStation(nearStation.id);
  }

  /* ---------- الحركة ---------- */
  var tmpV;
  function step(dt) {
    var k = W.keys;
    var fwd = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) - W.touch.y;
    var turn = (k.KeyA || k.ArrowLeft ? 1 : 0) - (k.KeyD || k.ArrowRight ? 1 : 0) - W.touch.x * 0.9;
    if (W.paused) { fwd = 0; turn = 0; }
    W.yaw += turn * dt * 1.9;
    var speed = W.flying ? 17 : 9;
    var cp = Math.cos(W.pitch);
    var dir = W.flying ? tmpV.set(-Math.sin(W.yaw) * cp, Math.sin(W.pitch), -Math.cos(W.yaw) * cp) : tmpV.set(-Math.sin(W.yaw), 0, -Math.cos(W.yaw));
    var targetV = dir.multiplyScalar(fwd * speed);
    if (W.flying && !W.paused) {
      var up = (k.Space || k.TouchUp ? 1 : 0) - (k.ShiftLeft || k.ShiftRight || k.KeyC || k.TouchDown ? 1 : 0);
      targetV.y += up * 8;
    }
    W.vel.lerp(targetV, Math.min(1, dt * (W.flying ? 2.5 : 8)));
    W.pos.addScaledVector(W.vel, dt);
    // حدود الجزيرة والارتفاع
    var r = Math.hypot(W.pos.x, W.pos.z), lim = W.flying ? ISLAND_R + 40 : ISLAND_R - 2;
    if (r > lim) { W.pos.x *= lim / r; W.pos.z *= lim / r; }
    if (W.flying) W.pos.y = Math.max(2.5, Math.min(60, W.pos.y));
    else W.pos.y += (1.7 - W.pos.y) * Math.min(1, dt * 6);
    COLLIDERS.forEach(function (c) {
      var dx = W.pos.x - c.x, dz = W.pos.z - c.z, d = Math.hypot(dx, dz);
      if (d < c.r && W.pos.y < c.h + 1) { if (d < 0.001) { dx = 1; d = 1; } W.pos.x = c.x + dx / d * c.r; W.pos.z = c.z + dz / d * c.r; }
    });
    camera.position.copy(W.pos);
    camera.rotation.set(W.pitch, W.yaw, 0, 'YXZ');
    if (DI.sfx && W.flying) DI.sfx.flightWind(0.05 + W.vel.length() / 120);
    var fc = document.getElementById('flight-clouds');
    if (fc) fc.style.opacity = W.flying ? String(Math.min(1, 0.55 + W.vel.length() / 40)) : '0';
    return W.vel.length();
  }
  function checkStations() {
    var best = null, bd = 4.2;
    W.stations.forEach(function (st) {
      var d = Math.hypot(st.x - W.pos.x, st.z - W.pos.z);
      if (d < bd && W.pos.y < 8) { bd = d; best = st; }
    });
    if (best !== nearStation) {
      nearStation = best;
      var p = document.getElementById('interact-prompt');
      if (p) {
        if (best && !W.paused) { p.hidden = false; p.querySelector('span').textContent = (best.unlocked ? 'اضغط E أو زر «تفاعل» لبدء: ' : '🔒 مقفلة: ') + best.mission.title; }
        else p.hidden = true;
      }
      if (W.opts.onNear) W.opts.onNear(best ? best.id : null);
    }
  }

  /* ---------- عناصر المهام في العالم ---------- */
  function addTask(obj) { W.task.push(obj); return obj; }
  function clearTask() {
    W.task.forEach(function (o) { if (o.group) scene.remove(o.group); });
    W.task = []; setCompass(null);
  }
  function setCompass(target) {
    W.compassTarget = target;
    var c = document.getElementById('compass'); if (c) c.hidden = !target;
  }
  function updateCompass() {
    var c = document.getElementById('compass');
    if (!W.compassTarget || !c) return;
    var dx = W.compassTarget.x - W.pos.x, dz = W.compassTarget.z - W.pos.z;
    var ang = Math.atan2(-dx, -dz) - W.yaw; // صفر = أمامك
    c.querySelector('i').style.transform = 'rotate(' + (-ang) + 'rad)';
    c.querySelector('b').textContent = DI.ui.num(Math.round(Math.hypot(dx, dz))) + ' م';
  }
  function frontPoint(dist) {
    return { x: W.pos.x - Math.sin(W.yaw) * dist, z: W.pos.z - Math.cos(W.yaw) * dist };
  }
  // بوابات اختيار أمام الطالب (عبور البوابة = اختيار)
  function spawnGates(labels, onPass) {
    clearTask();
    var c = frontPoint(13), sideX = Math.cos(W.yaw), sideZ = -Math.sin(W.yaw);
    var gap = 6.5, n = labels.length;
    var colors = [0x5b8def, 0xf2c14e, 0x59a84b, 0xe0604f];
    var gates = labels.map(function (txt, i) {
      var off = ((n - 1) / 2 - i) * gap; // الأولى على اليمين لتطابق ترتيب البطاقات من اليمين إلى اليسار
      var x = c.x + sideX * off, z = c.z + sideZ * off;
      var g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = W.yaw;
      var m = mat(colors[i % 4], { emissive: colors[i % 4], emissiveIntensity: 0.25 });
      mesh(new T.BoxGeometry(0.5, 4.6, 0.5), m, -2.1, 2.3, 0, g);
      mesh(new T.BoxGeometry(0.5, 4.6, 0.5), m, 2.1, 2.3, 0, g);
      mesh(new T.BoxGeometry(4.7, 0.5, 0.5), m, 0, 4.6, 0, g);
      var veil = mesh(new T.PlaneGeometry(3.7, 4.2), new T.MeshBasicMaterial({ color: colors[i % 4], transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false }), 0, 2.2, 0, g);
      var lb = label(txt, { size: 46, scale: 0.7, border: '#' + colors[i % 4].toString(16).padStart(6, '0') }); lb.position.y = 6.2; g.add(lb);
      scene.add(g);
      return addTask({ type: 'gate', group: g, x: x, z: z, index: i, veil: veil, active: true, onPass: onPass });
    });
    return {
      gates: gates,
      dim: function (i) { var g = gates[i]; if (!g) return; g.active = false; g.group.visible = false; },
      glow: function (i) { var g = gates[i]; if (g) g.veil.material.opacity = 0.55; },
      pass: function (i) { var g = gates[i]; if (g && g.active) g.onPass(i); }
    };
  }
  // منارات تُبلغ بالطيران أو المشي
  function spawnBeacons(list, onReach, zoneId) {
    clearTask();
    var p = ZONE_POS[zoneId || 'garden'];
    var beacons = list.map(function (b, i) {
      var a = i / list.length * Math.PI * 2 + 0.4, r = 10 + (i % 3) * 6;
      var x = p[0] + Math.cos(a) * r, z = p[1] + Math.sin(a) * r;
      var g = new T.Group(); g.position.set(x, 0, z);
      var col = mesh(new T.CylinderGeometry(0.6, 0.6, 14, 10, 1, true), new T.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false }), 0, 7, 0, g);
      var core = glow(0xffd166, 5); core.position.y = 9; g.add(core);
      var lb = label((b.icon || '') + ' ' + b.label, { size: 44, scale: 0.7, border: '#f2c14e' }); lb.position.y = 12; g.add(lb);
      scene.add(g); void col;
      return addTask({ type: 'beacon', group: g, x: x, z: z, index: i, active: true, onReach: onReach });
    });
    return {
      beacons: beacons,
      done: function (i) { var b = beacons[i]; b.active = false; b.group.children[1].material.color.setHex(0x7bdff2); b.group.children[0].material.opacity = 0.1; },
      reach: function (i) { var b = beacons[i]; if (b && b.active) { b.onReach(i); } },
      target: function (i) { setCompass(i == null ? null : beacons[i]); }
    };
  }
  // حلقات في الهواء حول المنارة بالترتيب
  function spawnRings(n, onPass) {
    clearTask();
    var rings = [];
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2 * 1.5 + Math.PI / 2, r = 22 + (i % 3) * 7, y = 6 + (i % 4) * 2.5;
      var x = Math.cos(a) * r, z = Math.sin(a) * r;
      var g = new T.Group(); g.position.set(x, y, z); g.lookAt(0, y, 0); g.rotateY(Math.PI / 2);
      var ring = mesh(new T.TorusGeometry(2.6, 0.28, 8, 28), mat(0x9aa5b1, { emissive: 0x000000 }), 0, 0, 0, g);
      var lb = label(DI.ui.num(i + 1), { size: 60, scale: 0.6, bg: 'rgba(255,255,255,0.8)' }); lb.position.y = 3.6; g.add(lb);
      scene.add(g);
      rings.push(addTask({ type: 'ring', group: g, ring: ring, x: x, y: y, z: z, index: i, active: false, onPass: onPass }));
    }
    function activate(i) {
      rings.forEach(function (r, k) {
        r.active = k === i;
        r.ring.material.color.setHex(k < i ? 0x7bdff2 : k === i ? 0xffd166 : 0x9aa5b1);
        r.ring.material.emissive.setHex(k === i ? 0x806010 : 0x000000);
      });
      setCompass(rings[i] || null);
    }
    return { rings: rings, activate: activate, pass: function (i) { var r = rings[i]; if (r && r.active) { r.active = false; r.onPass(i); } } };
  }
  // كنوز مضيئة تُجمع بالمشي
  function spawnCollectibles(list, onCollect, zoneId) {
    clearTask();
    var p = ZONE_POS[zoneId || 'oasis'];
    var items = list.map(function (it, i) {
      var a = i / list.length * Math.PI * 2 + 0.2, r = 7 + (i % 3) * 4.5;
      var x = p[0] + Math.cos(a) * r, z = p[1] + Math.sin(a) * r;
      var g = new T.Group(); g.position.set(x, 0, z);
      mesh(new T.IcosahedronGeometry(0.6, 0), mat(0x7bdff2, { emissive: 0x2a9d8f, emissiveIntensity: 0.6 }), 0, 1.3, 0, g);
      var gl = glow(0xa8dadc, 3.2); gl.position.y = 1.3; g.add(gl);
      var lb = label(it.label, { size: 40, scale: 0.6, border: '#38b2ac' }); lb.position.y = 3; g.add(lb);
      scene.add(g);
      return addTask({ type: 'collect', group: g, x: x, z: z, index: i, active: true, onCollect: onCollect });
    });
    return {
      items: items,
      collect: function (i) { var o = items[i]; if (o && o.active) { o.active = false; o.group.visible = false; o.onCollect(i); } },
      nearest: function () { var b = null, bd = 1e9; items.forEach(function (o) { if (!o.active) return; var d = Math.hypot(o.x - W.pos.x, o.z - W.pos.z); if (d < bd) { bd = d; b = o; } }); setCompass(b); return b; }
    };
  }
  function checkTask(prev) {
    if (W.paused) return;
    W.task.forEach(function (o) {
      if (o.type === 'gate' && o.active) {
        if (Math.hypot(o.x - W.pos.x, o.z - W.pos.z) < 2.0 && W.pos.y < 6) { o.active = false; o.onPass(o.index); }
      } else if (o.type === 'beacon' && o.active) {
        if (Math.hypot(o.x - W.pos.x, o.z - W.pos.z) < 3.2 && W.pos.y < 22) o.onReach(o.index);
      } else if (o.type === 'ring' && o.active) {
        // نتحقق أيضًا من القطعة بين الموضع السابق والحالي حتى لا تفوت الحلقة عند السرعة
        var d = distSeg(prev, W.pos, o);
        if (d < 2.8) { o.active = false; o.onPass(o.index); }
      } else if (o.type === 'collect' && o.active) {
        if (Math.hypot(o.x - W.pos.x, o.z - W.pos.z) < 2.0 && W.pos.y < 7) { o.active = false; o.group.visible = false; o.onCollect(o.index); }
      }
    });
  }
  function distSeg(a, b, p) {
    var abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z;
    var l2 = abx * abx + aby * aby + abz * abz;
    var t = l2 ? Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby + (p.z - a.z) * abz) / l2)) : 0;
    return Math.hypot(a.x + abx * t - p.x, a.y + aby * t - p.y, a.z + abz * t - p.z);
  }

  /* ---------- الحلقة الرئيسة ---------- */
  var prevPos;
  function loop() {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    var dt = Math.min(0.05, clock.getDelta());
    prevPos.copy(W.pos);
    var sp = step(dt);
    updateAirflow(dt, sp);
    checkStations();
    checkTask(prevPos);
    updateCompass();
    var t = clock.elapsedTime;
    W.stations.forEach(function (st, i) { st.crystal.rotation.y = t * 0.8 + i; st.crystal.position.y = 2.4 + Math.sin(t * 1.6 + i) * 0.15; });
    W.task.forEach(function (o) { if (o.type === 'collect' && o.active) o.group.children[0].rotation.y = t * 1.5; });
    if (W.vane) W.vane.rotation.y = Math.sin(t * 0.4) * 0.8;
    if (W.lighthouseGlow) { var s = 16 + Math.sin(t * 2) * 2; W.lighthouseGlow.scale.set(s, s, 1); }
    renderer.render(scene, camera);
  }
  function resize() {
    var c = renderer.domElement, w = c.clientWidth || window.innerWidth, h = c.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  /* ---------- الواجهة العامة ---------- */
  DI.world = {
    zonePos: ZONE_POS,
    init: function (canvas, opts) {
      W.opts = opts || {};
      if (!T) throw new Error('three.js غير محمّل');
      renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = T.SRGBColorSpace;
      scene = new T.Scene();
      camera = new T.PerspectiveCamera(68, 1, 0.1, 700);
      clock = new T.Clock();
      glowTex = makeGlowTex();
      tmpV = new T.Vector3(); prevPos = new T.Vector3();
      W.pos = new T.Vector3(0, 1.7, 34); W.vel = new T.Vector3();
      buildIsland(); buildStations(); buildAirflow(); bindInput(canvas);
      window.addEventListener('resize', resize); resize();
      W.ready = true;
      loop();
    },
    refreshStations: refreshStations,
    setPaused: function (p) {
      W.paused = !!p; W.keys = {};
      if (p) { var ip = document.getElementById('interact-prompt'); if (ip) ip.hidden = true; nearStation = null; }
    },
    isFlying: function () { return W.flying; },
    setFlight: function (f) { var was = W.paused; W.paused = false; toggleFlight(!!f); W.paused = was; },
    // نقل الطالب إلى محطة مهمة أو منطقة (من الخريطة)
    teleport: function (target) {
      var st = W.stations.filter(function (s) { return s.id === target; })[0];
      var x, z;
      if (st) {
        var p = ZONE_POS[st.mission.zone] || [0, 0];
        var dx = st.x - p[0], dz = st.z - p[1], l = Math.hypot(dx, dz) || 1;
        x = st.x + dx / l * 3.2; z = st.z + dz / l * 3.2;
        W.yaw = Math.atan2(x - st.x, z - st.z);
      } else if (ZONE_POS[target]) {
        var q = ZONE_POS[target], len = Math.hypot(q[0], q[1]) || 1;
        x = q[0] - (target === 'plaza' ? 0 : q[0] / len * 16); z = q[1] - (target === 'plaza' ? -30 : q[1] / len * 16);
        W.yaw = Math.atan2(x - q[0], z - q[1]);
      } else return;
      W.flying = false; document.body.classList.remove('flying');
      W.pos.set(x, 1.7, z); W.vel.set(0, 0, 0); W.pitch = -0.08;
      nearStation = null;
    },
    // نقل إلى نقطة (للحلقات والمنارات عند الحاجة)
    // يقف الطالب في منطقة مفتوحة من المنطقة ووجهه نحو حافة الجزيرة (لمهام البوابات)
    openGround: function (zoneId) {
      var q = ZONE_POS[zoneId] || [0, 0], len = Math.hypot(q[0], q[1]);
      var ux = len ? q[0] / len : 0, uz = len ? q[1] / len : -1;
      if (zoneId === 'plaza') { ux = 0.6; uz = 0.8; }
      var sx = q[0] + ux * (zoneId === 'plaza' ? 30 : 12), sz = q[1] + uz * (zoneId === 'plaza' ? 30 : 12);
      W.flying = false; document.body.classList.remove('flying');
      W.pos.set(sx, 1.7, sz); W.vel.set(0, 0, 0); W.pitch = -0.08;
      W.yaw = Math.atan2(-ux, -uz);
      nearStation = null;
    },
    moveTo: function (x, y, z) { W.pos.set(x, y, z); W.vel.set(0, 0, 0); },
    lookAt: function (x, z) { W.yaw = Math.atan2(W.pos.x - x, W.pos.z - z); },
    playerPos: function () { return { x: W.pos.x, y: W.pos.y, z: W.pos.z }; },
    spawnGates: spawnGates,
    spawnBeacons: spawnBeacons,
    spawnRings: spawnRings,
    spawnCollectibles: spawnCollectibles,
    clearTask: clearTask,
    setCompass: setCompass,
    stats: function () { return renderer ? renderer.info.render : null; }
  };
})();
