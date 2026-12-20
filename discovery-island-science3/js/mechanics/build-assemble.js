/* build-assemble.js — بناء وتركيب: مفاتيح المختبر (قطع المعرفة في خانات المفتاح) أو الدائرة الكهربائية
   (بطارية، أسلاك، مفتاح، جهاز). المس القطعة ثم الخانة، ثم جرّب المفتاح أو شغّل الدائرة. */
(function () {
  'use strict';
  var DI = window.DI;
  var LOAD_ICON = { lamp: '💡', fan: '🌀', heater: '♨️' };

  DI.mechanics['build-assemble'] = {
    start: function (ctx) {
      var ui = DI.ui, el = ui.el, m = ctx.mission, cfg = ctx.cfg, P = m.play;
      var builds = ui.pick(P.builds, cfg.builds);
      var i = 0;
      DI.world.setPaused(true);
      show();

      function show() {
        if (i >= builds.length) return ctx.done();
        build(builds[i]);
      }
      function build(b) {
        var isCircuit = P.kind === 'circuit' && b.circuit;
        var body = ui.openPanel(m.title, b.title);
        body.appendChild(ui.progress(i + 1, builds.length, P.kind === 'key' ? 'المفتاح' : 'التركيب'));
        if (i === 0) body.appendChild(el('p', { class: 'intro', text: P.intro }));
        body.appendChild(el('p', { class: 'ask-prompt', text: b.prompt }));
        var filled = {}, locked = {};
        if (b.preset) Object.keys(b.preset).forEach(function (sid) { filled[sid] = b.preset[sid]; locked[sid] = true; });
        var pieces = b.pieces.map(function (p, k) { return { id: p.id, label: p.label, uid: 'p' + k }; })
          .concat(b.distractors.slice(0, b.materialTest ? 0 : cfg.distractors).map(function (p, k) { return { id: p.id, label: p.label, uid: 'd' + k, distractor: true }; }));
        pieces = ui.shuffle(pieces);
        var used = {}; // uid -> slot
        var selected = null, success = false, switchOn = true, switchTried = { on: false, off: false }, testedMaterials = {};

        var board = el('div', { class: isCircuit ? 'circuit-board' : 'key-board' });
        var visual = isCircuit ? el('div', { class: 'scene circuit-view' }) : el('div', { class: 'key-view', text: P.kind === 'key' ? '🔑' : '⚡' });
        board.appendChild(visual);
        var slotWrap = el('div', { class: 'slots' });
        var slotEls = {};
        b.slots.forEach(function (s) {
          var d = el('button', { class: 'slot', type: 'button' }, [el('small', { text: s.label }), el('span', { class: 'slot-val', text: '؟' })]);
          d.addEventListener('click', function () { put(s.id); });
          slotEls[s.id] = d; slotWrap.appendChild(d);
        });
        board.appendChild(slotWrap);
        body.appendChild(board);
        var tray = el('div', { class: 'piece-tray' });
        pieces.forEach(function (p) {
          p.el = el('button', { class: 'piece', type: 'button', text: p.label });
          p.el.addEventListener('click', function () { select(p); });
          tray.appendChild(p.el);
        });
        body.appendChild(el('p', { class: 'hud-help', text: 'القطع (المس القطعة ثم الخانة؛ المس خانة ممتلئة لتفريغها):' }));
        body.appendChild(tray);
        var runBtn = el('button', { class: 'btn primary', type: 'button', text: isCircuit ? 'شغّل الدائرة ⚡' : 'جرّب المفتاح في القفل 🔐' });
        runBtn.addEventListener('click', test);
        var swBtn = null;
        var tools = el('div', { class: 'ask-tools' }, [runBtn]);
        body.appendChild(tools);
        var status = el('p', { class: 'readout', 'aria-live': 'polite' });
        body.appendChild(status);
        var item = { id: b.id, hint: b.hint, rule: b.rule, ind: b.ind };
        var lad = ui.hintLadder(body, item, ctx.run, 'k-' + b.id, m, {
          ind: b.ind,
          visual: 'الخانات الخاطئة تومض بالأحمر، والقطع المشتتة أُبعدت.',
          onVisual: function () {
            pieces.forEach(function (p) { if (p.distractor) { p.el.disabled = true; p.el.classList.add('gone'); unuse(p); } });
            b.slots.forEach(function (s) { if (filled[s.id] && !slotOk(s.id)) slotEls[s.id].classList.add('wrong'); });
            render();
          },
          onReveal: function () {
            var s = b.slots.filter(function (x) { return !slotOk(x.id); })[0];
            if (s) {
              var want = expected(s.id);
              var p = pieces.filter(function (q) { return q.id === want && !used[q.uid]; })[0] || pieces.filter(function (q) { return q.id === want; })[0];
              if (p) { unuse(p); clearSlot(s.id); filled[s.id] = p.id; used[p.uid] = s.id; locked[s.id] = true; slotEls[s.id].classList.add('glow'); }
              render();
            }
          }
        });
        var qHost = el('div', { class: 'q-host' }); body.appendChild(qHost);
        var timer = ui.gentleTimer(body, cfg.timer, ctx.run);
        render();
        ctx.setAuto(function () {
          b.slots.forEach(function (s) { if (locked[s.id]) return; clearSlot(s.id); });
          b.slots.forEach(function (s) {
            if (locked[s.id]) return;
            var want = expected(s.id), p = pieces.filter(function (q) { return q.id === want && !used[q.uid]; })[0];
            if (p) { filled[s.id] = p.id; used[p.uid] = s.id; }
          });
          if (b.materialTest) testedMaterials.wool = 1;
          render(); test();
          if (swBtn) { swBtn.click(); swBtn.click(); }
          if (qHost._ask) qHost._ask.auto();
          var n = body.querySelector('.next-btn'); if (n) n.click();
        });

        function expected(sid) { return b.slots.filter(function (s) { return s.id === sid; })[0].accept; }
        // التحقق مع مراعاة الترتيب الحر (anyOrder) أو الأزواج الحرة (pairsAnyOrder)
        function slotOk(sid) {
          var v = filled[sid]; if (!v) return false;
          if (b.anyOrder) { var acc = b.slots.map(function (s) { return s.accept; }); return acc.indexOf(v) >= 0 && countIn(v) <= acc.filter(function (a) { return a === v; }).length; }
          if (b.pairsAnyOrder) {
            var grp = b.pairsAnyOrder.filter(function (g) { return g.indexOf(sid) >= 0; })[0];
            if (grp) { var accs = grp.map(expected); return accs.indexOf(v) >= 0; }
          }
          return v === expected(sid);
        }
        function countIn(v) { return Object.keys(filled).filter(function (k) { return filled[k] === v; }).length; }
        function allOk() {
          if (!b.slots.every(function (s) { return slotOk(s.id); })) return false;
          if (b.pairsAnyOrder) return b.pairsAnyOrder.every(function (g) { var vals = g.map(function (sid) { return filled[sid]; }); return vals[0] !== vals[1]; });
          if (b.anyOrder) { var vals = b.slots.map(function (s) { return filled[s.id]; }); return vals.filter(function (v, k) { return vals.indexOf(v) === k; }).length === vals.length; }
          return true;
        }
        function select(p) {
          if (success || p.el.disabled) return;
          if (used[p.uid]) { clearSlot(used[p.uid]); render(); return; }
          pieces.forEach(function (q) { q.el.classList.remove('sel'); });
          selected = p; p.el.classList.add('sel'); DI.sfx.click();
          // ملء أول خانة فارغة مباشرة عند اللمس المزدوج غير مطلوب؛ ننتظر اختيار الخانة
        }
        function put(sid) {
          if (success || locked[sid]) return;
          if (!selected) { if (filled[sid]) { clearSlot(sid); render(); } else ui.toast('المس قطعة أولًا ثم الخانة.'); return; }
          clearSlot(sid);
          filled[sid] = selected.id; used[selected.uid] = sid;
          selected.el.classList.remove('sel'); selected = null;
          slotEls[sid].classList.remove('wrong');
          DI.sfx.click(); render();
        }
        function clearSlot(sid) {
          if (locked[sid]) return;
          Object.keys(used).forEach(function (u) { if (used[u] === sid) delete used[u]; });
          delete filled[sid];
        }
        function unuse(p) { if (used[p.uid]) { delete filled[used[p.uid]]; delete used[p.uid]; } }
        function labelOf(id) { var p = pieces.filter(function (q) { return q.id === id; })[0] || b.pieces.filter(function (q) { return q.id === id; })[0]; return p ? p.label : id; }
        function render() {
          b.slots.forEach(function (s) {
            var d = slotEls[s.id];
            d.querySelector('.slot-val').textContent = filled[s.id] ? labelOf(filled[s.id]) : '؟';
            d.classList.toggle('filled', !!filled[s.id]); d.classList.toggle('locked', !!locked[s.id]);
          });
          pieces.forEach(function (p) { p.el.classList.toggle('used', !!used[p.uid]); });
          runBtn.disabled = success || !b.slots.every(function (s) { return filled[s.id]; });
          if (isCircuit) drawCircuit(false);
        }
        function drawCircuit(on) {
          var loadId = filled.load, icon = LOAD_ICON[loadId] || (loadId ? '❔' : '');
          var closed = on && (!b.hasSwitch || switchOn);
          var wireCol = closed ? '#ffb703' : '#6c757d';
          var sw = b.hasSwitch ? '<g transform="translate(240,40)"><circle cx="0" cy="0" r="4" fill="#1d3557"/><circle cx="34" cy="0" r="4" fill="#1d3557"/><line x1="0" y1="0" x2="' + (switchOn ? 34 : 28) + '" y2="' + (switchOn ? 0 : -18) + '" stroke="#1d3557" stroke-width="4"/></g>' : '';
          visual.innerHTML = '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" rx="14" fill="#fff8e7"/>' +
            '<rect x="40" y="40" width="240" height="120" rx="20" fill="none" stroke="' + wireCol + '" stroke-width="6" stroke-dasharray="' + (allFilled() ? '0' : '10 8') + '"/>' +
            '<rect x="20" y="80" width="40" height="40" rx="6" fill="' + (filled.src ? '#2a9d8f' : '#e9ecef') + '"/>' + DI.scenes.text(40, 105, filled.src ? '+ −' : '؟', 13, '#fff') +
            '<circle cx="280" cy="100" r="26" fill="' + (closed ? (loadId === 'heater' ? '#f4a261' : '#fff3b0') : '#e9ecef') + '" stroke="#495057" stroke-width="3"/>' +
            '<g class="load-icon">' + DI.scenes.text(280, 109, icon, 22) + '</g>' + (closed && loadId === 'lamp' ? '<circle cx="280" cy="100" r="44" fill="#ffd166" opacity=".35"/>' : '') + sw +
            (closed ? DI.scenes.text(160, 190, 'دائرة مغلقة: يسري التيار', 13, '#2a9d8f') : on ? DI.scenes.text(160, 190, 'دائرة مفتوحة: لا يسري التيار', 13, '#e63946') : '') + '</svg>';
          visual.classList.toggle('spin', closed && loadId === 'fan');
        }
        function allFilled() { return b.slots.every(function (s) { return filled[s.id]; }); }
        function test() {
          if (success || !allFilled()) return;
          // اختبار المواد: تجربة مادة غير موصلة ليست خطأ بل استقصاء
          if (b.materialTest) {
            var testSlot = b.slots.filter(function (s) { return s.id === 'test'; })[0];
            var mat = filled[testSlot.id]; testedMaterials[mat] = 1;
            var others = b.slots.filter(function (s) { return s.id !== 'test'; }).every(function (s) { return slotOk(s.id); });
            if (others && mat !== 'copper') { drawCircuit(false); status.textContent = '«' + labelOf(mat) + '» لا يسمح بسريان التيار؛ المصباح لا يضيء. جرّب مادة أخرى.'; DI.sfx.soft(); return; }
            if (others && mat === 'copper' && Object.keys(testedMaterials).length < 2 && lad.level() < 3) { drawCircuit(true); status.textContent = 'النحاس يضيء المصباح! جرّب مادة أخرى واحدة على الأقل لتقارن، ثم أعد النحاس.'; return; }
          }
          if (allOk()) {
            success = true; timer.stop(); lad.right(); DI.sfx.success();
            pieces.forEach(function (p) { p.el.disabled = true; }); runBtn.disabled = true;
            if (isCircuit) { drawCircuit(true); status.textContent = { lamp: 'أضاء المصباح! تحولت الطاقة الكهربائية إلى ضوء.', fan: 'دارت المروحة! تحولت الطاقة الكهربائية إلى حركة.', heater: 'سخن السخان! تحولت الطاقة الكهربائية إلى حرارة.' }[filled.load] || 'نجح التركيب!'; }
            else { visual.classList.add('open'); visual.textContent = P.kind === 'key' ? '🔓' : '✅'; status.textContent = P.kind === 'key' ? 'انفتح القفل!' : 'تصنيف صحيح!'; }
            lad.box.innerHTML = '';
            lad.box.appendChild(el('p', { class: 'rule-note', text: '✔ ' + b.rule }));
            if (b.hasSwitch) {
              status.textContent += ' الآن افتح المفتاح ثم أغلقه وراقب المصباح.';
              swBtn = el('button', { class: 'btn soft', type: 'button', text: 'افتح المفتاح ⏻' });
              swBtn.addEventListener('click', function () {
                switchOn = !switchOn; switchTried[switchOn ? 'on' : 'off'] = true; DI.sfx.click(); drawCircuit(true);
                swBtn.textContent = switchOn ? 'افتح المفتاح ⏻' : 'أغلق المفتاح ⏻';
                status.textContent = switchOn ? 'المفتاح مغلق: الدائرة مغلقة والمصباح يضيء.' : 'المفتاح مفتوح: الدائرة مفتوحة والمصباح منطفئ.';
                if (switchTried.on && switchTried.off) finish();
              });
              tools.appendChild(swBtn);
            } else finish();
          } else {
            if (isCircuit) { drawCircuit(true); status.textContent = 'لم يكتمل المسار الصحيح؛ تحقّق من القطع.'; }
            else { visual.classList.add('shake'); setTimeout(function () { visual.classList.remove('shake'); }, 500); status.textContent = 'المفتاح لم يفتح القفل بعد.'; }
            b.slots.forEach(function (s) { slotEls[s.id].classList.toggle('wrong', lad.level() >= 1 && !slotOk(s.id)); });
            lad.wrong();
          }
        }
        function finish() {
          if (finish.done) return; finish.done = true;
          if (b.question) {
            qHost.appendChild(el('p', { class: 'unlock', text: 'سؤال المحطة:' }));
            qHost._ask = ui.ask(qHost, b.question, { run: ctx.run, mission: m, choices: 4, key: 'kq-' + b.id, onDone: function () { i++; show(); } });
            ctx.setAuto(qHost._ask.auto);
          } else {
            var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: i + 1 < builds.length ? 'المفتاح التالي ←' : 'إلى الاختبار ←' });
            nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
            lad.box.appendChild(nb);
            ctx.setAuto(function () { nb.click(); });
          }
        }
      }
    }
  };
})();
