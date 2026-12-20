/* storage.js — حفظ الاسم الثلاثي والتقدم والنجوم واللآلئ وبيانات تحليل المعلم في localStorage */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var KEY = 'di-science3-v1';

  function normalizeName(n) {
    return String(n || '')
      .replace(/[\u064B-\u0652\u0640]/g, '') // تشكيل وتطويل
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة(\s|$)/g, 'ه$1').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ').trim();
  }
  function cleanName(n) { return String(n || '').replace(/\s+/g, ' ').trim(); }
  function isTriple(n) {
    var parts = cleanName(n).split(' ').filter(Boolean);
    return parts.length >= 3 && parts.every(function (p) { return /^[\u0600-\u06FF]{2,}$/.test(p); });
  }

  function blank() {
    return { version: 1, current: null, students: {}, settings: { teacherCode: '1448', unlockedUnits: [], unlockAll: false, sound: true } };
  }
  var db;
  function load() {
    try { db = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { db = blank(); }
    var b = blank();
    db.settings = Object.assign(b.settings, db.settings || {});
    db.students = db.students || {};
    return db;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; }
  }
  load();

  function newStudent(name) {
    var now = new Date().toISOString();
    return { name: cleanName(name), created: now, lastSeen: now, missions: {}, pearls: [], totalSeconds: 0 };
  }

  var Store = {
    normalizeName: normalizeName,
    isTriple: isTriple,
    reload: load,
    settings: function () { return db.settings; },
    setSetting: function (k, v) { db.settings[k] = v; save(); },
    students: function () { return db.students; },
    current: function () { return db.current ? db.students[db.current] || null : null; },
    currentKey: function () { return db.current; },
    login: function (name) {
      var key = normalizeName(name);
      if (!db.students[key]) db.students[key] = newStudent(name);
      db.students[key].lastSeen = new Date().toISOString();
      db.current = key; save();
      return db.students[key];
    },
    logout: function () { db.current = null; save(); },
    mission: function (id, student) {
      var s = student || Store.current();
      return s && s.missions[id] ? s.missions[id] : null;
    },
    // تسجيل محاولة مكتملة لمهمة: نحتفظ بأفضل نتيجة وسجل المحاولات
    recordMission: function (id, r) {
      var s = Store.current(); if (!s) return null;
      var m = s.missions[id] || { attempts: 0, bestStars: 0, bestQuiz: 0, completed: false, history: [] };
      m.attempts++;
      m.lastDate = new Date().toISOString();
      m.level = r.level;
      m.last = { stars: r.stars, quiz: r.quiz, acc: r.acc, errors: r.errors, hints: r.hints, seconds: r.seconds, level: r.level, quizAnswers: r.quizAnswers };
      if (r.stars > m.bestStars) m.bestStars = r.stars;
      if (r.quiz > m.bestQuiz) m.bestQuiz = r.quiz;
      if (r.stars >= 1) { m.completed = true; if (!m.firstCompleted) m.firstCompleted = m.lastDate; }
      // المؤشرات: نجمع عبر المحاولات (صحيح/مجموع) ونحفظ آخر محاولة منفصلة
      m.indicators = m.indicators || {};
      Object.keys(r.indicators || {}).forEach(function (k) {
        var a = m.indicators[k] || { c: 0, t: 0 }; var b = r.indicators[k];
        a.c += b.c; a.t += b.t; m.indicators[k] = a;
      });
      m.lastIndicators = r.indicators;
      m.history.push({ date: m.lastDate, stars: r.stars, quiz: r.quiz, acc: r.acc, level: r.level, seconds: r.seconds });
      if (m.history.length > 20) m.history.shift();
      s.missions[id] = m;
      s.totalSeconds = (s.totalSeconds || 0) + (r.seconds || 0);
      if (r.pearl && s.pearls.indexOf(id) < 0) s.pearls.push(id);
      save();
      return m;
    },
    totalStars: function (student) {
      var s = student || Store.current(); if (!s) return 0;
      return Object.keys(s.missions).reduce(function (a, k) { return a + (s.missions[k].bestStars || 0); }, 0);
    },
    // تصدير/استيراد
    exportStudent: function (key) {
      var s = db.students[key || db.current];
      return JSON.stringify({ type: 'di-science3-student', version: 1, exported: new Date().toISOString(), student: s }, null, 2);
    },
    exportAll: function () {
      return JSON.stringify({ type: 'di-science3-class', version: 1, exported: new Date().toISOString(), students: db.students, settings: { unlockedUnits: db.settings.unlockedUnits, unlockAll: db.settings.unlockAll } }, null, 2);
    },
    importJSON: function (text) {
      var data = JSON.parse(text); var list = [];
      if (data.type === 'di-science3-student' && data.student) list = [data.student];
      else if (data.type === 'di-science3-class' && data.students) list = Object.keys(data.students).map(function (k) { return data.students[k]; });
      else throw new Error('ملف غير معروف');
      var n = 0;
      list.forEach(function (st) {
        if (!st || !st.name) return;
        var key = normalizeName(st.name);
        var cur = db.students[key];
        if (!cur) { db.students[key] = st; n++; return; }
        // دمج: نأخذ الأفضل لكل مهمة
        Object.keys(st.missions || {}).forEach(function (id) {
          var a = cur.missions[id], b = st.missions[id];
          if (!a || (b.bestStars || 0) > (a.bestStars || 0) || ((b.bestStars || 0) === (a.bestStars || 0) && (b.attempts || 0) > (a.attempts || 0))) cur.missions[id] = b;
        });
        (st.pearls || []).forEach(function (p) { if (cur.pearls.indexOf(p) < 0) cur.pearls.push(p); });
        n++;
      });
      save();
      return n;
    },
    deleteStudent: function (key) { delete db.students[key]; if (db.current === key) db.current = null; save(); },
    save: save
  };
  DI.store = Store;
})();
