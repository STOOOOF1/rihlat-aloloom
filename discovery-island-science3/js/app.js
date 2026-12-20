/* app.js — تشغيل اللعبة: تحميل البيانات (JSON مع بديل data-bundle.js عند الفتح المحلي)، تسجيل الدخول بالاسم الثلاثي،
   مسار فتح المهام، بطاقة المهمة واختيار المستوى، تشغيل الآلية ثم الاختبار، النتيجة والنجوم ولؤلؤة العلوم والشهادة. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var ui, el, store;
  var DATA = null, MISSIONS = [], BY_ID = {};
  var current = null; // { ctx, cleanups }
  var LEVELS = [['beginner', 'مبتدئ'], ['intermediate', 'متوسط'], ['advanced', 'متقدم']];

  /* ---------- تحميل البيانات ---------- */
  function loadJSON(url) { return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); }); }
  function loadBundle() {
    return new Promise(function (res, rej) {
      if (window.DI_DATA) return res(window.DI_DATA);
      var s = document.createElement('script'); s.src = 'data/data-bundle.js';
      s.onload = function () { window.DI_DATA ? res(window.DI_DATA) : rej(new Error('bundle')); };
      s.onerror = rej; document.head.appendChild(s);
    });
  }
  function loadData() {
    if (location.protocol === 'file:') return loadBundle();
    return loadJSON('data/missions-summary.json').then(function (summary) {
      return Promise.all(summary.units.map(function (u) { return loadJSON(u.file); })).then(function (units) {
        var o = { summary: summary, units: {} };
        units.forEach(function (u) { o.units[u.unit] = u; });
        return o;
      });
    }).catch(function () { return loadBundle(); });
  }

  /* ---------- مسار الفتح ---------- */
  function completed(id) { var r = store.mission(id); return !!(r && r.completed); }
  function isUnlocked(m) {
    var s = store.settings();
    if (s.unlockAll) return true;
    if ((s.unlockedUnits || []).indexOf(m.unit) >= 0) return true;
    return (m.requires || []).every(completed);
  }
  function statusOf(id) { var m = BY_ID[id], r = store.mission(id); return { unlocked: isUnlocked(m), stars: r ? r.bestStars : 0, completed: !!(r && r.completed) }; }

  /* ---------- الشاشات ---------- */
  function showScreen(id) {
    ['login', 'game'].forEach(function (k) { document.getElementById(k).hidden = k !== id; });
    document.body.dataset.screen = id;
  }
  function login() {
    showScreen('login');
    var form = document.getElementById('login-form'), inp = document.getElementById('student-name'), msg = document.getElementById('login-msg');
    var cur = store.current();
    if (cur) inp.value = cur.name;
    form.onsubmit = function (e) {
      e.preventDefault();
      DI.sfx.unlock();
      var v = inp.value.replace(/\s+/g, ' ').trim();
      if (!store.isTriple(v)) { msg.textContent = 'اكتب اسمك الثلاثي بالعربية: الاسم واسم الأب واسم الجد (مثل: سارة أحمد علي).'; DI.sfx.soft(); inp.focus(); return; }
      msg.textContent = '';
      store.login(v);
      DI.sfx.success();
      enterGame();
    };
    document.getElementById('btn-teacher-login').onclick = function () { DI.teacher.open(); };
    var imp = document.getElementById('import-student');
    imp.onchange = function () {
      var f = imp.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { try { var n = store.importJSON(rd.result); ui.toast('تم استيراد التقدم (' + ui.num(n) + ').'); } catch (er) { ui.toast('تعذر قراءة الملف.'); } };
      rd.readAsText(f, 'utf-8');
    };
  }
  var worldStarted = false;
  function enterGame() {
    showScreen('game');
    refreshHud();
    if (!worldStarted) {
      worldStarted = true;
      var start = function () {
        try {
          DI.world.init(document.getElementById('world'), {
            zones: DATA.summary.zones, missions: MISSIONS, statusOf: statusOf,
            onStation: openCard
          });
        } catch (e) {
          console.error(e);
          document.getElementById('webgl-msg').hidden = false;
        }
        DI.world.teleport('plaza');
      };
      if (document.fonts && document.fonts.load) document.fonts.load('700 40px Tajawal').then(start, start); else start();
      if (!localStorage.getItem('di-science3-help')) { showHelp(); localStorage.setItem('di-science3-help', '1'); }
    } else { DI.world.refreshStations(); DI.world.setPaused(false); }
  }
  function refreshHud() {
    var st = store.current(); if (!st) return;
    document.getElementById('hud-name').textContent = st.name;
    var done = MISSIONS.filter(function (m) { return completed(m.id); }).length;
    document.getElementById('hud-stars').textContent = '★ ' + ui.num(store.totalStars()) + ' / ' + ui.num(MISSIONS.length * 3);
    document.getElementById('hud-done').textContent = ui.num(done) + ' / ' + ui.num(MISSIONS.length) + ' مهمة';
    var snd = document.getElementById('btn-sound'); snd.setAttribute('aria-pressed', store.settings().sound !== false ? 'true' : 'false');
    snd.textContent = store.settings().sound !== false ? '🔊' : '🔇';
  }

  /* ---------- الخريطة: المناطق والمهام ---------- */
  function openMap() {
    if (current) return;
    DI.world.setPaused(true);
    var body = ui.openPanel('خريطة الجزيرة', 'المس مهمة لتنتقل إليها');
    setClose(function () { ui.closePanel(); DI.world.setPaused(false); });
    var zones = DATA.summary.zones;
    var grid = el('div', { class: 'map-grid' });
    zones.forEach(function (z) {
      var ms = MISSIONS.filter(function (m) { return m.zone === z.id; });
      var card = el('div', { class: 'map-zone', style: { borderColor: z.color } }, [
        el('h3', { style: { color: z.color } }, [el('button', { class: 'linkish', type: 'button', text: z.name, onclick: function () { go(z.id); } })]),
        z.note ? el('p', { class: 'note', text: z.note }) : null
      ]);
      var ul = el('ul');
      ms.forEach(function (m) {
        var s = statusOf(m.id);
        var b = el('button', { class: 'map-m ' + (s.unlocked ? (s.completed ? 'done' : 'open') : 'locked'), type: 'button', 'data-id': m.id }, [
          el('span', { text: (s.unlocked ? '' : '🔒 ') + m.title }),
          el('small', { text: s.completed ? '★'.repeat(s.stars) + '☆'.repeat(3 - s.stars) : 'الوحدة ' + ui.num(m.unit) + ' — ' + m.lesson })
        ]);
        b.addEventListener('click', function () { go(m.id); });
        ul.appendChild(el('li', {}, [b]));
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
    body.appendChild(grid);
    body.appendChild(el('p', { class: 'note', text: 'المسار: الوحدة ٤ ← الوحدة ٥ ← الوحدة ٦. ختامية كل وحدة تفتح الوحدة التالية.' }));
    function go(id) { DI.sfx.click(); ui.closePanel(); DI.world.teleport(id); DI.world.setPaused(false); if (BY_ID[id]) setTimeout(function () { openCard(id); }, 120); }
  }
  function setClose(fn) {
    var b = document.querySelector('#panel .panel-close');
    b.setAttribute('aria-label', 'إغلاق');
    b.onclick = function () { DI.sfx.click(); fn(); };
    b.hidden = !fn;
  }

  /* ---------- بطاقة المهمة ---------- */
  function openCard(id) {
    if (current) return;
    var m = BY_ID[id]; if (!m) return;
    DI.world.setPaused(true);
    var s = statusOf(id), rec = store.mission(id);
    var body = ui.openPanel(m.title, 'الوحدة ' + ui.num(m.unit) + ' — ' + (m.chapter ? 'الفصل ' + ui.num(m.chapter) + ' — ' : '') + m.lesson);
    setClose(function () { ui.closePanel(); DI.world.setPaused(false); });
    var card = el('div', { class: 'mcard' });
    card.appendChild(el('div', { class: 'story' }, m.story.map(function (p) { return el('p', { text: p }); })));
    card.appendChild(el('p', { class: 'objective' }, [el('strong', { text: '🎯 هدفي: ' }), document.createTextNode(m.objective)]));
    card.appendChild(el('p', { class: 'meta' }, [
      el('span', { class: 'tag', text: '🕹️ ' + m.mechanicName }),
      el('span', { class: 'tag', text: '⏱️ نحو ' + ui.num(m.minutes) + ' دقائق' }),
      el('span', { class: 'tag', text: '📖 ص ' + m.pages }),
      el('span', { class: 'tag', text: '📍 ' + m.zoneName })
    ]));
    card.appendChild(el('div', { class: 'vocab' }, m.vocabulary.map(function (v) { return el('span', { class: 'chip', text: v }); })));
    if (!s.unlocked) {
      card.appendChild(el('div', { class: 'locked-box' }, [
        el('p', { text: '🔒 هذه المهمة مقفلة. أكمل أولًا:' }),
        el('ul', {}, (m.requires || []).map(function (r) { return el('li', { class: completed(r) ? 'ok' : '', text: (completed(r) ? '✔ ' : '○ ') + BY_ID[r].title }); }))
      ]));
      body.appendChild(card);
      return;
    }
    var phases = el('details', { class: 'phases' }, [el('summary', { text: 'مراحل المهمة' })]);
    var ol = el('ol'); m.phases.forEach(function (p) { ol.appendChild(el('li', {}, [el('strong', { text: p.name + ': ' }), document.createTextNode(p.action)])); });
    phases.appendChild(ol); card.appendChild(phases);
    var st = el('details', { class: 'stars-rules' }, [el('summary', { text: 'كيف أحصل على النجوم؟' })]);
    st.appendChild(el('ul', {}, [['★', m.stars.one.text], ['★★', m.stars.two.text], ['★★★', m.stars.three.text]].map(function (x) { return el('li', {}, [el('b', { text: x[0] + ' ' }), document.createTextNode(x[1])]); })));
    card.appendChild(st);
    if (rec) card.appendChild(el('p', { class: 'best', text: 'أفضل نتيجة: ' + '★'.repeat(rec.bestStars) + '☆'.repeat(3 - rec.bestStars) + ' — المحاولات: ' + ui.num(rec.attempts) }));
    card.appendChild(el('h3', { text: 'اختر المستوى' }));
    var lv = el('div', { class: 'levels' });
    LEVELS.forEach(function (L) {
      var b = el('button', { class: 'level-btn ' + L[0], type: 'button', 'data-level': L[0] }, [el('strong', { text: L[1] }), el('small', { text: m.levels[L[0]].desc })]);
      b.addEventListener('click', function () { DI.sfx.click(); startMission(m, L[0]); });
      lv.appendChild(b);
    });
    card.appendChild(lv);
    if (rec && rec.completed) card.appendChild(el('button', { class: 'btn ghost', type: 'button', text: '📜 شهادتي في هذه المهمة', onclick: function () { DI.certificate.show(store.current(), m, store.mission(m.id)); } }));
    body.appendChild(card);
  }

  /* ---------- تشغيل المهمة ---------- */
  function startMission(m, levelKey) {
    var cfg = m.levels[levelKey];
    var run = new ui.Run(m, levelKey);
    var cleanups = [];
    var autoFn = null;
    var ctx = {
      mission: m, levelKey: levelKey, cfg: cfg, run: run,
      setAuto: function (f) { autoFn = f; },
      onCleanup: function (f) { cleanups.push(f); },
      done: function () { if (current && current.ctx === ctx) quiz(); }
    };
    current = { ctx: ctx, cleanups: cleanups, auto: function () { if (autoFn) autoFn(); } };
    document.body.classList.add('in-mission');
    document.getElementById('btn-abort').hidden = false;
    // زر ✖ في رأس اللوحة يصبح «إنهاء المهمة» (اللوحة تغطي شريط الأدوات)
    var pc = document.querySelector('#panel .panel-close');
    pc.hidden = false; pc.setAttribute('aria-label', 'إنهاء المهمة');
    pc.onclick = function () { ui.confirmTwice(pc, 'اضغط مرة أخرى للخروج', endMission); };
    DI.world.clearTask();
    var eng = DI.mechanics[m.mechanic];
    if (!eng) { ui.toast('آلية غير متاحة: ' + m.mechanic); return endMission(); }
    // مقدمة قصيرة للمهمة ثم البدء
    var body = ui.openPanel(m.title, 'المستوى: ' + LEVELS.filter(function (L) { return L[0] === levelKey; })[0][1]);
    body.appendChild(el('div', { class: 'story' }, m.story.map(function (p) { return el('p', { text: p }); })));
    body.appendChild(el('p', { class: 'intro', text: m.play.intro }));
    var go = el('button', { class: 'btn primary big', type: 'button', text: 'ابدأ ▶' });
    go.addEventListener('click', function () { DI.sfx.click(); eng.start(ctx); });
    body.appendChild(go);
    ctx.setAuto(function () { go.click(); });
    function quiz() {
      cleanups.forEach(function (f) { try { f(); } catch (e) { /* تجاهل */ } });
      cleanups.length = 0;
      ui.hud(null); DI.world.clearTask(); DI.world.setFlight(false);
      var body2 = ui.openPanel(m.title, 'أنهيت مراحل اللعب!');
      body2.appendChild(el('p', { class: 'praise big', text: '🎉 أنهيت مراحل اللعب. الآن الاختبار الختامي: ٥ أسئلة، لكل سؤال محاولة واحدة، وبعد كل إجابة تعرف «لماذا؟».' }));
      var gq = el('button', { class: 'btn primary big', type: 'button', text: 'ابدأ الاختبار 📝' });
      gq.addEventListener('click', function () { DI.sfx.click(); DI.quiz.run(ctx, finish); });
      body2.appendChild(gq);
      ctx.setAuto(function () { gq.click(); });
    }
    function finish(q) {
      var acc = run.accuracy();
      var stars = DI.quiz.computeStars(m.stars, q.quiz, acc);
      var ind = run.indicators();
      Object.keys(q.indicators).forEach(function (k) { var a = ind[k] || { c: 0, t: 0 }; a.c += q.indicators[k].c; a.t += q.indicators[k].t; ind[k] = a; });
      var rec = store.recordMission(m.id, { level: levelKey, stars: stars, quiz: q.quiz, acc: acc, errors: run.errors, hints: run.hints, seconds: run.seconds(), indicators: ind, quizAnswers: q.answers, pearl: stars >= 1 });
      results(m, levelKey, stars, q.quiz, acc, rec);
    }
  }
  function endMission() {
    if (current) current.cleanups.forEach(function (f) { try { f(); } catch (e) { /* تجاهل */ } });
    current = null;
    document.body.classList.remove('in-mission');
    var ab = document.getElementById('btn-abort'); ab.hidden = true; if (ab._armed) { clearTimeout(ab._armT); ab._armed = false; ab.textContent = ab._orig; }
    ui.hud(null); ui.closePanel();
    DI.world.clearTask(); DI.world.setFlight(false); DI.world.setPaused(false);
    DI.world.refreshStations(); refreshHud();
  }
  function results(m, levelKey, stars, quiz, acc, rec) {
    var run = current.ctx.run;
    DI.sfx[stars ? 'complete' : 'soft']();
    var body = ui.openPanel(m.title, 'النتيجة');
    var box = el('div', { class: 'results' });
    box.appendChild(el('div', { class: 'big-stars', 'aria-label': ui.num(stars) + ' نجوم' }, [1, 2, 3].map(function (k) { return el('span', { class: k <= stars ? 'on' : 'off', text: '★' }); })));
    box.appendChild(el('p', { class: stars ? 'praise big' : 'gentle big', text: stars === 3 ? 'إنجاز رائع! ثلاث نجوم كاملة.' : stars === 2 ? 'أحسنت! نجمتان؛ تستطيع الوصول إلى الثالثة.' : stars === 1 ? 'أكملت المهمة بنجمة! جرّب مرة أخرى لنجوم أكثر.' : 'اقتربت! راجع التعليلات وأعد المحاولة للحصول على نجمة.' }));
    var stats = el('div', { class: 'stats' }, [
      stat('الاختبار', ui.num(quiz) + ' / ٥'),
      stat('الدقة من المحاولة الأولى', ui.num(acc) + '٪'),
      stat('التلميحات', ui.num(run.hints)),
      stat('الزمن', ui.num(Math.max(1, Math.round(run.seconds() / 60))) + ' د'),
      run.bonus ? stat('ضوء إضافي', '🌟 ' + ui.num(run.bonus)) : null
    ]);
    box.appendChild(stats);
    if (stars < 3) {
      var need = stars < 1 ? m.stars.one : stars < 2 ? m.stars.two : m.stars.three;
      box.appendChild(el('p', { class: 'note', text: 'للنجمة التالية: ' + need.text }));
    }
    if (stars >= 1 && m.pearl) {
      var pearl = el('details', { class: 'pearl' }, [el('summary', { text: '💠 صندوق «لؤلؤة علوم» — افتحه!' }), el('h4', { text: m.pearl.title }), el('p', { text: m.pearl.text })]);
      pearl.addEventListener('toggle', function () { if (pearl.open) DI.sfx.success(); });
      box.appendChild(pearl);
    }
    var actions = el('div', { class: 'row center' });
    if (stars >= 1) actions.appendChild(el('button', { class: 'btn primary', type: 'button', id: 'btn-cert', text: '📜 شهادتي', onclick: function () { DI.certificate.show(store.current(), m, store.mission(m.id)); } }));
    actions.appendChild(el('button', { class: 'btn soft', type: 'button', text: '🔁 العب مرة أخرى', onclick: function () { endMission(); openCard(m.id); } }));
    actions.appendChild(el('button', { class: 'btn ghost', type: 'button', id: 'btn-back-island', text: '🏝️ عُد إلى الجزيرة', onclick: endMission }));
    box.appendChild(actions);
    // اقتراح المهمة التالية المفتوحة
    var next = MISSIONS.filter(function (x) { return isUnlocked(x) && !completed(x.id); })[0];
    if (next) box.appendChild(el('p', { class: 'note', text: '➡️ مهمة مفتوحة تنتظرك: «' + next.title + '» في ' + next.zoneName + '.' }));
    body.appendChild(box);
    current.auto = function () { var b = document.getElementById('btn-back-island'); if (b) b.click(); };
    function stat(k, v) { return el('div', { class: 'stat' }, [el('small', { text: k }), el('b', { text: v })]); }
  }

  function showHelp() {
    DI.world && DI.world.setPaused(true);
    var body = ui.openPanel('كيف أتحرك في الجزيرة؟', 'تعليمات سريعة');
    setClose(function () { ui.closePanel(); DI.world.setPaused(false); });
    body.appendChild(el('ul', { class: 'help-list' }, [
      ['⌨️ المشي', 'W أو ↑ للأمام، S أو ↓ للخلف، A/D أو ←/→ للالتفات. اسحب بالفأرة لتنظر حولك.'],
      ['🌬️ الطيران', 'F أو المسافة مرتين. في الطيران: المسافة للارتفاع وShift للنزول. يظهر تيار هواء أبيض وغيوم مضيئة حولك.'],
      ['⭕ التفاعل', 'اقترب من بلّورة المهمة واضغط E أو زر «تفاعل».'],
      ['📱 اللمس', 'عصا التحكم للمشي، وأزرار: طيران، تفاعل، ارتفاع، نزول. اسحب الشاشة لتنظر.'],
      ['🗺️ الخريطة', 'زر الخريطة يعرض المناطق السبع والمهام الست عشرة وينقلك إليها.']
    ].map(function (x) { return el('li', {}, [el('strong', { text: x[0] + ': ' }), document.createTextNode(x[1])]); })));
    var ok = el('button', { class: 'btn primary', type: 'button', text: 'فهمت، لننطلق!', onclick: function () { ui.closePanel(); DI.world.setPaused(false); } });
    body.appendChild(ok);
  }

  function bindHud() {
    document.getElementById('btn-map').onclick = function () { DI.sfx.click(); openMap(); };
    document.getElementById('btn-help').onclick = function () { DI.sfx.click(); if (!current) showHelp(); };
    document.getElementById('btn-sound').onclick = function () { var on = store.settings().sound === false; DI.sfx.setEnabled(on); refreshHud(); };
    document.getElementById('btn-teacher').onclick = function () { if (current) return; DI.world.setPaused(true); DI.teacher.open(); };
    document.getElementById('btn-save').onclick = function () { ui.download('my-progress-' + store.current().name.replace(/\s+/g, '-') + '.json', store.exportStudent()); };
    document.getElementById('btn-logout').onclick = function () { if (current) return; store.logout(); ui.closePanel(); login(); };
    document.getElementById('btn-abort').onclick = function () { ui.confirmTwice(this, 'اضغط مرة أخرى للخروج (لن تُحفظ المحاولة)', endMission); };
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (document.body.classList.contains('cert-open')) DI.certificate.hide();
        else if (!current && !document.getElementById('panel').hidden) { ui.closePanel(); DI.world.setPaused(false); }
      }
      if ((e.key === 'm' || e.key === 'M') && !current && document.getElementById('panel').hidden && document.body.dataset.screen === 'game' && e.target.tagName !== 'INPUT') openMap();
    });
  }

  function boot() {
    ui = DI.ui; el = ui.el; store = DI.store;
    loadData().then(function (d) {
      DATA = d;
      MISSIONS = [4, 5, 6].reduce(function (a, u) { return a.concat(d.units[u].missions); }, []);
      MISSIONS.forEach(function (m) { BY_ID[m.id] = m; });
      document.getElementById('loading').hidden = true;
      bindHud();
      if (store.current()) enterGame(); else login();
    }).catch(function (e) {
      console.error(e);
      document.getElementById('loading').textContent = 'تعذّر تحميل بيانات المهام. افتح اللعبة عبر خادم محلي أو تأكد من وجود مجلد data.';
    });
  }

  DI.app = {
    missions: function () { return MISSIONS; },
    byId: function (id) { return BY_ID[id]; },
    refresh: function () { if (store.current() && worldStarted) { DI.world.refreshStations(); refreshHud(); DI.world.setPaused(!!current || !document.getElementById('panel').hidden); } },
    isUnlocked: function (id) { return isUnlocked(BY_ID[id]); },
    openCard: openCard, startMission: startMission, endMission: endMission, openMap: openMap,
    current: function () { return current; },
    // خطوة آلية لاختبارات الجودة الآلية فقط (Playwright)
    autoStep: function () { if (current && current.auto) current.auto(); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
