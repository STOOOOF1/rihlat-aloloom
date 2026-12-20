/* collect-classify.js — جمع وتصنيف: يمشي الطالب على الشاطئ ويجمع الكنوز المضيئة، ثم يضع كل كنز في صندوق
   حالته (المس البطاقة ثم الصندوق)، ثم بطاقات الخصائص، ثم مرحلة الكتابة العلمية في المستوى المتقدم. */
(function () {
  'use strict';
  var DI = window.DI;

  // أداة تصنيف عامة: بطاقات ← صناديق، بسلّم تلميحات لكل بطاقة
  function classify(body, opts) {
    var ui = DI.ui, el = ui.el;
    var cats = opts.categories, items = ui.shuffle(opts.items), ctx = opts.ctx;
    var selected = null, left = items.length;
    body.appendChild(el('p', { class: 'ask-prompt', text: opts.prompt }));
    var tray = el('div', { class: 'cls-tray' });
    var bins = el('div', { class: 'cls-bins bins-' + cats.length });
    var binEls = {};
    cats.forEach(function (c) {
      var b = el('button', { class: 'cls-bin', type: 'button' }, [el('strong', { text: c.label }), c.desc ? el('small', { text: c.desc }) : null, el('div', { class: 'cls-in' })]);
      b.addEventListener('click', function () { drop(c.id); });
      binEls[c.id] = b; bins.appendChild(b);
    });
    var hintArea = el('div', { class: 'cls-hint' });
    items.forEach(function (it) {
      it._el = el('button', { class: 'cls-card', type: 'button', text: it.label });
      it._el.addEventListener('click', function () { select(it); });
      tray.appendChild(it._el);
    });
    body.appendChild(tray); body.appendChild(bins); body.appendChild(hintArea);
    var ladders = {};
    function ladder(it) {
      if (!ladders[it.id]) {
        hintArea.innerHTML = '';
        ladders[it.id] = ui.hintLadder(hintArea, it, ctx.run, (opts.prefix || 'c-') + it.id, ctx.mission, {
          ind: it.ind || opts.ind,
          visual: 'أطفأنا صندوقًا خاطئًا؛ اختر من الصناديق المضيئة.',
          onVisual: function () { dimWrong(it); },
          onReveal: function () { binEls[it.cat || it.dest].classList.add('glow'); }
        });
      }
      return ladders[it.id];
    }
    function dimWrong(it) {
      var wrong = cats.filter(function (c) { return c.id !== (it.cat || it.dest); });
      // يبقى صندوقان مضيئان فقط: الصحيح وواحد خاطئ
      wrong.slice(1).forEach(function (c) { binEls[c.id].classList.add('dim'); });
    }
    function resetBins() { Object.keys(binEls).forEach(function (k) { binEls[k].classList.remove('dim', 'glow', 'wrong'); }); }
    function select(it) {
      if (it._done) return;
      if (selected) selected._el.classList.remove('sel');
      selected = it; it._el.classList.add('sel'); DI.sfx.click();
      resetBins();
      hintArea.innerHTML = '';
      if (ladders[it.id]) { hintArea.appendChild(ladders[it.id].btn.parentNode); hintArea.appendChild(ladders[it.id].box); }
      else ladder(it);
    }
    function drop(cid) {
      if (!selected) { ui.toast('المس بطاقة أولًا، ثم صندوقها.'); return; }
      var it = selected, lad = ladder(it);
      if ((it.cat || it.dest) === cid) {
        lad.right(); DI.sfx.success();
        it._done = true; it._el.remove();
        binEls[cid].querySelector('.cls-in').appendChild(el('span', { class: 'cls-placed', text: it.label }));
        resetBins(); selected = null; left--;
        hintArea.innerHTML = '';
        hintArea.appendChild(el('p', { class: 'rule-note', text: '✔ ' + it.rule }));
        if (left === 0) {
          var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: opts.nextText || 'التالي ←' });
          nb.addEventListener('click', function () { DI.sfx.click(); opts.onDone(); });
          hintArea.appendChild(nb);
        }
      } else {
        binEls[cid].classList.add('wrong');
        setTimeout(function () { binEls[cid].classList.remove('wrong'); }, 600);
        lad.wrong();
      }
    }
    return {
      auto: function () {
        items.forEach(function (it) { if (!it._done) { select(it); drop(it.cat || it.dest); } });
        var n = hintArea.querySelector('.next-btn'); if (n) n.click();
      }
    };
  }
  DI.classify = classify;

  DI.mechanics['collect-classify'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var items = ui.pick(P.items, cfg.collect);
      var props = ui.pick(P.props || [], cfg.props || 0);
      var collected = [];
      ui.closePanel();
      DI.world.teleport(m.zone);
      DI.world.setFlight(false);
      DI.world.setPaused(false);
      var handle = DI.world.spawnCollectibles(items, got, m.zone);
      var counter = el('b');
      var box = el('div', { class: 'hud-task' }, [
        el('p', { class: 'hud-prompt', text: P.intro }),
        el('p', { class: 'hud-help', text: 'امشِ نحو الكنوز المضيئة لتجمعها، واتبع البوصلة إلى أقربها.' }),
        el('p', { class: 'hud-count' }, ['الكنوز: ', counter])
      ]);
      ui.hud(box);
      var timer = ui.gentleTimer(box, cfg.timer, ctx.run);
      upd();
      var iv = setInterval(upd, 700);
      ctx.onCleanup(function () { clearInterval(iv); });

      function upd() {
        counter.textContent = ui.num(collected.length) + ' من ' + ui.num(items.length);
        var n = handle.nearest();
        ctx.setAuto(function () { if (n) handle.collect(n.index); });
      }
      function got(k) {
        collected.push(items[k]); DI.sfx.water(); ui.toast('جمعتَ: ' + items[k].label);
        upd();
        if (collected.length >= items.length) {
          clearInterval(iv); timer.stop();
          DI.world.clearTask(); ui.hud(null);
          setTimeout(stageClassify, 500);
        }
      }
      function stageClassify() {
        DI.world.setPaused(true);
        var body = ui.openPanel(m.title, 'صنّف الكنوز حسب حالة المادة');
        var c = classify(body, { ctx: ctx, categories: P.categories, items: collected, prompt: 'المس الكنز ثم صندوق حالته.', prefix: 'c-', onDone: props.length ? stageProps : stageWriting });
        ctx.setAuto(c.auto);
      }
      function stageProps() {
        var body = ui.openPanel(m.title, 'بطاقات الخصائص');
        var c = classify(body, { ctx: ctx, categories: P.categories, items: props, prompt: 'ضع كل بطاقة خاصية في صندوق الحالة التي تصفها.', prefix: 'p-', onDone: stageWriting });
        ctx.setAuto(c.auto);
      }
      function stageWriting() {
        if (!cfg.writing || !P.writing) return ctx.done();
        var body = ui.openPanel(m.title, P.writing.title);
        var c = classify(body, { ctx: ctx, categories: P.writing.categories, items: P.writing.items, prompt: 'أصنّف عبارات الوصف: هل هي ملاحظة بالحواس أم ملاحظة مقيسة؟', prefix: 'w-', onDone: ctx.done, nextText: 'إلى الاختبار ←' });
        ctx.setAuto(c.auto);
      }
    }
  };
})();
