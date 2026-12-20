/* gentle-race.js — سباق زمني لطيف دون ضغط: يحلّق الطالب عبر الحلقات المرقمة بالترتيب حول المنارة،
   ويجيب عند كل حلقة. الزمن الهدف مكافأة ضوئية فقط؛ تجاوزه لا يُنقص شيئًا. */
(function () {
  'use strict';
  var DI = window.DI;

  DI.mechanics['gentle-race'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg;
      var rings = ui.pick(m.play.rings, cfg.rings);
      var idx = 0, t0 = Date.now(), paused = 0, pauseStart = 0;
      ui.closePanel();
      DI.world.teleport('plaza');
      DI.world.setPaused(false);
      DI.world.setFlight(true);
      var handle = DI.world.spawnRings(rings.length, passRing);
      var first = handle.rings[0];
      DI.world.moveTo(first.x * 1.6, first.y + 1, first.z * 1.6);
      DI.world.lookAt(first.x, first.z);
      handle.activate(0);
      var clockEl = el('b', { text: '' });
      var box = el('div', { class: 'hud-task' }, [
        el('p', { class: 'hud-prompt', text: m.play.intro }),
        el('p', { class: 'hud-help', text: 'اتبع البوصلة إلى الحلقة المضيئة. W للتقدم، المسافة للارتفاع، Shift للنزول.' }),
        el('p', { class: 'hud-count' }, ['الحلقة: ', el('span', { class: 'ring-n', text: '' }), ' — الزمن: ', clockEl]),
        cfg.target ? el('p', { class: 'hud-help', text: '⭐ هدف المكافأة: ' + ui.num(cfg.target) + ' ثانية (اختياري، بلا خسارة).' }) : null
      ]);
      ui.hud(box);
      var iv = setInterval(tick, 500); tick();
      ctx.onCleanup(function () { clearInterval(iv); });
      ctx.setAuto(function () { handle.pass(idx); });

      function elapsed() { return Math.round((Date.now() - t0 - paused) / 1000); }
      function tick() {
        clockEl.textContent = ui.num(elapsed()) + ' ث';
        var n = box.querySelector('.ring-n'); if (n) n.textContent = ui.num(Math.min(idx + 1, rings.length)) + ' من ' + ui.num(rings.length);
      }
      function passRing(k) {
        DI.sfx.gust();
        pauseStart = Date.now();
        DI.world.setPaused(true);
        var r = rings[k];
        var body = ui.openPanel(m.title, 'الحلقة ' + ui.num(k + 1));
        body.appendChild(ui.progress(k + 1, rings.length, 'الحلقة'));
        var a = ui.ask(body, r, {
          run: ctx.run, mission: m, choices: cfg.choices, key: 'r-' + r.id,
          nextText: k + 1 < rings.length ? 'تابع التحليق ←' : 'إلى الاختبار ←',
          onDone: function () {
            paused += Date.now() - pauseStart;
            ui.closePanel(); DI.world.setPaused(false);
            idx = k + 1;
            if (idx >= rings.length) {
              clearInterval(iv);
              var secs = elapsed();
              if (cfg.target && secs <= cfg.target) { ctx.run.bonus++; ui.toast('🌟 ضوء إضافي! أنهيت قبل ' + ui.num(cfg.target) + ' ثانية.', 2600); }
              DI.world.clearTask(); DI.world.setFlight(false); ui.hud(null);
              return ctx.done();
            }
            handle.activate(idx); tick();
            ctx.setAuto(function () { handle.pass(idx); });
          }
        });
        ctx.setAuto(a.auto);
      }
    }
  };
})();
