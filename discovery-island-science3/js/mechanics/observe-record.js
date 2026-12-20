/* observe-record.js — ملاحظة وتسجيل: يرى الطالب التجربة أو الأداة مرسومة، ويسجّل ملاحظته في الدفتر،
   ثم يفسّر جدول بيانات (ورسمًا بالأعمدة عند وجود عمود رقمي). */
(function () {
  'use strict';
  var DI = window.DI;

  DI.mechanics['observe-record'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var obs = ui.pick(P.observations, cfg.observations);
      var tq = P.table ? ui.pick(P.table.questions, cfg.tableQuestions || 0) : [];
      var steps = obs.map(function (o) { return { kind: 'obs', item: o }; }).concat(tq.map(function (q) { return { kind: 'table', item: q }; }));
      var notebook = [];
      var i = 0;
      DI.world.setPaused(true);
      show();

      function show() {
        if (i >= steps.length) return ctx.done();
        var s = steps[i], it = s.item;
        var body = ui.openPanel(m.title, s.kind === 'obs' ? 'لاحظ ثم سجّل في دفتر الراصد' : P.table.title);
        body.appendChild(ui.progress(i + 1, steps.length, 'الملاحظة'));
        if (i === 0 && P.intro) body.appendChild(el('p', { class: 'intro', text: P.intro }));
        var scene = null;
        if (s.kind === 'obs') {
          scene = it.scene ? DI.scenes.draw(it.scene, it) : null;
          if (scene) {
            scene.classList.add('observe');
            scene.appendChild(el('span', { class: 'scene-tap', text: 'المس الرسم لتلاحظه عن قرب 🔍' }));
            scene.addEventListener('click', function () { scene.classList.toggle('zoom'); DI.sfx.click(); if (/rain|cup|jar|ice|milk|soda|coin/.test(it.scene || '')) DI.sfx.water(); });
          }
        } else {
          scene = tableView(P.table);
        }
        var timer = s.kind === 'obs' ? ui.gentleTimer(body, cfg.timer, ctx.run) : { stop: function () {} };
        var a = ui.ask(body, it, {
          run: ctx.run, mission: m, choices: cfg.choices || 4, scene: scene, key: (s.kind === 'obs' ? 'o-' : 't-') + it.id,
          nextText: i + 1 < steps.length ? 'سجّل وانتقل ←' : 'أنهيت الدفتر ←',
          onDone: function () {
            timer.stop();
            notebook.push({ q: it.prompt, a: it.options[it.answer] });
            DI.sfx.click();
            i++; show();
          }
        });
        if (notebook.length) body.appendChild(notebookView());
        ctx.setAuto(a.auto);
      }
      function notebookView() {
        var d = el('details', { class: 'notebook' }, [el('summary', { text: '📒 دفتر الملاحظات (' + ui.num(notebook.length) + ')' })]);
        var ol = el('ol');
        notebook.forEach(function (n) { ol.appendChild(el('li', {}, [el('span', { text: n.q + ' ' }), el('strong', { text: n.a })])); });
        d.appendChild(ol);
        return d;
      }
    }
  };

  function tableView(t) {
    var ui = DI.ui, el = ui.el;
    var wrap = el('div', { class: 'data-table' });
    var tb = el('table');
    var head = t.columns || ['الوقت', 'درجة الحرارة (' + (t.unit || '') + ')'];
    tb.appendChild(el('thead', {}, [el('tr', {}, head.map(function (h) { return el('th', { text: h }); }))]));
    var body = el('tbody');
    t.rows.forEach(function (r) { body.appendChild(el('tr', {}, r.map(function (c) { return el('td', { text: typeof c === 'number' ? ui.num(c) : c }); }))); });
    tb.appendChild(body); wrap.appendChild(tb);
    if (t.rows.length && typeof t.rows[0][1] === 'number') wrap.appendChild(DI.scenes.bars(t.rows, t.unit));
    if (t.note) wrap.appendChild(el('p', { class: 'note', text: t.note }));
    return wrap;
  }
  DI.tableView = tableView;
})();
