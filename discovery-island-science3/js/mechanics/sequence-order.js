/* sequence-order.js — ترتيب خطوات: يلمس الطالب البطاقات بالترتيب لتملأ الخانات المرقمة، ثم يتحقق.
   الدورة الدائرية تُقبل من أي نقطة بداية ما دام الترتيب صحيحًا. بعد الترتيب تأتي التوقعات. */
(function () {
  'use strict';
  var DI = window.DI;
  var LV = { beginner: 1, intermediate: 2, advanced: 3 };

  DI.mechanics['sequence-order'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var lvl = LV[ctx.levelKey] || 1;
      var seqs = P.sequences.filter(function (s) { return !s.minLevel || (cfg.extraSequence && lvl >= s.minLevel); });
      var preds = ui.pick(P.predictions || [], cfg.predictions || 0);
      var stages = seqs.map(function (s) { return { kind: 'seq', s: s }; }).concat(preds.map(function (p) { return { kind: 'pred', p: p }; }));
      var i = 0;
      DI.world.setPaused(true);
      show();

      function show() {
        if (i >= stages.length) return ctx.done();
        var st = stages[i];
        if (st.kind === 'pred') return predict(st.p);
        sequence(st.s);
      }
      function predict(p) {
        var body = ui.openPanel(m.title, 'أتوقع');
        body.appendChild(ui.progress(i + 1, stages.length, 'المرحلة'));
        var a = ui.ask(body, p, { run: ctx.run, mission: m, choices: 4, scene: p.scene ? DI.scenes.draw(p.scene, p) : null, key: 'p-' + p.id, onDone: function () { i++; show(); } });
        ctx.setAuto(a.auto);
      }
      function sequence(s) {
        // نختار الخطوات حسب المستوى ونحافظ على ترتيبها الصحيح
        var chosen = s.minLevel ? s.steps.slice() : ui.pick(s.steps, cfg.steps);
        var correct = s.steps.filter(function (x) { return chosen.indexOf(x) >= 0; });
        var body = ui.openPanel(m.title, s.title);
        body.appendChild(ui.progress(i + 1, stages.length, 'المرحلة'));
        if (i === 0 && P.intro) body.appendChild(el('p', { class: 'intro', text: P.intro }));
        body.appendChild(el('p', { class: 'ask-prompt', text: 'المس البطاقات بالترتيب الصحيح لتملأ الخانات' + (s.circular ? ' (هذه دورة تتكرر).' : '.') }));
        var slotsEl = el('ol', { class: 'seq-slots' + (s.circular ? ' circular' : '') });
        var tray = el('div', { class: 'seq-tray' });
        var placed = correct.map(function () { return null; });
        var locked = correct.map(function () { return false; });
        var slotEls = correct.map(function (_, k) {
          var li = el('li', { class: 'seq-slot', 'data-n': ui.num(k + 1) });
          li.addEventListener('click', function () { if (placed[k] != null && !locked[k]) { placed[k] = null; render(); DI.sfx.click(); } });
          slotsEl.appendChild(li); return li;
        });
        var cards = ui.shuffle(correct.map(function (x, k) { return { text: x.text, k: k }; }));
        cards.forEach(function (c) {
          c.el = el('button', { class: 'seq-card', type: 'button', text: c.text });
          c.el.addEventListener('click', function () { place(c); });
          tray.appendChild(c.el);
        });
        body.appendChild(slotsEl); body.appendChild(tray);
        var check = el('button', { class: 'btn primary', type: 'button', text: 'تحقّق من الترتيب ✔' });
        body.appendChild(el('div', { class: 'ask-tools' }, [check]));
        var item = { id: s.id, hint: s.hint, rule: s.rule, ind: s.ind };
        var lad = ui.hintLadder(body, item, ctx.run, 's-' + s.id, m, {
          visual: 'الخانات الصحيحة تثبت وتتوهج، والبطاقة التالية تضيء.',
          onVisual: function () { lockCorrect(); glowNext(); },
          onReveal: function () { lockCorrect(); autoPlaceNext(); }
        });
        var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
        render();
        check.addEventListener('click', verify);
        ctx.setAuto(function () {
          placed = correct.map(function (_, k) { return k; }); render(); verify();
          var n = body.querySelector('.next-btn'); if (n) n.click();
        });

        function place(c) {
          if (placed.indexOf(c.k) >= 0) return;
          var e = placed.indexOf(null); if (e < 0) return;
          placed[e] = c.k; DI.sfx.click(); render();
        }
        function render() {
          slotEls.forEach(function (li, k) {
            li.innerHTML = '';
            li.classList.toggle('filled', placed[k] != null);
            li.classList.toggle('locked', locked[k]);
            if (placed[k] != null) li.appendChild(el('span', { text: correct[placed[k]].text }));
          });
          cards.forEach(function (c) { c.el.disabled = placed.indexOf(c.k) >= 0; c.el.classList.toggle('used', placed.indexOf(c.k) >= 0); });
          check.disabled = placed.indexOf(null) >= 0;
        }
        function offset() {
          // للدورة: نقبل أي دوران يبدأ بأي بطاقة ما دام التتابع صحيحًا
          if (!s.circular || placed[0] == null) return 0;
          return placed[0];
        }
        function isRight(k) {
          var off = offset();
          return placed[k] === (k + off) % correct.length;
        }
        function lockCorrect() {
          // في الدورة نعتمد البداية الصحيحة (الخطوة الأولى) عند التلميح البصري
          if (s.circular && placed[0] !== 0) { placed = placed.map(function () { return null; }); }
          placed.forEach(function (p, k) { if (p === k) locked[k] = true; else if (!locked[k]) placed[k] = null; });
          render();
        }
        function glowNext() {
          var e = placed.indexOf(null);
          cards.forEach(function (c) { c.el.classList.toggle('glow', e >= 0 && c.k === e); });
        }
        function autoPlaceNext() {
          var e = placed.indexOf(null); if (e < 0) return;
          placed[e] = e; locked[e] = true; render(); glowNext();
        }
        function verify() {
          if (placed.indexOf(null) >= 0) return;
          var ok = placed.every(function (_, k) { return isRight(k); });
          slotEls.forEach(function (li, k) { li.classList.toggle('right', isRight(k)); li.classList.toggle('wrong', !isRight(k)); });
          if (ok) {
            timer.stop(); lad.right(); DI.sfx.success();
            check.disabled = true;
            cards.forEach(function (c) { c.el.disabled = true; });
            lad.box.innerHTML = '';
            lad.box.appendChild(el('p', { class: 'praise', text: '✔ ' + ui.praise(m) }));
            lad.box.appendChild(el('p', { class: 'rule-note', text: s.rule }));
            var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: 'التالي ←' });
            nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
            lad.box.appendChild(nb);
          } else {
            lad.wrong();
            if (lad.level() < 2) setTimeout(function () { placed = placed.map(function (p, k) { return locked[k] || isRight(k) ? p : null; }); slotEls.forEach(function (li) { li.classList.remove('wrong', 'right'); }); render(); }, 900);
          }
        }
      }
    }
  };
})();
