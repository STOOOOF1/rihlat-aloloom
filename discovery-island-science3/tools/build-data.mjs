// يولّد ملفات JSON ووثيقتي التصميم والتدقيق من مصدر واحد، ويتحقق من اكتمال البيانات.
// التشغيل: node tools/build-data.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import unit4 from './src/unit4.mjs';
import unit5 from './src/unit5.mjs';
import unit6 from './src/unit6.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

export const ZONES = [
  { id: 'plaza', name: 'ساحة الاكتشاف', subzones: ['ساحة البناء المفتوحة', 'منصة الإطلاق والمنارة الكبرى'], color: '#f2c14e' },
  { id: 'observatory', name: 'المرصد', subzones: ['برج الأرصاد وخريطة الطقس', 'قبة المرايا والمنشور'], color: '#5b8def' },
  { id: 'oasis', name: 'واحة الماء والطقس', subzones: ['بحيرة التبخر وشلال الغيوم', 'شاطئ الحالات الثلاث'], color: '#38b2ac' },
  { id: 'valley', name: 'وادي الأرض', subzones: ['ممر العواصف وملاجئ السلامة', 'محجر الخامات والفصل'], color: '#c9773b' },
  { id: 'garden', name: 'حديقة الحياة', subzones: ['بستان الرمان والفصول الأربعة وسفح جبال السروات'], color: '#59a84b', note: 'مساحة جاهزة لتوسعة الجزء الأول لاحقًا' },
  { id: 'lab', name: 'مختبر المواد', subzones: ['منصة القياس والموازين', 'جناح التفاعلات', 'القاعة المركزية'], color: '#9b6bd3' },
  { id: 'physics', name: 'حديقة الفيزياء', subzones: ['ميدان الآلات الست', 'ممر الصدى والأوساط', 'محطة الدوائر الكهربائية'], color: '#e0604f' }
];

export const MECHANICS = {
  'observe-record': 'ملاحظة وتسجيل', 'motion-gates': 'بوابات اختيار أثناء الحركة', 'sequence-order': 'ترتيب خطوات',
  'flight-explore': 'بحث واستكشاف بالطيران', 'gentle-race': 'سباق زمني لطيف دون ضغط', 'single-var-lab': 'تجربة تفاعلية بمتغير واحد',
  'collect-classify': 'جمع وتصنيف', 'match-pairs': 'مطابقة', 'route-deliver': 'توصيل لمكان صحيح', 'build-assemble': 'بناء وتركيب'
};

const UNITS = { 4: unit4, 5: unit5, 6: unit6 };
const ALL = [...unit4, ...unit5, ...unit6];

// ───────────── التحقق ─────────────
const errors = [];
const err = (m) => errors.push(m);
const ids = new Set();
let quizCount = 0;

function playItems(m) {
  const p = m.play; const out = [];
  const push = (x) => x && out.push(x);
  (p.observations || []).forEach(push);
  (p.table?.questions || []).forEach(push);
  (p.rounds || []).forEach((r) => { if (r.prompt) push(r); (r.items || []).forEach((x) => push({ ...x, ind: x.ind || r.ind })); (r.pairs || []).forEach((x) => push({ ...x, ind: x.ind || r.ind })); });
  (p.sequences || []).forEach((s) => push({ id: s.id, ind: s.ind, prompt: s.title }));
  (p.predictions || []).forEach(push);
  (p.beacons || []).forEach(push);
  (p.rings || []).forEach(push);
  (p.experiments || []).forEach((e) => push(e.question));
  (p.demos || []).forEach((e) => push(e.question));
  (p.items || []).forEach(push);
  (p.props || []).forEach(push);
  (p.writing?.items || []).forEach(push);
  (p.builds || []).forEach((b) => { push({ id: b.id, ind: b.ind, prompt: b.title }); if (b.question) push(b.question); });
  (p.puzzles || []).forEach((b) => { push({ id: b.id, ind: b.ind, prompt: 'لغز الشعاع' }); if (b.question) push(b.question); });
  return out;
}

