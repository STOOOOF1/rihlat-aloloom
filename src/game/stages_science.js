import * as THREE from 'three';
import { Stage, placeGate } from './stage.js';
import { T } from './content.js';
import { L } from '../world/layout.js';
import { shuffle, toAr } from '../core/utils.js';

const BLUE = 0x38b6e3, GREEN = 0x5fd68a, ORANGE = 0xff8a3d, WHITE = 0xffffff;

// ═══════════════ دورة الماء والطقس — واحة الماء والطقس ═══════════════
// ثلاث خطوات: جمع فقاعات التبخّر حول البركة، ترتيب خطوات الدورة،
// ثم بوابات الطقس تحت المطر. الاختبار والنجوم يديرهما المحرك بعد run().
export class WaterStage extends Stage {
  setup() {
    this.C = { x: L.sawm.x, z: L.sawm.z, y: L.sawm.h };
    this.pond = { x: L.pond.x, z: L.pond.z };
    this.start = { x: -66, z: 148, yaw: Math.atan2(this.pond.x + 66, this.pond.z - 148) };
  }

  async run() {
    const C = this.C, pond = this.pond;
    await this.say(T.water.intro);

    // ١) التبخّر: اجمع فقاعات البخار حول البركة
    const n = this.pick(5, 7, 9);
    const orbs = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.4;
      const x = pond.x + Math.sin(a) * 11, z = pond.z + Math.cos(a) * 11;
      const high = this.diff === 2 && i % 2 === 0;
      orbs.push(this.orb(x, this.gy(x, z) + (high ? 2.6 : 1.35), z, BLUE, 'بخار الماء', {}, 0.45, { size: 44 }));
    }
    let got = 0;
    this.counter(`فقاعات البخار ${toAr(0)} / ${toAr(n)}`);
    this.objective('اجمع فقاعات بخار الماء حول البركة', this.diff === 2 ? 'بعضها عالٍ: اقفز بالمسافة لتلتقطها' : 'حرارة الشمس تبخّر الماء فيصعد');
    await this.until(() => {
      for (const o of orbs) {
        if (!o.parent || !this.touching(o)) continue;
        this.good(null, o.position, BLUE); this.sfx.collect(); this.remove(o); got++;
        this.counter(`فقاعات البخار ${toAr(got)} / ${toAr(n)}`);
        if (got === Math.ceil(n / 2)) this.ui.toast('يصعد البخار إلى الأعلى حيث الهواء أبرد…', 'gold', 3);
      }
      return got >= n;
    });
    this.counter(null);
    this.sky.setWeather('cloudy');
    this.fx.fountain(new THREE.Vector3(pond.x, C.y + 6, pond.z), [BLUE, WHITE, 0xbfe9ff], 120, 10);

    // ٢) التكاثف: رتّب خطوات الدورة
    await this.say(T.water.condense);
    await this.order('خطوات دورة الماء', T.water.order[this.diff], 'اضغط الخطوات بالترتيب الصحيح من التبخّر إلى التجمّع');
    this.good('تكوّنت السحابة!', new THREE.Vector3(pond.x, C.y + 9, pond.z), WHITE);

    // ٣) الهطول: بوابات الطقس تحت المطر
    await this.say(T.water.rain);
    this.sky.setWeather('rain');
    const gatesDef = T.water.gates;
    const slots = [-13.5, -4.5, 4.5, 13.5];
    const gateOrder = this.diff === 0 ? gatesDef.map((_, i) => i) : shuffle(gatesDef.map((_, i) => i));
    const gates = gateOrder.map((gi, si) => {
      const x = C.x + slots[si], z = C.z - 16;
      const g = placeGate(this, [BLUE, WHITE, 0xb9cdd6, ORANGE][gi], gatesDef[gi].name, x, z, Math.PI);
      return { gi, x, z, g };
    });
    const rounds = this.diff === 0 ? [0, 2] : this.diff === 1 ? [0, 1, 2] : shuffle([0, 1, 2, 3]);
    let round = 0;
    for (const gi of rounds) {
      round++;
      this.counter(`بوابة الطقس ${toAr(round)} / ${toAr(rounds.length)}`);
      this.objective(gatesDef[gi].clue, 'اركض إلى بوابة الطقس الصحيحة');
      this.ui.toast(gatesDef[gi].clue, 'gold', 4.5);
      const ent = gates.map((gt) => this.enter(gt, 1.6));
      let left = this.pick(35, 25, 18), helped = null;
      await this.until((dt) => {
        if (!helped) {
          left -= dt; this.ui.setTimer(left);
          if (left <= 0) {
            this.miss(`انتهى الوقت! الجواب: ${gatesDef[gi].name}.`);
            const gt = gates.find((x) => x.gi === gi);
            helped = this.marker(gt.x, gt.z, GREEN, 1.6, 12);
            this.ui.setTimer(null);
          }
        }
        for (let i = 0; i < gates.length; i++) {
          if (!ent[i]()) continue;
          if (gates[i].gi === gi) return true;
          this.miss(`ليس هذا «${gatesDef[gi].name}». فكّر مرة أخرى!`, 'gate' + gates[i].gi, 2.5);
        }
        return false;
      });
      this.ui.setTimer(null);
      if (helped) this.remove(helped);
      this.good(`صحيح: ${gatesDef[gi].name}!`, new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.5, this.player.pos.z), GREEN);
    }
    for (const gt of gates) this.remove(gt.g);
    this.counter(null); this.objective('');
    this.sky.setWeather('clear');
    this.sfx.win();
    this.fx.fountain(new THREE.Vector3(pond.x, C.y + 4, pond.z), [BLUE, GREEN, ORANGE, WHITE], 160, 13);
    await this.say(T.water.after);
  }
}
