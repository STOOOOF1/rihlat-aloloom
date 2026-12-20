// لعب مهام المنهج داخل عالم الجزيرة نفسه: عناصر كل مهمة مجسمات تفاعلية
// حول بوابتها، واللاعب يمشي ويطير بينها. الاختيار النصي فقط عند محطات
// الرصد، والاختبار الختامي بعد انتهاء لعب العالم (في missions.js).
import * as THREE from 'three';
import { makeLabel, nearFade } from '../engine/fx.js';
import { GATE_SITES } from './mission_gates.js';

const UNIT_COLOR = { U4: 0x0ea5e9, U5: 0x0d9488, U6: 0xd97706 };
const PALETTE = [0x38bdf8, 0x2dd4bf, 0xfbbf24, 0xf472b6];

// منطق نقي قابل للمحاكاة: حكم اختيار واحد داخل أي آلية.
export function judgeChoice(item, chosen, wrongBefore) {
  if (chosen === item.answer) return { ok: true, firstTry: wrongBefore === 0, assisted: wrongBefore >= 3 };
  return { ok: false, hintLevel: Math.min(3, wrongBefore + 1), reveal: wrongBefore + 1 >= 3, narrow: wrongBefore + 1 === 2 };
}
export function mechanicKind(mechanicId) {
  return {
    'observe-record': 'station', 'motion-gates': 'gates', 'sequence-order': 'stations-order',
    'flight-explore': 'flight', 'gentle-race': 'race', 'single-var-lab': 'lab',
    'collect-classify': 'classify', 'route-deliver': 'deliver', 'match-pairs': 'match',
    'build-assemble': 'build',
  }[mechanicId] || 'station';
}

const GEO = {
  pad: new THREE.CylinderGeometry(1.9, 2.2, 0.35, 24),
  orb: new THREE.SphereGeometry(0.85, 18, 14),
  box: new THREE.BoxGeometry(1.7, 1.7, 1.7),
  pillar: new THREE.CylinderGeometry(0.32, 0.42, 4.6, 10),
  arch: new THREE.TorusGeometry(2.1, 0.26, 10, 24, Math.PI),
  ring: new THREE.RingGeometry(1.7, 2.15, 36),
  cone: new THREE.ConeGeometry(1.1, 2.2, 12),
  token: new THREE.OctahedronGeometry(0.8),
};
const mat = (c, e = 0.35, op = 1) => new THREE.MeshStandardMaterial({
  color: c, roughness: 0.45, metalness: 0.12, emissive: c, emissiveIntensity: e,
  transparent: op < 1, opacity: op,
});

