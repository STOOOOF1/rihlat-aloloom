// بوابات مهام المنهج الست عشرة داخل الجزيرة ثلاثية الأبعاد.
// كل بوابة في منطقتها المسماة بوثيقة التصميم، بحالة بصرية:
// مقفلة باهتة بقفل، مفتوحة متوهجة نابضة، مكتملة بنجومها وشعاع نور.
// الاقتراب مشيًا أو طيرانًا يعرض التلميح، وE/اللمس يشغّل المهمة نفسها
// من محرك missions.js دون تكرار منطق اللعب.
import * as THREE from 'three';
import { makeLabel, nearFade } from '../engine/fx.js';

const UNIT_COLOR = { U4: 0x0ea5e9, U5: 0x0d9488, U6: 0xd97706 };
const UNLOCK = {
  'U4-C7-L1': [], 'U4-C7-L2': ['U4-C7-L1'], 'U4-C8-L1': ['U4-C7-L1'],
  'U4-C8-L2': ['U4-C8-L1'], 'U4-CAP': ['U4-C7-L1', 'U4-C7-L2', 'U4-C8-L1', 'U4-C8-L2'],
  'U5-C9-L1': ['U4-CAP'], 'U5-C9-L2': ['U5-C9-L1'], 'U5-C10-L1': ['U5-C9-L2'],
  'U5-C10-L2': ['U5-C10-L1'], 'U5-CAP': ['U5-C10-L2'],
  'U6-C11-L1': ['U5-CAP'], 'U6-C11-L2': ['U6-C11-L1'],
  'U6-C12-L1': ['U6-C11-L2'], 'U6-C12-L2': ['U6-C11-L2'], 'U6-C12-L3': ['U6-C11-L2'],
  'U6-CAP': ['U6-C12-L1', 'U6-C12-L2', 'U6-C12-L3'],
};

// المواقع على جغرافيا الجزيرة الحالية: المرصد شمالًا على التلة، الواحة
// جنوب غرب عند البركة، وادي الأرض غربًا، حديقة الحياة شمال شرق،
// مختبر المواد جنوب شرق، حديقة الفيزياء شرقًا، ساحة الاكتشاف في المنتصف.
export const GATE_SITES = [
  { id: 'U4-C7-L1', icon: '🌡️', title: 'محطة الراصد الصغير', zone: 'المرصد', x: 20, z: -166 },
  { id: 'U4-C7-L2', icon: '⛈️', title: 'بوابات الأمان في العاصفة', zone: 'وادي الأرض', x: -146, z: -56 },
  { id: 'U4-C8-L1', icon: '💧', title: 'رحلة القطرة المضيئة', zone: 'واحة الماء والطقس', x: -82, z: 166 },
  { id: 'U4-C8-L2', icon: '🍂', title: 'أجنحة الفصول الأربعة', zone: 'حديقة الحياة', x: 140, z: -102 },
  { id: 'U4-CAP', icon: '🛡️', title: 'درع الجزيرة الجوي', zone: 'ساحة الاكتشاف', x: 16, z: 20 },
  { id: 'U5-C9-L1', icon: '⚖️', title: 'ميزان الكنوز الخفية', zone: 'مختبر المواد', x: 86, z: 142 },
  { id: 'U5-C9-L2', icon: '🧊', title: 'كنوز الشاطئ الثلاثة', zone: 'واحة الماء والطقس', x: -104, z: 164 },
  { id: 'U5-C10-L1', icon: '🧲', title: 'مصنع الفصل والذوبان', zone: 'وادي الأرض', x: -166, z: 2 },
  { id: 'U5-C10-L2', icon: '🧪', title: 'كاشف التحولات العجيبة', zone: 'مختبر المواد', x: 106, z: 160 },
  { id: 'U5-CAP', icon: '🔑', title: 'مفاتيح المختبر الأعظم', zone: 'مختبر المواد', x: 96, z: 136 },
  { id: 'U6-C11-L1', icon: '🏗️', title: 'طريق الشغل الحقيقي', zone: 'ساحة الاكتشاف', x: -18, z: 18 },
  { id: 'U6-C11-L2', icon: '⚙️', title: 'ورشة الآلات الست', zone: 'حديقة الفيزياء', x: 166, z: 18 },
  { id: 'U6-C12-L1', icon: '🔊', title: 'ممر الصدى والاهتزاز', zone: 'حديقة الفيزياء', x: 188, z: 36 },
  { id: 'U6-C12-L2', icon: '🔦', title: 'شعاع قبة المرايا', zone: 'المرصد', x: 0, z: -188 },
  { id: 'U6-C12-L3', icon: '💡', title: 'مهندس الدائرة المضيئة', zone: 'حديقة الفيزياء', x: 172, z: 48 },
  { id: 'U6-CAP', icon: '🗼', title: 'مهرجان المنارة المضيئة', zone: 'ساحة الاكتشاف', x: 0, z: -22 },
];
const BY_ID = Object.fromEntries(GATE_SITES.map((g) => [g.id, g]));