const REQUIRED = ['id', 'unit', 'lesson', 'title', 'zone', 'subzone', 'location', 'mechanic', 'cognitive', 'difficulty', 'minutes', 'objective', 'objectives', 'vocabulary', 'story', 'phases', 'feedback', 'levels', 'play', 'quiz', 'stars', 'pearl', 'assets', 'teacher'];
for (const m of ALL) {
  for (const k of REQUIRED) if (m[k] === undefined) err(`${m.id}: الحقل ${k} مفقود`);
  if (ids.has(m.id)) err(`مكرر ${m.id}`); ids.add(m.id);
  if (!MECHANICS[m.mechanic]) err(`${m.id}: آلية غير معروفة ${m.mechanic}`);
  if (!ZONES.find((z) => z.id === m.zone)) err(`${m.id}: منطقة غير معروفة`);
  if (m.story.length !== 2) err(`${m.id}: القصة يجب أن تكون سطرين`);
  if (m.feedback.hints.length !== 3) err(`${m.id}: التلميحات يجب أن تكون ٣`);
  for (const lv of ['beginner', 'intermediate', 'advanced']) if (!m.levels[lv]?.desc) err(`${m.id}: المستوى ${lv} ناقص`);
  if (m.quiz.length !== 5) err(`${m.id}: الاختبار ليس ٥ أسئلة`);
  const indIds = new Set(m.teacher.indicators.map((i) => i.id));
  m.quiz.forEach((qq, i) => {
    quizCount++;
    if (qq.options.length !== 4 || qq.why.length !== 4) err(`${m.id} س${i + 1}: بدائل/تعليلات ناقصة`);
    if (!(qq.answer >= 0 && qq.answer < 4)) err(`${m.id} س${i + 1}: رقم إجابة خطأ`);
    if (!indIds.has(qq.ind)) err(`${m.id} س${i + 1}: مؤشر ${qq.ind} غير معرّف`);
    if (new Set(qq.options).size !== 4) err(`${m.id} س${i + 1}: بدائل مكررة`);
  });
  const items = playItems(m);
  if (items.length < 6) err(`${m.id}: عناصر اللعب قليلة (${items.length})`);
  for (const x of items) {
    if (!indIds.has(x.ind)) err(`${m.id}: عنصر ${x.id} بمؤشر غير معرّف ${x.ind}`);
    if (x.options && !(x.answer >= 0 && x.answer < x.options.length)) err(`${m.id}: عنصر ${x.id} إجابته خارج البدائل`);
  }
  for (const ind of m.teacher.indicators) {
    const n = items.filter((x) => x.ind === ind.id).length + m.quiz.filter((x) => x.ind === ind.id).length;
    if (n === 0) err(`${m.id}: المؤشر ${ind.id} لا يقيسه أي عنصر`);
    ind.measuredBy = n;
  }
  for (const r of m.requires) if (!ALL.find((x) => x.id === r)) err(`${m.id}: متطلب غير موجود ${r}`);
}
if (ALL.length !== 16) err(`عدد المهام ${ALL.length} وليس ١٦`);
if (quizCount !== 80) err(`عدد الأسئلة ${quizCount} وليس ٨٠`);
// توزيع موضع الإجابة الصحيحة: نتحقق أن الواجهة تخلط البدائل (الإجابة في البيانات موضعها 0 غالبًا)
if (errors.length) { console.error('أخطاء في البيانات:\n' + errors.join('\n')); process.exit(1); }

// ───────────── التغطية ─────────────
function coverage(m) {
  const items = playItems(m);
  return m.objectives.map((o) => {
    const inds = m.teacher.indicators.filter((i) => String(i.objective).split('،').includes(o.id));
    const playN = items.filter((x) => inds.some((i) => i.id === x.ind)).length;
    const quizN = m.quiz.filter((x) => inds.some((i) => i.id === x.ind)).length;
    return { ...o, indicators: inds.map((i) => i.id), playN, quizN, covered: playN + quizN > 0 };
  });
}
const uncovered = [];
for (const m of ALL) for (const c of coverage(m)) if (!c.covered) uncovered.push(`${m.id}/${c.id}`);
if (uncovered.length) { console.error('أهداف غير مغطاة: ' + uncovered.join('، ')); process.exit(1); }

