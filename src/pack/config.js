// حزمة مادة العلوم — «رحلة العلوم — جزيرة الاكتشاف»
// مبنية من قالب جزيرة المعرفة؛ راجع docs/TEMPLATE.md.
export const PACK = {
  id: 'science',
  title: 'رحلة العلوم',
  subtitle: 'جزيرة الاكتشاف',
  menuTop: 'هيا نكتشف!',
  menuSubtitle: 'مغامرة ثلاثية الأبعاد لتعلّم العلوم باللعب والاكتشاف',
  islandName: 'جزيرة الاكتشاف',
  plazaName: 'ساحة الاكتشاف',
  companionName: 'نُورون',
  companionHelp: 'اتبع الذرّة المضيئة «نُورون» والسهم إلى عمود الاكتشاف، ثم ابدأ التحدّي. واضغط F لتتحول إلى حمامة وتطير فوق الجزيرة!',
  heroName: 'بطل الاكتشاف',
  saveKey: 'rihlat-aloloom-v1',
  progressUnit: 'مراحل',
  progressGroups: [
    { kind: 'science', label: 'العلوم', heading: 'مراحل العلوم' },
    { kind: 'physics', label: 'الفيزياء', heading: 'حديقة الفيزياء (قريبًا)' },
  ],
  plaza: {
    columnNames: ['الماء والطقس', 'الفضاء · قريبًا', 'المواد · قريبًا', 'الحياة · قريبًا', 'الأرض · قريبًا'],
    lanternNames: ['الضوء · قريبًا', 'الصوت · قريبًا', 'الكهرباء · قريبًا', 'القوة · قريبًا', 'الآلات · قريبًا', 'الجاذبية · قريبًا'],
    steles: [
      'أوسمة الاكتشاف خمسة\nأولها: دورة الماء والطقس',
      'حديقة الفيزياء ست بوابات\nتُفتح قريبًا بإذن الله',
    ],
  },
  certificate: {
    title: 'شهادة إتمام رحلة العلوم',
    body: 'قد أتمّ بنجاحٍ مرحلة <b>دورة الماء والطقس</b> في جزيرة الاكتشاف',
    closing: 'أحسنت أيها المكتشف الصغير! واصل السؤال والتجربة والملاحظة.',
  },
  features: {
    recite: false,
    landmarks: ['monument', 'oasis', 'signs'],
  },
  palette: {
    structures: {
      GOLD: 0xf08a24, CREAM: 0xeef6f8, CREAM2: 0xd7e8ee, STONE: 0xb9cdd6, STONE2: 0x93aeba, TEAL: 0x0e7c9c,
      WARM: 0xffd166, WHITE: 0xf7fbfd, WOOD: 0x7a5230, DARK: 0x22303a, RED: 0xe4572e, BLUE: 0x1479c9, GREEN: 0x2e9e5b,
    },
    stageColors: [0x38b6e3, 0xffd166, 0x5fd68a, 0xff8a5c, 0xb18cff, 0xff7fa5],
    terrain: {
      sandWet: 0xa8b8a0, sand: 0xe8ddae, grassA: 0x8fd45e, grassB: 0x1f8a5f,
      dune: 0xe3cf92, rock: 0x7d8a94, rockHigh: 0xc4d2da, path: 0xd8c491,
    },
  },
  vegetation: {
    densityMul: 1.15,
    flowerPalette: [0xff8a3d, 0x38b6e3, 0xffffff, 0xffd166, 0x5fd68a, 0xb18cff],
    plazaFlowers: [0xff8a3d, 0x38b6e3, 0xfff6d8, 0x5fd68a],
    grassDark: 0x2e8a4a,
    grassLight: 0xc6ec7a,
    leafHue: [0.24, 0.46],
  },
  character: {
    boyCloth: 0xf4f8fa, boyHead: 0xf08a24,
    girlCloth: 0x1479c9, girlHead: 0xeaf6fb,
    shoe: 0x37474f, trim: 0xf08a24,
    doveNeck: 0x1479c9, doveRing: 0xf08a24,
  },
  ui: {
    vars: {
      '--gold': '#38b6e3', '--gold2': '#d8f4ff', '--navy': '#06283d',
      '--navy2': '#0b3d5c', '--teal': '#0e7c9c', '--txt': '#f2fbff',
    },
  },
};