export class MissionPlay {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.group = null;
    this.nodes = [];       // عقد الخيارات الحالية
    this.labels = [];
    this.carrying = false;
    this.matched = false;
    this.shake = new Map();
    this.buildHud();
    window.ALOLOOM_WORLD_MISSION = {
      start: (payload) => this.start(payload),
      cancel: () => this.cancel(),
      get active() { return false; },
    };
    const self = this;
    Object.defineProperty(window.ALOLOOM_WORLD_MISSION, 'active', { get: () => self.active });
  }

  buildHud() {
    const css = document.createElement('style');
    css.textContent = [
      '#mwHud{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9200;width:min(760px,94vw);',
      'font-family:Tajawal,Cairo,sans-serif;color:#0a3f4a;background:rgba(255,255,255,.94);border:3px solid #38bdf8;',
      'border-radius:20px;padding:10px 16px 12px;box-shadow:0 12px 32px rgba(2,60,90,.28);display:none}',
      '#mwHud .t{font-weight:900;font-size:18px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}',
      '#mwHud .p{font-weight:800;font-size:clamp(16px,2.6vw,21px);line-height:1.75;margin-top:2px}',
      '#mwHud .bar{height:11px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:7px}',
      '#mwHud .bar i{display:block;height:100%;background:linear-gradient(90deg,#0ea5e9,#2dd4bf,#f0ad2e);transition:width .4s}',
      '#mwHud .feed{font-weight:900;line-height:1.7;margin-top:6px;display:none}',
      '#mwHud .feed.ok{display:block;color:#166534}#mwHud .feed.no{display:block;color:#9a3412}',
      '#mwCancel{position:fixed;top:12px;right:12px;z-index:9201;display:none;font-family:Tajawal,Cairo,sans-serif;',
      'font-weight:900;background:#fff;color:#b91c1c;border:3px solid #fca5a5;border-radius:999px;padding:10px 18px;cursor:pointer}',
      '@media(max-width:640px){#mwHud{top:64px}#mwCancel{top:8px}}',
    ].join('');
    document.head.appendChild(css);
    this.hud = document.createElement('div'); this.hud.id = 'mwHud'; this.hud.dir = 'rtl';
    this.hud.innerHTML = '<div class="t"><span id="mwTitle"></span><span id="mwCount"></span></div>' +
      '<div class="p" id="mwPrompt"></div><div class="bar"><i id="mwBar"></i></div><div class="feed" id="mwFeed"></div>';
    document.body.appendChild(this.hud);
    this.cancelBtn = document.createElement('button');
    this.cancelBtn.id = 'mwCancel'; this.cancelBtn.type = 'button';
    this.cancelBtn.textContent = '✕ إلغاء المهمة والعودة للبوابة';
    this.cancelBtn.onclick = () => this.cancel();
    document.body.appendChild(this.cancelBtn);
  }

  start(payload) {
    const { mission, items, optionsFor, onDone, onCancel } = payload;
    const site = GATE_SITES.find((g) => g.id === mission.id);
    if (!site || !items.length) return false;
    this.clear();
    this.mission = mission; this.items = items; this.optionsFor = optionsFor;
    this.onDone = onDone; this.onCancel = onCancel; this.site = site;
    this.kind = mechanicKind(mission.mechanicId);
    this.idx = 0; this.firstTry = 0; this.mistakes = 0; this.assisted = 0;
    this.started = Date.now(); this.active = true;
    this.color = UNIT_COLOR[mission.id.slice(0, 2)] || 0x0ea5e9;
    this.group = new THREE.Group(); this.game.scene.add(this.group);
    this.hud.style.display = 'block'; this.cancelBtn.style.display = 'block';
    this.hud.querySelector('#mwTitle').textContent = `${mission.icon} ${mission.title} — ${site.zone}`;
    if (this.game.missionGates) this.game.missionGates.teleport(mission.id);
    if (this.kind === 'flight') this.game.player.setFlying(true);
    this.game.ui.toast(`📖 ${mission.story}`, 'gold', 7);
    this.spawnItem();
    return true;
  }

  clear() {
    if (this.group) { this.game.scene.remove(this.group); this.group = null; }
    this.nodes = []; this.labels = []; this.carrying = false; this.matched = false;
    this.center = null; this.token = null; this.structure = null;
  }

  cancel() {
    if (!this.active) return;
    this.active = false; this.clear();
    this.hud.style.display = 'none'; this.cancelBtn.style.display = 'none';
    this.game.ui.setPrompt(null);
    if (this.game.missionGates && this.site) this.game.missionGates.teleport(this.site.id);
    const cb = this.onCancel; this.onCancel = null; if (cb) cb();
  }

  finish() {
    this.active = false; this.clear();
    this.hud.style.display = 'none'; this.cancelBtn.style.display = 'none';
    const stats = { firstTry: this.firstTry, mistakes: this.mistakes, assisted: this.assisted, total: this.items.length };
    const cb = this.onDone; this.onDone = null; if (cb) cb(stats);
  }

  // مواقع حول البوابة: قوس أمامها باتجاه الساحة، نصف قطر بحسب الآلية.
  spot(angle, radius, lift = 0) {
    const s = this.site;
    const base = Math.atan2(-s.x, 30 - s.z);
    const a = base + angle;
    const x = s.x + Math.sin(a) * radius, z = s.z + Math.cos(a) * radius;
    return new THREE.Vector3(x, this.game.world.heightAt(x, z) + lift, z);
  }

  addLabel(text, pos, scale = 0.72, bg = 'rgba(8,47,64,.88)') {
    const label = makeLabel(text, { scale, bg, maxWidth: 560 });
    label.position.copy(pos); this.group.add(label); this.labels.push(label);
    return label;
  }

  buildCenter(item) {
    const pos = this.spot(0, 10);
    const g = new THREE.Group(); g.position.copy(pos);
    const device = new THREE.Mesh(GEO.box, mat(this.color, 0.25));
    device.position.y = 1.1; device.castShadow = true; g.add(device);
    const top = new THREE.Mesh(GEO.orb, mat(0xffd45a, 0.8));
    top.position.y = 2.9; g.add(top);
    const ring = new THREE.Mesh(GEO.ring, new THREE.MeshBasicMaterial({ color: this.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.15; g.add(ring);
    this.group.add(g);
    this.center = { group: g, device, top, pos: pos.clone() };
    const titles = {
      station: '🔭 محطة رصد', lab: '🧪 جهاز تجربة — بدّل المتغير عند الألواح',
      classify: '🧺 العنصر المطلوب تصنيفه', deliver: '📦 التقط العنصر ووصّله',
      match: '🃏 بطاقة المطابقة', build: '🏗️ هيكل البناء', 'stations-order': '🪜 محطات الترتيب',
      gates: '🚪 اعبر البوابة الصحيحة', flight: '🕊️ حلّق والتقط الإجابة الصحيحة', race: '🏁 نقطة التفتيش التالية',
    };
    this.addLabel(titles[this.kind] || mission0(this.mission), pos.clone().add(new THREE.Vector3(0, 5.2, 0)), 0.8);
    if (['classify', 'deliver', 'match'].includes(this.kind)) {
      this.token = new THREE.Mesh(GEO.token, mat(0xf0ad2e, 0.85));
      this.token.position.copy(pos).add(new THREE.Vector3(0, 2.2, 0));
      this.group.add(this.token);
      this.addLabel(item.prompt, pos.clone().add(new THREE.Vector3(0, 4.1, 0)), 0.66, 'rgba(120,53,15,.9)');
    }
    if (this.kind === 'build') {
      this.structure = new THREE.Group(); this.structure.position.copy(pos);
      for (let i = 0; i < 4; i++) {
        const slot = new THREE.Mesh(GEO.box, mat(0xcbd5e1, 0.05, 0.45));
        slot.position.set((i % 2 - 0.5) * 2.2, 0.9 + Math.floor(i / 2) * 2.0, 0);
        this.structure.add(slot);
      }
      this.group.add(this.structure);
    }
  }

  spawnItem() {
    const keep = this.group;
    this.clear(); this.group = keep;
    const item = this.items[this.idx];
    this.item = item; this.wrong = 0; this.carrying = false; this.matched = false;
    this.lockT = 0;
    const opts = this.optionsFor(item);
    this.buildCenter(item);
    const n = opts.length;
    opts.forEach((opt, i) => {
      const t = n === 1 ? 0 : (i / (n - 1) - 0.5);
      let pos, node = { value: opt, correct: opt === item.answer, disabled: false, revealed: false };
      const g = new THREE.Group();
      if (this.kind === 'gates' || this.kind === 'race') {
        pos = this.spot(t * 1.5, this.kind === 'race' ? 20 + (this.idx % 3) * 6 : 17);
        for (const sx of [-2.1, 2.1]) {
          const p = new THREE.Mesh(GEO.pillar, mat(PALETTE[i % 4], 0.4));
          p.position.set(sx, 2.3, 0); p.castShadow = true; g.add(p);
        }
        const arch = new THREE.Mesh(GEO.arch, mat(PALETTE[i % 4], 0.55));
        arch.position.y = 4.6; g.add(arch);
        const veil = new THREE.Mesh(new THREE.CircleGeometry(1.95, 28),
          new THREE.MeshBasicMaterial({ color: PALETTE[i % 4], transparent: true, opacity: 0.28, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
        veil.position.y = 2.4; g.add(veil); node.veil = veil;
      } else if (this.kind === 'flight') {
        pos = this.spot(t * 1.9, 18 + (i % 2) * 7, 10 + (i % 3) * 3.2);
        const orb = new THREE.Mesh(GEO.orb, mat(PALETTE[i % 4], 0.95));
        orb.scale.setScalar(1.35); g.add(orb); node.orb = orb;
        const halo = new THREE.Mesh(GEO.ring, new THREE.MeshBasicMaterial({ color: PALETTE[i % 4], transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
        g.add(halo); node.halo = halo;
      } else {
        const radius = this.kind === 'stations-order' ? 15 : 16.5;
        pos = this.spot(t * 1.65, radius);
        const pad = new THREE.Mesh(GEO.pad, mat(PALETTE[i % 4], 0.45));
        pad.position.y = 0.18; pad.castShadow = true; g.add(pad); node.pad = pad;
        const shape = this.kind === 'classify' ? GEO.box : this.kind === 'build' ? GEO.token : GEO.cone;
        const body = new THREE.Mesh(shape, mat(PALETTE[i % 4], 0.6));
        body.position.y = 1.7; body.castShadow = true; g.add(body); node.body = body;
        if (this.kind === 'stations-order') {
          const num = makeLabel(String(i + 1), { scale: 0.9, bg: 'rgba(8,47,64,.9)' });
          num.position.y = 4.6; g.add(num); this.labels.push(num);
        }
      }
      g.position.copy(pos);
      g.rotation.y = Math.atan2(this.site.x - pos.x, this.site.z - pos.z);
      this.group.add(g);
      node.group = g; node.pos = pos.clone(); node.phase = Math.random() * 6.28;
      node.label = this.addLabel(opt, pos.clone().add(new THREE.Vector3(0, this.kind === 'flight' ? 2.6 : 5.6, 0)), 0.7);
      this.nodes.push(node);
    });
    this.updateHud('');
  }

  updateHud(feed, ok) {
    const m = this.mission, item = this.item;
    this.hud.querySelector('#mwCount').textContent =
      `العنصر ${this.idx + 1} من ${this.items.length}` +
      (this.kind === 'race' ? ` • ⏱ ${Math.round((Date.now() - this.started) / 1000)} ث` : '');
    const verbs = {
      station: 'اذهب إلى محطة الرصد ثم قف على لوح القراءة الصحيحة واضغط E',
      gates: 'اعبر بنفسك البوابة التي تحمل الإجابة الصحيحة',
      'stations-order': 'قف على محطة الخطوة الصحيحة التالية واضغط E',
      flight: 'حلّق بالحمامة والمس الكرة المضيئة الصحيحة',
      race: 'اسرع بلطف إلى نقطة التفتيش الصحيحة واعبرها',
      lab: 'بدّل المتغير بالوقوف على اللوح الصحيح واضغط E وشاهد النتيجة',
      classify: this.carrying ? 'الآن أودع العنصر في الصندوق الصحيح واضغط E' : 'المس العنصر في المنتصف لالتقاطه',
      deliver: this.carrying ? 'وصّل العنصر إلى نقطة التسليم الصحيحة واضغط E' : 'المس العنصر في المنتصف لحمله',
      match: this.matched ? 'الآن زر البطاقة المطابقة واضغط E' : 'زر بطاقة المطابقة في المنتصف أولًا واضغط E',
      build: 'اختر القطعة الصحيحة بالوقوف عليها واضغط E لتثبيتها في الهيكل',
    };
    this.hud.querySelector('#mwPrompt').textContent =
      `${item.group ? item.group + ' • ' : ''}${item.prompt} — ${verbs[this.kind]}`;
    this.hud.querySelector('#mwBar').style.width = Math.round(this.idx / this.items.length * 100) + '%';
    const f = this.hud.querySelector('#mwFeed');
    f.className = 'feed' + (feed ? (ok ? ' ok' : ' no') : '');
    f.textContent = feed || '';
    this.game.ui.setObjective(`${m.icon} ${m.title}`, verbs[this.kind]);
    this.game.navTarget = this.center ? { x: this.center.pos.x, z: this.center.pos.z } : null;
  }

  choose(node) {
    if (!this.active || node.disabled || this.lockT > 0) return;
    const verdict = judgeChoice(this.item, node.value, this.wrong);
    if (verdict.ok) {
      if (verdict.firstTry) this.firstTry += 1;
      if (verdict.assisted) this.assisted += 1;
      this.lockT = 1.0;
      node.group.scale.setScalar(1.18);
      if (this.center) { this.center.top.material = mat(0x22c55e, 1.1); this.center.device.rotation.y += Math.PI / 2; }
      if (this.kind === 'build' && this.structure) {
        const slot = this.structure.children[this.idx % 4];
        if (slot) slot.material = mat(0xf0ad2e, 0.95);
      }
      if (this.game.particles) this.game.particles.burst(node.pos.clone().add(new THREE.Vector3(0, 2.5, 0)), 0xffd45a, 42, 6, 1.4, 0.5, 3);
      const praise = this.mission.praise.length
        ? this.mission.praise[Math.floor(Math.random() * this.mission.praise.length)] : 'أحسنت!';
      this.updateHud(`🌟 ${praise}`, true);
      this.game.ui.toast(`🌟 ${praise}`, 'gold', 2.4);
      setTimeout(() => {
        if (!this.active) return;
        this.idx += 1;
        if (this.idx >= this.items.length) this.finish(); else this.spawnItem();
      }, 950);
    } else {
      this.wrong += 1; this.mistakes += 1;
      node.disabled = true;
      this.shake.set(node, 0.55);
      node.group.traverse((o) => { if (o.material && o.material.color) o.material = mat(0x94a3b8, 0.05, 0.55); });
      if (node.label) node.label.material.opacity = 0.35;
      const hint = this.mission.hints[Math.min(2, this.wrong - 1)] || 'فكّر مرة أخرى بهدوء.';
      let feed = `💡 تلميح ${verdict.hintLevel}: ${hint}`;
      if (verdict.narrow) {
        const alive = this.nodes.filter((x) => !x.disabled);
        alive.filter((x) => !x.correct).slice(1).forEach((x) => {
          x.disabled = true; x.group.traverse((o) => { if (o.material) o.material.opacity = 0.3; });
          if (x.label) x.label.material.opacity = 0.3;
        });
        feed += ' — بقي خياران مضيئان في الجزيرة.';
      }
      if (verdict.reveal) {
        const right = this.nodes.find((x) => x.correct);
        if (right) {
          right.disabled = false; right.revealed = true;
          right.group.scale.setScalar(1.22);
          if (right.label) right.label.material.opacity = 1;
          this.game.navTarget = { x: right.pos.x, z: right.pos.z };
        }
        feed += ' — الإجابة الصحيحة مضيئة وكبيرة، اذهب إليها بنفسك.';
      }
      this.updateHud(feed, false);
      this.game.ui.toast(feed, 'bad', 4.5);
    }
  }

  update(dt, t) {
    if (!this.active) return false;
    if (this.lockT > 0) this.lockT -= dt;
    const p = this.game.player.pos, cam = this.game.camera.position;
    for (const label of this.labels) {
      const d = cam.distanceTo(label.getWorldPosition(new THREE.Vector3()));
      label.material.opacity = Math.min(label.material.opacity || 1, nearFade(d) || 0.001);
      if (nearFade(d) > 0.9 && label.material.opacity < 0.9) label.material.opacity = 1;
      label.visible = label.material.opacity > 0.01;
    }
    if (this.center) {
      this.center.top.position.y = 2.9 + Math.sin(t * 2.6) * 0.22;
      this.center.top.rotation.y = t * 1.4;
    }
    if (this.token && !this.carrying) this.token.rotation.y = t * 2;
    if (this.token && this.carrying) {
      this.token.position.set(p.x, p.y + 2.6 + Math.sin(t * 4) * 0.15, p.z);
      this.token.rotation.y = t * 3;
    }
    // الالتقاط / المطابقة من المنتصف
    if (this.center && ['classify', 'deliver', 'match'].includes(this.kind)) {
      const d = Math.hypot(p.x - this.center.pos.x, p.z - this.center.pos.z);
      const ready = this.kind === 'match' ? this.matched : this.carrying;
      if (!ready && d < 3.4) {
        this.game.ui.setPrompt(this.kind === 'match' ? '🃏 اضغط E لقراءة بطاقة المطابقة' : '📦 اضغط E لالتقاط العنصر');
        if (this.game.input.take('interact')) {
          if (this.kind === 'match') this.matched = true; else this.carrying = true;
          this.updateHud(this.kind === 'match' ? 'قرأت البطاقة، الآن ابحث عن مطابقتها.' : 'حملت العنصر، الآن إلى مكانه الصحيح.', true);
        }
        return true;
      }
    }
    let nearest = null, nd = 3.6;
    for (const node of this.nodes) {
      const bob = this.kind === 'flight' ? Math.sin(t * 2 + node.phase) * 0.35 : 0;
      if (node.orb) node.orb.position.y = bob;
      if (node.halo) { node.halo.rotation.x = t * 1.6 + node.phase; node.halo.position.y = bob; }
      if (node.body) node.body.rotation.y = t * 0.9 + node.phase;
      if (node.veil) node.veil.material.opacity = node.disabled ? 0.06 : 0.22 + 0.12 * Math.sin(t * 3 + node.phase);
      const sh = this.shake.get(node);
      if (sh > 0) {
        this.shake.set(node, sh - dt);
        node.group.position.x = node.pos.x + Math.sin(t * 42) * 0.16 * sh;
      } else node.group.position.x = node.pos.x;
      if (node.disabled) continue;
      const d = this.kind === 'flight'
        ? p.distanceTo(node.pos) : Math.hypot(p.x - node.pos.x, p.z - node.pos.z);
      const reach = this.kind === 'flight' ? 3.4 : (this.kind === 'gates' || this.kind === 'race') ? 2.5 : 3.4;
      if (d < reach && d < nd + 1) { nearest = node; nd = d; }
    }
    if (nearest) {
      const needsCarry = ['classify', 'deliver'].includes(this.kind) && !this.carrying;
      const needsMatch = this.kind === 'match' && !this.matched;
      if (needsCarry || needsMatch) {
        this.game.ui.setPrompt(needsMatch ? '🃏 زر بطاقة المطابقة في المنتصف أولًا' : '📦 التقط العنصر من المنتصف أولًا', true);
      } else if (this.kind === 'gates' || this.kind === 'race' || this.kind === 'flight') {
        this.choose(nearest); // العبور / اللمس أثناء الطيران هو الاختيار نفسه
      } else {
        this.game.ui.setPrompt(`✋ ${nearest.value} — ${this.game.input.isTouch ? 'المس زر التفاعل' : 'اضغط E'} للاختيار في العالم`);
        if (!this.game.ui.busy && this.game.input.take('interact')) this.choose(nearest);
      }
    } else {
      this.game.ui.setPrompt(null);
    }
    if (this.kind === 'race' && this.frameCount !== Math.floor(t)) {
      this.frameCount = Math.floor(t); this.updateHud(this.hud.querySelector('#mwFeed').textContent,
        this.hud.querySelector('#mwFeed').classList.contains('ok'));
    }
    return true;
  }
}
function mission0(m) { return m.title; }