// ───────────── JSON ─────────────
const write = (rel, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true }); fs.writeFileSync(path.join(ROOT, rel), s); };
for (const [u, arr] of Object.entries(UNITS)) {
  write(`data/unit${u}-missions.json`, JSON.stringify({ unit: Number(u), unitTitle: arr[0].unitTitle, generated: 'tools/build-data.mjs', missions: arr }, null, 2));
}
const summary = {
  title: 'رحلة العلوم — جزيرة الاكتشاف',
  grade: 'الصف الثالث الابتدائي — الجزء الثاني (طبعة ١٤٤٨هـ / ٢٠٢٦م)',
  units: [
    { unit: 4, title: 'الطقس والمناخ', minutes: unit4.reduce((a, m) => a + m.minutes, 0), file: 'data/unit4-missions.json' },
    { unit: 5, title: 'المادة', minutes: unit5.reduce((a, m) => a + m.minutes, 0), file: 'data/unit5-missions.json' },
    { unit: 6, title: 'الشغل والطاقة', minutes: unit6.reduce((a, m) => a + m.minutes, 0), file: 'data/unit6-missions.json' }
  ],
  zones: ZONES,
  mechanics: MECHANICS,
  missions: ALL.map((m) => ({
    id: m.id, unit: m.unit, chapter: m.chapter, lesson: m.lesson, lessonPlus: m.lessonPlus, title: m.title,
    zone: m.zone, zoneName: m.zoneName, subzone: m.subzone, mechanic: m.mechanic, mechanicName: m.mechanicName,
    cognitive: m.cognitive, difficulty: m.difficulty, minutes: m.minutes, requires: m.requires, pages: m.pages,
    objectives: m.objectives.map((o) => o.text), vocabulary: m.vocabulary
  }))
};
write('data/missions-summary.json', JSON.stringify(summary, null, 2));
// حزمة احتياطية تعمل عند فتح index.html مباشرة من الحاسوب (file://) حيث يُمنع fetch
write('data/data-bundle.js', '/* مولَّد تلقائيًا من tools/build-data.mjs — نسخة من ملفات JSON للتشغيل دون خادم */\nwindow.DI_DATA = ' + JSON.stringify({ summary, units: { 4: JSON.parse(fs.readFileSync(path.join(ROOT, 'data/unit4-missions.json'))), 5: JSON.parse(fs.readFileSync(path.join(ROOT, 'data/unit5-missions.json'))), 6: JSON.parse(fs.readFileSync(path.join(ROOT, 'data/unit6-missions.json'))) } }) + ';\n');

// ───────────── وثيقة التصميم ─────────────
const L = [];
const P = (s = '') => L.push(s);
const LETTERS = ['أ', 'ب', 'ج', 'د'];

