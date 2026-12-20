/* teacher-dashboard.js — لوحة المعلم: رمز دخول قابل للتغيير (افتراضيًا ١٤٤٨)، جدول الطلاب والمهام المكتملة والنجوم،
   نقاط القوة والدعم لكل مؤشر، تصدير CSV/JSON واستيراد ودمج، وفتح الوحدات. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var ui, el, store, missions = [], byId = {};

  function level(pct) { return pct >= 80 ? 'strong' : pct >= 60 ? 'ok' : 'support'; }
  var LEVEL_TEXT = { strong: 'نقطة قوة', ok: 'مقبول', support: 'يحتاج دعمًا' };

  function analyze(st) {
    var strengths = [], supports = [], rows = [];
    missions.forEach(function (m) {
      var r = st.missions[m.id]; if (!r) return;
      (m.teacher.indicators || []).forEach(function (ind) {
        var a = r.indicators && r.indicators[ind.id]; if (!a || !a.t) return;
        var pct = Math.round(a.c * 100 / a.t), lv = level(pct);
        var row = { mission: m, ind: ind, pct: pct, lv: lv };
        rows.push(row);
        if (lv === 'strong') strengths.push(row); else if (lv === 'support') supports.push(row);
      });
    });
    return { rows: rows, strengths: strengths, supports: supports };
  }

  function open() {
    init();
    var host = document.getElementById('teacher');
    host.innerHTML = '';
    host.hidden = false;
    document.body.classList.add('teacher-open');
    var box = el('div', { class: 'teacher-login card' }, [
      el('h2', { text: 'لوحة المعلم' }),
      el('p', { text: 'أدخل رمز المعلم.' })
    ]);
    var inp = el('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'رمز المعلم', id: 'teacher-code' });
    var msg = el('p', { class: 'err', 'aria-live': 'polite' });
    var go = el('button', { class: 'btn primary', type: 'button', text: 'دخول' });
    var close = el('button', { class: 'btn ghost', type: 'button', text: 'رجوع' });
    function attempt() {
      if (toLatin(inp.value.trim()) === store.settings().teacherCode) { DI.sfx.success(); dashboard(); }
      else { msg.textContent = 'الرمز غير صحيح.'; DI.sfx.soft(); }
    }
    go.addEventListener('click', attempt);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') attempt(); });
    close.addEventListener('click', hide);
    box.appendChild(inp); box.appendChild(msg); box.appendChild(el('div', { class: 'row' }, [go, close]));
    host.appendChild(box);
    setTimeout(function () { inp.focus(); }, 50);
  }
  function toLatin(s) { return String(s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
  function hide() { var h = document.getElementById('teacher'); h.hidden = true; h.innerHTML = ''; document.body.classList.remove('teacher-open'); if (DI.app) DI.app.refresh(); }

  function dashboard() {
    var host = document.getElementById('teacher');
    host.innerHTML = '';
    var students = store.students(), keys = Object.keys(students).sort(function (a, b) { return students[a].name.localeCompare(students[b].name, 'ar'); });
    var wrap = el('div', { class: 'teacher-dash' });
    var head = el('div', { class: 'td-head' }, [
      el('h2', { text: 'لوحة المعلم — ' + ui.num(keys.length) + ' طالب/ة' }),
      el('div', { class: 'row' }, [
        el('button', { class: 'btn soft', type: 'button', text: 'تصدير CSV', onclick: exportCSV }),
        el('button', { class: 'btn soft', type: 'button', text: 'تصدير JSON', onclick: function () { ui.download('discovery-island-class-' + stamp() + '.json', store.exportAll()); } }),
        importBtn(),
        el('button', { class: 'btn ghost', type: 'button', text: 'إغلاق', onclick: hide })
      ])
    ]);
    wrap.appendChild(head);
    wrap.appendChild(unlockPanel());

    // الجدول العام
    var table = el('table', { class: 'td-table' });
    var hr = el('tr', {}, [el('th', { text: 'الطالب/ة' }), el('th', { text: 'المكتملة' }), el('th', { text: 'النجوم' })]);
    missions.forEach(function (m) { hr.appendChild(el('th', { class: 'mcol', title: m.title, text: m.id.replace('U', 'و').replace('-C', ' ف').replace('-L', ' د').replace('-CAP', ' ختامية') })); });
    hr.appendChild(el('th', { text: 'تفاصيل' }));
    table.appendChild(el('thead', {}, [hr]));
    var tb = el('tbody');
    if (!keys.length) tb.appendChild(el('tr', {}, [el('td', { colspan: missions.length + 4, text: 'لا يوجد طلاب بعد. يسجّل الطالب دخوله باسمه الثلاثي، أو استورد ملف JSON.' })]));
    keys.forEach(function (k) {
      var st = students[k];
      var done = missions.filter(function (m) { return st.missions[m.id] && st.missions[m.id].completed; }).length;
      var tr = el('tr', {}, [el('td', { class: 'name', text: st.name }), el('td', { text: ui.num(done) + ' / ' + ui.num(missions.length) }), el('td', { text: '★ ' + ui.num(store.totalStars(st)) })]);
      missions.forEach(function (m) {
        var r = st.missions[m.id];
        tr.appendChild(el('td', { class: 'mcell ' + (r && r.completed ? 's' + r.bestStars : 'none'), title: m.title, text: r && r.completed ? '★'.repeat(r.bestStars) : '—' }));
      });
      tr.appendChild(el('td', {}, [el('button', { class: 'btn small', type: 'button', text: 'عرض', onclick: function () { detail(k); } })]));
      tb.appendChild(tr);
    });
    table.appendChild(tb);
    wrap.appendChild(el('div', { class: 'td-scroll' }, [table]));
    wrap.appendChild(el('p', { class: 'note', text: 'مفتاح المؤشرات: ٨٠٪ فأكثر نقطة قوة، ٦٠–٧٩٪ مقبول، أقل من ٦٠٪ يحتاج دعمًا. تُحسب من إجابات المحاولة الأولى في اللعب وأسئلة الاختبار، مجمّعة عبر كل المحاولات.' }));
    wrap.appendChild(settingsPanel());
    host.appendChild(wrap);
  }
  function stamp() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function importBtn() {
    var file = el('input', { type: 'file', accept: '.json,application/json', hidden: true });
    file.addEventListener('change', function () {
      var f = file.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { var n = store.importJSON(rd.result); ui.toast('تم استيراد/دمج ' + ui.num(n) + ' طالب/ة.'); dashboard(); }
        catch (e) { ui.toast('تعذر قراءة الملف: ' + e.message, 3500); }
      };
      rd.readAsText(f, 'utf-8');
    });
    var b = el('button', { class: 'btn soft', type: 'button', text: 'استيراد ودمج JSON', onclick: function () { file.click(); } });
    var s = el('span', {}, [b, file]);
    return s;
  }
  function unlockPanel() {
    var set = store.settings();
    var box = el('div', { class: 'td-unlock card' }, [el('h3', { text: 'فتح الوحدات' })]);
    var row = el('div', { class: 'row' });
    [4, 5, 6].forEach(function (u) {
      var on = (set.unlockedUnits || []).indexOf(u) >= 0;
      var cb = el('input', { type: 'checkbox', id: 'unit-open-' + u });
      cb.checked = on;
      cb.addEventListener('change', function () {
        var list = (store.settings().unlockedUnits || []).filter(function (x) { return x !== u; });
        if (cb.checked) list.push(u);
        store.setSetting('unlockedUnits', list);
        ui.toast(cb.checked ? 'فُتحت الوحدة ' + ui.num(u) + ' كاملة.' : 'أعيد قفل الوحدة ' + ui.num(u) + ' حسب مسار التقدم.');
      });
      row.appendChild(el('label', { class: 'chk' }, [cb, ' الوحدة ' + ui.num(u)]));
    });
    var all = el('input', { type: 'checkbox', id: 'unit-open-all' }); all.checked = !!set.unlockAll;
    all.addEventListener('change', function () { store.setSetting('unlockAll', all.checked); ui.toast(all.checked ? 'فُتحت جميع المهام الست عشرة.' : 'عاد مسار الفتح المتدرج.'); });
    row.appendChild(el('label', { class: 'chk' }, [all, ' فتح جميع المهام']));
    box.appendChild(row);
    box.appendChild(el('p', { class: 'note', text: 'المسار الافتراضي: الوحدة ٥ تُفتح بعد ختامية الوحدة ٤، والوحدة ٦ بعد ختامية الوحدة ٥، ويستطيع المعلم فتح أي وحدة هنا.' }));
    return box;
  }
  function settingsPanel() {
    var box = el('div', { class: 'td-settings card' }, [el('h3', { text: 'تغيير رمز المعلم' })]);
    var inp = el('input', { type: 'text', inputmode: 'numeric', 'aria-label': 'الرمز الجديد', placeholder: 'رمز جديد (٤ أرقام أو أكثر)' });
    var b = el('button', { class: 'btn soft', type: 'button', text: 'حفظ الرمز' });
    b.addEventListener('click', function () {
      var v = toLatin(inp.value.trim());
      if (!/^\d{4,8}$/.test(v)) { ui.toast('اكتب من ٤ إلى ٨ أرقام.'); return; }
      store.setSetting('teacherCode', v); inp.value = ''; ui.toast('تم حفظ الرمز الجديد.');
    });
    box.appendChild(el('div', { class: 'row' }, [inp, b]));
    return box;
  }

  function detail(key) {
    var st = store.students()[key];
    var host = document.getElementById('teacher');
    host.innerHTML = '';
    var a = analyze(st);
    var wrap = el('div', { class: 'teacher-dash' });
    wrap.appendChild(el('div', { class: 'td-head' }, [
      el('h2', { text: st.name }),
      el('div', { class: 'row' }, [
        el('button', { class: 'btn soft', type: 'button', text: 'تصدير JSON للطالب', onclick: function () { ui.download('student-' + st.name.replace(/\s+/g, '-') + '.json', store.exportStudent(key)); } }),
        el('button', { class: 'btn ghost', type: 'button', text: 'حذف الطالب', onclick: function () { ui.confirmTwice(this, 'اضغط مرة أخرى لحذف ' + st.name + ' نهائيًا', function () { store.deleteStudent(key); dashboard(); }); } }),
        el('button', { class: 'btn primary', type: 'button', text: '→ رجوع للجدول', onclick: dashboard })
      ])
    ]));
    var done = missions.filter(function (m) { return st.missions[m.id] && st.missions[m.id].completed; });
    wrap.appendChild(el('p', { text: 'المهام المكتملة: ' + ui.num(done.length) + ' من ' + ui.num(missions.length) + ' — مجموع النجوم: ' + ui.num(store.totalStars(st)) + ' — زمن اللعب: ' + ui.num(Math.round((st.totalSeconds || 0) / 60)) + ' دقيقة — لآلئ العلوم: ' + ui.num((st.pearls || []).length) }));
    var notDone = missions.filter(function (m) { return !(st.missions[m.id] && st.missions[m.id].completed); });
    if (notDone.length) wrap.appendChild(el('p', { class: 'note', text: 'لم تكتمل بعد: ' + notDone.map(function (m) { return m.title; }).join('، ') }));

    var cols = el('div', { class: 'td-cols' });
    function list(title, rows, cls) {
      var c = el('div', { class: 'card ' + cls }, [el('h3', { text: title })]);
      if (!rows.length) c.appendChild(el('p', { class: 'note', text: 'لا يوجد بعد.' }));
      var ul = el('ul');
      rows.forEach(function (r) { ul.appendChild(el('li', {}, [el('strong', { text: r.ind.label }), document.createTextNode(' — ' + r.mission.title + ' (' + ui.num(r.pct) + '٪)')])); });
      c.appendChild(ul); return c;
    }
    cols.appendChild(list('🏅 نقاط القوة', a.strengths, 'strong'));
    cols.appendChild(list('🧩 يحتاج دعمًا', a.supports, 'support'));
    wrap.appendChild(cols);

    var t = el('table', { class: 'td-table' });
    t.appendChild(el('thead', {}, [el('tr', {}, ['المهمة', 'النجوم', 'أفضل اختبار', 'دقة آخر محاولة', 'المحاولات', 'المستوى', 'المؤشرات'].map(function (h) { return el('th', { text: h }); }))]));
    var tb = el('tbody');
    missions.forEach(function (m) {
      var r = st.missions[m.id];
      var inds = el('div', { class: 'ind-list' });
      (m.teacher.indicators || []).forEach(function (ind) {
        var x = r && r.indicators && r.indicators[ind.id];
        if (!x || !x.t) return;
        var pct = Math.round(x.c * 100 / x.t), lv = level(pct);
        inds.appendChild(el('span', { class: 'ind ' + lv, title: LEVEL_TEXT[lv] }, [ind.label + ': ' + ui.num(pct) + '٪']));
      });
      tb.appendChild(el('tr', { class: r ? '' : 'muted' }, [
        el('td', { text: m.title }),
        el('td', { text: r ? '★'.repeat(r.bestStars) + '☆'.repeat(3 - r.bestStars) : '—' }),
        el('td', { text: r ? ui.num(r.bestQuiz) + ' / ٥' : '—' }),
        el('td', { text: r && r.last ? ui.num(r.last.acc) + '٪' : '—' }),
        el('td', { text: r ? ui.num(r.attempts) : '—' }),
        el('td', { text: r ? ({ beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' }[r.level] || '') : '—' }),
        el('td', {}, [inds])
      ]));
    });
    t.appendChild(tb);
    wrap.appendChild(el('div', { class: 'td-scroll' }, [t]));
    host.appendChild(wrap);
  }

  function exportCSV() {
    var students = store.students();
    var head = ['الاسم', 'المهام المكتملة', 'مجموع النجوم', 'زمن اللعب (دقيقة)'];
    missions.forEach(function (m) { head.push(m.id + ' نجوم', m.id + ' اختبار', m.id + ' دقة'); });
    head.push('نقاط القوة', 'يحتاج دعمًا');
    var lines = [head];
    Object.keys(students).forEach(function (k) {
      var st = students[k], a = analyze(st);
      var row = [st.name, missions.filter(function (m) { return st.missions[m.id] && st.missions[m.id].completed; }).length, store.totalStars(st), Math.round((st.totalSeconds || 0) / 60)];
      missions.forEach(function (m) { var r = st.missions[m.id]; row.push(r ? r.bestStars : '', r ? r.bestQuiz : '', r && r.last ? r.last.acc : ''); });
      row.push(a.strengths.map(function (x) { return x.ind.label + ' (' + x.mission.id + ')'; }).join(' | '));
      row.push(a.supports.map(function (x) { return x.ind.label + ' (' + x.mission.id + ')'; }).join(' | '));
      lines.push(row);
    });
    var csv = '\ufeff' + lines.map(function (r) { return r.map(function (c) { c = String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n');
    ui.download('discovery-island-class-' + stamp() + '.csv', csv, 'text/csv;charset=utf-8');
  }

  function init() {
    ui = DI.ui; el = ui.el; store = DI.store;
    missions = DI.app ? DI.app.missions() : [];
    byId = {}; missions.forEach(function (m) { byId[m.id] = m; });
  }
  DI.teacher = { open: open, hide: hide, analyze: function (st) { init(); return analyze(st); }, exportCSV: function () { init(); exportCSV(); } };
})();
