// The journey, told as one poem in Classical Arabic (فصحى).
// Each beat is revealed as its stage of honey-making appears on screen.
// Each verse is shown as its two hemistichs (شَطْران).

export const heroLine = 'شَكرانُ… حِكايةُ شَهدٍ وعَسَلْ، رحيقٌ مِنَ الزَّهرِ يُجنى بأمَلْ.'

export const beats = [
  {
    id: 'field',
    title: 'مِن زَهرةٍ تبدأُ الحكاية',
    lines: [
      'تَطوفُ النِّحالُ مُروجَ الجَبَلْ،',
      'وتَجني مِنَ الألوانِ دونَ مَلَلْ.'
    ],
    // window = scroll-progress fractions: [fadeInStart, fadeInEnd] / [fadeOutStart, fadeOutEnd]
    window: { in: [0.1, 0.17], out: [0.25, 0.33] },
    still: '/stills/field.jpg'
  },
  {
    id: 'hive',
    title: 'إلى قلبِ الخليّة',
    lines: [
      'وفي قلبِها يَغدو دؤوبًا العَمَلْ،',
      'ويُصنَعُ ذاكَ الذَّهبُ… على مَهَلْ.'
    ],
    window: { in: [0.42, 0.49], out: [0.6, 0.67] },
    still: '/stills/hive.jpg'
  },
  {
    id: 'jar',
    title: 'يُختَمُ عند المَنبع',
    lines: [
      'إذا نَضِجَ الشَّهدُ وفاضَ النَّهَلْ،',
      'خَتَمناهُ في الجَرّةِ دونَ خَلَلْ.'
    ],
    window: { in: [0.8, 0.86], out: [0.96, 1.001] },
    still: '/stills/jar.jpg'
  }
]

// Closing line for the product range section.
export const closingLine =
  'شَكرانُ أنواعٌ، ويَجمَعُها العَسَلْ، وفي كلِّ قَطرةٍ شِفاءٌ وأمَلْ.'