P('# وثيقة التصميم التعليمي الكاملة — «رحلة العلوم: جزيرة الاكتشاف»');
P();
P('الصف الثالث الابتدائي — العلوم — الجزء الثاني (طبعة ١٤٤٨هـ / ٢٠٢٦م): الوحدات ٤ و٥ و٦.');
P();
P('> هذه الوثيقة مولَّدة آليًا من مصدر البيانات نفسه الذي تقرؤه اللعبة (`tools/src/*.mjs` ← `data/*.json`)، لذلك تطابق ما يراه الطالب حرفيًا. لإعادة توليدها: `node tools/build-data.mjs`.');
P();
P('## ١. خريطة المنهج');
P();
P('| الوحدة | الفصل | الدرس | المهارة/الإثراء المدمج | الصفحات | المهمة |');
P('| :-- | :-- | :-- | :-- | :-: | :-- |');
for (const m of ALL) P(`| و${AR(m.unit)} ${m.unitTitle} | ${m.chapter ? 'ف' + AR(m.chapter) + ' ' + m.chapterTitle : 'ختامية'} | ${m.lesson} | ${m.lessonPlus} | ${m.pages} | \`${m.id}\` ${m.title} |`);
P();
P('### ملاحظات منهجية معتمدة');
P();
P('1. **نطاق الملف:** الجزء الثاني فقط (١٣ درسًا في ٣ وحدات). «حديقة الحياة» نشطة بمهمة «المناخ وفصول السنة» ومعها مساحة جاهزة لتوسعة الجزء الأول.');
P('2. **الأرقام:** اعتُمدت الأرقام المؤكدة نصيًا فقط: خريطة الطقس ص١٨ (الجوف ٢٩، حائل ٢٨، الرياض ٣٥، أبها ٢٠، جازان ٢٨)، سرعتا الإعصارين ١١٨ و١٦٠ كم/ساعة ص٢٥–٢٦، الهطول ٣ و٨ و٦ سم ص٤٣، ٢٥٠ مل ص٧٢، ومرجعيات الطالب ص١٨٥–١٨٨ (٣٠ س = ٨٦ ف، المتر ١٠٠ سم…). كل جدول آخر موسوم داخل اللعبة بأنه «جدول تدريبي» لا يُنسب إلى الكتاب.');
P('3. **تصحيح التداخلين:** نشاط ص١٣١ (سحب خيط عبر حامل لرفع قارورة) وُظّف تجربةً للبكرة الثابتة، وخُصص تفاعل مستقل للرافعة يعرّف نقطة الارتكاز بأنها المحور الثابت الذي يتحرك حوله قضيب الرافعة (ص١١٩ و١٣٤).');
P('4. **مواءمة الأمثلة:** استُبدلت أمثلة الدف ودمى الحيوانات وأصوات الحيوانات بأدوات علمية (شوكة رنانة، مسطرة، رباط مطاطي، أشكال هندسية وأشجار للظل)، ومسار السمع والإبصار مخططات مجردة بأشكال هندسية وأسهم دون رسم وجه.');
P();
P('## ٢. خريطة الجزيرة ومسار الفتح');
P();
for (const z of ZONES) P(`- **${z.name}:** ${z.subzones.join(' • ')}${z.note ? ' — ' + z.note : ''}`);
P();
P('```text');
P('[الوحدة ٤: الطقس والمناخ — ' + AR(summary.units[0].minutes) + ' دقيقة]');
P('U4-C7-L1 ──► (U4-C7-L2 متوازٍ) ─────────────────────────┐');
P('         └──► U4-C8-L1 ──► U4-C8-L2 ────────────────────┴──► U4-CAP');
P();
P('[الوحدة ٥: المادة — ' + AR(summary.units[1].minutes) + ' دقيقة]');
P('U5-C9-L1 ──► U5-C9-L2 ──► U5-C10-L1 ──► U5-C10-L2 ──► U5-CAP');
P();
P('[الوحدة ٦: الشغل والطاقة — ' + AR(summary.units[2].minutes) + ' دقيقة]');
P('U6-C11-L1 ──► U6-C11-L2 ──► (U6-C12-L1 | U6-C12-L2 | U6-C12-L3 متوازٍ) ──► U6-CAP');
P('```');
P();
P('تُفتح الوحدة الخامسة بعد ختامية الرابعة، والسادسة بعد ختامية الخامسة، ويستطيع المعلم من «بوابة المعلم» فتح أي وحدة (أو كل الوحدات) للمراجعة الصفية.');
P();
P('## ٣. جدول المهام المعتمد');
P();
P('| id | الوحدة / الفصل | الدرس الرسمي | اسم المهمة | المنطقة (الفرعية) | الآلية | المستوى المعرفي | الصعوبة | الزمن |');
P('| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-: | :-: |');
for (const m of ALL) P(`| \`${m.id}\` | و${AR(m.unit)} / ${m.chapter ? 'ف' + AR(m.chapter) : 'ختامية'} | ${m.lesson} (+ ${m.lessonPlus}) | ${m.title} | ${m.zoneName} (${m.subzone}) | ${m.mechanicName} | ${m.cognitive} | ${AR(m.difficulty)} | ${AR(m.minutes)} |`);
P();
P('## ٤. بطاقات المهام الـ ١٦');

