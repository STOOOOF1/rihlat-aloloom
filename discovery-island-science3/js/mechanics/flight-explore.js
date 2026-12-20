/* flight-explore.js — بحث واستكشاف بالطيران: يحلّق الطالب (منظور الشخص الأول مع تيار هواء أبيض) نحو المنارات
   المضيئة متتبعًا البوصلة، وعند كل منارة يجيب عن سؤالها. */
(function () {
  'use strict';
  var DI = window.DI;
  var ICON = { snow: '❄️', sun: '☀️', globe: '🗺️', tree: '🌳', rays: '🔆', cloud: '☁️', dry: '🏜️', mountain: '⛰️', calendar: '📅', clock: '🕒' };

  DI.mechanics['flight-explore'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg;
      var list = ui.pick(m.play.beacons, cfg.beacons);
      var done = 0, current = null;
      var labels = list.map(function (b, k) {
        var name = b.prompt.split(':')[0];
        return { icon: ICON[b.icon] || '✨', label: name.length > 24 ? 'منارة ' + ui.num(k + 1) : name };
      });
      ui.closePanel();
      DI.world.teleport(m.zone);
      DI.world.setPaused(false);
      DI.world.setFlight(true);
      var handle = DI.world.spawnBeacons(labels, reach, m.zone);
      var timer;
      var counter = el('b', { text: '' });
      var box = el('div', { class: 'hud-task' }, [
        el('p', { class: 'hud-prompt', text: m.play.intro }),
        el('p', { class: 'hud-help', text: 'الطيران: F أو مسافة مرتين أو زر «طيران». تقدّم بـ W، وارتفع بالمسافة وانزل بـ Shift. اتبع سهم البوصلة.' }),
        el('p', { class: 'hud-count' }, ['المنارات: ', counter])
      ]);
      ui.hud(box);
      timer = ui.gentleTimer(box, cfg.timer, ctx.run);
      update();

      function update() {
        counter.textContent = ui.num(done) + ' من ' + ui.num(list.length);
        var pos = DI.world.playerPos(), best = null, bd = 1e9;
        handle.beacons.forEach(function (b, k) { if (!b.active) return; var d = Math.hypot(b.x - pos.x, b.z - pos.z); if (d < bd) { bd = d; best = k; } });
        handle.target(best);
        ctx.setAuto(function () { if (best != null) handle.reach(best); });
      }
      function reach(k) {
        if (current != null) return;
        current = k;
        var b = list[k];
        DI.world.setPaused(true);
        var body = ui.openPanel(m.title, labels[k].icon + ' ' + labels[k].label);
        body.appendChild(ui.progress(done + 1, list.length, 'المنارة'));
        var a = ui.ask(body, b, {
          run: ctx.run, mission: m, choices: cfg.choices, key: 'b-' + b.id,
          nextText: done + 1 < list.length ? 'عُد إلى الطيران ←' : 'إلى الاختبار ←',
          onDone: function () {
            handle.done(k); done++; current = null;
            ui.closePanel(); DI.world.setPaused(false);
            if (done >= list.length) { timer.stop(); DI.world.clearTask(); DI.world.setFlight(false); ui.hud(null); return ctx.done(); }
            update();
          }
        });
        ctx.setAuto(a.auto);
      }
      // تحديث البوصلة نحو أقرب منارة باستمرار
      var iv = setInterval(function () { if (done >= list.length) return clearInterval(iv); if (current == null) update(); }, 700);
      ctx.onCleanup(function () { clearInterval(iv); });
    }
  };
})();
