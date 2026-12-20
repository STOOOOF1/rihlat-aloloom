/* ui.js — أدوات الواجهة المشتركة: إنشاء العناصر، الخلط، اختيار العناصر حسب المستوى، سلّم التلميحات الثلاثي، وتتبع المحاولة */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var AR = '٠١٢٣٤٥٦٧٨٩';

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) { if (c == null) return; n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function num(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // نختار العناصر الأسهل أولًا (lv) ثم نأخذ العدد المطلوب للمستوى، ونحافظ على ترتيبها الأصلي داخل كل مستوى
  function pick(items, n) {
    var sorted = items.map(function (x, i) { return { x: x, i: i }; })
      .sort(function (a, b) { return ((a.x.lv || 1) - (b.x.lv || 1)) || (a.i - b.i); });
    return sorted.slice(0, Math.min(n == null ? items.length : n, items.length)).map(function (o) { return o.x; });
  }
  // نقصّ البدائل إلى العدد المطلوب مع إبقاء الصحيح، ثم نخلط
  function options(item, choices) {
    var all = item.options.map(function (t, i) { return { text: t, correct: i === item.answer, orig: i }; });
    var right = all.filter(function (o) { return o.correct; });
    var wrong = all.filter(function (o) { return !o.correct; });
    var k = Math.max(2, Math.min(choices || all.length, all.length));
    return shuffle(right.concat(wrong.slice(0, k - 1)));
  }

  /* ---------- تتبع المحاولة: الدقة من المحاولة الأولى والمؤشرات ---------- */
  function Run(mission, levelKey) {
    this.mission = mission; this.level = levelKey;
    this.items = {}; this.errors = 0; this.hints = 0; this.bonus = 0;
    this.start = Date.now();
  }
  Run.prototype.result = function (id, ind, firstTry) {
    if (this.items[id]) return; // تُحسب المحاولة الأولى فقط
    this.items[id] = { ind: ind || 'i1', ok: !!firstTry };
  };
  Run.prototype.accuracy = function () {
    var k = Object.keys(this.items); if (!k.length) return 100;
    var ok = k.filter(function (x) { return this.items[x].ok; }, this).length;
    return Math.round(ok * 100 / k.length);
  };
  Run.prototype.indicators = function () {
    var out = {};
    Object.keys(this.items).forEach(function (k) {
      var r = this.items[k]; var a = out[r.ind] || { c: 0, t: 0 };
      a.t++; if (r.ok) a.c++; out[r.ind] = a;
    }, this);
    return out;
  };
  Run.prototype.seconds = function () { return Math.round((Date.now() - this.start) / 1000); };

  /* ---------- سؤال اختيار من متعدد بسلّم تلميحات ثلاثي ----------
     ١) توجيهي: نص التلميح.  ٢) بصري: يُخفى بديلان خاطئان (يبقى خياران) ويتوهّج الصحيح خفيفًا.
     ٣) كشف القاعدة: تظهر القاعدة ويُضاء الصحيح، ويختار الطالب بنفسه. */
  function ask(host, item, cfg) {
    cfg = cfg || {};
    var run = cfg.run;
    var opts = cfg.optionList || options(item, cfg.choices);
    var hintLevel = 0, wrongCount = 0, solved = false;
    var box = el('div', { class: 'ask' });
    if (cfg.scene) box.appendChild(cfg.scene);
    box.appendChild(el('p', { class: 'ask-prompt', text: item.prompt }));
    var grid = el('div', { class: 'opts opts-' + opts.length });
    var hintBox = el('div', { class: 'hint-box', 'aria-live': 'polite' });
    var btns = opts.map(function (o) {
      var b = el('button', { class: 'opt', type: 'button', text: o.text });
      b._o = o;
      b.addEventListener('click', function () { choose(b); });
      grid.appendChild(b);
      return b;
    });
    var hintBtn = el('button', { class: 'btn ghost hint-btn', type: 'button', text: 'تلميح 💡' });
    hintBtn.addEventListener('click', function () { DI.sfx.click(); showHint(hintLevel + 1); });
    box.appendChild(grid);
    box.appendChild(el('div', { class: 'ask-tools' }, [hintBtn]));
    box.appendChild(hintBox);
    host.appendChild(box);

    function showHint(lv) {
      if (solved) return;
      lv = Math.min(3, lv);
      if (lv <= hintLevel) return;
      hintLevel = lv;
      if (run) run.hints++;
      var fb = (cfg.mission && cfg.mission.feedback && cfg.mission.feedback.hints) || [];
      hintBox.innerHTML = '';
      if (lv >= 1) hintBox.appendChild(el('p', { class: 'hint h1', text: '💡 ' + (item.hint || fb[0] || 'فكّر في المعلومة التي تعلمتها في الدرس.') }));
      if (lv >= 2) {
        var hidden = 0;
        btns.forEach(function (b) {
          if (!b._o.correct && btns.length - hidden > 2 && !b.disabled) { b.classList.add('gone'); b.disabled = true; hidden++; }
        });
        btns.forEach(function (b) { if (b._o.correct) b.classList.add('glow-soft'); });
        hintBox.appendChild(el('p', { class: 'hint h2', text: '🔎 بقي خياران فقط؛ أحدهما يتوهّج قليلًا.' }));
        if (cfg.onHint2) cfg.onHint2();
      }
      if (lv >= 3) {
        btns.forEach(function (b) { if (b._o.correct) b.classList.add('glow'); });
        hintBox.appendChild(el('p', { class: 'hint h3' }, [el('strong', { text: 'القاعدة: ' }), document.createTextNode(item.rule || '')]));
        hintBox.appendChild(el('p', { class: 'hint h3s', text: 'اقرأ القاعدة، ثم اختر الإجابة بنفسك.' }));
      }
      hintBtn.disabled = lv >= 3;
    }
    function choose(b) {
      if (solved || b.disabled) return;
      if (b._o.correct) {
        solved = true;
        b.classList.add('right');
        btns.forEach(function (x) { x.disabled = true; });
        hintBtn.disabled = true;
        if (run) run.result(cfg.key || item.id, item.ind || cfg.ind, wrongCount === 0 && hintLevel === 0);
        DI.sfx.success();
        var praise = (cfg.mission && cfg.mission.feedback && cfg.mission.feedback.correct) || ['أحسنت!'];
        hintBox.innerHTML = '';
        hintBox.appendChild(el('p', { class: 'praise', text: '✔ ' + praise[Math.floor(Math.random() * praise.length)] }));
        if (item.rule) hintBox.appendChild(el('p', { class: 'rule-note', text: item.rule }));
        var next = el('button', { class: 'btn primary next-btn', type: 'button', text: cfg.nextText || 'التالي ←' });
        next.addEventListener('click', function () { DI.sfx.click(); if (cfg.onDone) cfg.onDone(wrongCount === 0 && hintLevel === 0); });
        hintBox.appendChild(next);
        next.focus();
      } else {
        wrongCount++;
        if (run) { run.errors++; run.result(cfg.key || item.id, item.ind || cfg.ind, false); }
        b.classList.add('wrong'); b.disabled = true;
        DI.sfx.soft();
        showHint(Math.min(3, wrongCount));
      }
    }
    return {
      el: box,
      hint: function () { showHint(hintLevel + 1); },
      auto: function () { btns.forEach(function (b) { if (b._o.correct) choose(b); }); var n = box.querySelector('.next-btn'); if (n) n.click(); }
    };
  }

  /* ---------- مؤقت لطيف: مكافأة ضوء فقط، لا خسارة ---------- */
  function gentleTimer(host, seconds, run, onExpire) {
    if (!seconds) return { stop: function () { return false; } };
    var left = seconds, bar = el('div', { class: 'gtimer' }, [el('span')]), fill = bar.firstChild, stopped = false;
    host.appendChild(bar);
    var t = setInterval(function () {
      left--; fill.style.width = Math.max(0, left * 100 / seconds) + '%';
      if (left <= 0) { clearInterval(t); bar.classList.add('over'); if (onExpire) onExpire(); }
    }, 1000);
    return { stop: function () { if (stopped) return false; stopped = true; clearInterval(t); var inTime = left > 0; if (inTime && run) run.bonus++; return inTime; } };
  }

  /* ---------- لوحة المهمة (طبقة فوق المشهد) ---------- */
  var panel, panelBody, panelHead;
  function openPanel(title, sub) {
    panel = document.getElementById('panel');
    panelHead = panel.querySelector('.panel-head');
    panelBody = panel.querySelector('.panel-body');
    panelHead.querySelector('.panel-title').textContent = title || '';
    panelHead.querySelector('.panel-sub').textContent = sub || '';
    panelBody.innerHTML = '';
    panel.hidden = false;
    document.body.classList.add('panel-open');
    panelBody.scrollTop = 0;
    return panelBody;
  }
  function closePanel() {
    if (!panel) panel = document.getElementById('panel');
    panel.hidden = true;
    document.body.classList.remove('panel-open');
  }
  function progress(i, n, label) {
    var w = el('div', { class: 'prog' }, [
      el('span', { class: 'prog-label', text: (label || 'المرحلة') + ' ' + num(i) + ' من ' + num(n) }),
      el('span', { class: 'prog-bar' }, [el('i', { style: { width: Math.round(i * 100 / n) + '%' } })])
    ]);
    return w;
  }
  var toastT;
  function toast(msg, ms) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false; t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('show'); t.hidden = true; }, ms || 2200);
  }
  function hud(msg) {
    var h = document.getElementById('task-hud');
    if (!msg) { h.hidden = true; h.innerHTML = ''; return h; }
    h.hidden = false; h.innerHTML = '';
    if (typeof msg === 'string') h.textContent = msg; else h.appendChild(msg);
    return h;
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'application/json' });
    var a = el('a', { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // بطاقة «القاعدة» القصيرة بعد الخطأ في الآليات غير الاختيارية
  function hintLadder(host, item, run, key, mission, opts) {
    opts = opts || {};
    var lv = 0, wrong = 0;
    var box = el('div', { class: 'hint-box', 'aria-live': 'polite' });
    var btn = el('button', { class: 'btn ghost hint-btn', type: 'button', text: 'تلميح 💡' });
    host.appendChild(el('div', { class: 'ask-tools' }, [btn]));
    host.appendChild(box);
    function show(n) {
      n = Math.min(3, n); if (n <= lv) return; lv = n; if (run) run.hints++;
      box.innerHTML = '';
      box.appendChild(el('p', { class: 'hint h1', text: '💡 ' + (item.hint || 'راجع ما تعلمته في الدرس.') }));
      if (n >= 2) { box.appendChild(el('p', { class: 'hint h2', text: '🔎 ' + (opts.visual || 'انظر إلى الأجزاء المضيئة؛ قلّلنا الاختيارات.') })); if (opts.onVisual) opts.onVisual(); }
      if (n >= 3) { box.appendChild(el('p', { class: 'hint h3' }, [el('strong', { text: 'القاعدة: ' }), document.createTextNode(item.rule || '')])); box.appendChild(el('p', { class: 'hint h3s', text: 'اقرأ القاعدة ثم أعد المحاولة بنفسك.' })); if (opts.onReveal) opts.onReveal(); btn.disabled = true; }
    }
    btn.addEventListener('click', function () { DI.sfx.click(); show(lv + 1); });
    return {
      wrong: function () { wrong++; if (run) { run.errors++; run.result(key, item.ind || opts.ind, false); } DI.sfx.soft(); show(wrong); },
      right: function () { if (run) run.result(key, item.ind || opts.ind, wrong === 0 && lv === 0); btn.disabled = true; },
      level: function () { return lv; },
      clean: function () { return wrong === 0 && lv === 0; },
      box: box, btn: btn
    };
  }

  // تأكيد بالضغط مرتين (بديل confirm الذي تحجبه بعض البيئات): الضغطة الأولى تغيّر نص الزر ٣ ثوانٍ
  function confirmTwice(btn, askText, fn) {
    if (btn._armed) { clearTimeout(btn._armT); btn._armed = false; btn.textContent = btn._orig; fn(); return; }
    btn._orig = btn.textContent; btn._armed = true; btn.textContent = askText;
    toast(askText);
    btn._armT = setTimeout(function () { btn._armed = false; btn.textContent = btn._orig; }, 3000);
  }
  function praise(m) {
    var p = (m && m.feedback && m.feedback.correct) || ['أحسنت!'];
    return p[Math.floor(Math.random() * p.length)];
  }

  DI.ui = { confirmTwice: confirmTwice, praise: praise, el: el, num: num, shuffle: shuffle, pick: pick, options: options, Run: Run, ask: ask, gentleTimer: gentleTimer, openPanel: openPanel, closePanel: closePanel, progress: progress, toast: toast, hud: hud, download: download, hintLadder: hintLadder };
  DI.mechanics = DI.mechanics || {};
})();