function loadSave() {
  try { return JSON.parse(localStorage.getItem('rihlat-aloloom-v1') || 'null') || {}; }
  catch { return {}; }
}
function activeStudent(data) {
  const list = Array.isArray(data.students) ? data.students : [];
  return list.find((s) => s.id === data.activeStudentId)
    || list.find((s) => s.name && data.name && s.name.trim() === String(data.name).trim()) || null;
}
export function gateState(data, st, id) {
  const rec = st && st.missions && st.missions[id];
  if (rec && rec.completions > 0) return { state: 'done', stars: rec.stars || 0 };
  const open = Array.isArray(data.openUnits) ? data.openUnits : [];
  const unlocked = open.includes(id.slice(0, 2)) || open.includes('ALL')
    || (UNLOCK[id] || []).every((p) => {
      const r = st && st.missions && st.missions[p];
      return r && r.completions > 0;
    });
  return { state: unlocked ? 'open' : 'locked', stars: (rec && rec.stars) || 0 };
}
export function lockReason(st, id) {
  const need = (UNLOCK[id] || []).filter((p) => {
    const r = st && st.missions && st.missions[p];
    return !(r && r.completions > 0);
  }).map((p) => BY_ID[p].title);
  return need.length ? `أتم أولًا: ${need.join('، ')}` : '';
}

const shared = {
  pillar: new THREE.CylinderGeometry(0.42, 0.55, 5.6, 10),
  cap: new THREE.SphereGeometry(0.62, 12, 10),
  arch: new THREE.TorusGeometry(2.7, 0.34, 10, 28, Math.PI),
  disc: new THREE.CircleGeometry(2.45, 36),
  ring: new THREE.RingGeometry(2.9, 3.5, 40),
  beam: new THREE.CylinderGeometry(0.55, 1.15, 26, 12, 1, true),
  stone: new THREE.MeshStandardMaterial({ color: 0xf5efe2, roughness: 0.85 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xf0ad2e, roughness: 0.35, metalness: 0.35, emissive: 0x8a5a00, emissiveIntensity: 0.25 }),
};

export class MissionGates {
  constructor(game) {
    this.game = game;
    this.group = new THREE.Group();
    this.gates = [];
    this.nearest = null;
    this.refreshT = 0;
    for (const site of GATE_SITES) this.buildGate(site);
    this.buildLandmarks();
    game.scene.add(this.group);
    this.refresh(true);
    window.ALOLOOM_GATES = {
      sites: GATE_SITES,
      teleport: (id) => this.teleport(id),
      state: (id) => { const d = loadSave(); return gateState(d, activeStudent(d), id); },
    };
  }

