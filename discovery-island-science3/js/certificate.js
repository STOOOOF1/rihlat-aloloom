/* certificate.js — شهادة إنجاز قابلة للطباعة (A4 أفقي): اسم الطالب، المهمة والدرس، النجوم، التاريخ الهجري والميلادي،
   وزخارف هندسية ونباتية فقط. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});

  function dates(d) {
    d = d ? new Date(d) : new Date();
    var hijri = '', greg = '';
    try { hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { hijri = ''; }
    try { greg = new Intl.DateTimeFormat('ar-EG-u-ca-gregory-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { greg = d.toLocaleDateString(); }
    if (hijri && !/هـ/.test(hijri)) hijri += ' هـ';
    return { hijri: hijri, greg: greg + ' م' };
  }
  // زخرفة نجمة ثمانية وأوراق نباتية
  function ornament(cls) {
    var star = '', leaves = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      star += '<rect x="-14" y="-14" width="28" height="28" transform="rotate(' + (i * 45) + ')" fill="none" stroke="#b08968" stroke-width="2"/>';
      leaves += '<path d="M0 0 Q' + (Math.cos(a) * 18 - Math.sin(a) * 8) + ' ' + (Math.sin(a) * 18 + Math.cos(a) * 8) + ' ' + Math.cos(a) * 34 + ' ' + Math.sin(a) * 34 + ' Q' + (Math.cos(a) * 18 + Math.sin(a) * 8) + ' ' + (Math.sin(a) * 18 - Math.cos(a) * 8) + ' 0 0" fill="#95d5b2" opacity=".55"/>';
    }
    return '<svg class="' + cls + '" viewBox="-40 -40 80 80" aria-hidden="true">' + leaves + star + '<circle r="6" fill="#f2c14e"/></svg>';
  }
  function border() {
    var tiles = '';
    for (var i = 0; i < 24; i++) tiles += '<g transform="translate(' + (20 + i * 40) + ',20)"><polygon points="0,-9 9,0 0,9 -9,0" fill="#f2c14e" opacity=".8"/><circle r="3" fill="#2a9d8f"/></g>';
    return '<svg class="cert-band" viewBox="0 0 960 40" preserveAspectRatio="none" aria-hidden="true">' + tiles + '</svg>';
  }

  function show(student, mission, rec) {
    var ui = DI.ui, el = ui.el;
    var host = document.getElementById('certificate');
    var d = dates(rec && rec.lastDate);
    var stars = (rec && rec.bestStars) || 0;
    var lesson = mission.chapter ? ('الفصل ' + ui.num(mission.chapter) + ': ' + mission.chapterTitle + ' — درس «' + mission.lesson + '»') : mission.lesson;
    host.innerHTML = '';
    var page = el('div', { class: 'cert-page' });
    page.innerHTML = border() +
      '<div class="cert-inner">' + ornament('orn tl') + ornament('orn tr') + ornament('orn bl') + ornament('orn br') +
      '<p class="cert-brand">رحلة العلوم — جزيرة الاكتشاف</p>' +
      '<h1 class="cert-title">شهادة إنجاز</h1>' +
      '<p class="cert-line">تشهد جزيرة الاكتشاف بأن الطالب/ة</p>' +
      '<p class="cert-name"></p>' +
      '<p class="cert-line">أتمّ/ت بنجاح مهمة</p>' +
      '<p class="cert-mission"></p>' +
      '<p class="cert-lesson"></p>' +
      '<p class="cert-stars" aria-label="النجوم"></p>' +
      '<div class="cert-foot"><div><span>التاريخ</span><b class="d-h"></b><b class="d-g"></b></div>' +
      '<div><span>الصف</span><b>الثالث الابتدائي — العلوم</b></div>' +
      '<div><span>توقيع المعلم/ة</span><b class="sig">............................</b></div></div>' +
      '</div>' + border();
    page.querySelector('.cert-name').textContent = student.name;
    page.querySelector('.cert-mission').textContent = '«' + mission.title + '»';
    page.querySelector('.cert-lesson').textContent = lesson + ' (الوحدة ' + ui.num(mission.unit) + ': ' + mission.unitTitle + ')';
    page.querySelector('.cert-stars').innerHTML = [1, 2, 3].map(function (k) { return '<span class="' + (k <= stars ? 'on' : 'off') + '">★</span>'; }).join('') +
      '<small>' + ui.num(stars) + ' من ٣ نجوم</small>';
    page.querySelector('.d-h').textContent = d.hijri;
    page.querySelector('.d-g').textContent = d.greg;
    var bar = el('div', { class: 'cert-actions no-print' }, [
      el('button', { class: 'btn primary', type: 'button', text: 'اطبع الشهادة 🖨️', onclick: function () { window.print(); } }),
      el('button', { class: 'btn ghost', type: 'button', text: 'إغلاق', onclick: hide })
    ]);
    host.appendChild(bar); host.appendChild(page);
    host.hidden = false;
    document.body.classList.add('cert-open');
  }
  function hide() {
    var host = document.getElementById('certificate');
    host.hidden = true; host.innerHTML = '';
    document.body.classList.remove('cert-open');
  }
  DI.certificate = { show: show, hide: hide, dates: dates };
})();
