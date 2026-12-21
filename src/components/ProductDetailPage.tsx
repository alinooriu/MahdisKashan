import React, { useEffect, useState } from 'react';
import {
  CarpetProduct,
  CarpetSize,
  IMAGES,
  Lang,
  SIZE_META,
  formatToman,
} from '../data/catalog';
import { TrustStrip } from './LayoutChrome';
import { HorizontalSlider } from './HorizontalSlider';

interface ProductDetailPageProps {
  lang: Lang;
  product: CarpetProduct;
  initialSize: CarpetSize;
  allProducts: CarpetProduct[];
  onGoHome: () => void;
  onSelectProduct: (product: CarpetProduct) => void;
  onAddToCart: (product: CarpetProduct, size: CarpetSize, swatchId: string) => void;
  onOpenInstallments: (product: CarpetProduct, size: CarpetSize) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  lang,
  product,
  initialSize,
  allProducts,
  onGoHome,
  onSelectProduct,
  onAddToCart,
  onOpenInstallments,
}) => {
  const isEn = lang === 'en';
  const [size, setSize] = useState<CarpetSize>(initialSize);
  const [swatchId, setSwatchId] = useState(product.swatches[0].id);

  useEffect(() => {
    setSize(initialSize);
    setSwatchId(product.swatches[0].id);
  }, [product.id, initialSize]);

  const activeSwatch = product.swatches.find((s) => s.id === swatchId) ?? product.swatches[0];
  const price =
    Math.round((product.basePrice12m * SIZE_META[size].multiplier) / 100000) * 100000;

  const suggested = allProducts.filter((p) => p.id !== product.id);

  return (
    <div className="bg-[#FAF6F0]">
      {/* Main Product Area */}
      <section className="mx-auto max-w-[1440px] px-5 py-8 lg:px-12 lg:py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[12px] text-[#8C7678]">
          <button type="button" onClick={onGoHome} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Home' : 'خانه'}
          </button>
          <span>/</span>
          <button type="button" onClick={onGoHome} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Carpets' : 'فرش‌ها'}
          </button>
          <span>/</span>
          <span className="text-[#3C2629] font-medium">{product.name[lang]}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Purchase Info Column (Right in RTL) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-[12px] text-[#9A6A42]">{product.collection[lang]}</p>
            <h1
              className={`mt-2 text-[clamp(1.85rem,3.1vw,2.65rem)] font-bold text-[#241416] ${
                isEn ? 'font-display-en text-[clamp(2.2rem,3.5vw,3.1rem)]' : ''
              }`}
            >
              {product.name[lang]}
            </h1>
            <p className="mt-3 max-w-lg text-[14.5px] leading-[1.85] text-[#6C585A]">
              {product.summary[lang]}
            </p>

            {/* Price */}
            <div className="mt-7 border-t border-[#E6DDD0] pt-5">
              <span className="text-[12px] text-[#8C7678]">
                {lang === 'en' ? 'Sample Price' : 'قیمت نمونه'}
              </span>
              <p className="tabular-nums-fa mt-1 text-[26px] font-bold text-[#241416]">
                {formatToman(price, lang)}
              </p>
              <p className="mt-1 text-[11.5px] text-[#9A8587]">
                {lang === 'en'
                  ? 'Confirm final price and availability with our Mashhad branch.'
                  : 'قیمت و موجودی نهایی را از شعبه استعلام کنید.'}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mt-7">
              <span className="mb-2.5 block text-[13px] font-bold text-[#241416]">
                {lang === 'en' ? 'Select size' : 'انتخاب ابعاد'}
              </span>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {(['6m', '9m', '12m'] as CarpetSize[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`cursor-pointer border py-3 text-[13.5px] font-semibold transition-colors ${
                      size === sz
                        ? 'border-[#6E141E] bg-[#6E141E] text-[#FAF6F0]'
                        : 'border-[#D4C5B4] bg-[#FAF6F0] text-[#3C2629] hover:border-[#6E141E]'
                    }`}
                  >
                    {SIZE_META[sz].label[lang]}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-[#4B3437]">
                <span>
                  {lang === 'en' ? 'Color:' : 'رنگ:'}{' '}
                  <strong className="text-[#241416]">{activeSwatch.label[lang]}</strong>
                </span>
                <div className="flex items-center gap-2">
                  {product.swatches.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setSwatchId(sw.id)}
                      title={sw.label[lang]}
                      className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-all ${
                        swatchId === sw.id ? 'border-[#6E141E] scale-110' : 'border-[#D4C5B4]'
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-lg">
              <button
                type="button"
                onClick={() => onAddToCart(product, size, activeSwatch.id)}
                className="cursor-pointer bg-[#6E141E] py-3.5 text-[14px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
              >
                {lang === 'en' ? 'Add to Shopping Bag' : 'افزودن به سبد خرید'}
              </button>
              <button
                type="button"
                onClick={() => onOpenInstallments(product, size)}
                className="cursor-pointer border border-[#B88A62] bg-transparent py-3.5 text-[14px] font-semibold text-[#33090E] transition-colors hover:bg-[#F3ECE2]"
              >
                {lang === 'en' ? 'Installment Terms' : 'استعلام شرایط اقساط'}
              </button>
            </div>

            <div className="mt-5 border-b border-[#E6DDD0] pb-6 text-[12.5px] text-[#4B3437]">
              <p className="font-semibold text-[#33090E]">
                {lang === 'en'
                  ? '10-year after-sales warranty • Installment purchase available'
                  : '۱۰ سال گارانتی پس از فروش • امکان خرید اقساطی'}
              </p>
              <p className="mt-1 text-[#7E6769]">
                {lang === 'en'
                  ? 'Consult our Mashhad branch for selection and delivery coordination.'
                  : 'برای راهنمایی انتخاب و هماهنگی ارسال، با نمایندگی مشهد مشورت کنید.'}
              </p>
            </div>

            {/* Sizing Guide */}
            <div className="mt-6">
              <h3 className="text-[13px] font-bold text-[#241416]">
                {lang === 'en' ? 'Sizing guidance' : 'راهنمای انتخاب ابعاد'}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.8] text-[#7E6769]">
                {lang === 'en'
                  ? 'Measure your seating area before choosing. Ask our Mashhad specialists for room-specific sizing advice.'
                  : 'پیش از انتخاب، فضای مورد نظر را اندازه بگیرید. برای بررسی ابعاد و مشخصات فنی، از مشاوران شعبه راهنمایی بخواهید.'}
              </p>
            </div>
          </div>

          {/* Portrait Carpet Image Column (Left in RTL) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="border border-[#E6DDD0] bg-[#EFE8DC] p-2">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="h-16 w-14 border border-[#6E141E] p-0.5 bg-[#FAF6F0]">
                <img
                  src={product.image}
                  alt={product.name[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-[12px]">
                <p className="font-bold text-[#241416]">
                  {lang === 'en' ? 'Full carpet view' : 'نمای کامل فرش'}
                </p>
                <p className="text-[#7E6769]">
                  {lang === 'en'
                    ? 'Inspect weave symmetry and border detail.'
                    : 'برای مشاهده جزئیات، تصویر را بررسی کنید.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Item Trust Strip */}
      <TrustStrip lang={lang} variant="inner" />

      {/* Dark Editorial Lifestyle Band */}
      <section className="bg-[#33090E] text-[#FAF6F0] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <p className="text-[12.5px] text-[#D9B89C]">
              {lang === 'en' ? 'Inspiration for your space' : 'الهام برای خانه شما'}
            </p>
            <h2
              className={`mt-2.5 text-[clamp(1.7rem,2.8vw,2.45rem)] font-bold text-[#FAF6F0] ${
                isEn ? 'font-display-en text-[clamp(2rem,3.4vw,2.9rem)]' : ''
              }`}
            >
              {product.lifestyleTitle[lang]}
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-[1.9] text-[#E6D7CE]">
              {product.lifestyleBody[lang]}
            </p>
            <p className="mt-5 text-[11.5px] text-[#C9B3A5]">
              {lang === 'en'
                ? 'Lifestyle room view is shown for interior inspiration.'
                : 'تصویر روبه‌رو صرفاً الهام‌بخش چیدمان است.'}
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-[#B88A62]/40 p-2">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.heroRoom}
                  alt={product.lifestyleTitle[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs Table & Assurance Box */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Table (Right in RTL) */}
          <div className="lg:col-span-7">
            <p className="text-[12px] text-[#9A6A42]">
              {lang === 'en' ? 'Information & Guidance' : 'اطلاعات و راهنمای انتخاب'}
            </p>
            <h2 className="mt-1.5 text-[24px] font-bold text-[#241416]">
              {lang === 'en' ? 'Carpet Specifications' : 'جزئیات فرش'}
            </h2>
            <p className="mt-1.5 text-[13px] text-[#7E6769]">
              {lang === 'en'
                ? 'Confirm final weave specs with our advisors before purchase.'
                : 'پیش از انتخاب، مشخصات و شرایط نهایی را با مشاوران بررسی کنید.'}
            </p>

            <div className="mt-6 divide-y divide-[#E6DDD0] border-y border-[#E6DDD0] text-[13.5px]">
              {[
                { label: lang === 'en' ? 'Design Name' : 'نام طرح', value: product.designName[lang] },
                { label: lang === 'en' ? 'Colorway' : 'رنگ', value: activeSwatch.label[lang] },
                {
                  label: lang === 'en' ? 'Available Sizes' : 'ابعاد',
                  value: lang === 'en' ? '6, 9, and 12 sqm' : '۶، ۹ و ۱۲ متری',
                },
                { label: lang === 'en' ? 'Warranty' : 'گارانتی', value: product.warrantyText[lang] },
                {
                  label: lang === 'en' ? 'Other Details' : 'سایر مشخصات',
                  value: lang === 'en' ? 'Inquire at Mashhad showroom' : 'استعلام از نمایندگی مشهد',
                },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-3 py-4">
                  <span className="text-[#7E6769]">{row.label}</span>
                  <span className="col-span-2 font-semibold text-[#241416]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Warm Assurance Card (Left in RTL) */}
          <div className="border border-[#E6DDD0] bg-[#F4EDE3] p-8 lg:col-span-5">
            <p className="text-[12px] text-[#9A6A42]">
              {lang === 'en' ? 'With you before and after' : 'همراه شما، پیش و پس از خرید'}
            </p>
            <h3 className="mt-2 text-[22px] font-bold text-[#241416]">
              {lang === 'en' ? 'Buy with Peace of Mind' : 'خرید با خیال آسوده'}
            </h3>
            <div className="mt-6 space-y-5 text-[13.5px]">
              <div>
                <h4 className="font-bold text-[#241416]">
                  {lang === 'en' ? '10-Year After-Sales Warranty' : '۱۰ سال گارانتی پس از فروش'}
                </h4>
                <p className="mt-1 text-[#6C585A]">
                  {lang === 'en'
                    ? 'Contact our Mashhad showroom for full coverage details.'
                    : 'برای آگاهی از پوشش گارانتی و خدمات، با نمایندگی مشهد تماس بگیرید.'}
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#241416]">
                  {lang === 'en' ? 'Easy Installment Sales' : 'فروش اقساطی آسان'}
                </h4>
                <p className="mt-1 text-[#6C585A]">
                  {lang === 'en'
                    ? 'Upfront and monthly schedules are confirmed based on current terms.'
                    : 'پیش‌پرداخت و برنامه اقساط بر اساس شرایط روز استعلام می‌شود.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenInstallments(product, size)}
              className="mt-7 w-full cursor-pointer bg-[#6E141E] py-3 text-[13.5px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
            >
              {lang === 'en' ? 'Inquire Installment Terms' : 'استعلام شرایط اقساط'}
            </button>
          </div>
        </div>
      </section>

      {/* Suggested Carpets */}
      <section className="border-t border-[#E6DDD0] bg-[#F4EDE3]/60 py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
          <p className="text-[12px] text-[#9A6A42]">
            {lang === 'en' ? 'Mahdis Selection' : 'منتخب مهدیس'}
          </p>
          <h2 className="mt-1.5 text-[26px] font-bold text-[#241416]">
            {lang === 'en' ? 'Suggested Carpets' : 'فرش‌های پیشنهادی'}
          </h2>

          <HorizontalSlider lang={lang} className="mt-8" itemGapClass="gap-4 sm:gap-5 lg:gap-6">
            {suggested.map((item) => (
              <article
                key={item.id}
                className="group flex shrink-0 snap-start w-[72vw] sm:w-[44vw] md:w-[32vw] lg:w-[270px] xl:w-[295px] flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="aspect-[3/4] w-full cursor-pointer overflow-hidden border border-[#E6DDD0] bg-[#EFE8DC]"
                >
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col pt-4">
                  <h3 className="truncate text-[15.5px] font-bold text-[#241416]">{item.name[lang]}</h3>
                  <p className="mt-1 text-[12px] text-[#8C7678]">
                    {lang === 'en' ? '6 / 9 / 12 sqm' : '۱۲ / ۹ / ۶ متری'}
                  </p>
                  <p className="tabular-nums-fa mt-1.5 text-[14px] font-bold text-[#33090E]">
                    {lang === 'en' ? 'From ' : 'شروع از '}
                    {formatToman(item.basePrice12m, lang)}
                  </p>
                  <div className="mt-auto pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="w-full cursor-pointer border border-[#D4C5B4] py-2.5 text-[12.5px] font-semibold text-[#3C2629] transition-colors hover:border-[#33090E] hover:bg-[#33090E] hover:text-[#FAF6F0]"
                    >
                      {lang === 'en' ? 'View Product' : 'مشاهده محصول'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </HorizontalSlider>
        </div>
      </section>
    </div>
  );
};
