// أدوات مساعدة لكتابة بيانات المهام بإيجاز، ثم تُصدَّر إلى JSON صريح.

// سؤال اختبار ختامي: نص، ٤ بدائل، رقم الإجابة الصحيحة، تعليل لكل بديل، المؤشر
export function q(text, options, answer, why, ind) {
  if (options.length !== 4 || why.length !== 4) throw new Error('سؤال ناقص: ' + text);
  return { q: text, options, answer, why, ind };
}

// عنصر تفاعلي عام (اختيار): نص، بدائل، الصحيح، المؤشر، تلميح توجيهي، القاعدة، المستوى الأدنى
export function it(id, prompt, options, answer, ind, hint, rule, lv = 1, extra = {}) {
  return { id, prompt, options, answer, ind, hint, rule, lv, ...extra };
}

// مستويات الصعوبة الثلاثة
export function levels(b, m, a) {
  return { beginner: b, intermediate: m, advanced: a };
}

// شروط النجوم الرقمية: quiz = أقل عدد إجابات صحيحة من ٥، acc = أقل نسبة صواب من المحاولة الأولى في اللعب
export function stars(one, two, three) {
  return {
    one: { quiz: one.quiz, acc: one.acc, text: `إكمال مراحل اللعب + ${one.quiz} إجابات صحيحة على الأقل من ٥ في الاختبار` },
    two: { quiz: two.quiz, acc: two.acc, text: `${two.quiz} إجابات صحيحة على الأقل من ٥ + دقة ${two.acc}٪ على الأقل من المحاولة الأولى في اللعب` },
    three: { quiz: three.quiz, acc: three.acc, text: `${three.quiz} من ٥ في الاختبار + دقة ${three.acc}٪ على الأقل من المحاولة الأولى في اللعب` }
  };
}

export const DEFAULT_STARS = () => stars({ quiz: 2, acc: 0 }, { quiz: 4, acc: 60 }, { quiz: 5, acc: 80 });
