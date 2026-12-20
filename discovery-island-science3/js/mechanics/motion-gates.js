/* motion-gates.js — بوابات اختيار أثناء الحركة: يمشي الطالب ويعبر البوابة التي تحمل الإجابة الصحيحة.
   يمكن أيضًا لمس بطاقة البوابة في الشريط العلوي (بديل ميسّر للمس ولوحة المفاتيح). */
(function () {
  'use strict';
  var DI = window.DI;
  var ARROWS = { up: '⬆️', down: '⬇️', left: '⬅️', right: '➡️', none: '⏹️' };

  DI.mechanics['motion-gates'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg;
      var rounds = ui.pick(m.play.rounds, cfg.rounds);
      var i = 0, handle = null, timer = null;
      ui.closePanel();
      DI.world.setPaused(false);
      DI.world.setFlight(false);
      next();

      function next() {
        if (i >= rounds.length) { DI.world.clearTask(); ui.hud(null); return ctx.done(); }
        var r = rounds[i];
        var opts = ui.options(r, cfg.choices);
        var hintLv = 0, wrong = 0, solved = false;
        DI.world.openGround(m.zone);
        handle = DI.world.spawnGates(opts.map(function (o) { return o.text; }), pass);
        var chips = el('div', { class: 'hud-chips' });
        opts.forEach(function (o, k) {
          var b = el('button', { class: 'chip c' + (k % 4), type: 'button', text: o.text });
          b.addEventListener('click', function () { pass(k); });
          o.chip = b; chips.appendChild(b);
        });
        var arrows = r.arrows ? el('p', { class: 'hud-arrows', text: 'القوة ' + (ARROWS[r.arrows[0]] || '') + '   الحركة ' + (ARROWS[r.arrows[1]] || '') }) : null;
        var hintP = el('p', { class: 'hud-hint', 'aria-live': 'polite' });
        var hintBtn = el('button', { class: 'btn ghost small', type: 'button', text: 'تلميح 💡' });
        hintBtn.addEventListener('click', function () { DI.sfx.click(); showHint(hintLv + 1); });
        var box = el('div', { class: 'hud-task' }, [
          ui.progress(i + 1, rounds.length, 'الجولة'),
          el('p', { class: 'hud-prompt', text: r.prompt }), arrows,
          el('p', { class: 'hud-help', text: 'امشِ (W أو ↑) واعبر البوابة الصحيحة، أو المس بطاقتها هنا.' }),
          chips, el('div', { class: 'hud-row' }, [hintBtn]), hintP
        ]);
        ui.hud(box);
        timer = ui.gentleTimer(box, cfg.timer, ctx.run, function () { showHint(1); });
        ctx.setAuto(function () { opts.forEach(function (o, k) { if (o.correct) pass(k); }); });

        function showHint(lv) {
          lv = Math.min(3, lv); if (lv <= hintLv || solved) return; hintLv = lv; ctx.run.hints++;
          if (lv === 1) hintP.textContent = '💡 ' + r.hint;
          if (lv >= 2) {
            var hidden = 0, left = opts.filter(function (o) { return !o.gone; }).length;
            opts.forEach(function (o, k) { if (!o.correct && !o.gone && left - hidden > 2) { o.gone = true; hidden++; handle.dim(k); o.chip.disabled = true; o.chip.classList.add('gone'); } });
            hintP.textContent = '💡 ' + r.hint + ' — 🔎 أغلقنا بوابة خاطئة، فبقي خياران.';
          }
          if (lv >= 3) {
            opts.forEach(function (o, k) { if (o.correct) { handle.glow(k); o.chip.classList.add('glow'); } });
            hintP.innerHTML = ''; hintP.appendChild(el('strong', { text: 'القاعدة: ' })); hintP.appendChild(document.createTextNode(r.rule + ' — اعبر البوابة بنفسك.'));
            hintBtn.disabled = true;
          }
        }
        function pass(k) {
          if (solved) return;
          var o = opts[k]; if (!o || o.gone) return;
          if (o.correct) {
            solved = true; timer.stop();
            ctx.run.result(r.id, r.ind, wrong === 0 && hintLv === 0);
            DI.sfx.success();
            DI.world.clearTask();
            box.innerHTML = '';
            box.appendChild(el('p', { class: 'praise', text: '✔ ' + DI.ui.praise(m) }));
            box.appendChild(el('p', { class: 'rule-note', text: r.rule }));
            var nb = el('button', { class: 'btn primary', type: 'button', text: i + 1 < rounds.length ? 'الجولة التالية ←' : 'إلى الاختبار ←' });
            nb.addEventListener('click', function () { DI.sfx.click(); i++; next(); });
            box.appendChild(nb);
            ctx.setAuto(function () { nb.click(); });
          } else {
            wrong++; ctx.run.errors++; ctx.run.result(r.id, r.ind, false);
            o.gone = true; handle.dim(k); o.chip.disabled = true; o.chip.classList.add('wrong');
            DI.sfx.soft();
            showHint(wrong);
          }
        }
      }
    }
  };
})();
