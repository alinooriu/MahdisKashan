export type Lang = 'fa' | 'ar' | 'en';
export type PageView = 'home' | 'product' | 'cart' | 'checkout' | 'confirmation';
export type CarpetCategory = 'modern' | 'classic' | 'vintage' | 'runner';
export type CarpetSize = '6m' | '9m' | '12m';
export type PaymentMethod = 'installment' | 'full' | 'cod';

export interface LocalizedText {
  fa: string;
  ar: string;
  en: string;
}

export interface CarpetSwatch {
  id: string;
  hex: string;
  label: LocalizedText;
}

export interface CarpetProduct {
  id: string;
  code: string;
  category: CarpetCategory;
  featured: boolean;
  name: LocalizedText;
  designName: LocalizedText;
  collection: LocalizedText;
  summary: LocalizedText;
  lifestyleTitle: LocalizedText;
  lifestyleBody: LocalizedText;
  image: string;
  basePrice12m: number; // Toman
  swatches: CarpetSwatch[];
  warrantyText: LocalizedText;
}

export interface CategoryCardData {
  id: CarpetCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
}

export interface HomeLifestyleCard {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
}

export const IMAGES = {
  heroRoom: '/src/assets/images/hero_kashan_livingroom_1797850842606.jpg',
  showroom: '/src/assets/images/showroom_mashhad_gallery_1797851507779.jpg',
  bedding: '/src/assets/images/home_lifestyle_bedding_1797851508236.jpg',
  furniture: '/src/assets/images/carpet_vintage_ivory_1797850843843.jpg',
  livingDecor: '/src/assets/images/carpet_turquoise_modern_1797850844633.jpg',
  mahoor: '/src/assets/images/rug_afshan_mahoor_top_1797851505349.jpg',
  heriz: '/src/assets/images/rug_heriz_crimson_top_1797851504473.jpg',
  aramis: '/src/assets/images/rug_aramis_vintage_top_1797851506400.jpg',
  ava: '/src/assets/images/rug_naghshe_ava_slate_top_1797851507192.jpg',
  afshanCrimson: '/src/assets/images/carpet_afshan_crimson_1797850843548.jpg',
  lachakNavy: '/src/assets/images/carpet_lachak_navy_1797850843395.jpg',
  kheshti: '/src/assets/images/carpet_kheshti_burgundy_1797850843211.jpg',
};

export const SIZE_META: Record<CarpetSize, { label: LocalizedText; dims: string; multiplier: number }> = {
  '6m': {
    label: { fa: '۶ متری', ar: '٦ متري', en: '6 sqm' },
    dims: '200 × 300',
    multiplier: 0.65,
  },
  '9m': {
    label: { fa: '۹ متری', ar: '٩ متري', en: '9 sqm' },
    dims: '250 × 350',
    multiplier: 0.84,
  },
  '12m': {
    label: { fa: '۱۲ متری', ar: '١٢ متري', en: '12 sqm' },
    dims: '300 × 400',
    multiplier: 1,
  },
};

export const STYLE_CATEGORIES: CategoryCardData[] = [
  {
    id: 'modern',
    title: { fa: 'فرش مدرن', ar: 'سجاد عصري', en: 'Modern Rugs' },
    subtitle: { fa: 'خطوط ساده، نگاه تازه', ar: 'خطوط بسيطة، نظرة متجددة', en: 'Clean lines, calm spaces' },
    image: IMAGES.mahoor,
  },
  {
    id: 'classic',
    title: { fa: 'فرش کلاسیک', ar: 'سجاد كلاسيكي', en: 'Classic Rugs' },
    subtitle: { fa: 'زیبایی همیشه ماندگار', ar: 'جمال خالد لا يزول', en: 'Timeless Kashan heritage' },
    image: IMAGES.heriz,
  },
  {
    id: 'vintage',
    title: { fa: 'فرش وینتیج', ar: 'سجاد فينتيج', en: 'Vintage Rugs' },
    subtitle: { fa: 'روح گذشته، رنگ امروز', ar: 'روح الماضي بألوان اليوم', en: 'Heirloom soul, modern hue' },
    image: IMAGES.aramis,
  },
  {
    id: 'runner',
    title: { fa: 'قالیچه و کناره', ar: 'قطع صغيرة وممرات', en: 'Runners & Accent' },
    subtitle: { fa: 'زیبایی در اندازه‌های کوچک', ar: 'أناقة في المقاسات الصغيرة', en: 'Grace in every hallway' },
    image: IMAGES.ava,
  },
];

