/* quiz-engine.js — الاختبار الختامي: ٥ أسئلة اختيار من متعدد بأربعة بدائل مخلوطة، محاولة واحدة لكل سؤال،
   ثم يظهر التعليل للإجابة المختارة وللصحيحة («لماذا؟»). يحسب النجوم وفق شروط المهمة الرقمية. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});

  function computeStars(st, quiz, acc) {
    if (quiz >= st.three.quiz && acc >= st.three.acc) return 3;
    if (quiz >= st.two.quiz && acc >= st.two.acc) return 2;
    if (quiz >= st.one.quiz && acc >= st.one.acc) return 1;
    return 0;
  }

  function run(ctx, onFinish) {
    var ui = DI.ui, el = ui.el, m = ctx.mission;
    var qs = m.quiz.slice(0, 5), i = 0, correct = 0, answers = [], quizInd = {};
    DI.world.setPaused(true);
    show();
    function show() {
      if (i >= qs.length) return onFinish({ quiz: correct, answers: answers, indicators: quizInd });
      var q = qs[i];
      var body = ui.openPanel(m.title, 'الاختبار الختامي');
      body.appendChild(ui.progress(i + 1, qs.length, 'السؤال'));
      body.appendChild(el('p', { class: 'ask-prompt', text: q.q }));
      var opts = ui.shuffle(q.options.map(function (t, k) { return { text: t, k: k }; }));
      var grid = el('div', { class: 'opts opts-4' });
      var why = el('div', { class: 'why-box', 'aria-live': 'polite' });
      var answered = false;
      var btns = opts.map(function (o) {
        var b = el('button', { class: 'opt', type: 'button', text: o.text });
        b.addEventListener('click', function () { choose(o, b); });
        grid.appendChild(b); return b;
      });
      body.appendChild(grid); body.appendChild(why);
      ctx.setAuto(function () { var k = opts.map(function (o) { return o.k; }).indexOf(q.answer); btns[k].click(); var n = body.querySelector('.next-btn'); if (n) n.click(); });
      function choose(o, b) {
        if (answered) return; answered = true;
        var ok = o.k === q.answer;
        if (ok) correct++;
        answers.push(o.k);
        var a = quizInd[q.ind] || { c: 0, t: 0 }; a.t++; if (ok) a.c++; quizInd[q.ind] = a;
        btns.forEach(function (x, j) { x.disabled = true; if (opts[j].k === q.answer) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        ok ? DI.sfx.success() : DI.sfx.soft();
        why.appendChild(el('p', { class: ok ? 'praise' : 'gentle', text: ok ? '✔ إجابة صحيحة' : 'إجابة غير صحيحة؛ تعلّم من التعليل:' }));
        var ul = el('ul', { class: 'why-list' });
        // تعليل كل بديل
        opts.forEach(function (x) {
          ul.appendChild(el('li', { class: x.k === q.answer ? 'w-right' : (x.k === o.k ? 'w-chosen' : '') }, [el('strong', { text: x.text + ': ' }), document.createTextNode(q.why[x.k])]));
        });
        why.appendChild(el('details', { open: true }, [el('summary', { text: 'لماذا؟' }), ul]));
        var nb = el('button', { class: 'btn primary next-btn', type: 'button', text: i + 1 < qs.length ? 'السؤال التالي ←' : 'النتيجة ←' });
        nb.addEventListener('click', function () { DI.sfx.click(); i++; show(); });
        why.appendChild(nb);
        nb.focus();
      }
    }
  }

  DI.quiz = { run: run, computeStars: computeStars };
})();
