/* scenes.js — رسوم SVG مبسطة للتجارب والأدوات (أشكال هندسية وأدوات ونباتات فقط؛ بلا وجوه أو كائنات حية أو آلات موسيقية) */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var NS = 'http://www.w3.org/2000/svg';
  var n = function (x) { return DI.ui ? DI.ui.num(x) : String(x); };

  function svg(inner, label, vb) {
    var wrap = document.createElement('div');
    wrap.className = 'scene';
    wrap.innerHTML = '<svg xmlns="' + NS + '" viewBox="' + (vb || '0 0 320 200') + '" role="img" aria-label="' + (label || '') + '">' +
      '<rect x="0" y="0" width="100%" height="100%" rx="14" fill="#eef7ff"/>' + inner + '</svg>';
    return wrap;
  }
  function t(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (fill || '#1d3557') + '" text-anchor="' + (anchor || 'middle') + '" font-family="Tajawal, Tahoma, sans-serif" font-weight="700">' + s + '</text>';
  }
  function arrow(x1, y1, x2, y2, c) {
    c = c || '#1d3557';
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="3"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - h * Math.cos(a - 0.45)) + ',' + (y2 - h * Math.sin(a - 0.45)) + ' ' + (x2 - h * Math.cos(a + 0.45)) + ',' + (y2 - h * Math.sin(a + 0.45)) + '" fill="' + c + '"/>';
  }
  function cloud(x, y, s, fill) {
    s = s || 1; fill = fill || '#ffffff';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="' + fill + '"><circle cx="0" cy="0" r="18"/><circle cx="20" cy="-8" r="22"/><circle cx="42" cy="0" r="17"/><rect x="0" y="0" width="42" height="17"/></g>';
  }
  function sun(x, y, r) {
    var rays = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; rays += '<line x1="' + (x + Math.cos(a) * (r + 4)) + '" y1="' + (y + Math.sin(a) * (r + 4)) + '" x2="' + (x + Math.cos(a) * (r + 12)) + '" y2="' + (y + Math.sin(a) * (r + 12)) + '" stroke="#f4a261" stroke-width="3" stroke-linecap="round"/>'; }
    return rays + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffd166"/>';
  }
  function beaker(x, y, w, h, level, liquid) {
    return '<rect x="' + x + '" y="' + (y + h - level) + '" width="' + w + '" height="' + level + '" fill="' + (liquid || '#8ecae6') + '" opacity=".85"/>' +
      '<path d="M' + x + ' ' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y + '" fill="none" stroke="#457b9d" stroke-width="3"/>';
  }
  function balloon(x, y, r, c) {
    return '<ellipse cx="' + x + '" cy="' + (y - r) + '" rx="' + r * 0.85 + '" ry="' + r + '" fill="' + (c || '#e76f51') + '"/>';
  }
  function bubbles(x, y, k) {
    var s = '';
    for (var i = 0; i < (k || 6); i++) s += '<circle cx="' + (x + (i % 3) * 9 - 9) + '" cy="' + (y - i * 7) + '" r="' + (2 + (i % 2)) + '" fill="none" stroke="#1d3557" stroke-width="1.4"/>';
    return s;
  }

  var D = {
    'air-cup': function () {
      return beaker(60, 60, 200, 120, 90) +
        '<rect x="125" y="88" width="70" height="80" fill="#ffffff" opacity=".9" stroke="#457b9d" stroke-width="3"/>' +
        '<rect x="135" y="92" width="50" height="16" fill="#f1faee" stroke="#a8dadc"/>' +
        t(160, 140, 'هواء', 16) + t(160, 105, 'منشفة جافة', 10) + t(160, 30, 'الكأس مقلوب في الحوض', 14);
    },
    thermometer: function (it) {
      var v = (it && it.value) || 30, top = 170 - v * 3.2, ticks = '';
      for (var d = 0; d <= 40; d += 10) { var yy = 170 - d * 3.2; ticks += '<line x1="168" y1="' + yy + '" x2="182" y2="' + yy + '" stroke="#1d3557" stroke-width="2"/>' + t(205, yy + 4, n(d), 13); }
      return '<rect x="150" y="20" width="16" height="160" rx="8" fill="#fff" stroke="#1d3557" stroke-width="2"/>' +
        '<rect x="154" y="' + top + '" width="8" height="' + (172 - top) + '" fill="#e63946"/><circle cx="158" cy="180" r="12" fill="#e63946"/>' + ticks +
        t(90, 60, 'درجة سيليزية', 13) + t(90, 80, '°س', 16);
    },
    'rain-gauge': function () {
      var s = '';
      for (var i = 0; i <= 5; i++) s += '<line x1="150" y1="' + (170 - i * 25) + '" x2="162" y2="' + (170 - i * 25) + '" stroke="#1d3557" stroke-width="2"/>' + t(180, 174 - i * 25, n(i), 11);
      return cloud(110, 30, 1.1, '#cfd8e3') + '<line x1="120" y1="55" x2="115" y2="70" stroke="#4895ef" stroke-width="3"/><line x1="150" y1="55" x2="145" y2="70" stroke="#4895ef" stroke-width="3"/>' +
        '<polygon points="120,70 200,70 175,88 145,88" fill="#adb5bd"/>' + beaker(145, 88, 30, 85, 45) + s + t(260, 120, 'سم', 14);
    },
    'wind-vane': function () {
      return '<line x1="160" y1="70" x2="160" y2="180" stroke="#6c757d" stroke-width="5"/>' +
        '<polygon points="90,70 205,70 205,58 240,70 205,82 205,70" fill="#1d3557"/><polygon points="90,58 110,70 90,82 80,70" fill="#e76f51"/>' +
        '<line x1="120" y1="150" x2="200" y2="150" stroke="#6c757d" stroke-width="3"/><line x1="160" y1="125" x2="160" y2="175" stroke="#6c757d" stroke-width="3"/>' +
        t(160, 120, 'ش', 13) + t(212, 155, 'ق', 13) + t(108, 155, 'غ', 13) + t(160, 192, 'ج', 13);
    },
    anemometer: function () {
      var cups = '';
      [0, 2.09, 4.19].forEach(function (a) {
        var x = 160 + Math.cos(a) * 70, y = 80 + Math.sin(a) * 22;
        cups += '<line x1="160" y1="80" x2="' + x + '" y2="' + y + '" stroke="#495057" stroke-width="3"/><path d="M' + (x - 14) + ' ' + (y - 10) + ' a14 14 0 0 0 28 0 z" fill="#4361ee"/>';
      });
      return '<line x1="160" y1="80" x2="160" y2="185" stroke="#6c757d" stroke-width="5"/>' + cups +
        '<path d="M30 40 q30 -10 60 0" stroke="#90a4ae" stroke-width="3" fill="none"/><path d="M30 60 q30 -10 60 0" stroke="#90a4ae" stroke-width="3" fill="none"/>';
    },
    barometer: function () {
      var ticks = '';
      for (var i = 0; i < 9; i++) { var a = Math.PI * (0.85 + i * 0.1625); ticks += '<line x1="' + (160 + Math.cos(a) * 62) + '" y1="' + (105 + Math.sin(a) * 62) + '" x2="' + (160 + Math.cos(a) * 72) + '" y2="' + (105 + Math.sin(a) * 72) + '" stroke="#1d3557" stroke-width="2"/>'; }
      return '<circle cx="160" cy="105" r="80" fill="#f8f9fa" stroke="#b08968" stroke-width="10"/>' + ticks +
        '<line x1="160" y1="105" x2="205" y2="70" stroke="#e63946" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="105" r="6" fill="#1d3557"/>' + t(160, 160, 'ضغط الهواء', 13);
    },
    'wind-sock': function () {
      return '<rect x="40" y="40" width="10" height="150" fill="#8d6e63"/><path d="M50 60 L160 50 L160 90" stroke="#6d4c41" stroke-width="6" fill="none"/>' +
        '<polygon points="160,50 280,62 280,80 160,92" fill="#f77f00"/><rect x="190" y="52" width="18" height="38" fill="#fff" opacity=".85"/><rect x="232" y="57" width="16" height="27" fill="#fff" opacity=".85"/>' +
        arrow(60, 150, 140, 150, '#90a4ae') + t(220, 150, 'اتجاه الرياح؟', 13);
    },
    'weather-map': function () {
      var cities = [['الجوف', 29, 95, 40], ['حائل', 28, 120, 75], ['الرياض', 35, 190, 105], ['أبها', 20, 150, 160], ['جازان', 28, 165, 185]];
      var s = '<path d="M60 30 L170 15 L270 60 L290 120 L230 175 L180 195 L130 170 L80 110 Z" fill="#e9d8a6" stroke="#bc6c25" stroke-width="2"/>';
      cities.forEach(function (c) { s += '<circle cx="' + c[2] + '" cy="' + c[3] + '" r="5" fill="#1d3557"/>' + t(c[2] + 32, c[3] + 4, c[0] + ' ' + n(c[1]) + '°', 12); });
      return s;
    },
    'clouds-cold': function () {
      var flakes = '';
      for (var i = 0; i < 9; i++) flakes += t(80 + (i % 5) * 45, 120 + Math.floor(i / 5) * 35, '❄', 18, '#4895ef');
      return cloud(70, 50, 1.2, '#adb5bd') + cloud(170, 45, 1.3, '#adb5bd') + flakes + t(270, 190, 'أقل من الصفر', 12);
    },
    jar: function () {
      return beaker(110, 70, 100, 110, 30) + '<path d="M100 70 H220" stroke="#90a4ae" stroke-width="4"/>' +
        '<rect x="125" y="50" width="20" height="18" fill="#caf0f8" stroke="#48cae4"/><rect x="150" y="48" width="20" height="20" fill="#caf0f8" stroke="#48cae4"/><rect x="175" y="50" width="20" height="18" fill="#caf0f8" stroke="#48cae4"/>' +
        '<circle cx="140" cy="80" r="3" fill="#4895ef"/><circle cx="170" cy="82" r="3" fill="#4895ef"/><circle cx="160" cy="100" r="3" fill="#4895ef"/>' + t(260, 130, 'ماء دافئ', 12) + t(260, 50, 'ثلج', 12);
    },
    'two-cups': function () {
      return sun(275, 40, 18) + beaker(70, 90, 60, 90, 60) + '<rect x="64" y="84" width="72" height="8" fill="#6c757d"/>' + beaker(190, 90, 60, 90, 60) +
        t(100, 75, 'مغطى', 13) + t(220, 75, 'مكشوف', 13);
    },
    'storm-cloud': function () {
      return cloud(80, 60, 1.4, '#6c757d') + cloud(150, 55, 1.4, '#6c757d') + '<polygon points="170,95 150,135 168,135 152,175 195,120 175,120 190,95" fill="#ffd166"/>' +
        '<circle cx="100" cy="140" r="7" fill="#e9ecef" stroke="#adb5bd"/><circle cx="125" cy="165" r="6" fill="#e9ecef" stroke="#adb5bd"/><circle cx="235" cy="150" r="7" fill="#e9ecef" stroke="#adb5bd"/>';
    },
    window: function () {
      var drops = '';
      for (var i = 0; i < 14; i++) drops += '<ellipse cx="' + (95 + (i * 37) % 130) + '" cy="' + (50 + (i * 23) % 110) + '" rx="3" ry="4.5" fill="#4895ef" opacity=".8"/>';
      return '<rect x="80" y="30" width="160" height="150" fill="#caf0f8" stroke="#8d6e63" stroke-width="8"/><line x1="160" y1="30" x2="160" y2="180" stroke="#8d6e63" stroke-width="6"/>' + drops + t(40, 100, 'بارد', 12) + t(285, 100, 'دافئ', 12);
    },
    matter: function () {
      return '<rect x="40" y="70" width="70" height="90" rx="4" fill="#4361ee"/><rect x="48" y="78" width="54" height="74" fill="#ffffff" opacity=".2"/>' + t(75, 180, 'كتاب', 13) +
        '<path d="M140 90 q20 -15 40 0 t40 0" stroke="#90a4ae" stroke-width="4" fill="none"/><path d="M140 120 q20 -15 40 0 t40 0" stroke="#90a4ae" stroke-width="4" fill="none"/>' + t(180, 180, 'هواء', 13) +
        '<path d="M235 160 q30 -60 60 0 z" fill="#e9c46a"/>' + t(265, 180, 'رمال', 13) + t(160, 35, 'كل منها له حجم وكتلة', 15);
    },
    kettle: function () {
      return '<path d="M100 170 L110 90 Q160 60 210 90 L220 170 Z" fill="#ced4da" stroke="#6c757d" stroke-width="3"/><path d="M215 110 L265 80" stroke="#6c757d" stroke-width="10"/>' +
        '<path d="M120 95 Q160 30 200 95" fill="none" stroke="#8d6e63" stroke-width="12"/>' + t(160, 40, 'مقبض خشبي', 12) + t(160, 140, 'ألومنيوم', 13) +
        '<rect x="90" y="172" width="140" height="10" fill="#e76f51"/><path d="M130 190 q5 -8 0 -14 M160 190 q5 -8 0 -14 M190 190 q5 -8 0 -14" stroke="#f77f00" stroke-width="3" fill="none"/>';
    },
    elements: function () {
      return '<circle cx="110" cy="110" r="36" fill="#4895ef"/>' + t(110, 115, 'هيدروجين', 11, '#fff') + '<circle cx="210" cy="110" r="36" fill="#e63946"/>' + t(210, 115, 'أكسجين', 11, '#fff') +
        t(160, 115, '+', 26) + t(160, 45, 'الماء = هيدروجين + أكسجين', 15);
    },
    'soda-vinegar': function () {
      return beaker(130, 100, 60, 80, 45, '#fefae0') + '<rect x="140" y="88" width="40" height="14" fill="#adb5bd"/>' + balloon(160, 88, 32, '#f4a261') + bubbles(160, 170, 8) + t(160, 195, 'خل + صودا الخبز', 12);
    },
    'flour-vinegar': function () {
      return beaker(130, 100, 60, 80, 45, '#fefae0') + '<rect x="140" y="88" width="40" height="14" fill="#adb5bd"/><path d="M148 88 q12 -20 24 0" fill="#f4a261"/>' + t(160, 195, 'خل + طحين', 12) + t(260, 80, 'لا فقاعات', 12);
    },
    burning: function () {
      return '<rect x="110" y="150" width="100" height="16" rx="6" fill="#6d4c41"/><path d="M135 150 Q125 110 160 70 Q195 110 185 150 Z" fill="#f77f00"/><path d="M148 150 Q145 120 160 100 Q175 120 172 150 Z" fill="#ffd166"/>' +
        '<circle cx="230" cy="70" r="12" fill="#adb5bd" opacity=".6"/><circle cx="245" cy="45" r="15" fill="#adb5bd" opacity=".5"/><rect x="225" y="160" width="40" height="8" fill="#6c757d"/>' + t(245, 185, 'رماد', 12);
    },
    apple: function () {
      return '<circle cx="110" cy="110" r="45" fill="#e63946"/><path d="M110 65 v-15" stroke="#6d4c41" stroke-width="4"/>' +
        '<path d="M210 65 a45 45 0 0 1 0 90 z" fill="#f1e3c3"/><path d="M210 65 a45 45 0 0 1 0 90 z" fill="#a0522d" opacity=".55"/>' + arrow(160, 110, 195, 110) + t(225, 180, 'بعد ساعة', 12);
    },
    rust: function () {
      return '<rect x="70" y="100" width="150" height="14" fill="#adb5bd"/><polygon points="220,100 245,107 220,114" fill="#adb5bd"/><rect x="60" y="92" width="14" height="30" fill="#adb5bd"/>' +
        '<circle cx="120" cy="107" r="8" fill="#9c4a1a"/><circle cx="160" cy="105" r="7" fill="#b5581d"/><circle cx="195" cy="108" r="6" fill="#9c4a1a"/>' + t(160, 160, 'مكان رطب', 13);
    },
    banana: function () {
      return '<path d="M50 120 Q90 160 140 110" stroke="#80b918" stroke-width="16" fill="none" stroke-linecap="round"/>' + arrow(150, 120, 180, 120) +
        '<path d="M190 120 Q230 160 280 110" stroke="#ffd60a" stroke-width="16" fill="none" stroke-linecap="round"/>' + t(160, 60, 'بعد أيام', 14);
    },
    'paper-tear': function () {
      return '<rect x="40" y="60" width="90" height="110" fill="#fff" stroke="#adb5bd"/>' + arrow(140, 115, 175, 115) +
        '<polygon points="190,70 230,65 225,110 195,105" fill="#fff" stroke="#adb5bd"/><polygon points="240,75 280,80 270,120 238,112" fill="#fff" stroke="#adb5bd"/><polygon points="200,120 240,125 235,170 205,160" fill="#fff" stroke="#adb5bd"/>';
    },
    'ice-melt': function () {
      return '<rect x="60" y="90" width="60" height="60" rx="8" fill="#caf0f8" stroke="#48cae4" stroke-width="3"/>' + arrow(135, 120, 180, 120) + '<ellipse cx="240" cy="145" rx="50" ry="12" fill="#8ecae6"/>' + t(90, 180, 'جليد', 12) + t(240, 180, 'ماء', 12);
    },
    'chalk-break': function () {
      return '<rect x="40" y="105" width="90" height="22" rx="10" fill="#f8f9fa" stroke="#adb5bd"/>' + arrow(140, 116, 170, 116) +
        '<rect x="180" y="90" width="50" height="22" rx="10" fill="#f8f9fa" stroke="#adb5bd" transform="rotate(-10 205 100)"/><rect x="235" y="120" width="50" height="22" rx="10" fill="#f8f9fa" stroke="#adb5bd" transform="rotate(10 260 130)"/>' +
        '<circle cx="90" cy="60" r="22" fill="none" stroke="#495057" stroke-width="4"/><line x1="106" y1="76" x2="125" y2="95" stroke="#495057" stroke-width="6"/>';
    },
    'chalk-vinegar': function () {
      return '<ellipse cx="160" cy="150" rx="70" ry="16" fill="#e9ecef" stroke="#adb5bd"/>' + bubbles(150, 145, 7) + bubbles(175, 145, 5) + '<path d="M150 40 L160 90 L170 40 Z" fill="#dee2e6"/><circle cx="160" cy="100" r="4" fill="#fefae0" stroke="#adb5bd"/>' + t(160, 190, 'مسحوق الطبشور + خل', 12);
    },
    coin: function () {
      return beaker(170, 70, 100, 110, 60, '#fefae0') + '<circle cx="190" cy="120" r="35" fill="#b5651d"/><path d="M155 120 a35 35 0 0 0 70 0 z" fill="#f4a261"/>' + t(80, 70, 'خل + ملح', 13) + t(80, 150, 'نصف لامع', 13);
    },
    milk: function () {
      return '<path d="M120 60 H200 V175 H120 Z" fill="#ffffff" stroke="#adb5bd" stroke-width="3"/><polygon points="120,60 160,30 200,60" fill="#dee2e6"/>' + t(160, 120, 'حليب', 16) +
        '<path d="M225 70 q10 -10 0 -20 M245 70 q10 -10 0 -20 M265 70 q10 -10 0 -20" stroke="#80b918" stroke-width="3" fill="none"/>' + t(250, 100, 'رائحة كريهة', 11);
    },
    space: function () {
      var stars = '';
      for (var i = 0; i < 18; i++) stars += '<circle cx="' + ((i * 53) % 300 + 10) + '" cy="' + ((i * 37) % 180 + 10) + '" r="1.6" fill="#fff"/>';
      return '<rect x="0" y="0" width="320" height="200" rx="14" fill="#0b132b"/>' + stars +
        '<polygon points="130,100 200,85 230,100 200,115" fill="#e9ecef"/><rect x="150" y="70" width="12" height="60" fill="#4895ef"/><rect x="168" y="70" width="12" height="60" fill="#4895ef"/>' + t(160, 180, 'لا هواء في الفضاء', 14, '#fff');
    },
    // مخطط مجرد لمسار الصوت (مربعات وأسهم فقط، بلا رسم لعضو حي)
    'ear-path': function () {
      var parts = ['الصيوان', 'القناة', 'الطبلة', 'العظيمات', 'الأعصاب', 'الدماغ'], s = '';
      parts.forEach(function (p, i) {
        var x = 270 - i * 50;
        s += '<rect x="' + (x - 22) + '" y="85" width="44" height="34" rx="8" fill="' + (i === 2 ? '#ffd166' : '#a8dadc') + '"/>' + t(x, 107, p, 10);
        if (i < parts.length - 1) s += arrow(x - 24, 102, x - 26, 102);
      });
      return s + '<path d="M300 60 q-10 10 0 20 M310 55 q-15 15 0 30" stroke="#457b9d" stroke-width="3" fill="none"/>' + t(160, 45, 'مسار الصوت', 15);
    },
    'ear-protect': function () {
      return '<circle cx="90" cy="105" r="50" fill="#fff" stroke="#e63946" stroke-width="7"/><rect x="65" y="90" width="22" height="30" fill="#495057"/><polygon points="87,90 110,72 110,138 87,120" fill="#495057"/><line x1="55" y1="140" x2="125" y2="70" stroke="#e63946" stroke-width="7"/>' +
        '<circle cx="230" cy="105" r="50" fill="#fff" stroke="#e63946" stroke-width="7"/><rect x="215" y="65" width="10" height="70" fill="#4361ee" transform="rotate(30 220 100)"/><line x1="195" y1="140" x2="265" y2="70" stroke="#e63946" stroke-width="7"/>' +
        t(90, 180, 'لا للأصوات العالية جدًا', 11) + t(230, 180, 'لا أجسام صلبة', 11);
    }
  };

  // رسم بياني بالأعمدة لجداول البيانات
  function bars(rows, unit) {
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }));
    var w = 280 / rows.length, s = '<line x1="25" y1="170" x2="310" y2="170" stroke="#1d3557" stroke-width="2"/>';
    rows.forEach(function (r, i) {
      var h = r[1] / max * 130, x = 30 + i * w;
      s += '<rect x="' + (x + 6) + '" y="' + (170 - h) + '" width="' + (w - 12) + '" height="' + h + '" rx="4" fill="#4895ef"/>' +
        t(x + w / 2, 165 - h, n(r[1]), 12) + t(x + w / 2, 188, r[0], 11);
    });
    return svg(s + t(40, 22, unit || '', 11, '#1d3557', 'start'), 'رسم بياني بالأعمدة');
  }

  DI.scenes = {
    draw: function (name, item) { var f = D[name]; return f ? svg(f(item), name) : null; },
    has: function (name) { return !!D[name]; },
    names: function () { return Object.keys(D); },
    bars: bars,
    svg: svg, text: t, arrow: arrow, cloud: cloud, sun: sun, beaker: beaker
  };
})();
