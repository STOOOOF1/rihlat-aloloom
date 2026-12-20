// tools/audit.mjs — تدقيق آلي للمرحلة الخامسة:
// ١) سلامة JSON وعدد المهام والأسئلة وبنية كل سؤال.  ٢) وجود الملفات المطلوبة.
// ٣) خلو الكود والبيانات من رموز الوجوه والبشر والحيوانات والطيور والآلات الموسيقية والنوتات.
// ٤) خلو النصوص من كلمات الموسيقى والألحان والآلات الموسيقية والكائنات الحية في طبقة العرض.
// ٥) RTL وخط Tajawal في الصفحة وملفات الأنماط والطباعة.  ٦) خلو المصدر من «...» كعلامة اختصار.
// التشغيل: node tools/audit.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const ok = [];
const check = (cond, msg) => (cond ? ok : fails).push(msg);

// ١) البيانات
const units = [4, 5, 6].map((u) => JSON.parse(readFileSync(join(ROOT, `data/unit${u}-missions.json`), 'utf8')));
const summary = JSON.parse(readFileSync(join(ROOT, 'data/missions-summary.json'), 'utf8'));
const missions = units.flatMap((u) => u.missions);
check(missions.length === 16, `عدد المهام ${missions.length} (المطلوب ١٦)`);
const qs = missions.flatMap((m) => m.quiz);
check(qs.length === 80, `عدد الأسئلة ${qs.length} (المطلوب ٨٠)`);
check(qs.every((q) => q.options.length === 4 && q.why.length === 4 && q.answer >= 0 && q.answer < 4), 'كل سؤال: ٤ بدائل + تعليل لكل بديل + إجابة صحيحة');
check(summary.missions && summary.missions.length === 16, 'ملف الملخص يضم ١٦ مهمة');
const ids = new Set(missions.map((m) => m.id));
check(missions.every((m) => (m.requires || []).every((r) => ids.has(r))), 'كل متطلبات الفتح تشير إلى مهام موجودة');
check(missions.every((m) => ['beginner', 'intermediate', 'advanced'].every((k) => m.levels[k])), 'لكل مهمة ثلاثة مستويات');
check(missions.every((m) => m.stars.one.quiz < m.stars.two.quiz || m.stars.one.acc < m.stars.two.acc), 'شروط النجوم متدرجة');
const bundle = readFileSync(join(ROOT, 'data/data-bundle.js'), 'utf8');
check(/^\s*window\.DI_DATA\s*=/m.test(bundle), 'ملف data-bundle.js للفتح المحلي موجود');

// ٢) الملفات المطلوبة
const required = ['index.html', 'css/main.css', 'css/certificate.css', 'js/audio-sfx.js', 'js/storage.js', 'js/world3d.js', 'js/quiz-engine.js', 'js/certificate.js', 'js/teacher-dashboard.js', 'js/app.js',
  'docs/GAME_DESIGN_FULL.md', 'docs/BALANCE_AUDIT.md', 'data/missions-summary.json', 'data/unit4-missions.json', 'data/unit5-missions.json', 'data/unit6-missions.json',
  ...['observe-record', 'motion-gates', 'sequence-order', 'flight-explore', 'gentle-race', 'single-var-lab', 'collect-classify', 'match-pairs', 'route-deliver', 'build-assemble'].map((n) => `js/mechanics/${n}.js`)];
const missing = required.filter((f) => !existsSync(join(ROOT, f)));
check(!missing.length, 'كل الملفات المطلوبة موجودة' + (missing.length ? ': ناقص ' + missing.join('، ') : ''));
const mechs = new Set(missions.map((m) => m.mechanic));
check([...mechs].every((m) => existsSync(join(ROOT, `js/mechanics/${m}.js`))), 'لكل آلية مستخدمة ملف محرك');

// ملفات الفحص
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = ['index.html', ...walk(join(ROOT, 'js')).map((p) => p.slice(ROOT.length + 1)), 'css/main.css', 'css/certificate.css', 'data/data-bundle.js',
  'data/unit4-missions.json', 'data/unit5-missions.json', 'data/unit6-missions.json', 'data/missions-summary.json'];

// ٣) الرموز التعبيرية المحظورة: وجوه، بشر، أيدٍ، حيوانات، طيور، آلات موسيقية، نوتات
const banned = [
  [0x1f600, 0x1f64f], [0x1f910, 0x1f92f], [0x1f970, 0x1f97a], [0x1f466, 0x1f487], [0x1f9d1, 0x1f9dd], [0x1f9b0, 0x1f9b9],
  [0x1f44a, 0x1f450], [0x270a, 0x270d], [0x1f590, 0x1f596], [0x1f918, 0x1f91f], [0x1f4aa, 0x1f4aa], [0x1f440, 0x1f445],
  [0x1f400, 0x1f43f], [0x1f980, 0x1f9ae], [0x1f54a, 0x1f54a], [0x1f577, 0x1f578], [0x1f40c, 0x1f41f],
  [0x1f3b5, 0x1f3bc], [0x1f3b7, 0x1f3bb], [0x1fa95, 0x1fa98], [0x1f941, 0x1f941], [0x1f3a4, 0x1f3a7], [0x1f514, 0x1f515]
];
const emojiHits = [];
for (const f of files) {
  const s = readFileSync(join(ROOT, f), 'utf8');
  for (const ch of s) {
    const cp = ch.codePointAt(0);
    if (banned.some(([a, b]) => cp >= a && cp <= b)) emojiHits.push(`${f}: ${ch} U+${cp.toString(16)}`);
  }
}
check(!emojiHits.length, 'لا رموز لوجوه أو بشر أو حيوانات أو طيور أو آلات موسيقية' + (emojiHits.length ? ': ' + emojiHits.slice(0, 8).join('، ') : ''));

