import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CarpetCategory,
  CarpetProduct,
  CarpetSize,
  HOME_LIFESTYLE_CARDS,
  IMAGES,
  Lang,
  SIZE_META,
  STYLE_CATEGORIES,
  formatToman,
} from '../data/catalog';
import { TrustStrip } from './LayoutChrome';
import { HorizontalSlider } from './HorizontalSlider';
import { ShamsehDivider } from './PersianMotifs';

interface HomePageProps {
  lang: Lang;
  products: CarpetProduct[];
  onSelectProduct: (product: CarpetProduct, initialSize?: CarpetSize) => void;
  onOpenInstallments: () => void;
  onOpenShowroom: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  products,
  onSelectProduct,
  onOpenInstallments,
  onOpenShowroom,
}) => {
  const isEn = lang === 'en';
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;

  const [selectedCategory, setSelectedCategory] = useState<CarpetCategory | 'all'>('all');
  const [selectedSize, setSelectedSize] = useState<CarpetSize | 'custom'>('12m');
  const [gridExpanded, setGridExpanded] = useState(false);

  const displayedProducts = useMemo(() => {
    if (selectedCategory !== 'all') {
      return products.filter((p) => p.category === selectedCategory);
    }
    return products;
  }, [products, selectedCategory]);

  const scrollToSelected = (cat?: CarpetCategory | 'all', size?: CarpetSize | 'custom') => {
    if (cat !== undefined) setSelectedCategory(cat);
    if (size !== undefined) setSelectedSize(size);
    document.getElementById('selected-rugs')?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderProductCard = (product: CarpetProduct, isSliderCard: boolean) => {
    const displayPrice =
      selectedSize !== 'custom'
        ? Math.round((product.basePrice12m * SIZE_META[selectedSize].multiplier) / 100000) * 100000
        : product.basePrice12m;

    return (
      <article
        key={product.id}
        className={`group flex h-full flex-col bg-[#FAF6F0] ${
          isSliderCard
            ? 'shrink-0 snap-start w-[74vw] sm:w-[44vw] md:w-[32vw] lg:w-[270px] xl:w-[295px]'
            : 'w-full'
        }`}
      >
        <button
          type="button"
          onClick={() =>
            onSelectProduct(product, selectedSize === 'custom' ? '12m' : selectedSize)
          }
          className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden border border-[#E6DDD0] bg-[#EFE8DC] text-start"
        >
          <img
            src={product.image}
            alt={product.name[lang]}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute top-2.5 start-2.5 bg-[#FAF6F0]/95 px-2.5 py-1 text-[10.5px] font-medium text-[#3C2629]">
            {lang === 'en' ? 'Installments available' : 'امکان خرید اقساطی'}
          </span>
        </button>

        <div className="flex flex-1 flex-col pt-3.5 text-start">
          <h3 className="truncate text-[15.5px] font-bold text-[#241416]">{product.name[lang]}</h3>
          <p className="mt-1 text-[12px] text-[#8C7678]">
            {lang === 'en' ? '6 / 9 / 12 sqm' : '۱۲ / ۹ / ۶ متری'}
          </p>
          <p className="tabular-nums-fa mt-1.5 text-[14.5px] font-bold text-[#33090E]">
            {lang === 'en' ? 'From ' : 'شروع از '}
            {formatToman(displayPrice, lang)}
          </p>

          <div className="mt-auto pt-3.5">
            <button
              type="button"
              onClick={() =>
                onSelectProduct(product, selectedSize === 'custom' ? '12m' : selectedSize)
              }
              className="w-full cursor-pointer border border-[#D4C5B4] bg-transparent py-2.5 text-[12.5px] font-semibold text-[#3C2629] transition-colors hover:border-[#33090E] hover:bg-[#33090E] hover:text-[#FAF6F0]"
            >
              {lang === 'en' ? 'View Product' : 'مشاهده محصول'}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#FAF6F0]">
      {/* =================== HERO SECTION (Responsive + Exact Figma Match) =================== */}
      <section className="relative bg-[#33090E] text-[#FAF6F0]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-9 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20">
          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-5 order-1">
            <div className="mb-4 h-px w-16 sm:w-20 bg-[#B88A62]/80" aria-hidden="true" />
            <p className="mb-3 sm:mb-4 text-[13px] sm:text-[13.5px] font-medium text-[#D9B89C]">
              {lang === 'en' ? 'A home you take pride in' : 'خانه‌ای که به آن افتخار می‌کنید'}
            </p>
            <h1
              className={`text-balance font-bold text-[#FAF6F0] ${
                isEn
                  ? 'font-display-en text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.1]'
                  : 'text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.28]'
              }`}
            >
              <span className="block">
                {lang === 'en' ? 'Authentic Kashan;' : 'اصالت فرش کاشان؛'}
              </span>
              <span className="block">
                {lang === 'en' ? '10-Year Warranty &' : '۱۰ سال گارانتی و'}
              </span>
              <span className="block">
                {lang === 'en' ? 'Installment Plans' : 'خرید اقساطی'}
              </span>
            </h1>

            <p className="mt-4 sm:mt-6 max-w-[440px] text-[14px] sm:text-[14.5px] leading-[1.85] sm:leading-[1.9] text-[#E6D7CE]">
              {lang === 'en'
                ? 'At the official Mahdis Kashan showroom in Mashhad, choose your favorite carpet with easy installment terms.'
                : 'در نمایندگی مستقیم مهدیس کاشان در مشهد، فرش دلخواهتان را با شرایط اقساطی آسان انتخاب کنید.'}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollToSelected('all')}
                className="cursor-pointer whitespace-nowrap border border-[#A85F63] bg-[#6E141E] px-7 py-3 text-[13.5px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27] hover:border-[#D9B89C]"
              >
                {lang === 'en' ? 'Explore Collection' : 'مشاهده کالکشن فرش'}
              </button>
              <button
                type="button"
                onClick={onOpenInstallments}
                className="cursor-pointer whitespace-nowrap border border-[#A86B68]/80 bg-transparent px-6 py-3 text-[13.5px] font-medium text-[#FAF6F0] transition-colors hover:border-[#D9B89C] hover:bg-[#4A1118]/70"
              >
                {lang === 'en' ? 'Installments & Advice' : 'شرایط اقساط و مشاوره'}
              </button>
            </div>

            <p className="mt-7 sm:mt-10 text-[12px] text-[#C9B3A5]">
              {lang === 'en'
                ? 'Heritage in every knot, calm in every home.'
                : 'اصالت در هر نقش، آرامش در هر خانه'}
            </p>
          </div>

          {/* Framed Living Room Photo */}
          <div className="lg:col-span-7 order-2">
            <div className="relative mx-auto max-w-[740px] border border-[#B88A62]/55 p-2 sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24060A]">
                <img
                  src={IMAGES.heroRoom}
                  alt={
                    lang === 'en'
                      ? 'Sunlit living room featuring a crimson Kashan Persian carpet'
                      : 'پذیرایی مزین به فرش لاکی مهدیس کاشان'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 start-3 sm:bottom-4 sm:start-4 bg-[#FAF6F0] px-4 py-2 sm:px-6 sm:py-3.5 text-[11px] sm:text-[12.5px] font-bold text-[#33090E] shadow-md">
                  {lang === 'en'
                    ? '10-Year Warranty • Installment Plans'
                    : '۱۰ سال گارانتی • فروش اقساطی'}
                </div>
              </div>
            </div>
            <div className="mx-auto mt-2.5 flex max-w-[740px] justify-end">
              <span className="text-[10.5px] sm:text-[11px] tracking-[0.22em] text-[#C9B3A5]">
                MAHDIS · KASHAN
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================== 4-ITEM TRUST STRIP =================== */}
      <ShamsehDivider tone="light" className="py-2 bg-[#F1E8DD]" />
      <TrustStrip lang={lang} variant="home" />

      {/* =================== 01 / THE COLLECTION (Horizontal Slider) =================== */}
      <section id="collection-styles" className="bg-[#FAF6F0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[12.5px] font-medium text-[#9A6A42]">
                {lang === 'en' ? 'For every home, one choice' : 'برای هر خانه، یک انتخاب'}
              </p>
              <h2
                className={`mt-2 text-[clamp(1.55rem,3vw,2.45rem)] font-bold text-[#241416] ${
                  isEn ? 'font-display-en text-[clamp(1.85rem,3.4vw,2.9rem)]' : ''
                }`}
              >
                {lang === 'en' ? 'A carpet styled for your home' : 'فرشی به سبک خانه‌ی شما'}
              </h2>
              <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#6C585A]">
                {lang === 'en'
                  ? 'From heritage weaves to contemporary minimalism, find your preferred style.'
                  : 'از نقش‌های اصیل تا طرح‌های امروزی، سبک دلخواهتان را پیدا کنید.'}
              </p>
            </div>
            <div className="hidden md:block text-end">
              <span className="text-[11px] tracking-[0.18em] text-[#9A8587]">
                01 / THE COLLECTION
              </span>
              <div className="mt-2 h-px w-48 bg-[#DFD3C3]" />
            </div>
          </div>

          {/* Horizontal Slider like Digikala on mobile/tablet; crisp 4-card track on desktop */}
          <HorizontalSlider lang={lang} className="mt-8 sm:mt-12" itemGapClass="gap-4 sm:gap-5 lg:gap-6">
            {STYLE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToSelected(cat.id)}
                className="group flex shrink-0 snap-start w-[70vw] sm:w-[44vw] md:w-[31vw] lg:w-[calc(25%-18px)] cursor-pointer flex-col border border-[#E6DDD0] bg-[#FAF6F0] text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B88A62]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFE8DC]">
                  <img
                    src={cat.image}
                    alt={cat.title[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex w-full items-center justify-between gap-2 px-3.5 py-3.5 sm:px-4 sm:py-4 bg-[#FAF6F0]">
                  <div className="min-w-0">
                    <h3 className="truncate text-[14.5px] sm:text-[15.5px] font-bold text-[#241416] group-hover:text-[#6E141E]">
                      {cat.title[lang]}
                    </h3>
                    <p className="mt-0.5 truncate text-[11.5px] sm:text-[12px] text-[#7E6769]">
                      {cat.subtitle[lang]}
                    </p>
                  </div>
                  <ArrowIcon
                    className="h-4 w-4 shrink-0 text-[#6E141E] transition-transform group-hover:translate-x-[-3px]"
                    strokeWidth={1.6}
                  />
                </div>
              </button>
            ))}
          </HorizontalSlider>

          {/* Quick Size Selection Row */}
          <div className="mt-8 sm:mt-10 flex flex-col items-stretch sm:items-center justify-between gap-4 border-t border-[#E6DDD0] pt-6 md:flex-row">
            <span className="text-[13px] font-semibold text-[#241416] text-center md:text-start">
              {lang === 'en' ? 'Quick selection by size' : 'انتخاب سریع بر اساس ابعاد'}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {(['6m', '9m', '12m'] as CarpetSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => scrollToSelected(undefined, sz)}
                  className={`cursor-pointer rounded-full border px-4 sm:px-5 py-1.5 text-[12px] sm:text-[12.5px] font-medium transition-colors ${
                    selectedSize === sz
                      ? 'border-[#33090E] bg-[#33090E] text-[#FAF6F0]'
                      : 'border-[#D8CBB9] bg-transparent text-[#4B3437] hover:border-[#6E141E]'
                  }`}
                >
                  {SIZE_META[sz].label[lang]}
                </button>
              ))}
              <button
                type="button"
                onClick={onOpenShowroom}
                className="cursor-pointer rounded-full border border-[#D8CBB9] bg-transparent px-4 sm:px-5 py-1.5 text-[12px] sm:text-[12.5px] font-medium text-[#4B3437] transition-colors hover:border-[#6E141E]"
              >
                {lang === 'en' ? 'Custom' : 'سفارشی'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setGridExpanded(true);
                scrollToSelected('all');
              }}
              className="flex cursor-pointer items-center justify-center gap-1.5 text-[12.5px] font-semibold text-[#6E141E] hover:underline underline-offset-4"
            >
              <span>{lang === 'en' ? 'View all sizes' : 'مشاهده همه ابعاد'}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =================== 02 / SELECTED RUGS (Digikala-Style Horizontal Slider) =================== */}
      <section id="selected-rugs" className="border-t border-[#E6DDD0] bg-[#FAF6F0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-medium text-[#9A6A42]">
                {lang === 'en' ? 'Mahdis Selection' : 'منتخب مهدیس'}
              </p>
              <h2
                className={`mt-2 text-[clamp(1.55rem,3vw,2.45rem)] font-bold text-[#241416] ${
                  isEn ? 'font-display-en text-[clamp(1.85rem,3.4vw,2.9rem)]' : ''
                }`}
              >
                {lang === 'en' ? 'Bestselling Rugs' : 'فرش‌های پرفروش'}
              </h2>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1.5">
              <span className="hidden md:block text-[11px] tracking-[0.18em] text-[#9A8587]">
                02 / SELECTED RUGS
              </span>
              <button
                type="button"
                onClick={() => setGridExpanded((prev) => !prev)}
                className="flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#6E141E] hover:underline underline-offset-4"
              >
                <span>
                  {gridExpanded
                    ? lang === 'en'
                      ? 'Switch to slider view'
                      : 'نمایش به‌صورت اسلایدر'
                    : lang === 'en'
                      ? 'View all rugs in grid'
                      : 'مشاهده همه فرش‌ها'}
                </span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {selectedCategory !== 'all' && (
            <div className="mt-4 flex items-center gap-3 text-[13px] text-[#5E4A4C]">
              <span>
                {lang === 'en' ? 'Filtering style:' : 'فیلتر سبک فعال:'}{' '}
                <strong className="text-[#33090E]">
                  {STYLE_CATEGORIES.find((c) => c.id === selectedCategory)?.title[lang]}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="cursor-pointer text-[#6E141E] underline underline-offset-4"
              >
                {lang === 'en' ? 'Clear filter' : 'نمایش همه'}
              </button>
            </div>
          )}

          {/* Default Digikala-style horizontal side slider (or full grid if expanded) */}
          {gridExpanded ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {displayedProducts.map((product) => renderProductCard(product, false))}
            </div>
          ) : (
            <HorizontalSlider lang={lang} className="mt-8 sm:mt-10" itemGapClass="gap-4 sm:gap-5 lg:gap-6">
              {displayedProducts.map((product) => renderProductCard(product, true))}
            </HorizontalSlider>
          )}

          <p className="mt-7 text-[11.5px] text-[#9A8587]">
            {lang === 'en'
              ? 'Swipe or use the side arrows to explore all rugs. Displayed prices are showroom samples.'
              : 'برای دیدن سایر فرش‌ها به چپ و راست ورق بزنید. قیمت‌ها به‌صورت نمونه نمایش داده شده‌اند.'}
          </p>
        </div>
      </section>

      {/* =================== FRAMED DARK INSTALLMENT & WARRANTY BANNER =================== */}
      <section className="bg-[#F1E8DD] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="border border-[#B88A62]/40 bg-[#33090E] p-6 text-[#FAF6F0] sm:p-10 lg:p-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-[12.5px] text-[#D9B89C]">
                  {lang === 'en' ? 'Peace of mind in every choice' : 'آرامش خیال در هر انتخاب'}
                </p>
                <h2
                  className={`mt-2.5 text-[clamp(1.5rem,2.8vw,2.35rem)] font-bold leading-[1.3] text-[#FAF6F0] ${
                    isEn ? 'font-display-en text-[clamp(1.9rem,3.3vw,2.8rem)]' : ''
                  }`}
                >
                  {lang === 'en' ? 'Easy purchase, lasting assurance' : 'خرید آسان، اطمینان ماندگار'}
                </h2>
                <p className="mt-3.5 max-w-md text-[13.5px] sm:text-[14px] leading-[1.85] text-[#DFCFC5]">
                  {lang === 'en'
                    ? 'A confident purchase accompanied by our Mashhad showroom. Consult us for warranty coverage and monthly schedules.'
                    : 'انتخابی مطمئن، با همراهی نمایندگی مشهد؛ برای جزئیات پوشش و برنامه پرداخت با ما مشورت کنید.'}
                </p>
                <button
                  type="button"
                  onClick={onOpenInstallments}
                  className="mt-6 w-full sm:w-auto cursor-pointer bg-[#FAF6F0] px-7 py-3 text-[13px] font-bold text-[#33090E] transition-colors hover:bg-[#EDE4D8]"
                >
                  {lang === 'en' ? 'Inquire Installment Terms' : 'استعلام شرایط اقساط'}
                </button>
              </div>

              <div className="flex flex-col gap-6 sm:gap-8 border-t border-[#B88A62]/30 pt-6 lg:col-span-6 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-12">
                <div>
                  <h3 className="text-[16.5px] sm:text-[18px] font-bold text-[#FAF6F0]">
                    {lang === 'en' ? '10-Year After-Sales Warranty' : '۱۰ سال گارانتی پس از فروش'}
                  </h3>
                  <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.85] text-[#DFCFC5]">
                    {lang === 'en'
                      ? 'Stay in touch with our Mashhad branch after your purchase for warranty review and care guidance.'
                      : 'پس از خرید، برای بررسی پوشش و دریافت خدمات با نمایندگی مشهد در تماس باشید.'}
                  </p>
                </div>

                <div className="border-t border-[#B88A62]/25 pt-5 sm:pt-6">
                  <h3 className="text-[16.5px] sm:text-[18px] font-bold text-[#FAF6F0]">
                    {lang === 'en' ? 'Easy Installment Sales' : 'فروش اقساطی آسان'}
                  </h3>
                  <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.85] text-[#DFCFC5]">
                    {lang === 'en'
                      ? 'Check current down payment options and monthly schedules with our showroom advisors.'
                      : 'برای اطلاع از پیش‌پرداخت و برنامه اقساط، شرایط روز را از مشاوران شعبه استعلام کنید.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================== 03 / THE HOME (Horizontal Slider) =================== */}
      <section id="the-home" className="bg-[#FAF6F0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-medium text-[#9A6A42]">
                {lang === 'en' ? 'For every moment at home' : 'برای تمام لحظه‌های خانه'}
              </p>
              <h2
                className={`mt-2 text-[clamp(1.55rem,3vw,2.4rem)] font-bold text-[#241416] ${
                  isEn ? 'font-display-en text-[clamp(1.85rem,3.4vw,2.9rem)]' : ''
                }`}
              >
                {lang === 'en' ? 'Beyond rugs, for the home' : 'بیش از فرش، برای خانه'}
              </h2>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1.5">
              <span className="hidden md:block text-[11px] tracking-[0.18em] text-[#9A8587]">
                03 / THE HOME
              </span>
              <button
                type="button"
                onClick={onOpenShowroom}
                className="flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#6E141E] hover:underline underline-offset-4"
              >
                <span>{lang === 'en' ? 'All products' : 'همه محصولات'}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <HorizontalSlider lang={lang} className="mt-8 sm:mt-10" itemGapClass="gap-5 lg:gap-7">
            {HOME_LIFESTYLE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={onOpenShowroom}
                className="group shrink-0 snap-start w-[78vw] sm:w-[46vw] md:w-[calc(33.333%-19px)] cursor-pointer text-start transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#E6DDD0] bg-[#EFE8DC]">
                  <img
                    src={card.image}
                    alt={card.title[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] sm:text-[16px] font-bold text-[#241416] group-hover:text-[#6E141E]">
                      {card.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#7E6769]">{card.subtitle[lang]}</p>
                  </div>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-[#6E141E]" strokeWidth={1.6} />
                </div>
              </button>
            ))}
          </HorizontalSlider>
        </div>
      </section>

      {/* =================== MASHHAD SHOWROOM SPLIT SECTION =================== */}
      <section id="mashhad-branch" className="border-t border-[#E6DDD0] bg-[#F4EDE3] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="lg:col-span-5">
            <div className="mb-4 h-px w-16 bg-[#B88A62]" aria-hidden="true" />
            <p className="text-[12.5px] font-medium text-[#9A6A42]">
              {lang === 'en' ? 'Experience in person' : 'از نزدیک ببینید'}
            </p>
            <h2
              className={`mt-2 text-[clamp(1.65rem,3vw,2.6rem)] font-bold text-[#241416] ${
                isEn ? 'font-display-en text-[clamp(2rem,3.6vw,3.1rem)]' : ''
              }`}
            >
              {lang === 'en' ? 'Mashhad Showroom' : 'نمایندگی مشهد'}
            </h2>
            <p className="mt-3.5 max-w-md text-[14px] sm:text-[14.5px] leading-[1.9] text-[#5E4A4C]">
              {lang === 'en'
                ? 'Visit our official Mahdis Kashan gallery in Mashhad to explore designs and feel the weave quality up close.'
                : 'برای دیدن نقش‌ها و لمس کیفیت، به نمایندگی مستقیم فرش مهدیس کاشان در مشهد سر بزنید. برای انتخاب فرش مناسب خانه‌تان در کنار شما هستیم.'}
            </p>
            <button
              type="button"
              onClick={onOpenShowroom}
              className="mt-6 w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-2 bg-[#6E141E] px-7 py-3 text-[13.5px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
            >
              <span>{lang === 'en' ? 'Mashhad Branch Info' : 'اطلاعات شعبه مشهد'}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
            <p className="mt-3 text-[12px] text-[#8C7678]">
              {lang === 'en'
                ? 'Reach out to confirm showroom hours and visit details.'
                : 'برای نشانی و ساعت بازدید با شعبه هماهنگ کنید.'}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#B88A62]/45 bg-[#FAF6F0] p-2 sm:p-3">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC]">
                <img
                  src={IMAGES.showroom}
                  alt={
                    lang === 'en'
                      ? 'Official Mahdis Kashan carpet showroom gallery in Mashhad'
                      : 'گالری و نمایندگی رسمی فرش مهدیس کاشان در مشهد'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
