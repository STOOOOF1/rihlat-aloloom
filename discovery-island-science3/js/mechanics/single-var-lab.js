/* single-var-lab.js — مختبر المتغير الواحد: أدوات تفاعلية (ميزان ذو كفتين، مخبار مدرّج، مغناطيس، حوض طفو،
   انصهار الجليد، رباط مطاطي، مسطرة، شوكة رنانة، أوساط الصوت، بكرة، رافعة). يغيّر الطالب متغيرًا واحدًا
   ويلاحظ، ثم يُفتح سؤال التجربة. الأصوات طبيعية (طرق/اهتزاز) وليست نغمات موسيقية. */
(function () {
  'use strict';
  var DI = window.DI;
  var ui, el, S;

  function spread(arr, n) {
    if (!n || n >= arr.length) return arr.slice();
    if (n === 1) return [arr[0]];
    var out = [];
    for (var k = 0; k < n; k++) out.push(arr[Math.round(k * (arr.length - 1) / (n - 1))]);
    return out;
  }
  function svgBox(inner, vb) {
    var d = el('div', { class: 'scene rig' });
    d.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 320 200') + '"><rect width="100%" height="100%" rx="14" fill="#f3f0ff"/>' + inner + '</svg>';
    return d;
  }
  function controls() { return el('div', { class: 'rig-controls' }); }
  function btn(text, fn, cls) { var b = el('button', { class: 'btn ' + (cls || 'soft'), type: 'button', text: text }); b.addEventListener('click', function () { DI.sfx.click(); fn(b); }); return b; }
  function readout(text) { return el('p', { class: 'readout', 'aria-live': 'polite', text: text || '' }); }

  /* ---------- الأدوات ---------- */
  var RIGS = {
    card: function (host, e, cfg, ready) {
      var s = DI.scenes.draw(e.params.scene, e); if (s) host.appendChild(s);
      ready(function () {});
    },
    balance: function (host, e, cfg, ready) {
      var M = e.params.mass, left = [];
      var view = svgBox(''), ro = readout(), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      (cfg.weights || [10, 20]).forEach(function (w) { c.appendChild(btn('+ ' + ui.num(w) + ' جم', function () { left.push(w); draw(); })); });
      c.appendChild(btn('أزل آخر كتلة ↩', function () { left.pop(); draw(); }, 'ghost'));
      var auto = function () {
        left = []; var rest = M, ws = (cfg.weights || [10, 20]).slice().sort(function (a, b) { return b - a; });
        ws.forEach(function (w) { while (rest >= w) { left.push(w); rest -= w; } });
        draw();
      };
      draw();
      function draw() {
        var sum = left.reduce(function (a, b) { return a + b; }, 0);
        var ang = Math.max(-14, Math.min(14, (sum - M) * 0.6));
        var blocks = left.map(function (w, k) { return '<rect x="' + (52 + (k % 4) * 17) + '" y="' + (-18 - Math.floor(k / 4) * 13) + '" width="15" height="12" rx="2" fill="#6c757d"/>'; }).join('');
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/>' +
          '<polygon points="150,185 170,185 160,60" fill="#8d6e63"/>' +
          '<g transform="rotate(' + (-ang) + ' 160 60)"><line x1="60" y1="60" x2="260" y2="60" stroke="#495057" stroke-width="6"/>' +
          '<g transform="translate(0,90)"><path d="M45 0 h80 l-10 12 h-60z" fill="#adb5bd"/>' + blocks + '</g>' +
          '<g transform="translate(150,90)"><path d="M45 0 h80 l-10 12 h-60z" fill="#adb5bd"/><ellipse cx="85" cy="-14" rx="22" ry="14" fill="#a0855b"/></g>' +
          '<line x1="85" y1="60" x2="85" y2="90" stroke="#495057"/><line x1="235" y1="60" x2="235" y2="90" stroke="#495057"/></g>' +
          S.text(85, 190, 'الكتل المعيارية', 12) + S.text(235, 190, e.params.object, 12);
        ro.textContent = 'مجموع الكتل في الكفة اليسرى: ' + ui.num(sum) + ' جم' + (sum === M ? ' — تساوت الكفتان ✔' : sum > M ? ' — الكفة اليسرى أثقل' : ' — الكفة اليسرى أخف');
        if (sum === M) { DI.sfx.success(); ready(auto); }
      }
      ready.auto = auto;
    },
    'balance-compare': function (host, e, cfg, ready) {
      var L = e.params.left, R = e.params.right, placed = false;
      var view = svgBox(''), ro = readout('الكفتان فارغتان.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      c.appendChild(btn('ضع الجسمين في الكفتين', function () { placed = true; draw(); ready(function () {}); }, 'primary'));
      draw();
      function draw() {
        var ang = placed ? Math.max(-12, Math.min(12, (L.mass - R.mass) * 2.5)) : 0;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><polygon points="150,185 170,185 160,60" fill="#8d6e63"/>' +
          '<g transform="rotate(' + (-ang) + ' 160 60)"><line x1="60" y1="60" x2="260" y2="60" stroke="#495057" stroke-width="6"/><line x1="85" y1="60" x2="85" y2="90" stroke="#495057"/><line x1="235" y1="60" x2="235" y2="90" stroke="#495057"/>' +
          '<path d="M45 90 h80 l-10 12 h-60z" fill="#adb5bd"/><path d="M195 90 h80 l-10 12 h-60z" fill="#adb5bd"/>' +
          (placed ? '<circle cx="85" cy="80" r="10" fill="#90e0ef" stroke="#0077b6"/><circle cx="235" cy="80" r="10" fill="#fff3b0" stroke="#e9c46a"/>' : '') + '</g>' +
          S.text(85, 190, L.name, 11) + S.text(235, 190, R.name, 11);
        if (placed) ro.textContent = 'مالت الكفة نحو الأثقل.';
      }
    },
    cylinder: function (host, e, cfg, ready) {
      var p = e.params, level = p.start, dropped = false;
      var view = svgBox(''), ro = readout(), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      c.appendChild(btn('أسقط ' + p.object + ' في الكأس', function (b) {
        if (dropped) return; dropped = true; b.disabled = true; DI.sfx.splash();
        var target = p.start + p.volume, t = setInterval(function () { level = Math.min(target, level + 1); draw(); if (level >= target) { clearInterval(t); ready(function () {}); } }, 30);
      }, 'primary'));
      draw();
      function draw() {
        var y = function (v) { return 185 - v * 0.42; }, ticks = '';
        for (var v = 0; v <= 350; v += 50) ticks += '<line x1="140" y1="' + y(v) + '" x2="152" y2="' + y(v) + '" stroke="#1d3557" stroke-width="2"/>' + S.text(115, y(v) + 4, ui.num(v), 11);
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/>' +
          '<rect x="140" y="' + y(level) + '" width="60" height="' + (185 - y(level)) + '" fill="#8ecae6"/><path d="M140 30 V185 H200 V30" fill="none" stroke="#457b9d" stroke-width="3"/>' + ticks +
          (dropped ? '<circle cx="170" cy="172" r="' + Math.max(6, p.volume / 2.5) + '" fill="#a0855b"/>' : '<circle cx="250" cy="60" r="' + Math.max(6, p.volume / 2.5) + '" fill="#a0855b"/>') +
          '<line x1="200" y1="' + y(level) + '" x2="230" y2="' + y(level) + '" stroke="#e63946" stroke-dasharray="4 3" stroke-width="2"/>' + S.text(270, y(level) + 4, ui.num(level) + ' مل', 13, '#e63946');
        ro.textContent = 'مستوى الماء: ' + ui.num(level) + ' مل';
      }
    },
    magnet: function (host, e, cfg, ready) { testEach(host, e.params.objects, '🧲 قرّب المغناطيس', 'ينجذب ✔', 'لا ينجذب ✖', ready); },
    float: function (host, e, cfg, ready) { testEach(host, e.params.objects, '💧 أسقط في الحوض', 'يطفو ⬆', 'ينغمر ⬇', ready, true); },
    'ice-melt': function (host, e, cfg, ready) {
      var times = e.params.times, idx = 0;
      var view = svgBox(''), ro = readout(), c = controls();
      var slider = el('input', { type: 'range', min: 0, max: times.length - 1, step: 1, value: 0, 'aria-label': 'الزمن' });
      slider.addEventListener('input', function () { idx = +slider.value; draw(); });
      c.appendChild(el('label', { class: 'slider' }, ['الزمن: ', slider]));
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      draw();
      function draw() {
        var f = idx / (times.length - 1), ice = 40 * (1 - f), water = 10 + 26 * f;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><polygon points="150,185 170,185 160,70" fill="#8d6e63"/>' +
          '<line x1="60" y1="70" x2="260" y2="70" stroke="#495057" stroke-width="6"/><line x1="85" y1="70" x2="85" y2="110" stroke="#495057"/><line x1="235" y1="70" x2="235" y2="110" stroke="#495057"/>' +
          '<path d="M45 110 h80 l-10 12 h-60z" fill="#adb5bd"/><path d="M195 110 h80 l-10 12 h-60z" fill="#adb5bd"/>' +
          '<rect x="60" y="' + (110 - water) + '" width="50" height="' + water + '" fill="#8ecae6" opacity=".8"/>' + (ice > 2 ? '<rect x="' + (85 - ice / 2) + '" y="' + (110 - water - ice * 0.8) + '" width="' + ice + '" height="' + ice * 0.8 + '" rx="5" fill="#caf0f8" stroke="#48cae4"/>' : '') +
          '<rect x="215" y="96" width="40" height="14" fill="#6c757d"/>' + S.text(235, 92, ui.num(e.params.mass) + ' جم', 12) +
          S.text(160, 30, 'الزمن: ' + ui.num(times[idx]) + ' دقيقة', 15);
        ro.textContent = idx === times.length - 1 ? 'انصهر الجليد كله، والكفتان ما زالتا متساويتين.' : 'الكفتان متساويتان. حرّك مؤشر الزمن.';
        if (idx === times.length - 1) ready(function () {});
      }
      ready.auto = function () { slider.value = times.length - 1; idx = times.length - 1; draw(); };
    },
    pluck: function (host, e, cfg, ready) {
      var did = { pluck: false, stop: false };
      var view = svgBox('<rect x="70" y="90" width="180" height="90" rx="8" fill="#d4a373"/><ellipse cx="160" cy="135" rx="30" ry="18" fill="#6d4c41"/><g class="band"><line x1="80" y1="135" x2="240" y2="135" stroke="#e63946" stroke-width="4"/></g>');
      var ro = readout('الرباط ساكن: لا صوت.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      var iv;
      c.appendChild(btn('انقر الرباط 🔘', function () { did.pluck = true; view.classList.add('vibrate'); ro.textContent = 'الرباط يهتز… والصوت يصدر.'; DI.sfx.twang(196, 0.22, 1.5); clearInterval(iv); iv = setInterval(function () { DI.sfx.twang(196, 0.08, 0.6); }, 600); check(); }, 'primary'));
      c.appendChild(btn('أوقف الاهتزاز ⭕', function () { if (!did.pluck) return; did.stop = true; view.classList.remove('vibrate'); clearInterval(iv); DI.sfx.stopTone(); ro.textContent = 'توقف الاهتزاز… وتوقف الصوت.'; check(); }));
      function check() { if (did.pluck && did.stop) ready(function () {}); }
      ready.auto = function () { did.pluck = did.stop = true; check(); };
      ready.cleanup = function () { clearInterval(iv); };
    },
    ruler: function (host, e, cfg, ready) {
      var lens = spread(e.params.lengths, cfg.positions), tried = {};
      var view = svgBox(''), ro = readout('اختر طولًا ثم اطرق المسطرة.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      var cur = 0;
      var row = el('div', { class: 'seg' });
      lens.forEach(function (L, k) { var b = btn(L, function () { cur = k; draw(); [].forEach.call(row.children, function (x, j) { x.classList.toggle('on', j === k); }); }); if (!k) b.classList.add('on'); row.appendChild(b); });
      c.appendChild(row);
      c.appendChild(btn('اطرق المسطرة 🔘', function () {
        var name = lens[cur], ord = e.params.lengths.indexOf(name); tried[name] = 1;
        DI.sfx.twang(140 + ord * 90, 0.2, 0.8); view.classList.add('vibrate'); setTimeout(function () { view.classList.remove('vibrate'); }, 700);
        ro.textContent = 'الطول «' + name + '»: ' + (ord >= e.params.lengths.length - 2 ? 'صوت أحدّ' : ord === 0 ? 'صوت أغلظ' : 'صوت متوسط');
        if (Object.keys(tried).length >= 2) ready(function () {});
      }, 'primary'));
      draw();
      function draw() {
        var ord = e.params.lengths.indexOf(lens[cur]), free = 170 - ord * 38;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><rect x="20" y="110" width="130" height="70" fill="#8d6e63"/>' +
          '<g class="band"><rect x="40" y="100" width="' + (110 + free) + '" height="10" fill="#ffd166" stroke="#bc6c25"/></g>' + S.arrow(150, 80, 150 + free, 80, '#457b9d') + S.text(150 + free / 2, 70, 'الطول الحر', 12);
      }
      ready.auto = function () { tried = { a: 1, b: 1 }; ready(function () {}); };
    },
    'fork-strength': function (host, e, cfg, ready) {
      var tried = {};
      var view = svgBox('<rect x="150" y="120" width="20" height="60" fill="#adb5bd"/><rect x="130" y="40" width="10" height="85" rx="4" fill="#adb5bd"/><rect x="180" y="40" width="10" height="85" rx="4" fill="#adb5bd"/><rect x="130" y="115" width="60" height="12" fill="#adb5bd"/><g class="waves"></g>');
      var ro = readout('اطرق الشوكة الرنانة.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      function strike(kind) {
        tried[kind] = 1; var strong = kind === 'strong';
        DI.sfx.fork(440, strong ? 0.32 : 0.05);
        var w = view.querySelector('.waves'), s = '';
        for (var k = 1; k <= (strong ? 4 : 1); k++) s += '<path d="M' + (200 + k * 14) + ' 60 q12 25 0 50" stroke="#457b9d" stroke-width="' + (strong ? 4 : 2) + '" fill="none"/>';
        w.innerHTML = s;
        ro.textContent = strong ? 'طرق قوي: اهتزاز أكبر وصوت أعلى.' : 'طرق خفيف: اهتزاز صغير وصوت منخفض.';
        if (tried.soft && tried.strong) ready(function () {});
      }
      c.appendChild(btn('طرق خفيف', function () { strike('soft'); }));
      c.appendChild(btn('طرق قوي', function () { strike('strong'); }, 'primary'));
      ready.auto = function () { tried = { soft: 1, strong: 1 }; ready(function () {}); };
    },
    'band-tension': function (host, e, cfg, ready) {
      var levels = spread(e.params.levels, cfg.positions), cur = 0, tried = {};
      var view = svgBox(''), ro = readout('اختر درجة الشد ثم انقر الرباط.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      var row = el('div', { class: 'seg' });
      levels.forEach(function (L, k) { var b = btn(L, function () { cur = k; draw(); [].forEach.call(row.children, function (x, j) { x.classList.toggle('on', j === k); }); }); if (!k) b.classList.add('on'); row.appendChild(b); });
      c.appendChild(row);
      c.appendChild(btn('انقر الرباط 🔘', function () {
        var ord = e.params.levels.indexOf(levels[cur]); tried[ord] = 1;
        DI.sfx.twang(150 + ord * 85, 0.2, 0.9); view.classList.add('vibrate'); setTimeout(function () { view.classList.remove('vibrate'); }, 800);
        ro.textContent = 'الشد «' + levels[cur] + '»: ' + (ord === 0 ? 'صوت غليظ' : ord === e.params.levels.length - 1 ? 'صوت حادّ جدًا' : 'صوت أحدّ');
        if (Object.keys(tried).length >= 2) ready(function () {});
      }, 'primary'));
      draw();
      function draw() {
        var ord = e.params.levels.indexOf(levels[cur]), sag = 26 - ord * 8;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><rect x="40" y="60" width="16" height="100" fill="#8d6e63"/><rect x="264" y="60" width="16" height="100" fill="#8d6e63"/>' +
          '<g class="band"><path d="M56 100 Q160 ' + (100 + sag) + ' 264 100" stroke="#e63946" stroke-width="4" fill="none"/></g>' + S.text(160, 40, 'شد الرباط: ' + levels[cur], 14);
      }
      ready.auto = function () { tried = { 0: 1, 1: 1 }; ready(function () {}); };
    },
    'fork-medium': function (host, e, cfg, ready) {
      var media = e.params.media, tried = {}, vol = [0.05, 0.14, 0.3];
      var view = svgBox(''), ro = readout('اختر كيسًا ثم اطرق الشوكة وقرّبها منه.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      media.forEach(function (name, k) {
        c.appendChild(btn(name, function () {
          tried[k] = 1; DI.sfx.fork(440, vol[k] || 0.1); draw(k);
          ro.textContent = name + ': ' + ['صوت منخفض', 'صوت أعلى', 'أعلى صوت'][k];
          if (Object.keys(tried).length >= media.length) ready(function () {});
        }));
      });
      draw(-1);
      function draw(k) {
        var bars = media.map(function (n, j) { var h = tried[j] ? (j + 1) * 35 : 0; return '<rect x="' + (60 + j * 80) + '" y="' + (170 - h) + '" width="50" height="' + h + '" fill="' + (j === k ? '#e0604f' : '#9b6bd3') + '"/>' + S.text(85 + j * 80, 190, n, 10); }).join('');
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/>' + bars + S.text(160, 25, 'شدة الصوت المسموعة', 14);
      }
      ready.auto = function () { media.forEach(function (_, k) { tried[k] = 1; }); ready(function () {}); };
    },
    pulley: function (host, e, cfg, ready) {
      var pulled = 0;
      var view = svgBox(''), ro = readout('اسحب الخيط إلى الأسفل.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      c.appendChild(btn('اسحب الخيط للأسفل ⬇', function () { pulled = Math.min(3, pulled + 1); DI.sfx.click(); draw(); if (pulled >= 2) ready(function () {}); }, 'primary'));
      draw();
      function draw() {
        var up = pulled * 25;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><rect x="60" y="20" width="200" height="10" fill="#8d6e63"/><line x1="160" y1="30" x2="160" y2="45" stroke="#495057" stroke-width="4"/>' +
          '<circle cx="160" cy="60" r="16" fill="#adb5bd" stroke="#495057" stroke-width="3"/><circle cx="160" cy="60" r="3" fill="#495057"/>' +
          '<line x1="144" y1="60" x2="144" y2="' + (140 - up) + '" stroke="#bc6c25" stroke-width="3"/><line x1="176" y1="60" x2="176" y2="' + (120 + up) + '" stroke="#bc6c25" stroke-width="3"/>' +
          '<rect x="130" y="' + (140 - up) + '" width="28" height="40" rx="8" fill="#90e0ef" stroke="#0077b6"/>' + S.arrow(196, 100, 196, 150, '#e63946') + S.text(230, 130, 'أسحب', 12) +
          S.arrow(110, 150 - up, 110, 110 - up, '#2a9d8f') + S.text(80, 130 - up, 'ترتفع', 12);
        if (pulled) ro.textContent = 'سحبتُ للأسفل… فارتفعت القارورة للأعلى، والبكرة ثابتة في مكانها.';
      }
      ready.auto = function () { pulled = 2; draw(); ready(function () {}); };
    },
    lever: function (host, e, cfg, ready) {
      var pos = 1, pressed = false;
      var view = svgBox(''), ro = readout('حرّك نقطة الارتكاز، ثم اضغط الطرف.'), c = controls();
      host.appendChild(view); host.appendChild(ro); host.appendChild(c);
      var row = el('div', { class: 'seg' });
      ['قريبة من الحجر', 'في الوسط', 'بعيدة عن الحجر'].forEach(function (L, k) { var b = btn(L, function () { pos = k; pressed = false; draw(); [].forEach.call(row.children, function (x, j) { x.classList.toggle('on', j === k); }); }); if (k === 1) b.classList.add('on'); row.appendChild(b); });
      c.appendChild(row);
      c.appendChild(btn('اضغط على الطرف ⬇', function () { pressed = true; DI.sfx.click(); draw(); ready(function () {}); }, 'primary'));
      draw();
      function draw() {
        var fx = [110, 160, 210][pos], tilt = pressed ? [14, 10, 6][pos] : 0;
        view.querySelector('svg').innerHTML = '<rect width="100%" height="100%" rx="14" fill="#f3f0ff"/><line x1="20" y1="170" x2="300" y2="170" stroke="#6c757d" stroke-width="3"/>' +
          '<polygon points="' + (fx - 14) + ',170 ' + (fx + 14) + ',170 ' + fx + ',140" fill="#e0604f"/>' +
          '<g transform="rotate(' + tilt + ' ' + fx + ' 138)"><rect x="40" y="132" width="240" height="8" fill="#ffd166" stroke="#bc6c25"/><ellipse cx="62" cy="118" rx="20" ry="14" fill="#a0855b"/></g>' +
          S.text(fx, 190, 'نقطة الارتكاز', 11) + (pressed ? S.arrow(265, 95, 265, 125, '#e63946') : '');
        ro.textContent = pressed ? (pos === 0 ? 'ارتفع الحجر بسهولة أكبر.' : 'ارتفع الحجر.') + ' القضيب يدور حول نقطة الارتكاز الثابتة.' : 'حرّك نقطة الارتكاز، ثم اضغط الطرف.';
      }
    }
  };
  // تجربة كل جسم على حدة (مغناطيس/طفو)
  function testEach(host, objects, actionText, yesText, noText, ready, water) {
    var tried = 0;
    var list = el('div', { class: 'test-list' });
    objects.forEach(function (o) {
      var res = el('span', { class: 'test-res' });
      var b = el('button', { class: 'btn soft', type: 'button', text: o.name });
      b.addEventListener('click', function () {
        if (b.disabled) return; b.disabled = true; tried++;
        if (water) DI.sfx.splash(); else DI.sfx.click();
        res.textContent = o.yes ? yesText : noText; res.classList.add(o.yes ? 'yes' : 'no');
        if (tried >= objects.length) ready(function () {});
      });
      list.appendChild(el('div', { class: 'test-row' }, [b, res]));
    });
    host.appendChild(el('p', { class: 'readout', text: actionText + ': المس كل جسم.' }));
    host.appendChild(list);
    ready.auto = function () { [].forEach.call(list.querySelectorAll('button'), function (b) { b.click(); }); };
  }

  // تشغيل تجربة واحدة (تُستخدم أيضًا في عروض البكرة والرافعة)
  function runExperiment(ctx, e, idx, total, next, subtitle) {
    var m = ctx.mission, cfg = ctx.cfg;
    var body = ui.openPanel(m.title, subtitle || e.title);
    body.appendChild(ui.progress(idx + 1, total, 'التجربة'));
    body.appendChild(el('h3', { class: 'exp-title', text: e.title }));
    body.appendChild(el('p', { class: 'instruction', text: e.instruction }));
    var rigHost = el('div', { class: 'rig-host' }); body.appendChild(rigHost);
    var qHost = el('div', { class: 'q-host' }); body.appendChild(qHost);
    var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
    var opened = false, asker = null;
    var readyFn = function () {
      if (opened) return; opened = true;
      qHost.appendChild(el('p', { class: 'unlock', text: '🔓 لاحظتَ النتيجة؛ أجب الآن:' }));
      asker = ui.ask(qHost, e.question, {
        run: ctx.run, mission: m, choices: cfg.choices || 4, key: 'x-' + e.id,
        onDone: function () { timer.stop(); if (readyFn.cleanup) readyFn.cleanup(); next(); }
      });
      ctx.setAuto(asker.auto);
      setTimeout(function () { qHost.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 50);
    };
    var rig = RIGS[e.rig] || RIGS.card;
    rig(rigHost, e, cfg, readyFn);
    ctx.setAuto(function () { if (readyFn.auto) readyFn.auto(); readyFn(); if (asker) asker.auto(); });
    ctx.onCleanup(function () { if (readyFn.cleanup) readyFn.cleanup(); });
  }

  DI.rigs = {
    list: function () { return Object.keys(RIGS); },
    runDemo: function (ctx, d, idx, total, next) { init(); runExperiment(ctx, d, idx, total, next, 'تجربة عملية'); }
  };
  function init() { ui = DI.ui; el = ui.el; S = DI.scenes; }

  DI.mechanics['single-var-lab'] = {
    start: function (ctx) {
      init();
      var exps = ui.pick(ctx.mission.play.experiments, ctx.cfg.experiments);
      var i = 0;
      DI.world.setPaused(true);
      (function show() {
        if (i >= exps.length) return ctx.done();
        runExperiment(ctx, exps[i], i, exps.length, function () { i++; show(); });
      })();
    }
  };
})();
