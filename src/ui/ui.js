import { toAr, shuffle } from '../core/utils.js';
import { STAGE_ORDER, STAGE_INFO, LEARNED, PEARLS, T } from '../game/content.js';
import { worldToMap } from '../world/terrain.js';
import { STAGE_SITES } from '../world/layout.js';
import { openRecitation } from '../recite/dialog.js';
import { PACK } from '../pack/config.js';
import {
  normalizeSetup, teacherLabel, heroWord, heroTitle, wellDone, buildSetupUrl,
  STATUS_AR, summarizeMissions, summarizeClass, fmtDuration, fmtDate, exportProgress, importProgress,
  emptyStudent, parseStudentList, isTripleName, cleanDisplayName, findStudentByName, normalizeArabicName,
} from '../game/profile.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const LANTERN = `<svg viewBox="0 0 64 84" xmlns="http://www.w3.org/2000/svg">
<circle cx="32" cy="8" r="5" fill="none" stroke="#e9b949" stroke-width="3"/>
<path d="M20 27 L32 12 L44 27 Z" fill="#e9b949"/><rect x="17" y="26" width="30" height="5" rx="2" fill="#b8862a"/>
<path d="M19 31 H45 L49 60 H15 Z" fill="#ffe7a8" stroke="#b8862a" stroke-width="3"/>
<path d="M32 31 V60 M24 31 L21 60 M40 31 L43 60" stroke="#b8862a" stroke-width="2"/>
<ellipse cx="32" cy="47" rx="6" ry="9" fill="#fffbe6"/>
<rect x="13" y="60" width="38" height="6" rx="2" fill="#b8862a"/><path d="M24 66 H40 L36 77 H28 Z" fill="#e9b949"/></svg>`;

const TEMPLATE = `
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${PACK.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
      <div class="prow"><span class="plabel">${PACK.progressGroups[1] ? PACK.progressGroups[1].label : ''}</span><span class="chips" id="chips-g2"></span></div>
      <div id="starcount"></div>
    </div>
    <div id="objective" class="empty"><div class="ot"></div><div class="os"></div></div>
    <div id="hudbtns">
      <button data-act="pause" title="القائمة">☰</button>
      <button data-act="map" title="الخريطة (M)">🗺️</button>
      <button data-act="journal" title="كتاب المعرفة (J)">📖</button>
      <button data-act="missions" title="مهامي">🎯</button>
      <button data-act="sound" title="الصوت">🔊</button>
      <button class="hide" data-act="fly" title="الطيران (F)" aria-label="الطيران" aria-pressed="false">🪽</button>
    </div>
  </div>
  <div id="stagebar" class="hide"><span id="stagename"></span><span id="counter" class="chip hide"></span><span id="timer" class="chip hide"></span><button id="quitstage">خروج من التحدّي ✕</button></div>
  <div id="nav" class="hide"><div class="arrow"></div><span></span></div>
  <div id="meter" class="hide"><div class="zone"></div><div class="needle"></div></div>
  <div id="prompt" class="hide"></div>
  <div id="minimap" title="الخريطة"><canvas width="168" height="168"></canvas></div>
  <div id="toasts"></div>
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-jump" aria-label="القفز">⤒</button><button id="tb-down" class="hide" aria-label="النزول">↓</button><button id="tb-act">✋</button><button id="tb-run">⚡</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${LANTERN}</div>
  <div class="dbody"><div class="dname">${PACK.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="fade"></div>`;

export class UI {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('ui');
    for (const [k, v] of Object.entries(PACK.ui.vars)) document.documentElement.style.setProperty(k, v);
    document.title = `${PACK.title} — ${PACK.subtitle}`;
    this.root.innerHTML = TEMPLATE;
    this.hud = $('#hud'); this.dialogEl = $('#dialog'); this.wrap = $('#panelwrap'); this.panel = $('#panel');
    this.modalCount = 0; this.lockT = 0; this.keyHandler = null; this._toastN = 0;
    this.mm = $('#minimap canvas').getContext('2d', { willReadFrequently: true });

    $('#hudbtns').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      this.g.audio.sfx.ui(); this.g.hudAction(b.dataset.act);
    });
    $('#minimap').addEventListener('click', () => this.g.hudAction('map'));
    $('#quitstage').addEventListener('click', () => this.g.quitStage());
    $('#prompt').addEventListener('click', () => this.g.input.press('interact'));
    const tb = (id, fn) => $(id).addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    const hold = (id, action) => {
      const button = $(id);
      let pointer = null;
      button.addEventListener('pointerdown', (e) => {
        if (pointer !== null) return;
        e.preventDefault();
        pointer = e.pointerId;
        button.setPointerCapture(pointer);
        this.g.input.held.add(action);
        this.g.input.press(action);
      });
      const release = (e) => {
        if (pointer !== e.pointerId) return;
        pointer = null;
        this.g.input.held.delete(action);
      };
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, release);
      window.addEventListener('blur', () => { pointer = null; });
    };
    hold('#tb-jump', 'jump');
    hold('#tb-down', 'descend');
    tb('#tb-act', () => this.g.input.press('interact'));
    tb('#tb-run', () => { this.g.input.sprintToggle = !this.g.input.sprintToggle; $('#tb-run').classList.toggle('on', this.g.input.sprintToggle); });
    window.addEventListener('keydown', (e) => {
      if (this.keyHandler && !(e.target && e.target.tagName === 'INPUT')) this.keyHandler(e);
    });
    // chips
    const mk = (kind) => STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === kind)
      .map((id, i) => `<span class="chipc ${kind}" data-id="${id}" title="${STAGE_INFO[id].title}">${toAr(i + 1)}</span>`).join('');
    $('#chips-g1').innerHTML = mk(PACK.progressGroups[0].kind);
    $('#chips-g2').innerHTML = PACK.progressGroups[1] ? mk(PACK.progressGroups[1].kind) : '';
  }

  get busy() { return this.modalCount > 0 || performance.now() < this.lockT; }
  _open() { this.modalCount++; }
  _close() { this.modalCount = Math.max(0, this.modalCount - 1); this.lockT = performance.now() + 260; this.keyHandler = null; }
  name(s) { return String(s).replace(/\{name\}/g, this.g.save.name || 'صديقي'); }

  // ───────────── HUD ─────────────
  showHud(on) { this.hud.classList.toggle('hide', !on); }
  setTouch() { this.hud.classList.add('touch'); $('#touch').classList.remove('hide'); }
  setFlight(available, flying) {
    const state = available ? (flying ? 'flying' : 'ground') : 'hidden';
    if (this.flightState === state) return;
    this.flightState = state;
    const button = $('[data-act="fly"]', this.hud), up = $('#tb-jump');
    button.classList.toggle('hide', !available);
    button.setAttribute('aria-pressed', String(flying));
    button.title = flying ? 'الهبوط (F)' : 'الطيران (F)';
    button.textContent = flying ? '↓' : '🪽';
    up.textContent = flying ? '↑' : '⤒';
    up.setAttribute('aria-label', flying ? 'الصعود' : 'القفز');
    $('#tb-down').classList.toggle('hide', !flying);
  }
  joy(on, x, y, dx, dy) {
    const j = $('#joy');
    j.style.display = on ? 'block' : 'none';
    if (on) { j.style.left = x + 'px'; j.style.top = y + 'px'; j.firstElementChild.style.transform = `translate(${dx * 40}px,${-dy * 40}px)`; }
  }
  setObjective(title, sub = '') {
    const key = (title || '') + '|' + (sub || '');
    if (key === this._obj) return;
    this._obj = key;
    const o = $('#objective');
    o.classList.toggle('empty', !title);
    $('.ot', o).textContent = title || ''; $('.os', o).textContent = sub || '';
  }
  setPrompt(text, locked = false) {
    const p = $('#prompt');
    if (!text) { if (this._prompt) { p.classList.add('hide'); this._prompt = null; } return; }
    if (this._prompt === text) return;
    this._prompt = text;
    p.classList.remove('hide'); p.classList.toggle('locked', locked);
    p.innerHTML = esc(text) + (locked ? '' : '<kbd>E</kbd>');
  }
  setStage(name) { $('#stagebar').classList.toggle('hide', !name); $('#stagename').textContent = name || ''; if (!name) { this.setCounter(null); this.setTimer(null); this.setMeter(null); } }
  setCounter(text) { const c = $('#counter'); c.classList.toggle('hide', !text); if (text && c.textContent !== text) c.textContent = text; }
  setTimer(sec) {
    const t = $('#timer');
    t.classList.toggle('hide', sec === null || sec === undefined);
    if (sec !== null && sec !== undefined) { const s = Math.max(0, Math.ceil(sec)); const tx = '⏳ ' + toAr(s); if (t.textContent !== tx) t.textContent = tx; t.classList.toggle('low', s <= 5); }
  }
  setMeter(v, lo = 0.4, hi = 0.6) {
    const m = $('#meter');
    m.classList.toggle('hide', v === null || v === undefined);
    if (v === null || v === undefined) return;
    $('.zone', m).style.left = lo * 100 + '%'; $('.zone', m).style.width = (hi - lo) * 100 + '%';
    $('.needle', m).style.left = v * 100 + '%';
  }
  setNav(angle, dist) {
    const n = $('#nav');
    n.classList.toggle('hide', angle === null);
    if (angle === null) return;
    $('.arrow', n).style.transform = `rotate(${angle}rad)`;
    $('span', n).textContent = toAr(Math.round(dist)) + ' م';
  }
  toast(text, type = 'info', dur = 3.2) {
    const box = $('#toasts');
    while (box.children.length >= 3) box.firstElementChild.remove();
    const t = document.createElement('div');
    t.className = 'toast ' + type; t.textContent = this.name(text);
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 420); }, dur * 1000);
  }
  banner(title, sub = '') {
    const w = $('#bannerwrap');
    w.innerHTML = `<div id="banner"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>`;
    clearTimeout(this._bt); this._bt = setTimeout(() => (w.innerHTML = ''), 3700);
  }
  fade(on, dur = 0.5) {
    const f = $('#fade');
    f.style.transitionDuration = dur + 's'; f.classList.toggle('on', on);
    return new Promise((r) => setTimeout(r, dur * 1000 + 30));
  }
  updateProgress() {
    const s = this.g.save, next = this.g.nextStageId();
    let total = 0;
    for (const id of STAGE_ORDER) {
      const c = this.root.querySelector(`.chipc[data-id="${id}"]`);
      c.classList.toggle('on', !!s.stars[id]); c.classList.toggle('next', id === next);
      total += s.stars[id] || 0;
    }
    $('#starcount').innerHTML = `⭐ ${toAr(total)} / ${toAr(STAGE_ORDER.length * 3)} &nbsp; 💎 ${toAr(s.pearls.length)} / ${toAr(PEARLS.length)}`;
    $('#hudbtns [data-act="sound"]').textContent = s.sound ? '🔊' : '🔇';
  }
  drawMinimap() {
    const g = this.mm, S = 168, game = this.g;
    g.clearRect(0, 0, S, S);
    g.drawImage(game.world.mapCanvas, 0, 0, S, S);
    const next = game.nextStageId();
    for (const id of STAGE_ORDER) {
      const p = STAGE_SITES[id]; const [u, v] = worldToMap(p.x, p.z);
      g.beginPath(); g.arc(u * S, v * S, id === next ? 5 : 3.5, 0, 7);
      g.fillStyle = game.save.stars[id] ? '#3ecf7a' : id === next ? '#ffd45a' : '#9aa3b5';
      g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#0b1b3a'; g.stroke();
    }
    if (game.navTarget) {
      const [u, v] = worldToMap(game.navTarget.x, game.navTarget.z);
      g.beginPath(); g.arc(u * S, v * S, 7 + Math.sin(performance.now() / 200) * 2, 0, 7);
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
    }
    const pl = game.player, [pu, pv] = worldToMap(pl.pos.x, pl.pos.z);
    g.save(); g.translate(pu * S, pv * S); g.rotate(Math.PI - pl.yaw);
    g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 6); g.lineTo(0, 2.5); g.lineTo(-6, 6); g.closePath();
    g.fillStyle = '#ff5a4a'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
    g.restore();
  }

  // ───────────── panels ─────────────
  showPanel(html, cls = '') {
    if (this.wrap.classList.contains('hide')) this._open();
    this.panel.className = 'glass ' + cls;
    this.wrap.className = cls.includes('menu') ? 'menuwrap' : '';
    this.panel.innerHTML = html;
    this.panel.scrollTop = 0;
    return this.panel;
  }
  hidePanel() {
    if (this.wrap.classList.contains('hide')) return;
    this.wrap.classList.add('hide'); this.panel.innerHTML = '';
    this._close();
  }
  closeAll() {
    this.recitation?.close();
    clearInterval(this._tw);
    this.wrap.classList.add('hide'); this.panel.innerHTML = '';
    this.dialogEl.classList.add('hide');
    this.modalCount = 0; this.keyHandler = null; this.lockT = performance.now() + 260;
  }

  /** Guide dialog. lines: string | {ayah, ref} | {hadith, ref} */
  dialog(lines) {
    return new Promise((resolve) => {
      const d = this.dialogEl, txt = $('.dtext', d), ref = $('.dref', d), btn = $('.dnext', d);
      let i = -1, full = '', shown = 0, typing = false;
      this._open(); d.classList.remove('hide');
      const finishType = () => { clearInterval(this._tw); typing = false; txt.textContent = full; };
      const show = () => {
        const l = lines[i];
        btn.textContent = i === lines.length - 1 ? 'هيا ◀' : 'التالي ◀';
        if (typeof l === 'string') {
          txt.className = 'dtext'; ref.textContent = '';
          full = this.name(l); shown = 0; typing = true; txt.textContent = '';
          clearInterval(this._tw);
          this._tw = setInterval(() => {
            shown += 2; txt.textContent = full.slice(0, shown);
            if (shown >= full.length) finishType();
          }, 22);
        } else {
          clearInterval(this._tw); typing = false;
          txt.className = 'dtext holy';
          txt.textContent = l.ayah ? `﴿ ${l.ayah} ﴾` : `« ${l.hadith} »`;
          ref.textContent = l.ref || '';
          this.g.audio.sfx.pop();
        }
      };
      const next = () => {
        if (typing) { finishType(); return; }
        this.g.audio.sfx.ui();
        i++;
        if (i >= lines.length) {
          clearInterval(this._tw);
          d.classList.add('hide'); d.onclick = null;
          this._close(); resolve(); return;
        }
        show();
      };
      d.onclick = next;
      this.keyHandler = (e) => { if (['Enter', 'NumpadEnter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); next(); } };
      next();
    });
  }

  /** Multiple-choice quiz. Returns the number of questions answered wrong on first try. */
  quiz(questions, { title = 'اختبار قصير' } = {}) {
    return new Promise((resolve) => {
      let qi = 0, wrong = 0;
      const ask = () => {
        const q = questions[qi];
        const opts = shuffle(q.a.map((t, k) => ({ t, ok: k === 0 })));
        const p = this.showPanel(`
          <div class="phead"><span class="ptitle">${esc(title)}</span>${questions.length > 1 ? `<span class="pstep">السؤال ${toAr(qi + 1)} من ${toAr(questions.length)}</span>` : ''}</div>
          <div class="qtext">${esc(q.q)}</div>
          <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${toAr(k + 1)}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${qi === questions.length - 1 ? 'تمّ ✔' : 'التالي ◀'}</button></div>`);
        let missed = false, done = false;
        const btns = [...p.querySelectorAll('.opt')];
        const choose = (k) => {
          const b = btns[k];
          if (!b || b.disabled || done) return;
          if (opts[k].ok) {
            done = true; b.classList.add('ok'); btns.forEach((x) => (x.disabled = true));
            const ex = $('.explain', p); ex.classList.remove('hide'); ex.textContent = '✔ ' + (q.e || 'إجابة صحيحة!');
            $('.next', p).classList.remove('hide');
            this.g.audio.sfx.correct();
          } else {
            b.classList.add('bad'); b.disabled = true;
            if (!missed) { missed = true; wrong++; }
            this.g.audio.sfx.wrong();
          }
        };
        const go = () => { if (!done) return; this.g.audio.sfx.ui(); qi++; if (qi < questions.length) ask(); else { this.hidePanel(); resolve(wrong); } };
        btns.forEach((b, k) => (b.onclick = () => choose(k)));
        $('.next', p).onclick = go;
        this.keyHandler = (e) => {
          const m = /^(Digit|Numpad)([1-4])$/.exec(e.code);
          if (m) choose(+m[2] - 1);
          else if (['Enter', 'NumpadEnter', 'Space'].includes(e.code)) { e.preventDefault(); go(); }
        };
      };
      ask();
    });
  }

  /** Tap the items in the correct order. Returns the number of mistakes. */
  order(title, items, hint = 'اضغط على الخطوات بالترتيب الصحيح') {
    return new Promise((resolve) => {
      const sh = shuffle(items.map((t, k) => ({ t, k })));
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${esc(title)}</span><span class="pstep"></span></div>
        <p class="hint">${esc(hint)}</p><div class="seq"></div>
        <div class="pool">${sh.map((o) => `<button class="it" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>`);
      let next = 0, mistakes = 0;
      const step = () => ($('.pstep', p).textContent = `${toAr(next)} / ${toAr(items.length)}`);
      step();
      $('.pool', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b) return;
        if (+b.dataset.k === next) {
          const it = document.createElement('div'); it.className = 'it';
          it.innerHTML = `<b>${toAr(next + 1)}</b><span>${esc(items[next])}</span>`;
          $('.seq', p).appendChild(it); b.remove(); next++; step();
          this.g.audio.sfx.pop();
          if (next === items.length) { this.g.audio.sfx.correct(); setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 1100); }
        } else {
          mistakes++; this.g.audio.sfx.wrong();
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        }
      };
    });
  }

  /** Match pairs [[left, right], ...]. Returns the number of mistakes. */
  match(title, pairs, hint = 'اختر الاسم ثم اضغط على معناه') {
    return new Promise((resolve) => {
      const A = shuffle(pairs.map((pr, k) => ({ t: pr[0], k }))), B = shuffle(pairs.map((pr, k) => ({ t: pr[1], k })));
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${esc(title)}</span></div><p class="hint">${esc(hint)}</p>
        <div class="match"><div class="mcol a">${A.map((o) => `<button class="it" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>
        <div class="mcol b">${B.map((o) => `<button class="it" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div></div>`);
      let sel = null, done = 0, mistakes = 0;
      $('.match', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b || b.disabled) return;
        if (b.parentElement.classList.contains('a')) {
          p.querySelectorAll('.mcol.a .sel').forEach((x) => x.classList.remove('sel'));
          sel = b; b.classList.add('sel'); this.g.audio.sfx.ui();
        } else if (sel) {
          if (sel.dataset.k === b.dataset.k) {
            for (const x of [sel, b]) { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; }
            sel = null; done++; this.g.audio.sfx.correct();
            if (done === pairs.length) setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 1000);
          } else {
            mistakes++; this.g.audio.sfx.wrong();
            b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          }
        }
      };
    });
  }

  result({ id, stars, isNewBest }) {
    return new Promise((resolve) => {
      const info = STAGE_INFO[id];
      const kind = this.g.save.kind;
      const msg = stars === 3 ? `ممتاز يا ${heroWord(kind)} العلوم! 🌟` : stars === 2 ? `${wellDone(kind)}! عملٌ جميل` : 'جيد! أعد المهمة لتجمع نجومًا أكثر';
      const p = this.showPanel(`<div class="result">
        <div class="rtitle">أتممتَ مهمة: ${esc(info.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${msg}</div>
        <div class="learned"><h4>${kind === 'girl' ? 'تعلّمتِ' : 'تعلّمتَ'} اليوم:</h4><ul>${LEARNED[id].map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">شهادتي 🎓</button><button class="ghost" data-r="replay">إعادة المهمة ↻</button></div></div>`);
      p.querySelectorAll('.stars span').forEach((s, i) => { if (i < stars) setTimeout(() => { s.classList.add('on'); this.g.audio.sfx.pop(); }, 350 + i * 380); });
      const fin = (r) => { this.hidePanel(); resolve(r); };
      p.querySelector('.btnrow').onclick = (e) => { const b = e.target.closest('button'); if (b) fin(b.dataset.r); };
      this.keyHandler = (e) => { if (['Enter', 'NumpadEnter'].includes(e.code)) fin('next'); };
    });
  }

  // ───────────── menus ─────────────
  openRecitation(options) {
    if (this.recitation) return this.recitationDone;
    this.g.audio.setEnabled(false);
    this.recitationDone = new Promise((resolve) => {
      this.recitation = openRecitation(() => {
        this.recitation = null;
        this.g.audio.setEnabled(this.g.save.sound);
        resolve();
      }, options);
    });
    return this.recitationDone;
  }

  mainMenu(prefillName = '') {
    return new Promise((resolve) => {
      const s = this.g.save, has = Object.keys(s.stars).length > 0 || s.seenIntro;
      const p = this.showPanel(`
        <div class="mtitle"><div class="bism">${PACK.menuTop}</div><h1>${PACK.title}</h1><h3>${PACK.menuSubtitle}</h3>
        <div class="setupline">${esc([s.setup.curriculum, s.setup.grade, s.setup.teacher ? teacherLabel(s.setup) : ''].filter(Boolean).join(' • '))}</div></div>
        <div class="field"><label>اكتب اسمك الثلاثي</label><input type="text" id="pname" maxlength="60" autocomplete="off" placeholder="مثال: محمد أحمد علي" value="${esc(prefillName || '')}">
        <small class="namehint">اكتبه كما هو في قائمة المعلم حتى يُحفظ تقدمك باسمك.</small>
        <small class="nameerr hide" id="pnameerr">من فضلك اكتب اسمك الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.</small></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${has ? 'متابعة الرحلة ◀' : 'ابدأ الرحلة ◀'}</button>
        <div class="mrow"><button class="ghost" id="mteacher">👩‍🏫 صفحة المعلم</button><button class="ghost" id="mmissions">🎯 مهامي</button><button class="ghost" id="mreport">📋 تقرير المعلم</button></div>
        <div class="mrow">${PACK.features.recite ? '<button class="ghost" id="mrecite">ركن التسميع</button>' : ''}<button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${has ? '<button class="ghost danger" id="mreset">بداية جديدة</button>' : ''}</div>`, 'menu');
      let kind = s.kind || 'boy', diff = s.diff ?? 0;
      const seg = (id, get, set) => {
        const box = $(id, p);
        const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get())));
        box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.v); upd(); this.g.audio.init(); this.g.audio.sfx.ui(); };
        upd();
        return upd;
      };
      const segKindUpd = seg('#pkind', () => kind, (v) => { kind = v; this.g.previewKind(v); });
      seg('#pdiff', () => diff, (v) => (diff = +v));
      const nameInput = $('#pname', p);
      nameInput.oninput = () => {
        $('#pnameerr', p).classList.add('hide');
        const st = findStudentByName(s.students || [], nameInput.value);
        if (st && st.registered !== false && kind !== st.kind) { kind = st.kind; segKindUpd(); this.g.previewKind(kind); }
      };
      const out = (fresh) => {
        const name = cleanDisplayName(nameInput.value);
        if (!isTripleName(name)) {
          $('#pnameerr', p).classList.remove('hide');
          this.toast('اكتب اسمك الثلاثي كاملًا أولًا 🌿', 'bad');
          nameInput.focus();
          return;
        }
        this.hidePanel(); resolve({ name, kind, diff, fresh });
      };
      $('#mstart', p).onclick = () => out(false);
      const mr = $('#mrecite', p); if (mr) mr.onclick = () => this.openRecitation();
      const reopen = async (fn) => { const typed = $('#pname', p).value; s.kind = kind; s.diff = diff; await fn(); resolve(await this.mainMenu(typed)); };
      $('#mteacher', p).onclick = () => reopen(() => this.teacherSetup());
      $('#mmissions', p).onclick = () => reopen(() => this.missions(false));
      $('#mreport', p).onclick = () => reopen(() => this.teacherReport());
      $('#mhow', p).onclick = async () => { const typed = $('#pname', p).value; await this.howTo(); resolve(await this.mainMenu(typed)); };
      $('#mset', p).onclick = async () => { const typed = $('#pname', p).value; s.kind = kind; s.diff = diff; await this.settings(); resolve(await this.mainMenu(typed)); };
      const rs = $('#mreset', p);
      if (rs) rs.onclick = () => { if (rs.dataset.sure) out(true); else { rs.dataset.sure = 1; rs.textContent = 'اضغط مرة أخرى للتأكيد: سيُمسح التقدّم'; } };
    });
  }

  simple(title, body, cls = '') {
    return new Promise((resolve) => {
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${title}</span><button class="pclose">✕</button></div>${body}`, cls);
      const fin = (v) => { this.hidePanel(); resolve(v); };
      $('.pclose', p).onclick = () => fin(null);
      this.keyHandler = (e) => { if (e.code === 'Escape') fin(null); };
      this._fin = fin;
    });
  }

  howTo() {
    return this.simple('كيف ألعب؟', `<ul class="howto">
      <li>تحرّك بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم، واركض بـ <kbd>Shift</kbd>.</li>
      <li>اقفز بـ <kbd>المسافة</kbd>، وتفاعل بـ <kbd>E</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف: عصا التحكم يسار الشاشة، واسحب يمينها لتدير الكاميرا.</li>
      <li>أثناء التجوّل، اضغط <kbd>F</kbd> أو زر 🪽 للطيران. اصعد بـ <kbd>المسافة</kbd> وانزل بـ <kbd>C</kbd>، أو اضغط باستمرار على ↑ و↓ باللمس. اضغط زر الطيران مرة أخرى للهبوط.</li>
      <li>${PACK.companionHelp}</li>
      <li>أكمل كل مرحلة لتضيء عمودها في ${PACK.plazaName}، واجمع ⭐ النجوم و💎 لآلئ المعرفة.</li>
      <li>الخريطة <kbd>M</kbd> • كتاب المعرفة <kbd>J</kbd> • القائمة <kbd>Esc</kbd></li></ul>`);
  }

  settings() {
    const s = this.g.save;
    const pr = this.simple('الإعدادات', `
      <div class="field"><label>جودة الرسوم</label><div class="seg" data-key="quality"><button data-v="0">منخفضة</button><button data-v="1">متوسطة</button><button data-v="2">عالية</button></div></div>
      <div class="field"><label>الصوت</label><div class="seg" data-key="sound"><button data-v="1">مفعَّل 🔊</button><button data-v="0">صامت 🔇</button></div></div>
      <div class="field"><label>مستوى الصعوبة</label><div class="seg" data-key="diff"><button data-v="0">مبتدئ</button><button data-v="1">متوسط</button><button data-v="2">متقدّم</button></div></div>
      <div class="btnrow"><button class="ghost" id="steacher">👩‍🏫 صفحة المعلم</button><button class="ghost" id="smissions">🎯 مهامي</button><button class="ghost" id="sreport">📋 تقرير المعلم</button></div>
      <div class="btnrow"><button class="primary" id="sok">حفظ ✔</button></div>`);
    const p = this.panel;
    const get = { quality: () => s.quality, sound: () => (s.sound ? 1 : 0), diff: () => s.diff };
    p.querySelectorAll('.seg').forEach((box) => {
      const key = box.dataset.key;
      const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get[key]())));
      box.onclick = (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (key === 'sound') s.sound = b.dataset.v === '1'; else s[key] = +b.dataset.v;
        this.g.applySettings(); upd(); this.g.audio.sfx.ui();
      };
      upd();
    });
    $('#sok', p).onclick = () => this._fin(null);
    const sub = (fn) => async () => { await fn(); await this.settings(); this._fin(null); };
    $('#steacher', p).onclick = sub(() => this.teacherSetup());
    $('#smissions', p).onclick = sub(() => this.missions(false));
    $('#sreport', p).onclick = sub(() => this.teacherReport());
    return pr;
  }

  pause() {
    const pr = this.simple('استراحة', `<div class="menulist">
      <button class="primary" data-a="resume">متابعة اللعب ◀</button>
      <button class="ghost" data-a="map">🗺️ الخريطة والمهام</button>
      <button class="ghost" data-a="journal">📖 كتاب المعرفة</button>
      <button class="ghost" data-a="missions">🎯 مهامي وتقدّمي</button>
      <button class="ghost" data-a="report">📋 تقرير المعلم</button>
      <button class="ghost" data-a="teacher">👩‍🏫 صفحة المعلم</button>
      ${PACK.features.recite ? '<button class="ghost" data-a="recite">ركن التسميع</button>' : ''}
      <button class="ghost" data-a="settings">⚙️ الإعدادات</button>
      <button class="ghost" data-a="how">❔ كيف ألعب؟</button>
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`, 'menu');
    this.panel.querySelector('.menulist').onclick = (e) => {
      const b = e.target.closest('button');
      if (b?.dataset.a === 'recite') this.openRecitation();
      else if (b) this._fin(b.dataset.a);
    };
    return pr;
  }

  map() {
    const g = this.g, s = g.save, next = g.nextStageId();
    const row = (id, i) => {
      const info = STAGE_INFO[id], st = s.stars[id] || 0, open = g.isUnlocked(id);
      return `<div class="strow ${open ? '' : 'locked'}"><span class="n">${toAr(i + 1)}</span><span>${info.icon}</span>
        <span class="tt">${esc(info.title)}<small>${esc(info.place)}</small></span>
        <span class="ss">${open ? '★'.repeat(st) + '☆'.repeat(3 - st) : '🔒'}</span>
        ${open ? `<button data-go="${id}">${id === next ? 'اذهب' : 'انتقال'}</button>` : ''}</div>`;
    };
    const sections = PACK.progressGroups.map((gr) => {
      const ids = STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === gr.kind);
      return ids.length ? `<h4>${gr.heading}</h4>${ids.map(row).join('')}` : '';
    }).join('');
    const pr = this.simple(`خريطة مهام ${PACK.title}`, `<div class="mapgrid">
      <div class="mapimg"><canvas width="400" height="400"></canvas></div>
      <div class="stlist">${sections}
        <div class="strow"><span>🏛️</span><span class="tt">${PACK.plazaName}<small>مركز الجزيرة</small></span><button data-go="plaza">انتقال</button></div></div></div>`, 'wide');
    const cv = this.panel.querySelector('canvas'), c = cv.getContext('2d', { willReadFrequently: true }), S = 400;
    c.drawImage(g.world.mapCanvas, 0, 0, S, S);
    c.font = '900 13px Cairo, sans-serif'; c.textAlign = 'center'; c.direction = 'rtl';
    const seen = {};
    STAGE_ORDER.forEach((id) => {
      const p = STAGE_SITES[id], [u, v] = worldToMap(p.x, p.z), info = STAGE_INFO[id];
      c.beginPath(); c.arc(u * S, v * S, 6, 0, 7);
      c.fillStyle = s.stars[id] ? '#3ecf7a' : id === next ? '#ffd45a' : '#9aa3b5'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#0b1b3a'; c.stroke();
      if (!seen[info.place]) { seen[info.place] = 1; c.lineWidth = 4; c.strokeStyle = 'rgba(8,20,48,.9)'; c.strokeText(info.place, u * S, v * S - 12); c.fillStyle = '#fff'; c.fillText(info.place, u * S, v * S - 12); }
    });
    const [pu, pv] = worldToMap(g.player.pos.x, g.player.pos.z);
    c.beginPath(); c.arc(pu * S, pv * S, 7, 0, 7); c.fillStyle = '#ff5a4a'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
    this.panel.querySelector('.stlist').onclick = (e) => { const b = e.target.closest('button[data-go]'); if (b) this._fin(b.dataset.go); };
    return pr;
  }

  journal() {
    const s = this.g.save;
    const card = (id) => (s.stars[id]
      ? `<div class="jcard"><b>${STAGE_INFO[id].icon} ${esc(STAGE_INFO[id].full)}</b><ul>${LEARNED[id].map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>`
      : `<div class="jcard locked"><b>🔒 ${esc(STAGE_INFO[id].full)}</b></div>`);
    const sections = PACK.progressGroups.map((gr) => {
      const ids = STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === gr.kind);
      return ids.length ? `<div class="jsec"><h4>${gr.label}</h4>${ids.map(card).join('')}</div>` : '';
    }).join('');
    const pearls = s.pearls.length ? s.pearls.map((i) => `<div class="pearl">💎 ${esc(PEARLS[i])}</div>`).join('') : '<div class="jcard locked">ابحث عن اللآلئ الزرقاء المضيئة في أرجاء الجزيرة!</div>';
    return this.simple('📖 كتاب المعرفة', `
      ${sections}
      <div class="jsec"><h4>لآلئ المعرفة (${toAr(s.pearls.length)} / ${toAr(PEARLS.length)})</h4>${pearls}</div>`, 'wide');
  }

  // ───────────── صفحة المعلم والمهام والتقارير ─────────────
  async copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); this.toast(okMsg, 'good'); return true; }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
      this.toast(ok ? okMsg : 'انسخ النص يدويًا من الحقل', ok ? 'good' : 'bad');
      return ok;
    }
  }
  printAs(cls) {
    document.body.classList.add(cls);
    const done = () => document.body.classList.remove(cls);
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(done, 4000);
    window.print();
  }
  setupLine() {
    const s = this.g.save.setup;
    return [s.curriculum, s.grade, s.school, s.teacher ? teacherLabel(s) : ''].filter(Boolean).join(' • ');
  }

  /** صفحة المعلم: إعداد المنهج/المعلم، قائمة الطلاب، رابط التخصيص، نقل البيانات. */
  teacherSetup(editId = null) {
    const g = this.g, s = g.save, st = normalizeSetup(s.setup);
    const editing = editId ? (s.students || []).find((x) => x.id === editId) : null;
    const link = buildSetupUrl(location.href, st);
    const rows = (s.students || []).map((x) => {
      const sum = summarizeMissions(STAGE_ORDER, x.missions || {});
      return `<div class="sturow"><span class="tt"><b>${esc(x.name)}</b><small>${x.kind === 'girl' ? 'بنت' : 'ولد'}${x.grade ? ' • ' + esc(x.grade) : ''}${x.registered === false ? ' • ⚠️ غير مسجل في قائمة المعلم' : ''} • أتم ${toAr(sum.completed)}/${toAr(STAGE_ORDER.length)} مهمة • ${toAr(sum.pct)}٪</small></span>
        <button class="ghost small" data-edit="${esc(x.id)}">تعديل</button>
        <button class="ghost small danger" data-del="${esc(x.id)}">حذف</button></div>`;
    }).join('') || '<p class="hint">لا طلاب بعد. أضف طلابك بأسمائهم الثلاثية هنا ابتداءً، ثم يكتب كل طالب اسمه الثلاثي بنفسه عند بدء اللعب.</p>';
    const pr = this.simple('👩‍🏫 صفحة المعلم', `
      <p class="hint">خصّص اللعبة لمنهجك وفصلك، وأدر قائمة طلابك بأسمائهم الثلاثية؛ يكتب الطلاب أسماءهم الثلاثية كما في القائمة عند بدء اللعب، دون أي أرقام سرية. البيانات محفوظة على هذا الجهاز فقط بلا حساب ولا خادم؛ انقلها برمز التصدير أسفل الصفحة عند الحاجة.</p>
      <div class="formgrid">
        <div class="field"><label>اسم المنهج / المادة</label><input type="text" id="tcur" maxlength="80" value="${esc(st.curriculum)}"></div>
        <div class="field"><label>الصف / الفصل</label><input type="text" id="tgrade" maxlength="80" placeholder="مثال: الصف الثالث الابتدائي — فصل أ" value="${esc(st.grade)}"></div>
        <div class="field"><label>المدرسة</label><input type="text" id="tschool" maxlength="80" value="${esc(st.school)}"></div>
        <div class="field"><label>اسم المعلم</label><input type="text" id="tteacher" maxlength="60" placeholder="مثال: محمد أحمد" value="${esc(st.teacher)}"></div>
        <div class="field"><label>لقب المعلم</label><div class="seg" id="ttitle"><button data-v="الأستاذ">الأستاذ</button><button data-v="الأستاذة">الأستاذة</button></div></div>
        <div class="field"><label>جنس الطالب الافتراضي</label><div class="seg" id="tkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
      </div>
      <div class="btnrow"><button class="primary" id="tsave">حفظ الإعدادات ✔</button></div>
      <div class="field"><label>رابط التخصيص للطلاب (يفتحه الطالب فيكتب اسمه الثلاثي فقط)</label>
        <input type="text" id="tlink" readonly value="${esc(link)}"></div>
      <div class="btnrow"><button class="ghost" id="tcopylink">🔗 نسخ رابط التخصيص</button>
        <button class="ghost" id="tclass">📋 تقرير الفصل: من أتم ومن لم يتم</button>
        <button class="ghost" id="treport">📋 تقرير الطالب الحالي</button></div>
      <h4 class="sech">👥 قائمة الطلاب (${toAr((s.students || []).length)})</h4>
      <div class="stulist">${rows}</div>
      <div class="formgrid">
        <div class="field"><label>${editing ? 'تعديل الطالب' : 'إضافة طالب'} — الاسم الثلاثي</label><input type="text" id="stname" maxlength="40" value="${esc(editing?.name || '')}"></div>
        <div class="field"><label>الصف / الفصل (اختياري)</label><input type="text" id="stgrade" maxlength="40" value="${esc(editing?.grade || st.grade)}"></div>
        <div class="field"><label>الجنس</label><div class="seg" id="stkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
      </div>
      <div class="btnrow"><button class="primary" id="stsave">${editing ? 'حفظ التعديل ✔' : '➕ إضافة الطالب'}</button>
        ${editing ? '<button class="ghost" id="stcancel">إلغاء التعديل</button>' : ''}</div>
      <div class="field"><label>استيراد قائمة دفعة واحدة — كل اسم في سطر، أو: الاسم،الجنس،الصف</label>
        <textarea id="stbulk" class="txtarea" rows="4" placeholder="سارة محمد أحمد،بنت،ثالث أ&#10;خالد علي حسن،ولد،ثالث أ"></textarea></div>
      <div class="btnrow"><button class="ghost" id="stbulkbtn">⬇️ استيراد الأسماء</button></div>
      <h4 class="sech">💾 نقل البيانات بين الأجهزة</h4>
      <div class="field"><label>رمز تصدير الطلاب والتقدم والإعدادات</label>
        <textarea id="texport" class="txtarea" rows="3" readonly>${esc(exportProgress(s))}</textarea></div>
      <div class="btnrow"><button class="ghost" id="tcopyexp">نسخ رمز التصدير</button></div>
      <div class="field"><label>استيراد رمز من جهاز آخر (يستبدل القائمة والتقدم الحاليين)</label>
        <textarea id="timport" class="txtarea" rows="3" placeholder="الصق الرمز هنا"></textarea></div>
      <div class="btnrow"><button class="ghost danger" id="timportbtn">استيراد واستبدال</button></div>`, 'wide');
    const p = this.panel;
    let title = st.teacherTitle, kind = st.studentKind, stuKind = editing?.kind || st.studentKind;
    const seg = (id, get, set) => {
      const box = $(id, p);
      const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get())));
      box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.v); upd(); };
      upd();
    };
    seg('#ttitle', () => title, (v) => (title = v));
    seg('#tkind', () => kind, (v) => (kind = v));
    seg('#stkind', () => stuKind, (v) => (stuKind = v));
    const readSetup = () => normalizeSetup({
      curriculum: $('#tcur', p).value, grade: $('#tgrade', p).value, school: $('#tschool', p).value,
      teacher: $('#tteacher', p).value, teacherTitle: title, studentKind: kind,
    });
    const refreshLink = () => { $('#tlink', p).value = buildSetupUrl(location.href, readSetup()); };
    p.querySelectorAll('#tcur,#tgrade,#tschool,#tteacher').forEach((i) => (i.oninput = refreshLink));
    $('#tsave', p).onclick = () => {
      s.setup = readSetup();
      s.kind = s.setup.studentKind;
      g.persist(); g.previewKind(s.kind); refreshLink();
      $('#texport', p).value = exportProgress(s);
      this.toast('حُفظت إعدادات المعلم والمنهج ✔', 'good');
    };
    $('#tcopylink', p).onclick = () => { s.setup = readSetup(); g.persist(); refreshLink(); this.copyText($('#tlink', p).value, 'نُسخ رابط التخصيص 🔗'); };
    $('#tclass', p).onclick = async () => { await this.classReport(); await this.teacherSetup(editId); this._fin(null); };
    $('#treport', p).onclick = async () => { await this.teacherReport(); await this.teacherSetup(editId); this._fin(null); };
    $('#stsave', p).onclick = async () => {
      const name = cleanDisplayName($('#stname', p).value);
      if (!isTripleName(name)) { this.toast('اكتب اسم الطالب الثلاثي كاملًا حتى يطابق ما يكتبه عند اللعب', 'bad'); return; }
      const dup = (s.students || []).find((x) => x !== editing && normalizeArabicName(x.name) === normalizeArabicName(name));
      if (editing) {
        if (dup && dup.registered !== false) { this.toast('هذا الاسم موجود في القائمة أصلًا', 'bad'); return; }
        editing.name = name; editing.kind = stuKind; editing.grade = $('#stgrade', p).value.trim(); editing.registered = true;
      } else if (dup && dup.registered === false) {
        dup.name = name; dup.kind = stuKind; dup.grade = $('#stgrade', p).value.trim() || dup.grade; dup.registered = true;
      } else if (dup) { this.toast('هذا الطالب موجود في القائمة أصلًا', 'bad'); return; }
      else {
        s.students.push(emptyStudent(name, stuKind, $('#stgrade', p).value.trim()));
      }
      g.persist();
      this.toast(editing ? 'حُفظ تعديل الطالب ✔' : `أُضيف ${name} إلى القائمة ✔`, 'good');
      await this.teacherSetup(); this._fin(null);
    };
    const cancel = $('#stcancel', p);
    if (cancel) cancel.onclick = async () => { await this.teacherSetup(); this._fin(null); };
    p.querySelector('.stulist').onclick = async (e) => {
      const ed = e.target.closest('button[data-edit]'), del = e.target.closest('button[data-del]');
      if (ed) { await this.teacherSetup(ed.dataset.edit); this._fin(null); }
      else if (del) {
        if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = 'تأكيد الحذف؟'; return; }
        s.students = s.students.filter((x) => x.id !== del.dataset.del);
        if (s.activeStudentId === del.dataset.del) {
          s.activeStudentId = s.students[0]?.id || null;
          if (s.activeStudentId) g.switchStudent(s.activeStudentId);
        }
        g.persist();
        await this.teacherSetup(); this._fin(null);
      }
    };
    $('#stbulkbtn', p).onclick = async () => {
      const parsed = parseStudentList($('#stbulk', p).value, kind, $('#tgrade', p).value.trim());
      if (!parsed.length) { this.toast('الصق أسماء الطلاب الثلاثية أولًا، كل اسم في سطر', 'bad'); return; }
      let added = 0, skipped = 0;
      for (const st of parsed) {
        if (!isTripleName(st.name)) { skipped++; continue; }
        const dup = (s.students || []).find((x) => normalizeArabicName(x.name) === normalizeArabicName(st.name));
        if (dup && dup.registered === false) { dup.kind = st.kind; dup.grade = st.grade || dup.grade; dup.registered = true; added++; }
        else if (dup) skipped++;
        else { s.students.push(st); added++; }
      }
      g.persist();
      this.toast(`استُورد ${toAr(added)} طالبًا ✔${skipped ? ` وتُرك ${toAr(skipped)} (مكرر أو غير ثلاثي)` : ''}`, added ? 'good' : 'bad');
      await this.teacherSetup(); this._fin(null);
    };
    $('#tcopyexp', p).onclick = () => { $('#texport', p).value = exportProgress(s); this.copyText($('#texport', p).value, 'نُسخ رمز التصدير 💾'); };
    $('#timportbtn', p).onclick = async () => {
      try {
        const data = importProgress($('#timport', p).value);
        Object.assign(s, data);
        if (s.students.length && !s.students.some((x) => x.id === s.activeStudentId)) s.activeStudentId = s.students[0].id;
        if (s.activeStudentId) g.switchStudent(s.activeStudentId);
        g.persist(); g.previewKind(s.kind); g.refreshWorld?.();
        this.toast('استُوردت قائمة الطلاب والتقدم ✔', 'good');
        await this.teacherSetup(); this._fin(null);
      } catch { this.toast('الرمز غير صالح، تحقق من نسخه كاملًا', 'bad'); }
    };
    return pr;
  }

  /** لوحة مهام الطالب الحالي وحالة كل مهمة. ترجع معرف مهمة للانتقال إليها أو null. */
  missions(canTravel = false) {
    const g = this.g, s = g.save;
    const sum = summarizeMissions(STAGE_ORDER, s.missions || {});
    const rows = sum.rows.map((r, i) => {
      const info = STAGE_INFO[r.id], rec = r.rec;
      const best = rec.bestQuizTotal ? `${toAr(rec.bestQuizCorrect)}/${toAr(rec.bestQuizTotal)}` : '—';
      return `<div class="missionrow"><span class="n">${toAr(i + 1)}</span><span>${info.icon}</span>
        <span class="tt"><b>${esc(info.title)}</b><small>${esc(info.place)} • الحالة: ${STATUS_AR[r.status]} • المحاولات: ${toAr(rec.attempts)} • الأخطاء: ${toAr(rec.mistakes)} • أفضل اختبار: ${best} • المدة: ${esc(fmtDuration(rec.seconds))}</small></span>
        <span class="ss">${'★'.repeat(rec.stars || 0)}${'☆'.repeat(3 - (rec.stars || 0))}</span>
        <span class="lvl">${r.level}${r.status === 'completed' ? ` (${toAr(r.score)}٪)` : ''}</span>
        ${canTravel ? `<button data-go="${r.id}">اذهب</button>` : ''}</div>`;
    }).join('');
    const pr = this.simple('🎯 مهامي وتقدّمي', `
      <p class="hint">${esc(s.name || heroTitle(s.kind))} • أتممتَ ${toAr(sum.completed)} من ${toAr(STAGE_ORDER.length)} مهمة • النسبة العامة ${toAr(sum.pct)}٪ (${sum.grade}) • لآلئ المعرفة ${toAr(s.pearls.length)}/${toAr(PEARLS.length)}</p>
      <div class="stlist">${rows}
      <div class="missionrow soon"><span>🧭</span><span class="tt"><b>مهام قادمة</b><small>المرصد • مختبر المواد • حديقة الحياة • وادي الأرض • حديقة الفيزياء — تُفتح مع منهجك قريبًا</small></span><span class="lvl">قريبًا</span></div></div>
      <div class="btnrow"><button class="ghost" id="mrep">📋 تقرير المعلم</button><button class="ghost" id="mteach">👩‍🏫 صفحة المعلم</button></div>`, 'wide');
    const p = this.panel;
    p.querySelector('.stlist').onclick = (e) => { const b = e.target.closest('button[data-go]'); if (b) this._fin(b.dataset.go); };
    $('#mrep', p).onclick = async () => { await this.teacherReport(); this._fin(null); };
    $('#mteach', p).onclick = async () => { await this.teacherSetup(); this._fin(null); };
    return pr;
  }

  /** تقرير طالب فردي A4 عمودي قابل للطباعة/حفظ PDF. */
  teacherReport(student = null) {
    const s = this.g.save, setup = normalizeSetup(s.setup);
    const stu = student || (s.students || []).find((x) => x.id === s.activeStudentId) || {
      name: s.name, kind: s.kind, grade: setup.grade, stars: s.stars, pearls: s.pearls, missions: s.missions,
    };
    const sum = summarizeMissions(STAGE_ORDER, stu.missions || {});
    const stars = STAGE_ORDER.reduce((a, id) => a + (stu.stars?.[id] || 0), 0);
    const trs = sum.rows.map((r, i) => {
      const info = STAGE_INFO[r.id], rec = r.rec;
      return `<tr><td>${toAr(i + 1)}</td><td>${esc(info.title)}<small>${esc(info.place)}</small></td>
        <td>${STATUS_AR[r.status]}</td><td class="starscell">${'★'.repeat(rec.stars || 0)}${'☆'.repeat(3 - (rec.stars || 0))}</td>
        <td>${toAr(rec.attempts)}</td><td>${toAr(rec.mistakes)}</td>
        <td>${rec.bestQuizTotal ? `${toAr(rec.bestQuizCorrect)}/${toAr(rec.bestQuizTotal)}` : '—'}</td>
        <td>${esc(fmtDuration(rec.seconds))}</td><td>${r.level}${r.status === 'completed' ? `<small>${toAr(r.score)}٪</small>` : ''}</td></tr>`;
    }).join('');
    const names = (list) => list.length ? list.map((r) => esc(STAGE_INFO[r.id].title)).join('، ') : '—';
    const pr = this.simple('📋 تقرير المعلم', `
      <div class="a4 reportpage print-area">
        <header class="rephead"><div><h2>تقرير مستوى الطالب</h2><p>${esc(PACK.title)} — ${esc(PACK.subtitle)}</p></div>
        <div class="repscore"><b>${toAr(sum.pct)}٪</b><span>${sum.grade}</span></div></header>
        <table class="repinfo">
          <tr><th>الطالب</th><td>${esc(stu.name || '—')} (${stu.kind === 'girl' ? 'بنت' : 'ولد'})</td><th>المعلم</th><td>${esc(teacherLabel(setup))}</td></tr>
          <tr><th>المدرسة</th><td>${esc(setup.school || '—')}</td><th>الصف / الفصل</th><td>${esc(stu.grade || setup.grade || '—')}</td></tr>
          <tr><th>المنهج</th><td>${esc(setup.curriculum)}</td><th>التاريخ</th><td>${esc(fmtDate(Date.now()))}</td></tr>
        </table>
        <table class="reptable"><thead><tr><th>#</th><th>المهمة</th><th>الحالة</th><th>النجوم</th><th>المحاولات</th><th>الأخطاء</th><th>أفضل اختبار</th><th>المدة</th><th>المستوى</th></tr></thead>
        <tbody>${trs}</tbody></table>
        <div class="repsum">
          <p><b>المهام المكتملة:</b> ${toAr(sum.completed)} من ${toAr(STAGE_ORDER.length)} &nbsp;•&nbsp; <b>النجوم:</b> ${toAr(stars)} من ${toAr(STAGE_ORDER.length * 3)} &nbsp;•&nbsp; <b>لآلئ المعرفة:</b> ${toAr((stu.pearls || []).length)} من ${toAr(PEARLS.length)} &nbsp;•&nbsp; <b>زمن اللعب:</b> ${esc(fmtDuration(sum.seconds))}</p>
          <p><b>نقاط القوة:</b> ${names(sum.strengths)}</p>
          <p><b>يحتاج إلى دعم / لم يُتم بعد:</b> ${names(sum.support)}</p>
          <p class="repnote">معيار المستوى لكل مهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم؛ متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم أقل من ٦٠٪. البيانات محفوظة على جهاز الطالب فقط.</p>
        </div>
        <footer class="repsign"><span>توقيع ${esc(setup.teacherTitle)}: ${esc(setup.teacher || '........................')}</span><span>التاريخ: ${esc(fmtDate(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="rprint">🖨️ طباعة / حفظ PDF (A4)</button></div>`, 'wide printwrap');
    $('#rprint', this.panel).onclick = () => this.printAs('print-report');
    return pr;
  }

  /** تقرير فصل A4: من أتم من الطلاب ومن لم يتم، إجمالًا ولكل مهمة. */
  classReport() {
    const s = this.g.save, setup = normalizeSetup(s.setup);
    const cls = summarizeClass(s.students || [], STAGE_ORDER);
    const missionHeads = STAGE_ORDER.map((id) => `<th>${esc(STAGE_INFO[id].title)}</th>`).join('');
    const trs = cls.rows.map((r, i) => {
      const cells = r.rows.map((m) => `<td>${m.status === 'completed' ? '✅ أتم' : m.status === 'in-progress' ? '⏳ بدأ ولم يتم' : '⬜ لم يتم'}</td>`).join('');
      return `<tr class="${r.done ? 'done' : 'notdone'}"><td>${toAr(i + 1)}</td><td><b>${esc(r.student.name)}</b><small>${r.student.kind === 'girl' ? 'بنت' : 'ولد'}${r.student.grade ? ' • ' + esc(r.student.grade) : ''}${r.student.registered === false ? ' • ⚠️ غير مسجل في قائمة المعلم' : ''}</small></td>
        ${cells}<td>${toAr(r.completed)}/${toAr(STAGE_ORDER.length)}</td><td>${toAr(r.stars)}/${toAr(STAGE_ORDER.length * 3)}</td>
        <td>${toAr(r.pct)}٪</td><td>${esc(fmtDate(r.lastActivity))}</td><td><b>${r.done ? '✅ أتم' : 'لم يتم'}</b></td></tr>`;
    }).join('') || '<tr><td colspan="9">لا طلاب في القائمة بعد. أضفهم من صفحة المعلم.</td></tr>';
    const notDoneNames = cls.notDone.length
      ? cls.notDone.map((r) => `${esc(r.student.name)} (أتم ${toAr(r.completed)}/${toAr(STAGE_ORDER.length)})`).join('، ')
      : 'لا أحد — جميع الطلاب أتموا 🎉';
    const pr = this.simple('📋 تقرير الفصل', `
      <div class="a4land classpage print-area">
        <header class="rephead"><div><h2>تقرير الفصل: من أتم ومن لم يتم</h2><p>${esc(this.setupLine() || PACK.title)}</p></div>
        <div class="repscore"><b>${toAr(cls.doneCount)}/${toAr(cls.total)}</b><span>أتموا كل المهام</span></div></header>
        <p class="repmeta">المعلم: ${esc(teacherLabel(setup))} &nbsp;•&nbsp; المدرسة: ${esc(setup.school || '—')} &nbsp;•&nbsp; الصف/الفصل: ${esc(setup.grade || '—')} &nbsp;•&nbsp; المنهج: ${esc(setup.curriculum)} &nbsp;•&nbsp; التاريخ: ${esc(fmtDate(Date.now()))}</p>
        <table class="reptable classtable"><thead><tr><th>#</th><th>الطالب</th>${missionHeads}<th>المهام المكتملة</th><th>النجوم</th><th>النسبة</th><th>آخر نشاط</th><th>الحالة</th></tr></thead>
        <tbody>${trs}</tbody></table>
        <div class="repsum">
          <p><b>الملخص:</b> أتم ${toAr(cls.doneCount)} من ${toAr(cls.total)} طالبًا كل المهام، ولم يتم ${toAr(cls.notDone.length)}.</p>
          <p><b>من لم يتموا:</b> ${notDoneNames}</p>
          <p class="repnote">النسبة: ٦٠٪ لأفضل اختبار + ٤٠٪ للنجوم لكل مهمة، وتُحسب المهام غير المكتملة صفرًا. البيانات محفوظة على هذا الجهاز فقط؛ انقلها برمز التصدير من صفحة المعلم.</p>
        </div>
        <footer class="repsign"><span>توقيع ${esc(setup.teacherTitle)}: ${esc(setup.teacher || '........................')}</span><span>التاريخ: ${esc(fmtDate(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="cprint2">🖨️ طباعة / حفظ PDF (A4)</button></div>`, 'wide printwrap');
    $('#cprint2', this.panel).onclick = () => this.printAs('print-class');
    return pr;
  }

  /** شهادة تهنئة نهاية كل مهمة، A4 أفقي، بتوقيع المعلم. */
  stageCertificate(id, stars) {
    const s = this.g.save, setup = normalizeSetup(s.setup), info = STAGE_INFO[id];
    const kind = s.kind;
    const pr = this.simple('🎓 شهادة إتمام مهمة', `
      <div class="a4land certpage print-area"><div class="cert big">
        <div class="certicon">${info.icon}</div>
        <h2>شهادة تهنئة</h2>
        <p>${wellDone(kind)} يا ${heroWord(kind)} العلوم! نشهد بأنّ ${kind === 'girl' ? 'الطالبة' : 'الطالب'}</p>
        <div class="cname">${esc(s.name || heroTitle(kind))}</div>
        <p>قد أتمّ${kind === 'girl' ? 'ت' : ''} بنجاحٍ مهمة <b>${esc(info.title)}</b> في ${esc(setup.curriculum)}${setup.grade ? ` — ${esc(setup.grade)}` : ''}</p>
        <div class="cst">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <p>${esc(PACK.certificate.closing)}</p>
        <div class="certfoot"><span>التاريخ: ${esc(fmtDate(Date.now()))}</span>
        <span>مع تحيات ${esc(teacherLabel(setup))} 🌟</span></div>
      </div></div>
      <div class="btnrow noprint"><button class="primary" id="scok">متابعة اللعب ◀</button>
      <button class="ghost" id="scprint">🖨️ طباعة الشهادة (A4)</button></div>`, 'wide printwrap');
    $('#scok', this.panel).onclick = () => this._fin(null);
    $('#scprint', this.panel).onclick = () => this.printAs('print-cert');
    return pr;
  }


  certificate() {
    const s = this.g.save;
    const total = STAGE_ORDER.reduce((a, id) => a + (s.stars[id] || 0), 0);
    const pr = this.simple('🎉 مبارك!', `<div class="a4land certpage print-area"><div class="cert big">
      <h2>${PACK.certificate.title}</h2>
      <p>نشهد بأنّ ${s.kind === 'girl' ? 'البطلة' : 'البطل'}</p>
      <div class="cname">${esc(s.name || heroTitle(s.kind))}</div>
      <p>${PACK.certificate.body}</p>
      <div class="cst">${'★'.repeat(Math.round(total / STAGE_ORDER.length))}</div>
      <p>مجموع النجوم: ${toAr(total)} من ${toAr(STAGE_ORDER.length * 3)} &nbsp;•&nbsp; لآلئ المعرفة: ${toAr(s.pearls.length)} من ${toAr(PEARLS.length)}</p>
      <p>${PACK.certificate.closing}</p>
      <div class="certfoot"><span>التاريخ: ${esc(fmtDate(Date.now()))}</span><span>مع تحيات ${esc(teacherLabel(s.setup))} 🌟</span></div></div></div>
      <div class="btnrow noprint"><button class="primary" id="cok">متابعة اللعب ◀</button><button class="ghost" id="cprint">🖨️ طباعة الشهادة (A4)</button></div>`, 'wide printwrap');
    $('#cok', this.panel).onclick = () => this._fin(null);
    $('#cprint', this.panel).onclick = () => this.printAs('print-cert');
    return pr;
  }
}

export { T };