export const HOME_LIFESTYLE_CARDS: HomeLifestyleCard[] = [
  {
    id: 'blankets',
    title: { fa: 'پتو و شال مبل', ar: 'بطانيات وأغطية', en: 'Throws & Blankets' },
    subtitle: { fa: 'لطافت برای لحظه‌های آرام', ar: 'نعومة للحظات الهادئة', en: 'Softness for quiet evenings' },
    image: IMAGES.livingDecor,
  },
  {
    id: 'bedding',
    title: { fa: 'تخت و کالای خواب', ar: 'أسرّة ومفروشات', en: 'Bed & Linens' },
    subtitle: { fa: 'آرامش در هر شب', ar: 'هدوء في كل ليلة', en: 'Restful natural textures' },
    image: IMAGES.bedding,
  },
  {
    id: 'furniture',
    title: { fa: 'مبلمان', ar: 'أثاث راقٍ', en: 'Furniture' },
    subtitle: { fa: 'راحتی در کنار زیبایی', ar: 'راحة إلى جانب الأناقة', en: 'Comfort meets proportion' },
    image: IMAGES.furniture,
  },
];

export const CARPET_PRODUCTS: CarpetProduct[] = [
  {
    id: 'afshan-mahoor',
    code: 'MK-1501',
    category: 'modern',
    featured: true,
    name: { fa: 'فرش افشان ماهور', ar: 'سجادة أفشان ماهور', en: 'Afshan Mahoor Rug' },
    designName: { fa: 'افشان ماهور', ar: 'أفشان ماهور', en: 'Afshan Mahoor' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'نقش‌های اصیل در کنار رنگی آرام؛ انتخابی برای خانه‌ای با سلیقه ماندگار.',
      ar: 'نقوش أصيلة إلى جانب لون هادئ؛ خيار لمنزل بذوق خالد.',
      en: 'Classic arabesque motifs softened in warm ivory for enduring interiors.',
    },
    lifestyleTitle: { fa: 'نقشی که با خانه زندگی می‌کند', ar: 'نقش يعيش مع تفاصيل منزلك', en: 'A weave that lives with your home' },
    lifestyleBody: {
      fa: 'نقش افشان، با ریتمی پیوسته و جزئیاتی ظریف، جلوه‌ای گرم به فضا می‌بخشد. رنگ کرم به شما آزادی بیشتری برای ترکیب با چوب، پارچه و رنگ‌های دلخواهتان می‌دهد.',
      ar: 'يمنح تصميم أفشان بإيقاعه المتناغم وتفاصيله الدقيقة دفئاً راقياً للمكان، ويتيح اللون العاجي تنسيقاً مرناً مع الخشب والأقمشة.',
      en: 'The continuous floral rhythm of Afshan brings quiet warmth, while soft ivory pairs naturally with oak, linen, and sunlit plaster walls.',
    },
    image: IMAGES.mahoor,
    basePrice12m: 27200000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'cream', hex: '#E6DAC6', label: { fa: 'کرم', ar: 'عاجي', en: 'Cream' } },
      { id: 'sand', hex: '#CBB79B', label: { fa: 'شامپاینی', ar: 'شامبين', en: 'Champagne' } },
    ],
  },
  {
    id: 'heriz',
    code: 'MK-1502',
    category: 'classic',
    featured: true,
    name: { fa: 'فرش هریس', ar: 'سجادة هريس', en: 'Heriz Classic Rug' },
    designName: { fa: 'هریس اصیل', ar: 'هريس أصيل', en: 'Classic Heriz' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'ترکیب زرشکی لاکی و ترنج هندسی اصیل برای سالن‌های پذیرایی باوقار.',
      ar: 'تناغم العنابي القرمزي والميدالية الهندسية الأصيلة لصالات الاستقبال الراقية.',
      en: 'Deep oxblood crimson anchored by a bold geometric medallion and navy border.',
    },
    lifestyleTitle: { fa: 'اصالت سرخِ کاشان در قلب خانه', ar: 'أصالة القرمزي في قلب المنزل', en: 'Crimson heritage at the center' },
    lifestyleBody: {
      fa: 'رنگ لاکی گرم در کنار حاشیه سرمه‌ای و نقش‌های دقیق هندسی، نقطه کانونی ماندگاری برای مبلمان کلاسیک و چوب گردو می‌سازد.',
      ar: 'يشكل اللون القرمزي الدافئ مع الإطار الكحلي والزخارف الهندسية نقطة ارتكاز خالدة للأثاث الكلاسيكي.',
      en: 'Warm burgundy layered with midnight navy creates a commanding anchor beneath solid walnut tables and ivory sofas.',
    },
    image: IMAGES.heriz,
    basePrice12m: 27200000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'crimson', hex: '#63141B', label: { fa: 'زرشکی لاکی', ar: 'قرمزي', en: 'Crimson' } },
      { id: 'navy', hex: '#1B2840', label: { fa: 'سرمه‌ای', ar: 'كحلي', en: 'Navy' } },
    ],
  },
  {
    id: 'aramis',
    code: 'MK-1503',
    category: 'vintage',
    featured: true,
    name: { fa: 'فرش آرامیس', ar: 'سجادة أراميس', en: 'Aramis Vintage Rug' },
    designName: { fa: 'آرامیس پتینه', ar: 'أراميس فينتيج', en: 'Aramis Patina' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'بافت پتینه‌کاری‌شده در طیف رزگلد و سفالی ملایم؛ الهام‌گرفته از فرش‌های کهن.',
      ar: 'نسج معتّق بدرجات التيراكوتا والوردي الهادئ مستوحى من السجاد التراثي.',
      en: 'Softly distressed dusty rose and warm terracotta woven with heirloom patina.',
    },
    lifestyleTitle: { fa: 'لطافت خاطرات کهن در فضایی امروزی', ar: 'دفء الماضي في مساحة عصرية', en: 'Weathered softness, modern poise' },
    lifestyleBody: {
      fa: 'طرح محو و لطیف آرامیس نور طبیعی را در فضا پخش می‌کند و با رنگ‌های خنثی، پارچه‌های کتان و دکوراسیون مینیمال هم‌نشینی بی‌نقص دارد.',
      ar: 'ينشر التصميم المعتّق الهادئ الضوء الطبيعي بسلاسة وينسجم مع الأقمشة الكتانية والديكور المعاصر.',
      en: 'Muted vintage dye washing diffuses daylight across linen upholstery and pale stone floors.',
    },
    image: IMAGES.aramis,
    basePrice12m: 27200000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'terracotta', hex: '#C69682', label: { fa: 'سفالی ملایم', ar: 'تيراكوتا ناعم', en: 'Soft Terracotta' } },
      { id: 'taupe', hex: '#BDB0A2', label: { fa: 'بژ گرم', ar: 'بيج دافئ', en: 'Warm Taupe' } },
    ],
  },
  {
    id: 'naghshe-ava',
    code: 'MK-1504',
    category: 'runner',
    featured: true,
    name: { fa: 'فرش نقش آوا', ar: 'سجادة نقش آوا', en: 'Naghshe Ava Rug' },
    designName: { fa: 'نقش آوا', ar: 'نقش آوا', en: 'Naghshe Ava' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'زمینه‌ی خاکستری-آبی آرام با اسلیمی‌های عاجی؛ هماهنگ با خانه‌های روشن و مدرن.',
      ar: 'خلفية رمادية مزرقة هادئة مع زخارف عاجية متناسقة مع البيوت الحديثة.',
      en: 'Muted slate blue-gray woven with crisp pearl ivory medallions and cotton fringe.',
    },
    lifestyleTitle: { fa: 'آرامش رنگ‌های خنثی با ریشه‌های اصیل', ar: 'هدوء الألوان الحيادية بأصالة شرقية', en: 'Calm neutrality, Persian soul' },
    lifestyleBody: {
      fa: 'نقش آوا میان ظرافت فرش‌های سنتی و سادگی مدرن تعادل برقرار می‌کند و برای فضاهای دلباز، راهروها و اتاق‌های روشن ایده‌آل است.',
      ar: 'يجمع نقش آوا بين رقة السجاد التقليدي وبساطة العصر؛ مثالي للممرات والغرف المشرقة.',
      en: 'Bridging classical floral geometry with calm modern slate tones for airy hallways and living spaces.',
    },
    image: IMAGES.ava,
    basePrice12m: 27200000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'slate', hex: '#7C8A98', label: { fa: 'طوسی آبی', ar: 'رمادي مزرق', en: 'Slate Gray' } },
      { id: 'pearl', hex: '#E4E1DA', label: { fa: 'مرواریدی', ar: 'لؤلؤي', en: 'Pearl' } },
    ],
  },
  {
    id: 'afshan-darbari',
    code: 'MK-1505',
    category: 'classic',
    featured: false,
    name: { fa: 'فرش افشان درباری', ar: 'سجادة أفشان درباري', en: 'Royal Crimson Afshan' },
    designName: { fa: 'افشان درباری', ar: 'أفشان درباري', en: 'Royal Afshan' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'طرح افشان سراسری در زمینه لاکی عمیق با نقوش طلایی و عاجی چشم‌نواز.',
      ar: 'تصميم أفشان متكامل على خلفية قرمزية عميقة بزخارف ذهبية وعاجية.',
      en: 'All-over floral Afshan composition in deep royal oxblood and antique gold.',
    },
    lifestyleTitle: { fa: 'شکوه فرش لاکی در پذیرایی', ar: 'فخامة القرمزي في صالة الضيافة', en: 'Grandeur in deep crimson' },
    lifestyleBody: {
      fa: 'بافت ۱۵۰۰ شانه با لطافت ابریشم‌گونه و رنگ‌پذیری اصیل که در نور روز جلوه‌ای زنده و گرم ایجاد می‌کند.',
      ar: 'نسج ١٥٠٠ شانه بلمسة حريرية وألوان أصيلة تضفي حيوية دافئة في ضوء النهار.',
      en: 'Woven with silk-like luster that deepens under warm afternoon light.',
    },
    image: IMAGES.afshanCrimson,
    basePrice12m: 28900000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'crimson', hex: '#6E141E', label: { fa: 'لاکی', ar: 'قرمزي', en: 'Crimson' } },
      { id: 'ivory', hex: '#E6DAC6', label: { fa: 'کرم', ar: 'عاجي', en: 'Cream' } },
    ],
  },
  {
    id: 'lachak-navy',
    code: 'MK-1506',
    category: 'classic',
    featured: false,
    name: { fa: 'فرش لچک ترنج سرمه‌ای', ar: 'سجادة لجك ترنج كحلي', en: 'Sapphire Medallion Rug' },
    designName: { fa: 'لچک ترنج شاه‌عباسی', ar: 'لجك ترنج شاه عباسي', en: 'Shah Abbasi Medallion' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'ترنج زرین در زمینه سرمه‌ای لاجوردی با حاشیه لاکی و اسلیمی‌های کلاسیک.',
      ar: 'ميدالية ذهبية على خلفية كحلية عميقة مع إطار قرمزي فاخر.',
      en: 'Burnished-gold medallion framed by deep sapphire navy and crimson borders.',
    },
    lifestyleTitle: { fa: 'توازن لاجوردی و طلایی', ar: 'تناغم اللازوردي والذهبي', en: 'Balance of sapphire and gold' },
    lifestyleBody: {
      fa: 'الهام‌گرفته از فرش‌های موزه‌ای کاشان، مناسب برای سالن‌های رسمی و کلاسیک.',
      ar: 'مستوحى من سجاد كاشان المتحفي؛ مثالي للصالات الرسمية والكلاسيكية.',
      en: 'Inspired by museum-grade Kashan looms, crafted for formal reception halls.',
    },
    image: IMAGES.lachakNavy,
    basePrice12m: 31500000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'navy', hex: '#13203A', label: { fa: 'سرمه‌ای', ar: 'كحلي', en: 'Sapphire Navy' } },
    ],
  },
  {
    id: 'kheshti-bagh',
    code: 'MK-1507',
    category: 'vintage',
    featured: false,
    name: { fa: 'فرش خشتی باغ کاشان', ar: 'سجادة خشتي بستان كاشان', en: 'Kashan Garden Kheshti' },
    designName: { fa: 'خشتی باغ اصیل', ar: 'خشتي بستان أصيل', en: 'Garden Kheshti' },
    collection: { fa: 'مجموعه فرش کاشان / نمایندگی مشهد', ar: 'مجموعة سجاد كاشان / فرع مشهد', en: 'Kashan Collection / Mashhad Showroom' },
    summary: {
      fa: 'قاب‌های باغی خشتی با رنگ‌بندی زعفرانی، عنابی و سبز زمردی.',
      ar: 'لوحات بستانية خشتية بألوان الزعفران والعنابي والزمرد.',
      en: 'Structured garden panels woven in saffron gold, burgundy, and emerald.',
    },
    lifestyleTitle: { fa: 'باغ ایرانی زیر پای شما', ar: 'الحديقة الإيرانية في بيتك', en: 'A Persian garden underfoot' },
    lifestyleBody: {
      fa: 'هر قاب خشتی یادآور یک باغ ایرانی پر از سرو، بید مجنون و گلدان‌های بهاری است.',
      ar: 'كل لوحة تذكر بحديقة إيرانية تزخر بالسرو ومزهريات الربيع.',
      en: 'Each compartment frames cypress, willow, and flowering urn motifs.',
    },
    image: IMAGES.kheshti,
    basePrice12m: 26400000,
    warrantyText: { fa: '۱۰ سال پس از فروش', ar: '١٠ سنوات بعد البيع', en: '10 Years Written' },
    swatches: [
      { id: 'burgundy', hex: '#4F141A', label: { fa: 'عنابی', ar: 'عنابي', en: 'Burgundy' } },
      { id: 'saffron', hex: '#B9873E', label: { fa: 'زعفرانی', ar: 'زعفراني', en: 'Saffron' } },
    ],
  },
];

