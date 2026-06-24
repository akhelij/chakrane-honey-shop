// The journey, told as one poem in Classical Arabic (فصحى).
// Each beat is revealed as its stage of honey-making appears on screen.

export const heroLine = 'حِكايةُ شَكران… مِن رحيقِ الزهرِ إلى ذهبِ المَنبع.'

export const beats = [
  {
    id: 'field',
    title: 'مِنْ زَهرةٍ تبدأُ الحكاية',
    lines: [
      'في مُروجٍ تَتلوّنُ بألفِ لون،',
      'تطوفُ النحلةُ بين الأزهار،',
      'تنتقي مِن كلِّ زهرةٍ عِطرَها ورحيقَها.'
    ],
    // window = scroll-progress fractions: [fadeInStart, fadeInEnd] / [fadeOutStart, fadeOutEnd]
    window: { in: [0.10, 0.17], out: [0.25, 0.33] },
    still: '/stills/field.jpg'
  },
  {
    id: 'hive',
    title: 'إلى قلبِ الخليّة',
    lines: [
      'وفي قلبِ الخليّةِ تدبُّ الحياة،',
      'تبني الشَّغّالاتُ بيتًا مِن شمعٍ وصبر،',
      'ويُصنَعُ الذهبُ… على مَهَل.'
    ],
    window: { in: [0.42, 0.49], out: [0.60, 0.67] },
    still: '/stills/hive.jpg'
  },
  {
    id: 'jar',
    title: 'يُختَمُ عند المَنبع',
    lines: [
      'حتى إذا نَضِجَ الشَّهدُ وفاحَ عبيرُه،',
      'سكبناهُ في جَرّةٍ تحملُ اسمَنا،',
      'قطرةً صافيةً… فيها حلاوةٌ وشِفاء.'
    ],
    window: { in: [0.80, 0.86], out: [0.96, 1.001] },
    still: '/stills/jar.jpg'
  }
]

// Closing line for the product range section.
export const closingLine =
  'شَكران: أنواعٌ مِن العسل، يجمعُها مصدرٌ واحدٌ… ونحلةٌ واحدة.'
