// The real Chakrane (CHAKRAN BOUEROSS) range, from the cooperative listing.
// Prices are "starting from" (À partir de), in MAD. Tasting notes in Classical Arabic.
//
// `photo` = the real labelled product photo (marketplace CDN, 300px thumbnail) — loads live.
// `image` = local premium fallback (crop of the journey jar) if the CDN photo fails.
// To use crisp local photos instead, drop full-size files into /public/products/ and
// point `image` at them (then `photo` can be removed).
const CDN = 'https://ws.coopmarketplace.ma/uploads/produits/images/thumb_'

export const products = [
  {
    id: 'morouna',
    name: 'عسل المطرونة',
    tag: 'نادر · فاخر',
    size: 'جَرّة 500غ',
    price: 110,
    from: true,
    color: '#7c3a14',
    photo: CDN + '693c02e9c5f9b.jpg',
    image: '/products/morouna.jpg',
    featured: true,
    note: 'داكنٌ نادرٌ من زهرِ القَطلَب (الأرونة)، مذاقٌ عميقٌ تُتوّجُه لمسةُ مرارةٍ نبيلة. أغلى ما في التشكيلة وأعزُّه.'
  },
  {
    id: 'daghmous',
    name: 'عسل الدغموس',
    tag: 'نادر',
    size: 'جَرّة 500غ',
    price: 90,
    from: true,
    color: '#dcbb5e',
    photo: CDN + '693c03e43dcbf.jpg',
    image: '/products/daghmous.jpg',
    note: 'فاتحُ اللون، حادُّ الطابعِ بلسعةٍ خفيفةٍ في الحلق؛ عسلُ الصبّارِ النادرُ الذي يَعرِفُ قَدرَه أهلُ الجنوب.'
  },
  {
    id: 'thym',
    name: 'عسل الزعتر البري',
    tag: 'بريّ',
    size: 'جَرّة 500غ',
    price: 85,
    from: true,
    color: '#c2731c',
    photo: CDN + '693c0397a7bbd.jpg',
    image: '/products/thym.jpg',
    note: 'كهرمانيٌّ دافئ، يفوحُ بعبيرِ الجبالِ وأعشابِها العطرة، قويُّ الحضورِ والنكهة.'
  },
  {
    id: 'herbes',
    name: 'عسل الأعشاب الجبلية',
    tag: 'متعدّدُ الأزهار',
    size: 'جَرّة 500غ',
    price: 85,
    from: true,
    color: '#95571a',
    photo: CDN + '693c033ebcd00.jpg',
    image: '/products/herbes.jpg',
    note: 'خلاصةُ أعشابِ الجبالِ وأزهارِها، عسلٌ غنيٌّ متعدّدُ المصادر، دافئُ النكهةِ ممتلئ.'
  },
  {
    id: 'cedre',
    name: 'عسل الأرز',
    tag: 'جبليّ',
    size: 'جَرّة 500غ',
    price: 65,
    from: true,
    color: '#c68a24',
    photo: CDN + '693c043434312.jpg',
    image: '/products/cedre.jpg',
    note: 'كهرمانيٌّ صافٍ من غاباتِ الأرز، نكهةٌ خشبيّةٌ رقيقةٌ بحلاوةٍ متّزنة.'
  },
  {
    id: 'chardon',
    name: 'عسل الشوك',
    tag: 'صافٍ',
    size: 'جَرّة 500غ',
    price: 65,
    from: true,
    color: '#d7a338',
    photo: CDN + '693c04842ce8d.jpg',
    image: '/products/chardon.jpg',
    note: 'ذهبيٌّ لامعٌ من زهرِ الشوك، حلاوةٌ صافيةٌ متوازنةٌ مُحبَّبة.'
  },
  {
    id: 'romarin',
    name: 'عسل إكليل الجبل',
    tag: 'زهريّ',
    size: 'جَرّة 500غ',
    price: 60,
    from: true,
    color: '#e3c66a',
    photo: CDN + '693c04d26778e.jpg',
    image: '/products/romarin.jpg',
    note: 'ذهبيٌّ فاتح، رقيقٌ عطرٌ بمذاقٍ زهريٍّ لطيفٍ يُنعِش.'
  },
  {
    id: 'ricin',
    name: 'عسل الخروع',
    tag: 'ناعم',
    size: 'جَرّة 500غ',
    price: 60,
    from: true,
    color: '#be8226',
    photo: CDN + '693c0541ac292.jpg',
    image: '/products/ricin.jpg',
    note: 'كهرمانيٌّ متوسّط، طيّبُ المذاقِ بقَوامٍ ناعمٍ سلس.'
  },
  {
    id: 'lavande',
    name: 'عسل الخزامى',
    tag: 'عطريّ',
    size: 'جَرّة 500غ',
    price: 60,
    from: true,
    color: '#dfb64a',
    photo: CDN + '693c05acd0fa2.jpg',
    image: '/products/lavande.jpg',
    note: 'ذهبيٌّ فاتحٌ بعطرِ الخزامى، نكهةٌ زهريّةٌ هادئةٌ مريحة.'
  }
]