export const UI_COPY = {
  brandTitle: {
    fa: 'فرش مهدیس کاشان | مشهد',
    ar: 'سجاد مهديس كاشان | مشهد',
    en: 'Mahdis Kashan | Mashhad',
  },
  brandSub: {
    fa: 'نمایندگی رسمی',
    ar: 'الوكيل الرسمي',
    en: 'Official Showroom',
  },
  nav: {
    carpets: { fa: 'فرش', ar: 'السجاد', en: 'Carpets' },
    styles: { fa: 'ابعاد و سبک', ar: 'المقاسات والأنماط', en: 'Styles & Sizes' },
    installments: { fa: 'اقساط و گارانتی', ar: 'التقسيط والضمان', en: 'Installments' },
    others: { fa: 'سایر محصولات', ar: 'منتجات أخرى', en: 'Collections' },
    branch: { fa: 'شعبه مشهد', ar: 'فرع مشهد', en: 'Mashhad Branch' },
  },
  currency: { fa: 'تومان', ar: 'تومان', en: 'Toman' },
};

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toLocalizedDigits(input: string | number, lang: Lang): string {
  const str = String(input);
  if (lang === 'en') return str;
  return str.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

export function formatToman(amount: number, lang: Lang): string {
  const rounded = Math.round(amount / 100000) * 100000;
  const formatted = rounded.toLocaleString('en-US');
  if (lang === 'en') return `${formatted} Toman`;
  return `${toLocalizedDigits(formatted, lang)} ${UI_COPY.currency[lang]}`;
}
