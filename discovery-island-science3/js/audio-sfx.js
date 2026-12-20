/* audio-sfx.js — مؤثرات طبيعية فقط عبر Web Audio: رياح، ماء، طرق شوكة رنانة، نقرة خشبية، رنين نجاح بسيط.
   لا موسيقى ولا ألحان ولا آلات موسيقية: كل صوت نبضة واحدة قصيرة أو ضجيج مُرشّح. */
(function () {
  'use strict';
  var DI = (window.DI = window.DI || {});
  var ctx = null, master = null, windNode = null, windGain = null, noiseBuf = null;

  function enabled() { return !DI.store || DI.store.settings().sound !== false; }
  function ac() {
    if (!enabled()) return null;
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); } catch (e) { return null; }
      master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function noise(dur, filterType, freq, q, vol, attack) {
    var c = ac(); if (!c) return;
    var t = c.currentTime;
    var src = c.createBufferSource(); src.buffer = noiseBuf;
    var f = c.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q || 1;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  // نبضة رنين واحدة تتلاشى (مثل طرق شوكة رنانة أو جسم معدني)
  function ping(freq, dur, vol, type) {
    var c = ac(); if (!c) return;
    var t = c.currentTime;
    var o = c.createOscillator(); o.type = type || 'sine'; o.frequency.value = freq;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }

  var Sfx = {
    unlock: function () { ac(); },
    // نقرة خشبية قصيرة
    click: function () { noise(0.06, 'bandpass', 1800, 4, 0.35); },
    // نقرة خشبية أعمق للتنبيه اللطيف عند الخطأ (بلا صوت سلبي حاد)
    soft: function () { noise(0.12, 'bandpass', 500, 3, 0.3); },
    // رنين نجاح بسيط: نبضة واحدة بنغمتين متزامنتين (جرس قصير)، ليست لحنًا
    success: function () { ping(880, 0.7, 0.14); ping(1320, 0.5, 0.06); },
    // رنين أطول عند إتمام المهمة (نبضة واحدة)
    complete: function () { ping(660, 1.4, 0.16); ping(990, 1.1, 0.08); ping(1320, 0.8, 0.04); },
    // ماء: قطرات وفقاعات
    water: function () {
      for (var i = 0; i < 4; i++) (function (k) { setTimeout(function () { noise(0.08, 'bandpass', 700 + Math.random() * 900, 8, 0.25); }, k * 70); })(i);
    },
    splash: function () { noise(0.5, 'lowpass', 1400, 0.7, 0.4, 0.01); },
    // هبة رياح قصيرة
    gust: function () { noise(1.2, 'bandpass', 600, 0.8, 0.25, 0.3); },
    // طرق الشوكة الرنانة: freq للحدة، vol للشدة
    fork: function (freq, vol) { ping(freq || 440, 1.8, vol == null ? 0.2 : vol); noise(0.03, 'highpass', 3000, 1, 0.1); },
    // نقر رباط مطاطي أو مسطرة: اهتزاز قصير
    twang: function (freq, vol, dur) { ping(freq || 220, dur || 0.6, vol == null ? 0.2 : vol, 'triangle'); },
    stopTone: function () { if (master && ctx) { var t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(0.0001, t); master.gain.linearRampToValueAtTime(0.5, t + 0.15); } },
    // رياح الطيران المستمرة: شدتها تتبع السرعة
    flightWind: function (level) {
      var c = ac(); if (!c) return;
      if (!windNode) {
        windNode = c.createBufferSource(); windNode.buffer = noiseBuf; windNode.loop = true;
        var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.6;
        windGain = c.createGain(); windGain.gain.value = 0;
        windNode.connect(f); f.connect(windGain); windGain.connect(master); windNode.start();
      }
      windGain.gain.setTargetAtTime(Math.max(0, Math.min(0.25, level || 0)), c.currentTime, 0.3);
    },
    setEnabled: function (on) {
      DI.store.setSetting('sound', !!on);
      if (!on && ctx) { if (windGain) windGain.gain.value = 0; ctx.suspend(); }
      if (on && ctx) ctx.resume();
    }
  };
  DI.sfx = Sfx;
})();