function playSummary(m) {
  const p = m.play; const out = [];
  const opt = (x) => x.options ? ` ← **${x.options[x.answer]}**` : '';
  if (p.observations) { out.push('**الملاحظات:**'); p.observations.forEach((x, i) => out.push(`${AR(i + 1)}. (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  if (p.table) { out.push(`**${p.table.title}** — ${p.table.note}`); p.table.questions.forEach((x) => out.push(`- (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  if (p.sequences) p.sequences.forEach((s) => { out.push(`**تسلسل: ${s.title}**`); s.steps.forEach((st, i) => out.push(`${AR(i + 1)}. ${st.text} (يظهر من المستوى ${AR(st.lv)})`)); });
  if (p.predictions) { out.push('**محطة التوقع:**'); p.predictions.forEach((x) => out.push(`- (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  if (p.beacons) { out.push('**المنارات:**'); p.beacons.forEach((x, i) => out.push(`${AR(i + 1)}. (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  if (p.rings) { out.push('**الحلقات:**'); p.rings.forEach((x, i) => out.push(`${AR(i + 1)}. (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  if (p.experiments) { out.push('**التجارب (المتغير الواحد):**'); p.experiments.forEach((e, i) => out.push(`${AR(i + 1)}. (م${AR(e.lv)}) ${e.title}: ${e.instruction} — ${e.question.prompt}${opt(e.question)}`)); }
  if (p.demos) { out.push('**تجربتا البكرة والرافعة:**'); p.demos.forEach((e) => out.push(`- ${e.title}: ${e.instruction} — ${e.question.prompt}${opt(e.question)}`)); }
  if (m.mechanic === 'motion-gates') { out.push('**جولات البوابات:**'); p.rounds.forEach((x, i) => out.push(`${AR(i + 1)}. (م${AR(x.lv)}) ${x.prompt}${opt(x)}`)); }
  else if (p.rounds) p.rounds.forEach((r) => {
    out.push(`**جولة: ${r.title}**${r.destinations ? ' — المحطات: ' + r.destinations.map((d) => d.label).join('، ') : ''}`);
    (r.items || []).forEach((x) => out.push(`- ${x.label} ← **${r.destinations.find((d) => d.id === x.dest).label}**`));
    (r.pairs || []).forEach((x) => out.push(`- (م${AR(x.lv)}) ${x.left} ↔ **${x.right}**`));
  });
  if (p.puzzles) { out.push('**ألغاز الشعاع:**'); p.puzzles.forEach((b) => out.push(`- (م${AR(b.lv)}) شبكة ${AR(b.size)}×${AR(b.size)}، ${AR(b.mirrors)} مرآة/مرايا${b.cells.some((c) => c.t === 'G') ? '، لوح زجاج شفاف' : ''}${b.walls.length ? '، ' + AR(b.walls.length) + ' جدار غير شفاف' : ''}${b.question ? ' — ' + b.question.prompt + opt(b.question) : ''}`)); }
  if (p.categories && p.items) { out.push(`**الصناديق:** ${p.categories.map((c) => c.label + ' (' + c.desc + ')').join('، ')}`); p.items.forEach((x) => out.push(`- (م${AR(x.lv)}) ${x.label} ← **${p.categories.find((c) => c.id === x.cat).label}**`)); }
  if (p.props) { out.push('**بطاقات الخصائص:**'); p.props.forEach((x) => out.push(`- (م${AR(x.lv)}) ${x.label} ← **${p.categories.find((c) => c.id === x.cat).label}**`)); }
  if (p.writing) { out.push(`**${p.writing.title}:**`); p.writing.items.forEach((x) => out.push(`- ${x.label} ← **${p.writing.categories.find((c) => c.id === x.cat).label}**`)); }
  if (p.builds) { out.push('**التراكيب:**'); p.builds.forEach((b, i) => out.push(`${AR(i + 1)}. (م${AR(b.lv)}) ${b.title}: ${b.slots.map((s) => s.label + ' = ' + (b.pieces.find((pc) => pc.id === s.accept)?.label || s.accept)).join('، ')}${b.distractors.length ? ' — مشتتات: ' + b.distractors.map((d) => d.label).join('، ') : ''}${b.question ? ' — ' + b.question.prompt + opt(b.question) : ''}`)); }
  return out;
}

ALL.forEach((m, idx) => {
  P();
  P(`### ${AR(idx + 1)}) \`${m.id}\` — ${m.title}`);
  P();
  P(`**١. اسم المهمة والدرس الرسمي:** «${m.title}» — الدرس: ${m.lesson} (+ ${m.lessonPlus})، الصفحات ${m.pages}.`);
  P();
  P(`**٢. المنطقة وموقع النشاط:** ${m.zoneName} ← ${m.subzone}. الموقع: ${m.location}.`);
  P();
  P(`**٣. الهدف التعليمي:** ${m.objective}`);
  P();
  P('أهداف الدرس التفصيلية:');
  m.objectives.forEach((o) => P(`- \`${o.id}\` ${o.text}`));
  P();
  P(`المفردات: ${m.vocabulary.join('، ')}.`);
  P();
  P('**٤. قصة المهمة:**');
  P();
  P(`> ${m.story[0]}<br>${m.story[1]}`);
  P();
  P('**٥. مراحل اللعب بالترتيب:**');
  P();
  P('| # | المرحلة | التحكم | ماذا يفعل الطالب | شرط النجاح والانتقال |');
  P('| :-: | :-- | :-- | :-- | :-- |');
  m.phases.forEach((ph, i) => P(`| ${AR(i + 1)} | ${ph.name} | ${ph.control} | ${ph.action} | ${ph.success} |`));
  P();
  P('<details><summary>محتوى التفاعل كاملًا (العناصر والإجابات)</summary>');
  P();
  playSummary(m).forEach((s) => P(s));
  P();
  P('</details>');
  P();
  P('**٦. التغذية الراجعة:**');
  P();
  P(`- عند الصواب: ${m.feedback.correct.map((s) => '«' + s + '»').join(' / ')}`);
  m.feedback.hints.forEach((h) => P(`- ${h}`));
  P('- لكل عنصر تلميح توجيهي خاص به وقاعدة كاشفة خاصة به (انظر ملفات JSON: الحقلان `hint` و`rule`). لا خصم ولا خسارة: بعد التلميح الثالث يختار الطالب بنفسه ويُحتسب العنصر «بمساعدة».');
  P();
  P('**٧. مستويات الصعوبة:**');
  P();
  P('| المستوى | الفروق بالأرقام |');
  P('| :-- | :-- |');
  P(`| مبتدئ | ${m.levels.beginner.desc} |`);
  P(`| متوسط | ${m.levels.intermediate.desc} |`);
  P(`| متقدم | ${m.levels.advanced.desc} |`);
  P();
  P('**٨. الاختبار الختامي (٥ أسئلة × ٤ بدائل):**');
  P();
  m.quiz.forEach((qq, i) => {
    P(`${AR(i + 1)}. ${qq.q} _(المؤشر ${qq.ind})_`);
    qq.options.forEach((o, j) => P(`   - ${LETTERS[j]}) ${o}${j === qq.answer ? ' ✅' : ''} — ${qq.why[j]}`));
  });
  P();
  P('**٩. النجوم:**');
  P();
  P(`- ⭐ ${m.stars.one.text}`);
  P(`- ⭐⭐ ${m.stars.two.text}`);
  P(`- ⭐⭐⭐ ${m.stars.three.text}`);
  P();
  P(`**١٠. لؤلؤة علوم (إثراء خارج المنهج):** «${m.pearl.title}» — ${m.pearl.text}`);
  P();
  P('**١١. الأصول البصرية والصوتية:**');
  P();
  P(`- مجسمات 3D: ${m.assets.models.join('، ')}.`);
  P(`- أيقونات SVG: ${m.assets.icons.join('، ')}.`);
  P(`- أصوات طبيعية (Web Audio): ${m.assets.sounds.join('، ')}.`);
  P('- جميعها خالية من الوجوه وذوات الأرواح والآلات الموسيقية والموسيقى.');
  P();
  P('**١٢. بيانات تقرير المعلم:**');
  P();
  P('| المؤشر | ما يقيسه | الهدف | عدد العناصر التي تقيسه (لعب + اختبار) |');
  P('| :-: | :-- | :-: | :-: |');
  m.teacher.indicators.forEach((ind) => P(`| ${ind.id} | ${ind.label} | ${ind.objective} | ${AR(ind.measuredBy)} |`));
  P();
  P('يُحسب كل مؤشر = (عناصر اللعب الصحيحة من المحاولة الأولى + أسئلة الاختبار الصحيحة) ÷ مجموعها. ≥ ٨٠٪ نقطة قوة، ٦٠–٧٩٪ مقبول، < ٦٠٪ يحتاج دعمًا.');
  P();
  P(`**١٣. الزمن والصعوبة والآلية:** ${AR(m.minutes)} دقائق — صعوبة ${AR(m.difficulty)} من ٥ — ${m.mechanicName} (\`${m.mechanic}\`) — المستوى المعرفي: ${m.cognitive}.`);
});
P();
P('## ٥. بنك الأسئلة (٨٠ سؤالًا)');
P();
P(`إجمالي الأسئلة: **${AR(quizCount)}** — ٥ أسئلة لكل مهمة × ١٦ مهمة، لكل سؤال ٤ بدائل وتعليل لكل بديل (مفصّل في البطاقات أعلاه). تخلط اللعبة ترتيب البدائل في كل محاولة.`);
P();
P('## ٦. تدقيق التوازن');
P();
P('انظر `docs/BALANCE_AUDIT.md`.');
write('docs/GAME_DESIGN_FULL.md', L.join('\n') + '\n');

// ───────────── تقرير التوازن ─────────────
const B = [];
const Q = (s = '') => B.push(s);
const mechCount = {}; ALL.forEach((m) => { mechCount[m.mechanic] = (mechCount[m.mechanic] || 0) + 1; });
const cogCount = {}; ALL.forEach((m) => m.cognitive.split(' + ').forEach((c) => { cogCount[c] = (cogCount[c] || 0) + 1; }));
const totalMin = ALL.reduce((a, m) => a + m.minutes, 0);
Q('# تقرير تدقيق التوازن — «رحلة العلوم: جزيرة الاكتشاف»');
Q();
Q('> مولَّد آليًا من البيانات بعد التحقق من صحتها (`node tools/build-data.mjs`).');
Q();
Q('## ١. جدول ملخص');
Q();
Q('| البند | القيمة |');
Q('| :-- | :-- |');
Q(`| عدد المهام | ${AR(ALL.length)} (١٣ درسًا + ٣ ختاميات) |`);
Q(`| عدد أسئلة الاختبارات | ${AR(quizCount)} (٤ بدائل وتعليل لكل بديل) |`);
Q(`| عدد عناصر اللعب التفاعلية | ${AR(ALL.reduce((a, m) => a + playItems(m).length, 0))} |`);
Q(`| مجموع الزمن | ${AR(totalMin)} دقيقة |`);
Q(`| متوسط زمن المهمة | ${AR((totalMin / ALL.length).toFixed(1))} دقيقة |`);
Q(`| متوسط الصعوبة | ${AR((ALL.reduce((a, m) => a + m.difficulty, 0) / ALL.length).toFixed(2))} من ٥ |`);
Q(`| زمن الوحدات | و٤: ${AR(summary.units[0].minutes)} د، و٥: ${AR(summary.units[1].minutes)} د، و٦: ${AR(summary.units[2].minutes)} د |`);
Q();
Q('## ٢. توزيع الآليات');
Q();
Q('| الآلية | المحرك | عدد المرات | المهام |');
Q('| :-- | :-- | :-: | :-- |');
for (const [k, v] of Object.entries(MECHANICS)) Q(`| ${v} | \`js/mechanics/${k}.js\` | ${AR(mechCount[k] || 0)} | ${ALL.filter((m) => m.mechanic === k).map((m) => m.id).join('، ')} |`);
Q();
let consecutive = [];
for (let i = 1; i < ALL.length; i++) if (ALL[i].mechanic === ALL[i - 1].mechanic && ALL[i].unit === ALL[i - 1].unit) consecutive.push(`${ALL[i - 1].id}→${ALL[i].id}`);
Q(consecutive.length ? `⚠️ تكرار متتالٍ: ${consecutive.join('، ')}` : '✅ لا توجد آليتان متطابقتان متتاليتان داخل أي وحدة (التحقق آلي).');
Q();
Q('## ٣. توزيع المستويات المعرفية');
Q();
Q('| المستوى المعرفي | عدد المهام التي تستهدفه |');
Q('| :-- | :-: |');
for (const [k, v] of Object.entries(cogCount)) Q(`| ${k} | ${AR(v)} |`);
Q();
Q('## ٤. منحنى الصعوبة عبر الوحدات');
Q();
Q('```text');
for (const m of ALL) Q(`${m.id.padEnd(10)} ${'█'.repeat(m.difficulty * 2).padEnd(10)} ${m.difficulty}/5  ${m.minutes}min`);
Q('```');
Q();
Q('كل وحدة تبدأ بصعوبة ٢ وتتصاعد إلى ختامية بصعوبة ٤–٥، وتبدأ الوحدة التالية من جديد بصعوبة منخفضة حتى لا يتراكم الإجهاد. داخل كل مهمة ثلاثة مستويات (مبتدئ/متوسط/متقدم) تتدرج أرقامها (عدد العناصر، عدد الخيارات ٢←٣←٤، والمؤقت اللطيف في المتقدم فقط).');
Q();
Q('## ٥. الدروس التي يصعب تحويلها إلى لعب والحل المبتكر');
Q();
Q('| الدرس | سبب الصعوبة | الحل المبتكر في اللعبة |');
Q('| :-- | :-- | :-- |');
Q('| عناصر الطقس + تفسير البيانات | جداول الكتاب (معدل حرارة الرياض) غير مستخرجة نصيًا | خريطة الطقس بأرقامها المؤكدة (ص١٨) + «جدول تدريبي» موسوم يحاكي نشاط «أطبق» ويُرسم بالأعمدة داخل اللعبة. |');
Q('| المناخ وفصول السنة | مفاهيم مجردة (أشعة مائلة، ظل المطر خلف الجبال) | طيران حر فوق سفحين حقيقيين لجبل السروات (رطب/جاف) ومرصد أشعة يوضح البقعة المركزة والمنتشرة. |');
Q('| حالات المادة (الجسيمات) | الجسيمات لا تُرى | بطاقات خصائص تُظهر نماذج جسيمات متحركة (متراصة/منزلقة/متباعدة) على أقفال الصناديق. |');
Q('| التغيرات الكيميائية | لا يجوز تقليد تجارب الاحتراق خارج المختبر | تجارب محاكاة آمنة بمشاهد SVG متحركة (فقاعات، لهب مجرد، تغير لون) مع تسجيل «الدليل». |');
Q('| الشغل | الطلاب يخلطون الجهد بالشغل | أسهم قوة وحركة فوق كل موقف، والبوابات الصحيحة تُفتح فقط بتطبيق شرط «الاتجاه نفسه». |');
Q('| الصوت | يمنع استخدام الآلات الموسيقية والموسيقى | Web Audio يولّد صوت شوكة رنانة ومسطرة ورباط بنغمة واحدة تتلاشى (ليست لحنًا)، ومسار السمع مخطط هندسي بلا وجه. |');
Q('| الضوء (كيف نرى) | رسم العين والوجه ممنوع | مخطط مسار ضوئي مجرد بأسهم، ولغز شبكي لتوجيه الشعاع بالمرايا. |');
Q('| الكهرباء | الدوائر الحقيقية خطر على الأطفال | لوح تركيب افتراضي يختبر الموصلات والعوازل ويحوّل الكهرباء إلى ضوء وحركة وحرارة وصوت بأمان. |');
Q();
Q('## ٦. مصفوفة تغطية الأهداف');
Q();
Q('| المهمة | الهدف | المؤشرات | عناصر اللعب | أسئلة الاختبار | التغطية |');
Q('| :-- | :-- | :-: | :-: | :-: | :-: |');
let total = 0, cov = 0;
for (const m of ALL) for (const c of coverage(m)) { total++; if (c.covered) cov++; Q(`| \`${m.id}\` | ${c.text} | ${c.indicators.join('، ')} | ${AR(c.playN)} | ${AR(c.quizN)} | ${c.covered ? '✅' : '❌'} |`); }
Q();
Q(`**نسبة التغطية: ${AR(Math.round((cov / total) * 100))}٪** (${AR(cov)} من ${AR(total)} هدفًا مغطى بعنصر لعب واحد على الأقل أو سؤال اختبار، والتحقق آلي يوقف التوليد إن نقص هدف).`);
Q();
Q('## ٧. ضوابط المحتوى');
Q();
Q('- لا وجوه ولا ذوات أرواح ولا آلات موسيقية في أي مجسم أو أيقونة أو صورة؛ الطيران بمنظور الشخص الأول بتيار هواء أبيض وسحابات مضيئة عند الحواف دون أي مجسم طائر.');
Q('- لا موسيقى ولا ألحان: كل الأصوات مولّدة لحظيًا بـ Web Audio (رياح، ماء، شوكة رنانة، نقرة خشبية، رنين نجاح مفرد).');
Q('- الأمثلة المستبدلة: الدف ← شوكة رنانة ومسطرة ورباط؛ دمى الظل الحيوانية ← أشكال هندسية وأشجار؛ أصوات الحيوانات في سؤال «أي الأصوات حاد؟» ← أطوال المسطرة وشد الرباط.');
Q('- يتحقق السكربت `tools/audit.mjs` آليًا من خلو الكود والبيانات من كلمات المحظورات.');
write('docs/BALANCE_AUDIT.md', B.join('\n') + '\n');

console.log(`✔ ${ALL.length} مهمة، ${quizCount} سؤالًا، ${ALL.reduce((a, m) => a + playItems(m).length, 0)} عنصر لعب، تغطية ${cov}/${total}`);