// ٤) كلمات محظورة في طبقة العرض (الكود والرسوم) وفي عناوين/أصول المهام
const AR = '\u0600-\u06FF';
const word = (w) => new RegExp(`(^|[^${AR}])(${w})([^${AR}]|$)`, 'u');
const musicWords = ['موسيقى', 'موسيقي', 'موسيقية', 'لحن', 'ألحان', 'أغنية', 'أغاني', 'نشيد', 'غيتار', 'كمان', 'بيانو', 'مزمار', 'ناي', 'بوق', 'طبل', 'دف', 'نغمة موسيقية'];
const creatureWords = ['حمامة', 'عصفور', 'طائر', 'طيور', 'نسر', 'صقر', 'قطة', 'كلب', 'حصان', 'جمل', 'فراشة', 'نحلة', 'سمكة', 'وجه', 'وجوه', 'شخصية كرتونية'];
// العبارات المنفية مثل «دون رسم وجه» أو «بلا موسيقى» تصف القاعدة نفسها فلا تُعد مخالفة
function stripNegations(t) { return t.replace(new RegExp(`(دون|بلا|ولا|لا|غير)\\s+(رسم\\s+|أي\\s+)?[${AR}]+(\\s*(أو|و)\\s*[${AR}]+)*`, 'gu'), ' '); }
const codeFiles = files.filter((f) => f.startsWith('js/') || f === 'index.html');
const wordHits = [];
for (const f of codeFiles) {
  // نزيل التعليقات (التي تنص على المحظورات نفسها) ونفحص ما يُعرض فعلًا
  const s = stripNegations(readFileSync(join(ROOT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"])\/\/.*$/gm, '$1').replace(/<!--[\s\S]*?-->/g, ''));
  for (const w of [...musicWords, ...creatureWords]) if (word(w).test(s)) wordHits.push(`${f}: «${w}»`);
}
for (const m of missions) {
  const visual = stripNegations(JSON.stringify([m.title, m.assets, m.zoneName, m.location]));
  for (const w of [...musicWords, ...creatureWords]) if (word(w).test(visual)) wordHits.push(`${m.id} (الأصول/العنوان): «${w}»`);
  for (const s of m.assets.sounds) if (/موسيق|لحن|ألحان|أغني/.test(stripNegations(s))) wordHits.push(`${m.id} صوت: ${s}`);
}
check(!wordHits.length, 'لا كلمات موسيقى/ألحان/آلات/كائنات حية في الكود والأصول المرئية والصوتية' + (wordHits.length ? ': ' + wordHits.join('، ') : ''));

// الصوت: لا ملفات صوتية، وكل الأصوات من Web Audio
const audioFiles = walk(ROOT).filter((p) => /\.(mp3|ogg|wav|mid|midi|m4a)$/i.test(p));
check(!audioFiles.length, 'لا ملفات صوتية/موسيقية؛ الأصوات مولّدة طبيعيًا عبر Web Audio');

// ٥) RTL وTajawal
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
check(/<html[^>]*lang="ar"[^>]*dir="rtl"/.test(html), 'الصفحة lang="ar" dir="rtl"');
check(/family=Tajawal/.test(html), 'رابط Google Fonts لخط Tajawal');
const mainCss = readFileSync(join(ROOT, 'css/main.css'), 'utf8');
const certCss = readFileSync(join(ROOT, 'css/certificate.css'), 'utf8');
check(/"Tajawal"/.test(mainCss) && /direction:\s*rtl/.test(mainCss), 'main.css: Tajawal + direction: rtl');
check(/"Tajawal"/.test(certCss) && /direction:\s*rtl/.test(certCss) && /@media print/.test(certCss) && /A4 landscape/.test(certCss), 'certificate.css: Tajawal + RTL + طباعة A4 أفقي');
const fontOthers = [...(mainCss + certCss).matchAll(/font-family:\s*([^;]+);/g)].map((x) => x[1]).filter((v) => !/Tajawal|var\(--font\)|inherit/.test(v));
check(!fontOthers.length, 'لا خطوط أساسية غير Tajawal' + (fontOthers.length ? ': ' + fontOthers.join(' | ') : ''));

// ٦) لا علامات اختصار «...» في البيانات والكود
const ellipsis = files.filter((f) => f.endsWith('.json') || f.startsWith('js/')).filter((f) => /(^|[^.])\.\.\.([^.]|$)/.test(readFileSync(join(ROOT, f), 'utf8').replace(/\.{3,}\s*<\/b>|'\.{4,}'|"\.{4,}"|\.{4,}/g, '')));
check(!ellipsis.length, 'لا «...» اختصارًا في الكود والبيانات' + (ellipsis.length ? ': ' + ellipsis.join('، ') : ''));

for (const m of ok) console.log('✔ ' + m);
for (const m of fails) console.log('✘ ' + m);
console.log(fails.length ? `\nفشل ${fails.length} فحص.` : `\nنجحت كل الفحوص (${ok.length}).`);
process.exit(fails.length ? 1 : 0);
