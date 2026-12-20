/* route-deliver.js — توصيل عبر مسار: يختار الطالب الحمولة ثم محطة التسليم الصحيحة فتسير العربة على الطريق.
   في درس الضوء (mode: mixed) تسبقها ألغاز شعاع: يدوّر الطالب المرايا حتى يصل الشعاع إلى الهدف. */
(function () {
  'use strict';
  var DI = window.DI;
  var DIRS = { N: [-1, 0], S: [1, 0], E: [0, 1], W: [0, -1] };
  var REFLECT = { '/': { E: 'N', W: 'S', N: 'E', S: 'W' }, '\\': { E: 'S', W: 'N', N: 'W', S: 'E' } };

  // تتبع الشعاع على الشبكة
  function trace(pz, state) {
    var r = pz.source.r, c = pz.source.c, d = pz.source.dir, path = [[r, c]], seen = {};
    for (var k = 0; k < 100; k++) {
      r += DIRS[d][0]; c += DIRS[d][1];
      if (r < 0 || c < 0 || r >= pz.size || c >= pz.size) return { path: path, hit: false };
      if (pz.walls.some(function (w) { return w.r === r && w.c === c; })) { path.push([r, c]); return { path: path, hit: false, blocked: true }; }
      path.push([r, c]);
      if (r === pz.target.r && c === pz.target.c) return { path: path, hit: true };
      var key = r + ',' + c + d; if (seen[key]) return { path: path, hit: false }; seen[key] = 1;
      var cell = state[r + ',' + c];
      if (cell === '/' || cell === '\\') d = REFLECT[cell][d];
    }
    return { path: path, hit: false };
  }

  DI.mechanics['route-deliver'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var stages = [];
      (cfg.rounds || P.rounds.map(function (r) { return r.id; })).forEach(function (rid) {
        if (rid === 'beam') {
          P.puzzles.filter(function (p) { return p.mirrors <= (cfg.maxMirrors || 3); }).slice(0, cfg.puzzles || 4).forEach(function (pz) { stages.push({ kind: 'beam', pz: pz }); });
        } else {
          var r = P.rounds.filter(function (x) { return x.id === rid; })[0];
          if (r) stages.push({ kind: 'sort', r: r });
        }
      });
      var i = 0;
      DI.world.setPaused(true);
      show();

      function show() {
        if (i >= stages.length) return ctx.done();
        var s = stages[i];
        if (s.kind === 'beam') beam(s.pz); else sort(s.r);
      }

      /* ---------- لغز الشعاع ---------- */
      function beam(pz) {
        var body = ui.openPanel(m.title, 'لغز المرايا');
        body.appendChild(ui.progress(i + 1, stages.length, 'المرحلة'));
        if (i === 0) body.appendChild(el('p', { class: 'intro', text: P.intro }));
        body.appendChild(el('p', { class: 'ask-prompt', text: 'المس المرآة لتدويرها حتى يصل الشعاع إلى الهدف المضيء ◎.' }));
        var state = {}, mirrors = pz.cells.filter(function (c) { return c.t === 'M'; });
        // نبدأ بالوضع الخاطئ لكل مرآة
        mirrors.forEach(function (c) { state[c.r + ',' + c.c] = c.solve === '/' ? '\\' : '/'; });
        pz.cells.forEach(function (c) { if (c.t === 'G') state[c.r + ',' + c.c] = 'G'; });
        var grid = el('div', { class: 'beam-grid', style: { gridTemplateColumns: 'repeat(' + pz.size + ', 1fr)' }, dir: 'ltr' });
        var cells = {};
        for (var r = 0; r < pz.size; r++) for (var c = 0; c < pz.size; c++) {
          var k = r + ',' + c, d = el('button', { class: 'beam-cell', type: 'button', 'aria-label': 'خانة' });
          cells[k] = d; grid.appendChild(d);
          (function (k, d) { d.addEventListener('click', function () { rotate(k); }); })(k, d);
        }
        body.appendChild(grid);
        var legend = el('p', { class: 'note', text: '◉ مصدر الضوء  ◎ الهدف  ⧄ مرآة  ▒ زجاج شفاف (يمر الضوء خلاله)  ■ جدار غير شفاف' });
        body.appendChild(legend);
        var qHost = el('div', { class: 'q-host' });
        var lad = ui.hintLadder(body, { hint: 'تتبّع الشعاع: عند المرآة يرتد ويغيّر اتجاهه، ثم يكمل في خط مستقيم.', rule: pz.question ? pz.question.rule : 'الضوء يسير في خطوط مستقيمة، وعندما يسقط على المرآة يرتد ويغيّر اتجاهه.', ind: pz.ind }, ctx.run, 'bm-' + pz.id, m, {
          ind: pz.ind,
          visual: 'المرايا التي تحتاج إلى تدوير تتوهج.',
          onVisual: function () { mirrors.forEach(function (c) { if (state[c.r + ',' + c.c] !== c.solve) cells[c.r + ',' + c.c].classList.add('glow'); }); },
          onReveal: function () { var w = mirrors.filter(function (c) { return state[c.r + ',' + c.c] !== c.solve; })[0]; if (w) { state[w.r + ',' + w.c] = w.solve; cells[w.r + ',' + w.c].classList.add('glow'); draw(); } }
        });
        body.appendChild(qHost);
        var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
        var rotations = 0, solved = false, budget = mirrors.length;
        draw();
        ctx.setAuto(function () { mirrors.forEach(function (c) { state[c.r + ',' + c.c] = c.solve; }); draw(); if (qHost._ask) qHost._ask.auto(); });

        function rotate(k) {
          if (solved || !(state[k] === '/' || state[k] === '\\')) return;
          state[k] = state[k] === '/' ? '\\' : '/'; DI.sfx.click(); rotations++;
          cells[k].classList.remove('glow');
          draw();
          // بعد تدويرات زائدة كثيرة دون وصول نعتبرها محاولة خاطئة ونصعّد التلميح
          if (!solved && rotations > budget * 2 + 1) { rotations = 0; lad.wrong(); }
        }
        function draw() {
          var res = trace(pz, state), on = {};
          res.path.forEach(function (p) { on[p[0] + ',' + p[1]] = 1; });
          Object.keys(cells).forEach(function (k) {
            var d = cells[k], rc = k.split(',').map(Number);
            d.className = 'beam-cell' + (d.classList.contains('glow') ? ' glow' : '');
            d.textContent = '';
            if (on[k]) d.classList.add('lit');
            if (rc[0] === pz.source.r && rc[1] === pz.source.c) { d.classList.add('src'); d.textContent = '◉'; }
            else if (rc[0] === pz.target.r && rc[1] === pz.target.c) { d.classList.add('tgt'); d.textContent = '◎'; if (res.hit) d.classList.add('hit'); }
            else if (pz.walls.some(function (w) { return w.r === rc[0] && w.c === rc[1]; })) { d.classList.add('wall'); }
            else if (state[k] === 'G') { d.classList.add('glass'); }
            else if (state[k] === '/' || state[k] === '\\') { d.classList.add('mirror', state[k] === '/' ? 'm-slash' : 'm-back'); }
          });
          if (res.hit && !solved) {
            solved = true; timer.stop(); lad.right(); DI.sfx.success();
            lad.btn.disabled = true; lad.box.innerHTML = '';
            lad.box.appendChild(el('p', { class: 'praise', text: '✔ وصل الشعاع إلى الهدف!' }));
            if (pz.question) {
              qHost._ask = ui.ask(qHost, pz.question, { run: ctx.run, mission: m, choices: 4, key: 'bq-' + pz.id, onDone: function () { i++; show(); } });
              ctx.setAuto(qHost._ask.auto);
            } else {
              var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: 'اللغز التالي ←' });
              nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
              lad.box.appendChild(nb);
              qHost._ask = { auto: function () { nb.click(); } };
              ctx.setAuto(qHost._ask.auto);
            }
          }
        }
      }

      /* ---------- توصيل الحمولات إلى المحطات ---------- */
      function sort(r) {
        var dests = r.destinations.slice(0, Math.max(2, Math.min(cfg.maxDest || r.destinations.length, r.destinations.length)));
        var ids = dests.map(function (d) { return d.id; });
        var pool = r.items.filter(function (x) { return ids.indexOf(x.dest) >= 0; });
        // نضمن تمثيل كل محطة ما أمكن ثم نكمل العدد
        var chosen = [];
        ids.forEach(function (id) { var f = pool.filter(function (x) { return x.dest === id && chosen.indexOf(x) < 0; })[0]; if (f && chosen.length < (cfg.items || 99)) chosen.push(f); });
        pool.forEach(function (x) { if (chosen.indexOf(x) < 0 && chosen.length < (cfg.items || 99)) chosen.push(x); });
        var items = ui.shuffle(chosen), left = items.length, selected = null, ladders = {};
        var body = ui.openPanel(m.title, r.title);
        body.appendChild(ui.progress(i + 1, stages.length, 'المرحلة'));
        if (i === 0) body.appendChild(el('p', { class: 'intro', text: P.intro }));
        body.appendChild(el('p', { class: 'ask-prompt', text: 'المس حمولة لتضعها في العربة، ثم المس المحطة الصحيحة.' }));
        var tray = el('div', { class: 'cls-tray' });
        var road = el('div', { class: 'route' });
        var cart = el('div', { class: 'cart', text: '🛒' });
        var cartLoad = el('span', { class: 'cart-load' });
        cart.appendChild(cartLoad);
        road.appendChild(el('div', { class: 'route-start', text: 'مستودع الحمولات' }));
        road.appendChild(cart);
        var stations = el('div', { class: 'route-stations st-' + dests.length });
        var stEls = {};
        dests.forEach(function (d) {
          var b = el('button', { class: 'route-st', type: 'button' }, [el('strong', { text: d.label }), el('div', { class: 'cls-in' })]);
          b.addEventListener('click', function () { deliver(d.id, b); });
          stEls[d.id] = b; stations.appendChild(b);
        });
        road.appendChild(stations);
        items.forEach(function (it) {
          it._el = el('button', { class: 'cls-card', type: 'button', text: it.label });
          it._el.addEventListener('click', function () { load(it); });
          tray.appendChild(it._el);
        });
        body.appendChild(tray); body.appendChild(road);
        var hintArea = el('div', { class: 'cls-hint' }); body.appendChild(hintArea);
        var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
        ctx.setAuto(function () {
          items.forEach(function (it) { if (!it._done) { load(it); deliver(it.dest, stEls[it.dest], true); } });
          var n = hintArea.querySelector('.next-btn'); if (n) n.click();
        });

        function ladder(it) {
          if (!ladders[it.id]) {
            hintArea.innerHTML = '';
            ladders[it.id] = ui.hintLadder(hintArea, it, ctx.run, 'd-' + it.id, m, {
              ind: r.ind,
              visual: 'أُغلقت محطات خاطئة؛ بقيت محطتان.',
              onVisual: function () { dests.filter(function (d) { return d.id !== it.dest; }).slice(1).forEach(function (d) { stEls[d.id].classList.add('dim'); }); },
              onReveal: function () { stEls[it.dest].classList.add('glow'); }
            });
          } else { hintArea.innerHTML = ''; hintArea.appendChild(ladders[it.id].btn.parentNode); hintArea.appendChild(ladders[it.id].box); }
          return ladders[it.id];
        }
        function load(it) {
          if (it._done) return;
          items.forEach(function (x) { if (x._el) x._el.classList.remove('sel'); });
          Object.keys(stEls).forEach(function (k) { stEls[k].classList.remove('dim', 'glow'); });
          selected = it; it._el.classList.add('sel'); cartLoad.textContent = it.label; cart.className = 'cart loaded';
          DI.sfx.click(); ladder(it);
        }
        function deliver(id, b, instant) {
          if (!selected) { ui.toast('اختر حمولة أولًا.'); return; }
          var it = selected, lad = ladder(it);
          // تسير العربة نحو المحطة
          var rb = road.getBoundingClientRect(), sb = b.getBoundingClientRect();
          cart.style.transform = 'translate(' + (sb.left + sb.width / 2 - rb.left - 30) + 'px,' + (sb.top - rb.top - 40) + 'px)';
          if (it.dest === id) {
            lad.right(); DI.sfx.success();
            it._done = true; it._el.remove(); selected = null; left--;
            b.querySelector('.cls-in').appendChild(el('span', { class: 'cls-placed', text: it.label }));
            Object.keys(stEls).forEach(function (k) { stEls[k].classList.remove('dim', 'glow'); });
            setTimeout(function () { cart.style.transform = ''; cartLoad.textContent = ''; cart.className = 'cart'; }, instant ? 0 : 650);
            hintArea.innerHTML = ''; hintArea.appendChild(el('p', { class: 'rule-note', text: '✔ ' + it.rule }));
            if (!left) {
              timer.stop();
              var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: 'التالي ←' });
              nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
              hintArea.appendChild(nb);
            }
          } else {
            b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); cart.style.transform = ''; }, 650);
            lad.wrong();
          }
        }
      }
    }
  };
  DI.beamTrace = trace;
})();