  buildGate(site) {
    const g = this.game;
    const y = g.world.heightAt(site.x, site.z);
    const color = UNIT_COLOR[site.id.slice(0, 2)];
    const root = new THREE.Group();
    root.position.set(site.x, y, site.z);
    root.rotation.y = Math.atan2(-site.x, 30 - site.z); // تواجه الساحة وطريق القدوم

    const unitMat = new THREE.MeshStandardMaterial({
      color, roughness: 0.4, metalness: 0.15, emissive: color, emissiveIntensity: 0.35,
    });
    for (const sx of [-2.7, 2.7]) {
      const pillar = new THREE.Mesh(shared.pillar, shared.stone);
      pillar.position.set(sx, 2.8, 0); pillar.castShadow = true; root.add(pillar);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.5, 10), unitMat);
      band.position.set(sx, 4.6, 0); root.add(band);
      const cap = new THREE.Mesh(shared.cap, shared.gold);
      cap.position.set(sx, 5.95, 0); root.add(cap);
    }
    const arch = new THREE.Mesh(shared.arch, unitMat);
    arch.position.y = 5.6; arch.castShadow = true; root.add(arch);

    const portalMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.3, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    });
    const portal = new THREE.Mesh(shared.disc, portalMat);
    portal.position.y = 2.9; root.add(portal);

    const ringMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false,
    });
    const ring = new THREE.Mesh(shared.ring, ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12; root.add(ring);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffd45a, transparent: true, opacity: 0.22, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    });
    const beam = new THREE.Mesh(shared.beam, beamMat);
    beam.position.y = 18; beam.visible = false; root.add(beam);

    const label = makeLabel(`${site.icon} ${site.title}`, { scale: 1.05, bg: 'rgba(8,47,64,.82)' });
    label.position.y = 9.4; root.add(label);
    const status = makeLabel('', { scale: 0.8, bg: 'rgba(8,47,64,.72)' });
    status.position.y = 7.6; root.add(status);

    this.group.add(root);
    this.gates.push({
      site, root, y, unitMat, portalMat, ringMat, beam, label, status,
      state: 'locked', stars: 0, phase: Math.random() * 6.28,
    });
  }

  // معالم منطقة خفيفة: برج أرصاد، منارة، منصة قياس، ميدان آلات، محجر، بستان
  buildLandmarks() {
    const g = this.game;
    const add = (mesh, x, z, dy = 0) => {
      mesh.position.set(x, g.world.heightAt(x, z) + dy, z);
      mesh.castShadow = true; this.group.add(mesh); return mesh;
    };
    const mat = (c, e = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, emissive: c, emissiveIntensity: e });
    // برج الأرصاد عند المرصد
    add(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3, 13, 10), shared.stone), 28, -176, 6.5);
    add(new THREE.Mesh(new THREE.ConeGeometry(3.4, 4, 10), mat(0x0ea5e9)), 28, -176, 15);
    add(new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 10), shared.gold), 28, -176, 17.6);
    // منارة الساحة
    add(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.4, 15, 10), mat(0xffffff)), -9, -30, 7.5);
    add(new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.95, 2.2, 10), mat(0xe9654f)), -9, -30, 10);
    add(new THREE.Mesh(new THREE.SphereGeometry(1.25, 14, 12), mat(0xffd45a, 0.9)), -9, -30, 16.2);
    // منصة قياس المختبر وميزانها
    add(new THREE.Mesh(new THREE.CylinderGeometry(7, 7.6, 0.8, 24), mat(0xccfbf1)), 96, 150, 0.4);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 6, 0.5), shared.gold), 96, 150, 3.4);
    add(new THREE.Mesh(new THREE.BoxGeometry(7, 0.4, 0.4), shared.gold), 96, 150, 6.2);
    for (const sx of [-3.2, 3.2]) add(new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.7, 0.5, 14), mat(0x0d9488)), 96 + sx, 150, 5.2);
    // ميدان الآلات: ترس كبير وعجلة
    const gear = add(new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.8, 8, 18), mat(0xd97706)), 180, 28, 3.8);
    gear.rotation.y = 0.6;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(1, 1.4, 0.9), mat(0xb45309));
      tooth.position.set(180 + Math.cos(a) * 4.1, g.world.heightAt(180, 28) + 3.8 + Math.sin(a) * 4.1, 28);
      tooth.rotation.z = a; this.group.add(tooth);
    }
    // محجر وادي الأرض: صخور ملونة
    [[-176, -14, 2.6, 0x9a7b5a], [-158, 10, 1.9, 0xb08968], [-172, 12, 1.5, 0x8d6e63]].forEach(([x, z, r, c]) =>
      add(new THREE.Mesh(new THREE.DodecahedronGeometry(r), mat(c)), x, z, r * 0.55));
    // بستان حديقة الحياة: أشجار فصول ملونة
    [[132, -116, 0x2a9d6f], [152, -94, 0xf0ad2e], [146, -120, 0xe9654f]].forEach(([x, z, c]) => {
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 4.4, 8), mat(0x8d6e63)), x, z, 2.2);
      add(new THREE.Mesh(new THREE.SphereGeometry(3.1, 14, 12), mat(c)), x, z, 6.4);
    });
    // شاطئ الواحة: مظلة وقوس ماء
    add(new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.6, 12), mat(0x38bdf8)), -96, 156, 4.6);
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.4, 8), shared.stone), -96, 156, 2.2);
  }

  refresh(force = false) {
    const data = loadSave(), st = activeStudent(data);
    for (const gate of this.gates) {
      const { state, stars } = gateState(data, st, gate.site.id);
      if (!force && state === gate.state && stars === gate.stars) continue;
      gate.state = state; gate.stars = stars;
      const color = UNIT_COLOR[gate.site.id.slice(0, 2)];
      if (state === 'locked') {
        gate.unitMat.color.setHex(0x94a3b8); gate.unitMat.emissive.setHex(0x334155);
        gate.unitMat.emissiveIntensity = 0.08;
        gate.portalMat.opacity = 0.07; gate.ringMat.opacity = 0.18;
        gate.beam.visible = false;
        gate.status.setText('🔒 مقفلة');
      } else if (state === 'open') {
        gate.unitMat.color.setHex(color); gate.unitMat.emissive.setHex(color);
        gate.unitMat.emissiveIntensity = 0.55;
        gate.portalMat.opacity = 0.34; gate.ringMat.opacity = 0.65;
        gate.beam.visible = false;
        gate.status.setText('▶ جاهزة للعب');
      } else {
        gate.unitMat.color.setHex(0xf0ad2e); gate.unitMat.emissive.setHex(0xf0ad2e);
        gate.unitMat.emissiveIntensity = 0.5;
        gate.portalMat.opacity = 0.2; gate.ringMat.opacity = 0.8;
        gate.beam.visible = true;
        gate.status.setText(`✅ ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`);
      }
    }
  }

  nextTarget() {
    const data = loadSave(), st = activeStudent(data);
    for (const site of GATE_SITES) {
      if (gateState(data, st, site.id).state === 'open') return site;
    }
    return null;
  }

  teleport(id) {
    const site = BY_ID[id]; if (!site) return false;
    const g = this.game;
    g.player.setFlying(false);
    const dx = -site.x, dz = 30 - site.z, d = Math.hypot(dx, dz) || 1;
    const x = site.x + (dx / d) * 8, z = site.z + (dz / d) * 8;
    g.player.teleport(x, z, Math.atan2(site.x - x, site.z - z));
    if (g.ui && g.ui.toast) g.ui.toast(`📍 بوابة «${site.title}» — ${site.zone}`);
    return true;
  }

  update(dt, t) {
    const g = this.game;
    this.refreshT -= dt;
    if (this.refreshT <= 0) { this.refreshT = 0.6; this.refresh(); }
    const p = g.player.pos, cam = g.camera.position;
    let nearest = null, nd = 9.5;
    for (const gate of this.gates) {
      const pulse = gate.state === 'open' ? 0.5 + 0.28 * Math.sin(t * 3 + gate.phase) : 0;
      if (gate.state === 'open') {
        gate.portalMat.opacity = 0.26 + pulse * 0.22;
        gate.ringMat.opacity = 0.5 + pulse * 0.35;
        const s = 1 + pulse * 0.05; gate.root.scale.set(s, 1, s);
      } else gate.root.scale.set(1, 1, 1);
      if (gate.beam.visible) gate.beam.rotation.y = t * 0.7 + gate.phase;
      // تلاشي اللافتات عند قرب الكاميرا حتى لا تحجب الشاشة
      for (const label of [gate.label, gate.status]) {
        const d = cam.distanceTo(label.getWorldPosition(new THREE.Vector3()));
        label.material.opacity = nearFade(d);
        label.visible = g.mode !== 'menu' && label.material.opacity > 0.01;
      }
      const dx = p.x - gate.site.x, dz = p.z - gate.site.z;
      const d = Math.hypot(dx, dz);
      if (d < nd && Math.abs(p.y - gate.y) < 15) { nd = d; nearest = gate; }
    }
    this.nearest = nearest;
    return nearest;
  }
}
