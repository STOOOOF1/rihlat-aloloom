/* محرك مهام منهج العلوم — ١٦ مهمة من وثيقة التصميم، يعمل فوق اللعبة
   ويشاركها بيانات الاسم الثلاثي والتقدم في localStorage. */
(function () {
  'use strict';
  var KEY = 'rihlat-aloloom-v1';
  var MISSIONS = window.ALOLOOM_MISSIONS || [];
  var BY_ID = {}; MISSIONS.forEach(function (m) { BY_ID[m.id] = m; });
  var UNLOCK = {
    'U4-C7-L1': [], 'U4-C7-L2': ['U4-C7-L1'], 'U4-C8-L1': ['U4-C7-L1'],
    'U4-C8-L2': ['U4-C8-L1'], 'U4-CAP': ['U4-C7-L1', 'U4-C7-L2', 'U4-C8-L1', 'U4-C8-L2'],
    'U5-C9-L1': ['U4-CAP'], 'U5-C9-L2': ['U5-C9-L1'], 'U5-C10-L1': ['U5-C9-L2'],
    'U5-C10-L2': ['U5-C10-L1'], 'U5-CAP': ['U5-C10-L2'],
    'U6-C11-L1': ['U5-CAP'], 'U6-C11-L2': ['U6-C11-L1'],
    'U6-C12-L1': ['U6-C11-L2'], 'U6-C12-L2': ['U6-C11-L2'], 'U6-C12-L3': ['U6-C11-L2'],
    'U6-CAP': ['U6-C12-L1', 'U6-C12-L2', 'U6-C12-L3']
  };
  var UNIT = { U4: { name: 'الوحدة ٤: الطقس والمناخ', c1: '#0ea5e9', c2: '#38bdf8', bg: '#e0f2fe' },
               U5: { name: 'الوحدة ٥: المادة', c1: '#0d9488', c2: '#2dd4bf', bg: '#ccfbf1' },
               U6: { name: 'الوحدة ٦: الشغل والطاقة', c1: '#d97706', c2: '#fbbf24', bg: '#fef3c7' } };
  function unitOf(id) { return UNIT[id.slice(0, 2)]; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function normName(n) {
    return String(n || '').replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function isTriple(n) { var p = normName(n).split(' ').filter(Boolean); return p.length >= 3 && p.every(function (x) { return x.length >= 2; }); }
  function emptyMission() {
    return { attempts: 0, completions: 0, stars: 0, mistakes: 0, bestMistakes: null, quizCorrect: 0, quizTotal: 0,
             bestQuizCorrect: 0, bestQuizTotal: 0, seconds: 0, startedAt: null, completedAt: null, lastPlayedAt: null };
  }
  /* ترحيل تقدم مهمة الماء القديمة إلى رحلة القطرة المضيئة دون ضياع */
  function migrate(st) {
    if (!st) return;
    st.missions = st.missions || {}; st.stars = st.stars || {};
    var old = st.missions.water, cur = st.missions['U4-C8-L1'];
    if (old && (old.completions || old.attempts)) {
      if (!cur) { st.missions['U4-C8-L1'] = old; }
      else {
        cur.completions = Math.max(cur.completions || 0, old.completions || 0);
        cur.stars = Math.max(cur.stars || 0, old.stars || 0);
        cur.bestQuizCorrect = Math.max(cur.bestQuizCorrect || 0, old.bestQuizCorrect || 0);
        cur.bestQuizTotal = Math.max(cur.bestQuizTotal || 0, old.bestQuizTotal || 0);
      }
      st.stars['U4-C8-L1'] = Math.max(st.stars['U4-C8-L1'] || 0, st.stars.water || 0, (st.missions['U4-C8-L1'] || {}).stars || 0);
    }
  }
  function activeStudent(data) {
    var students = Array.isArray(data.students) ? data.students : [];
    var st = students.filter(function (s) { return s.id === data.activeStudentId; })[0]
      || students.filter(function (s) { return normName(s.name) === normName(data.name); })[0] || null;
    if (st) migrate(st);
    return st;
  }
  function ensureStudent(data, name, kind) {
    data.students = Array.isArray(data.students) ? data.students : [];
    var st = data.students.filter(function (s) { return normName(s.name) === normName(name); })[0];
    if (!st) {
      st = { id: 's' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4),
             name: name.trim(), kind: kind || 'boy', grade: '', registered: true, diff: 0,
             stars: {}, pearls: [], missions: {}, seenIntro: false, finale: false, pos: null };
      data.students.push(st);
    }
    migrate(st);
    data.activeStudentId = st.id; data.name = st.name; data.kind = st.kind;
    save(data);
    return st;
  }
  function completed(st, id) { var r = st && st.missions && st.missions[id]; return !!(r && r.completions > 0); }
  function isUnlocked(data, st, id) {
    var open = Array.isArray(data.openUnits) ? data.openUnits : [];
    if (open.indexOf(id.slice(0, 2)) >= 0 || open.indexOf('ALL') >= 0) return true;
    return (UNLOCK[id] || []).every(function (p) { return completed(st, p); });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ── الواجهة ── */
  var css = document.createElement('style');
  css.textContent = [
    '#mzBtn{position:fixed;bottom:86px;left:14px;z-index:9000;font-family:Tajawal,Cairo,sans-serif;font-weight:800;',
    'background:linear-gradient(135deg,#0ea5e9,#0d9488);color:#fff;border:3px solid #fff;border-radius:999px;',
    'padding:12px 20px;font-size:17px;cursor:pointer;box-shadow:0 8px 24px rgba(2,60,90,.35)}',
    '#mzBtn:hover{transform:translateY(-2px)}',
    '#mz{position:fixed;inset:0;z-index:9500;overflow:auto;font-family:Tajawal,Cairo,sans-serif;color:#143a52;',
    'background:radial-gradient(circle at 15% 10%,#bae6fd,transparent 45%),radial-gradient(circle at 85% 90%,#fde68a,transparent 45%),linear-gradient(180deg,#e0f2fe,#f0fdf4 55%,#fffbeb)}',
    '#mz .wrap{max-width:1080px;margin:auto;padding:18px 14px 44px}',
    '#mz .top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:space-between}',
    '#mz h1{margin:4px 0;font-size:clamp(26px,5vw,42px);color:#0a3f4a}',
    '#mz .sub{color:#3c6273;font-weight:700;line-height:1.8}',
    '#mz button{font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:14px;padding:11px 20px;background:#0e5e66;color:#fff}',
    '#mz button.ghost{background:#fff;color:#0e5e66;border:2px solid #8fd9d2}',
    '#mz button:disabled{opacity:.45;cursor:not-allowed}',
    '#mz .unit{margin-top:22px}',
    '#mz .unit h2{margin:0 0 10px;font-size:24px}',
    '#mz .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:13px}',
    '#mz .card{position:relative;text-align:right;background:#fff;border-radius:20px;padding:16px;border:3px solid var(--uc);',
    'box-shadow:0 8px 22px rgba(10,63,74,.10);cursor:pointer;font:inherit;color:inherit;width:100%}',
    '#mz .card:hover{transform:translateY(-3px)}#mz .card.locked{opacity:.62;cursor:not-allowed;filter:grayscale(.35)}',
    '#mz .card .ic{font-size:40px}#mz .card h3{margin:6px 0 4px;font-size:19px;color:#0a3f4a}',
    '#mz .card .meta{font-size:13px;color:#557e95;font-weight:700;line-height:1.75}',
    '#mz .badge{position:absolute;top:12px;left:12px;padding:3px 11px;border-radius:999px;font-size:12px;font-weight:800;background:var(--ub);color:#0a3f4a}',
    '#mz .stars{color:#f0ad2e;font-size:19px;letter-spacing:3px}',
    '#mz .panel{background:#fff;border-radius:24px;padding:22px;border:3px solid var(--uc,#8fd9d2);box-shadow:0 14px 36px rgba(10,63,74,.13);margin-top:16px}',
    '#mz .story{background:linear-gradient(135deg,#f0fdfa,#fffbeb);border:2px dashed #f0ad2e;border-radius:16px;padding:14px 16px;line-height:1.95;font-weight:700}',
    '#mz .obj{line-height:1.9;font-weight:700;color:#0e5e66}',
    '#mz .bar{height:14px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin:12px 0}',
    '#mz .bar i{display:block;height:100%;background:linear-gradient(90deg,var(--uc),#f0ad2e);border-radius:999px;transition:width .4s}',
    '#mz .prompt{font-size:clamp(19px,3.4vw,25px);font-weight:800;line-height:1.85;color:#0a3f4a}',
    '#mz .group{color:#0d9488;font-weight:800}',
    '#mz .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:16px}',
    '#mz .opt{background:linear-gradient(180deg,#fff,#f0f9ff);border:3px solid #bae6fd;border-radius:18px;padding:16px;',
    'font-size:18px;font-weight:800;color:#143a52;min-height:74px}',
    '#mz .opt:hover{border-color:#0ea5e9;transform:translateY(-2px)}',
    '#mz .opt.good{background:#dcfce7;border-color:#22c55e}#mz .opt.bad{background:#fee2e2;border-color:#f87171}',
    '#mz .opt.reveal{outline:4px solid #f0ad2e}',
    '#mz .feed{margin-top:14px;border-radius:14px;padding:12px 16px;font-weight:800;line-height:1.85;display:none}',
    '#mz .feed.show{display:block}#mz .feed.ok{background:#dcfce7;color:#166534}#mz .feed.no{background:#fff7ed;color:#9a3412}',
    '#mz .lvlrow{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}',
    '#mz .lvl{background:#fff;color:#0e5e66;border:3px solid #8fd9d2}#mz .lvl.sel{background:#0e5e66;color:#fff}',
    '#mz input.name{font:inherit;font-weight:800;font-size:19px;padding:12px 16px;border:3px solid #8fd9d2;border-radius:14px;width:min(420px,90%)}',
    '#mz .confetti{font-size:30px;letter-spacing:8px;text-align:center}',
    '#mz .pearl{background:linear-gradient(135deg,#e0f2fe,#fef3c7);border-radius:16px;padding:14px 16px;line-height:1.9;font-weight:700}',
    '@media(max-width:640px){#mzBtn{bottom:76px;padding:10px 16px;font-size:15px}#mz .panel{padding:16px}}'
  ].join('');
  document.head.appendChild(css);
  var btn = document.createElement('button');
  btn.id = 'mzBtn'; btn.type = 'button'; btn.textContent = '🎯 مهامي ١٦';
  btn.title = 'مهام منهج العلوم الست عشرة';
  document.body.appendChild(btn);
  var root = null;
  function close() { if (root) { root.remove(); root = null; } }
  function open() {
    close();
    root = document.createElement('div'); root.id = 'mz'; root.setAttribute('dir', 'rtl');
    document.body.appendChild(root);
    renderBoard();
  }
  btn.onclick = open;
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'm' || e.key === 'M') && !root && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) open();
    if (e.key === 'Escape') close();
  });

  function header(title, sub) {
    return '<div class="wrap"><div class="top"><div><h1>' + title + '</h1><div class="sub">' + sub + '</div></div>' +
      '<button class="ghost" id="mzClose">✕ إغلاق والعودة للجزيرة</button></div><div id="mzBody"></div></div>';
  }
  function bindClose() { var b = root.querySelector('#mzClose'); if (b) b.onclick = close; }

  function renderBoard() {
    var data = load(), st = activeStudent(data);
    root.innerHTML = header('🎯 مهام جزيرة الاكتشاف',
      'منهج العلوم — الصف الثالث الابتدائي • ١٦ مهمة في ثلاث وحدات' +
      (st ? ' • أهلًا ' + esc(st.name) : ''));
    bindClose();
    var body = root.querySelector('#mzBody');
    if (!st || !isTriple(st.name)) {
      body.innerHTML = '<div class="panel" style="--uc:#38bdf8"><p class="prompt">اكتب اسمك الثلاثي لتبدأ المهام ويُحفظ تقدمك</p>' +
        '<p><input class="name" id="mzName" placeholder="مثال: محمد أحمد السالم" value="' + esc(data.name || '') + '"></p>' +
        '<div class="lvlrow"><button class="lvl sel" data-kind="boy">👦 ولد</button><button class="lvl" data-kind="girl">👧 بنت</button></div>' +
        '<button id="mzStart">ابدأ الرحلة ◀</button><p class="sub" id="mzMsg"></p></div>';
      var kind = 'boy';
      body.querySelectorAll('[data-kind]').forEach(function (b) {
        b.onclick = function () { kind = b.dataset.kind; body.querySelectorAll('[data-kind]').forEach(function (x) { x.classList.toggle('sel', x === b); }); };
      });
      body.querySelector('#mzStart').onclick = function () {
        var name = body.querySelector('#mzName').value.trim();
        if (!isTriple(name)) { body.querySelector('#mzMsg').textContent = 'اكتب الاسم الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.'; return; }
        ensureStudent(load(), name, kind); renderBoard();
      };
      return;
    }
    save(data);
    var doneCount = MISSIONS.filter(function (m) { return completed(st, m.id); }).length;
    var html = '<div class="panel" style="--uc:#f0ad2e"><div class="confetti">✦ ❀ ✦</div>' +
      '<p class="prompt" style="text-align:center">أتممت ' + doneCount + ' من ١٦ مهمة</p>' +
      '<div class="bar" style="--uc:#0ea5e9"><i style="width:' + Math.round(doneCount / 16 * 100) + '%"></i></div></div>';
    ['U4', 'U5', 'U6'].forEach(function (u) {
      html += '<section class="unit"><h2 style="color:' + UNIT[u].c1 + '">' + UNIT[u].name + '</h2><div class="grid">';
      MISSIONS.filter(function (m) { return m.id.indexOf(u) === 0; }).forEach(function (m) {
        var rec = (st.missions || {})[m.id] || {};
        var unlocked = isUnlocked(data, st, m.id);
        var state = completed(st, m.id) ? '✅ مكتملة' : rec.attempts ? '⏳ بدأت' : unlocked ? '▶ جاهزة' : '🔒 مقفلة';
        html += '<button class="card' + (unlocked ? '' : ' locked') + '" data-mid="' + m.id + '" style="--uc:' + UNIT[u].c1 + ';--ub:' + UNIT[u].bg + '">' +
          '<span class="badge">' + state + '</span><div class="ic">' + m.icon + '</div><h3>' + esc(m.title) + '</h3>' +
          '<div class="meta">' + esc(m.lesson) + '<br>📍 ' + esc(m.zone) + '<br>🎮 ' + esc(m.mechanic) + ' • ⏱ ' + m.minutesNum + ' دقائق • صعوبة ' + m.difficultyNum + '/٥</div>' +
          '<div class="stars">' + '★'.repeat(rec.stars || 0) + '☆'.repeat(3 - (rec.stars || 0)) + '</div></button>';
      });
      html += '</div></section>';
    });
    body.innerHTML = html;
    body.querySelectorAll('[data-mid]').forEach(function (card) {
      card.onclick = function () {
        var m = BY_ID[card.dataset.mid], d = load(), s = activeStudent(d);
        if (!isUnlocked(d, s, m.id)) {
          var need = (UNLOCK[m.id] || []).filter(function (p) { return !completed(s, p); })
            .map(function (p) { return BY_ID[p].title; }).join('، ');
          alert('هذه المهمة مقفلة بعد. أتم أولًا: ' + need);
          return;
        }
        renderIntro(m);
      };
    });
  }

  function renderIntro(m) {
    var data = load(), st = activeStudent(data), u = unitOf(m.id);
    root.innerHTML = header(m.icon + ' ' + esc(m.title), esc(m.lesson) + ' • 📍 ' + esc(m.zone));
    bindClose();
    var diff = [0, 1, 2].indexOf(st.diff) >= 0 ? st.diff : 0;
    var body = root.querySelector('#mzBody');
    body.innerHTML = '<div class="panel" style="--uc:' + u.c1 + '">' +
      '<div class="story">📖 ' + esc(m.story) + '</div>' +
      '<p class="obj">🎯 الهدف: ' + esc(m.objective) + '</p>' +
      '<p class="sub">المفردات: ' + esc(m.vocab) + '<br>الآلية: ' + esc(m.mechanic) + ' • الزمن المتوقع: ' + m.minutesNum + ' دقائق • المستوى المعرفي: ' + esc(m.cognitive) + '</p>' +
      '<h3>مراحل اللعب</h3><ol>' + m.stages.map(function (s) {
        return '<li><b>' + esc(s.name) + '</b> — ' + esc(s.action) + ' <span class="sub">(' + esc(s.control) + ')</span></li>';
      }).join('') + '</ol>' +
      '<h3>اختر مستوى الصعوبة</h3><div class="lvlrow">' +
      m.levels.map(function (l, i) { return '<button class="lvl' + (i === diff ? ' sel' : '') + '" data-diff="' + i + '">' + esc(l.name) + '</button>'; }).join('') +
      '</div><p class="sub" id="mzDiffDesc">' + esc(m.levels[diff] ? m.levels[diff].desc : '') + '</p>' +
      '<div class="lvlrow"><button id="mzPlay">▶ ابدأ المهمة</button>' +
      '<button class="ghost" id="mzGate">📍 انتقل إلى بوابة المهمة في الجزيرة</button>' +
      '<button class="ghost" id="mzBack">رجوع للمهام</button></div></div>';
    body.querySelectorAll('[data-diff]').forEach(function (b) {
      b.onclick = function () {
        diff = +b.dataset.diff;
        body.querySelectorAll('[data-diff]').forEach(function (x) { x.classList.toggle('sel', x === b); });
        body.querySelector('#mzDiffDesc').textContent = m.levels[diff].desc;
      };
    });
    body.querySelector('#mzBack').onclick = renderBoard;
    body.querySelector('#mzPlay').onclick = function () { playMission(m, diff); };
    body.querySelector('#mzGate').onclick = function () {
      close();
      if (window.ALOLOOM_GATES) window.ALOLOOM_GATES.teleport(m.id);
    };
  }

  function optionsFor(m, item, count) {
    var pool = [];
    if (item.options && item.options.length) pool = item.options.slice();
    else {
      var same = m.items.filter(function (x) { return x.group === item.group; }).map(function (x) { return x.answer; });
      var all = m.items.map(function (x) { return x.answer; });
      pool = same.concat(all);
    }
    var uniq = [];
    pool.forEach(function (a) { if (a !== item.answer && uniq.indexOf(a) < 0) uniq.push(a); });
    return shuffle([item.answer].concat(shuffle(uniq).slice(0, Math.max(1, count - 1))));
  }

  function playMission(m, diff) {
    var data = load(), st = activeStudent(data), u = unitOf(m.id);
    var items = m.items.filter(function (it) { return it.level <= diff + 1; });
    if (items.length < 4) items = m.items.slice();
    var optCount = [2, 3, 4][diff];
    var idx = 0, firstTry = 0, mistakes = 0, assisted = 0, started = Date.now();
    st.missions = st.missions || {};
    var rec = st.missions[m.id] = Object.assign(emptyMission(), st.missions[m.id] || {});
    rec.attempts += 1; rec.startedAt = rec.startedAt || started; rec.lastPlayedAt = started;
    st.diff = diff; save(data);

    function renderItem() {
      if (idx >= items.length) return renderQuiz();
      var item = items[idx], wrong = 0, counted = false;
      root.innerHTML = header(m.icon + ' ' + esc(m.title), 'العنصر ' + (idx + 1) + ' من ' + items.length + ' • ' + esc(m.mechanic));
      bindClose();
      var body = root.querySelector('#mzBody');
      var opts = optionsFor(m, item, optCount);
      body.innerHTML = '<div class="panel" style="--uc:' + u.c1 + '">' +
        '<div class="bar" style="--uc:' + u.c1 + '"><i style="width:' + Math.round(idx / items.length * 100) + '%"></i></div>' +
        (item.group ? '<div class="group">' + esc(item.group) + '</div>' : '') +
        '<p class="prompt">' + esc(item.prompt) + '</p><div class="opts">' +
        opts.map(function (o) { return '<button class="opt" data-opt="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') +
        '</div><div class="feed" id="mzFeed"></div></div>';
      var feed = body.querySelector('#mzFeed');
      body.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          if (b.disabled) return;
          if (b.dataset.opt === item.answer) {
            b.classList.add('good');
            if (!counted && wrong === 0) firstTry += 1;
            if (wrong >= 3) assisted += 1;
            var praise = m.praise.length ? m.praise[Math.floor(Math.random() * m.praise.length)] : 'أحسنت!';
            feed.className = 'feed show ok'; feed.textContent = '🌟 ' + praise;
            body.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
            setTimeout(function () { idx += 1; renderItem(); }, 850);
          } else {
            wrong += 1; mistakes += 1; b.classList.add('bad'); b.disabled = true;
            var hint = m.hints[Math.min(2, wrong - 1)] || 'فكّر مرة أخرى بهدوء.';
            feed.className = 'feed show no';
            feed.textContent = '💡 تلميح ' + Math.min(3, wrong) + ': ' + hint;
            if (wrong === 2) { /* تلميح بصري: يبقى خياران */
              var alive = Array.prototype.filter.call(body.querySelectorAll('.opt'), function (x) { return !x.disabled; });
              alive.filter(function (x) { return x.dataset.opt !== item.answer; }).slice(1)
                .forEach(function (x) { x.disabled = true; x.style.opacity = '.35'; });
            }
            if (wrong >= 3) {
              body.querySelectorAll('.opt').forEach(function (x) {
                if (x.dataset.opt === item.answer) { x.disabled = false; x.classList.add('reveal'); }
              });
              feed.textContent += ' — الإجابة الصحيحة مضاءة، اخترها بنفسك لتكمل.';
            }
          }
        };
      });
    }

    function renderQuiz() {
      var qi = 0, correct = 0;
      function renderQ() {
        if (qi >= m.quiz.length) return finish(correct);
        var q = m.quiz[qi], answered = false;
        root.innerHTML = header('📝 اختبار ' + esc(m.title), 'السؤال ' + (qi + 1) + ' من ' + m.quiz.length);
        bindClose();
        var body = root.querySelector('#mzBody');
        var opts = shuffle(q.options);
        body.innerHTML = '<div class="panel" style="--uc:' + u.c1 + '">' +
          '<div class="bar" style="--uc:' + u.c1 + '"><i style="width:' + Math.round(qi / m.quiz.length * 100) + '%"></i></div>' +
          '<p class="prompt">' + esc(q.q) + '</p><div class="opts">' +
          opts.map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + esc(o.text) + '</button>'; }).join('') +
          '</div><div class="feed" id="mzFeed"></div><div class="lvlrow" id="mzNextRow"></div></div>';
        var feed = body.querySelector('#mzFeed');
        body.querySelectorAll('.opt').forEach(function (b) {
          b.onclick = function () {
            if (answered) return; answered = true;
            var o = opts[+b.dataset.i];
            if (o.correct) { correct += 1; b.classList.add('good'); } else b.classList.add('bad');
            body.querySelectorAll('.opt').forEach(function (x) {
              x.disabled = true;
              if (opts[+x.dataset.i].correct) x.classList.add('good');
            });
            feed.className = 'feed show ' + (o.correct ? 'ok' : 'no');
            feed.textContent = (o.correct ? '✅ ' : '💡 ') + o.why;
            var nb = document.createElement('button');
            nb.textContent = qi + 1 < m.quiz.length ? 'السؤال التالي ◀' : 'النتيجة والشهادة 🎓';
            nb.onclick = function () { qi += 1; renderQ(); };
            body.querySelector('#mzNextRow').appendChild(nb);
          };
        });
      }
      renderQ();
    }

    function finish(quizCorrect) {
      var d = load(), s = activeStudent(d);
      var r = s.missions[m.id] = Object.assign(emptyMission(), s.missions[m.id] || {});
      var accuracy = items.length ? firstTry / items.length : 0;
      var twoStarAcc = /65/.test(m.starsText) ? 0.65 : 0.60;
      var stars = 0;
      if (quizCorrect >= 2) stars = 1;
      if (quizCorrect >= 4 && accuracy >= twoStarAcc) stars = 2;
      if (quizCorrect >= 5 && accuracy >= 0.80) stars = 3;
      if (stars === 0) stars = 1; /* إكمال المراحل والاختبار يمنح نجمة التشجيع الأولى */
      r.completions += 1; r.stars = Math.max(r.stars || 0, stars);
      r.mistakes += mistakes;
      r.bestMistakes = r.bestMistakes == null ? mistakes : Math.min(r.bestMistakes, mistakes);
      r.quizCorrect += quizCorrect; r.quizTotal += m.quiz.length;
      if (quizCorrect >= (r.bestQuizCorrect || 0)) { r.bestQuizCorrect = quizCorrect; r.bestQuizTotal = m.quiz.length; }
      r.seconds += Math.round((Date.now() - started) / 1000);
      r.completedAt = Date.now(); r.lastPlayedAt = Date.now();
      r.accuracy = Math.round(accuracy * 100); r.assisted = assisted;
      s.stars = s.stars || {}; s.stars[m.id] = Math.max(s.stars[m.id] || 0, stars);
      var pearlIdx = 100 + MISSIONS.indexOf(m);
      s.pearls = Array.isArray(s.pearls) ? s.pearls : [];
      if (s.pearls.indexOf(pearlIdx) < 0) s.pearls.push(pearlIdx);
      save(d);
      var setup = d.setup || {};
      var certQ = new URLSearchParams({
        school: setup.school || '', icon: m.icon, student: s.name || '', stage: m.title,
        curriculum: setup.curriculum || 'رحلة العلوم — جزيرة الاكتشاف', grade: setup.grade || 'الصف الثالث الابتدائي',
        stars: String(stars), teacherTitle: setup.teacherTitle || 'الأستاذ', teacher: setup.teacher || '',
        principal: setup.principal || '', kind: s.kind === 'girl' ? 'girl' : 'boy', ts: String(Date.now())
      });
      root.innerHTML = header('🎉 أتممت ' + esc(m.title), esc(m.lesson));
      bindClose();
      root.querySelector('#mzBody').innerHTML = '<div class="panel" style="--uc:' + u.c1 + ';text-align:center">' +
        '<div class="confetti">🎊 ✦ ❀ ✦ 🎊</div>' +
        '<div class="stars" style="font-size:52px">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
        '<p class="prompt">الاختبار: ' + quizCorrect + ' من ' + m.quiz.length + ' • دقة المحاولة الأولى: ' + Math.round(accuracy * 100) + '٪</p>' +
        '<div class="pearl">🦪 لؤلؤة علوم: ' + esc(m.pearl) + '</div>' +
        '<div class="lvlrow" style="justify-content:center;margin-top:18px">' +
        '<a href="certificate.html?' + certQ.toString() + '" target="_blank" rel="noopener"><button>🎓 شهادة خريطة المستكشف</button></a>' +
        '<button class="ghost" id="mzBoard">🎯 كل المهام</button>' +
        '<button class="ghost" id="mzAgain">↻ إعادة المهمة</button></div></div>';
      root.querySelector('#mzBoard').onclick = renderBoard;
      root.querySelector('#mzAgain').onclick = function () { renderIntro(m); };
    }
    renderItem();
  }

  /* ترحيل صامت عند فتح الصفحة */
  var d0 = load(), s0 = activeStudent(d0);
  if (s0) save(d0);
  function openMission(id) {
    var m = BY_ID[id]; if (!m) return false;
    var data = load(), st = activeStudent(data);
    if (!st || !isTriple(st.name)) { open(); return false; }
    if (!isUnlocked(data, st, id)) {
      var need = (UNLOCK[id] || []).filter(function (x) { return !completed(st, x); })
        .map(function (x) { return BY_ID[x].title; }).join('، ');
      alert('هذه المهمة مقفلة بعد. أتم أولًا: ' + need);
      return false;
    }
    close();
    root = document.createElement('div'); root.id = 'mz'; root.setAttribute('dir', 'rtl');
    document.body.appendChild(root);
    renderIntro(m);
    return true;
  }
  window.ALOLOOM_MISSIONS_ENGINE = { missions: MISSIONS, unlock: UNLOCK, isUnlocked: isUnlocked, open: open, openMission: openMission };
})();
