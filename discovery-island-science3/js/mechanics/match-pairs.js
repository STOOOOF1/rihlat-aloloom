/* match-pairs.js — مطابقة أزواج: تجربتا البكرة والرافعة التفاعليتان أولًا، ثم مطابقة كل آلة بتعريفها،
   ثم مطابقة الأمثلة بآلاتها (قد ترتبط عدة أمثلة بآلة واحدة). */
(function () {
  'use strict';
  var DI = window.DI;

  DI.mechanics['match-pairs'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var stages = [];
      ui.pick(P.demos || [], cfg.demos).forEach(function (d) { stages.push({ kind: 'demo', d: d }); });
      P.rounds.forEach(function (r) {
        var n = cfg[r.id]; if (!n) return;
        stages.push({ kind: 'match', r: r, pairs: ui.pick(r.pairs, n) });
      });
      var i = 0;
      DI.world.setPaused(true);
      show();

      function show() {
        if (i >= stages.length) return ctx.done();
        var s = stages[i];
        if (s.kind === 'demo') {
          DI.rigs.runDemo(ctx, s.d, i, stages.length, function () { i++; show(); });
        } else match(s.r, s.pairs);
      }
      function match(r, pairs) {
        var body = ui.openPanel(m.title, r.title);
        body.appendChild(ui.progress(i + 1, stages.length, 'المرحلة'));
        body.appendChild(el('p', { class: 'ask-prompt', text: 'المس بطاقة من العمود الأول، ثم ما يطابقها من العمود الثاني.' }));
        var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
        var rights = []; pairs.forEach(function (p) { if (rights.indexOf(p.right) < 0) rights.push(p.right); });
        var grid = el('div', { class: 'match-grid' });
        var colL = el('div', { class: 'match-col' }), colR = el('div', { class: 'match-col right' });
        grid.appendChild(colL); grid.appendChild(colR); body.appendChild(grid);
        var hintArea = el('div', { class: 'cls-hint' }); body.appendChild(hintArea);
        var selected = null, remaining = pairs.length, ladders = {};
        var L = ui.shuffle(pairs).map(function (p) {
          var b = el('button', { class: 'match-card', type: 'button', text: p.left });
          b.addEventListener('click', function () { sel(p); });
          p._el = b; colL.appendChild(b); return p;
        });
        var R = ui.shuffle(rights).map(function (txt) {
          var b = el('button', { class: 'match-card r', type: 'button', text: txt });
          b.addEventListener('click', function () { pick(txt, b); });
          colR.appendChild(b); return { text: txt, el: b };
        });
        function ladder(p) {
          if (!ladders[p.id]) {
            hintArea.innerHTML = '';
            ladders[p.id] = ui.hintLadder(hintArea, p, ctx.run, 'm-' + p.id, m, {
              ind: r.ind,
              visual: 'أطفأنا نصف البطاقات الخاطئة.',
              onVisual: function () {
                var wrong = R.filter(function (x) { return x.text !== p.right && !x.el.disabled; });
                wrong.slice(0, Math.ceil(wrong.length / 2)).forEach(function (x) { x.el.classList.add('dim'); });
              },
              onReveal: function () { R.forEach(function (x) { if (x.text === p.right) x.el.classList.add('glow'); }); }
            });
          } else { hintArea.innerHTML = ''; hintArea.appendChild(ladders[p.id].btn.parentNode); hintArea.appendChild(ladders[p.id].box); }
          return ladders[p.id];
        }
        function sel(p) {
          if (p._done) return;
          L.forEach(function (x) { x._el.classList.remove('sel'); });
          R.forEach(function (x) { x.el.classList.remove('dim', 'glow'); });
          selected = p; p._el.classList.add('sel'); DI.sfx.click();
          ladder(p);
        }
        function pick(txt, b) {
          if (!selected) { ui.toast('المس بطاقة من العمود الأول أولًا.'); return; }
          var p = selected, lad = ladder(p);
          if (txt === p.right) {
            lad.right(); DI.sfx.success();
            p._done = true; p._el.disabled = true; p._el.classList.remove('sel'); p._el.classList.add('done');
            p._el.textContent = p.left + ' ⟵ ' + p.right;
            selected = null; remaining--;
            R.forEach(function (x) { x.el.classList.remove('dim', 'glow'); });
            // نعطّل بطاقة اليمين إذا لم يبق لها أزواج
            var still = pairs.some(function (q) { return !q._done && q.right === txt; });
            if (!still) { b.disabled = true; b.classList.add('done'); }
            hintArea.innerHTML = '';
            hintArea.appendChild(el('p', { class: 'rule-note', text: '✔ ' + p.rule }));
            if (!remaining) {
              timer.stop();
              var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: 'التالي ←' });
              nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
              hintArea.appendChild(nb);
            }
          } else {
            b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 600);
            lad.wrong();
          }
        }
        ctx.setAuto(function () {
          L.forEach(function (p) { if (!p._done) { sel(p); var x = R.filter(function (q) { return q.text === p.right; })[0]; pick(x.text, x.el); } });
          var n = hintArea.querySelector('.next-btn'); if (n) n.click();
        });
      }
    }
  };
})();
