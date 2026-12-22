import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus } from 'lucide-react';
import {
  CarpetProduct,
  CarpetSize,
  Lang,
  PaymentMethod,
  SIZE_META,
  formatToman,
  toLocalizedDigits,
} from '../data/catalog';
import { StepProgress, TrustStrip } from './LayoutChrome';
import { HorizontalSlider } from './HorizontalSlider';

export function normalizeDigits(input: string): string {
  return input
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export interface CartItem {
  key: string;
  productId: string;
  size: CarpetSize;
  swatchId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  items: {
    name: string;
    sizeLabel: string;
    swatchLabel: string;
    quantity: number;
    image: string;
    lineTotal: number;
  }[];
  total: number;
  itemCount: number;
  paymentMethod: PaymentMethod;
  customerName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  createdAt: string;
}

function computeSubtotal(items: CartItem[], products: CarpetProduct[]) {
  return items.reduce((sum, item) => {
    const p = products.find((x) => x.id === item.productId);
    if (!p) return sum;
    const unit = Math.round((p.basePrice12m * SIZE_META[item.size].multiplier) / 100000) * 100000;
    return sum + unit * item.quantity;
  }, 0);
}

/* ========================= PAGE 3: CART PAGE ========================= */
export const CartPage: React.FC<{
  lang: Lang;
  items: CartItem[];
  products: CarpetProduct[];
  onGoHome: () => void;
  onProceedCheckout: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onSelectProduct: (product: CarpetProduct) => void;
}> = ({
  lang,
  items,
  products,
  onGoHome,
  onProceedCheckout,
  onUpdateQty,
  onRemove,
  onSelectProduct,
}) => {
  const isEn = lang === 'en';
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;
  const subtotal = computeSubtotal(items, products);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="bg-[#FAF6F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-12 lg:py-14">
        <nav className="text-[12px] text-[#8C7678]">
          <button type="button" onClick={onGoHome} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Home' : 'خانه'}
          </button>
          <span className="mx-2">/</span>
          <span className="text-[#3C2629]">{lang === 'en' ? 'Shopping Bag' : 'سبد خرید'}</span>
        </nav>

        <h1 className="mt-4 text-[clamp(1.9rem,3vw,2.5rem)] font-bold text-[#241416]">
          {lang === 'en' ? 'Your Shopping Bag' : 'سبد خرید شما'}
        </h1>

        <StepProgress lang={lang} activeStep={1} />

        <p className="mt-6 text-[13px] font-semibold text-[#3C2629]">
          {lang === 'en'
            ? `${totalCount} item(s) in your bag`
            : `${toLocalizedDigits(totalCount, lang)} محصول در سبد شما`}
        </p>

        {items.length === 0 ? (
          <div className="my-10 space-y-12">
            <div className="border border-[#E6DDD0] bg-[#FFFFFF] px-6 py-14 text-center">
              <p className="text-[16px] font-semibold text-[#3C2629]">
                {lang === 'en' ? 'Your shopping bag is empty.' : 'سبد خرید شما در حال حاضر خالی است.'}
              </p>
              <p className="mt-2 text-[13px] text-[#7E6769]">
                {lang === 'en'
                  ? 'Explore our Kashan collection below to add a carpet to your bag.'
                  : 'می‌توانید از میان فرش‌های پیشنهادی زیر، طرح دلخواهتان را انتخاب کنید.'}
              </p>
              <button
                type="button"
                onClick={onGoHome}
                className="mt-6 cursor-pointer bg-[#6E141E] px-7 py-3 text-[13.5px] font-semibold text-[#FAF6F0] hover:bg-[#851B27]"
              >
                {lang === 'en' ? 'Browse Carpets' : 'مشاهده کالکشن فرش'}
              </button>
            </div>

            <div>
              <h2 className="text-[20px] font-bold text-[#241416]">
                {lang === 'en' ? 'Recommended Carpets' : 'فرش‌های پیشنهادی'}
              </h2>
              <HorizontalSlider lang={lang} className="mt-6" itemGapClass="gap-4 sm:gap-5 lg:gap-6">
                {products.map((p) => (
                  <article
                    key={p.id}
                    className="group flex shrink-0 snap-start w-[72vw] sm:w-[44vw] md:w-[32vw] lg:w-[260px] flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(p)}
                      className="aspect-[3/4] w-full cursor-pointer overflow-hidden border border-[#E6DDD0] bg-[#EFE8DC]"
                    >
                      <img
                        src={p.image}
                        alt={p.name[lang]}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                    <div className="pt-3">
                      <h3 className="truncate text-[14.5px] font-bold text-[#241416]">{p.name[lang]}</h3>
                      <p className="tabular-nums-fa mt-1 text-[13px] font-bold text-[#33090E]">
                        {formatToman(p.basePrice12m, lang)}
                      </p>
                    </div>
                  </article>
                ))}
              </HorizontalSlider>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Items Column */}
            <div className="space-y-5 lg:col-span-8">
              {items.map((item) => {
                const p = products.find((x) => x.id === item.productId);
                if (!p) return null;
                const sw = p.swatches.find((s) => s.id === item.swatchId) ?? p.swatches[0];
                const unit =
                  Math.round((p.basePrice12m * SIZE_META[item.size].multiplier) / 100000) * 100000;

                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-5 border border-[#E6DDD0] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <img
                      src={p.image}
                      alt={p.name[lang]}
                      referrerPolicy="no-referrer"
                      className="h-36 w-28 shrink-0 border border-[#E6DDD0] object-cover"
                    />

                    <div className="flex flex-1 flex-col">
                      <h2 className="text-[18px] font-bold text-[#241416]">{p.name[lang]}</h2>
                      <p className="mt-1.5 text-[13px] text-[#7E6769]">
                        {SIZE_META[item.size].label[lang]} •{' '}
                        {lang === 'en' ? 'Color ' : 'رنگ '}
                        {sw.label[lang]}
                      </p>
                      <p className="mt-1 text-[12px] font-semibold text-[#6E141E]">
                        {lang === 'en'
                          ? '10-year after-sales warranty'
                          : '۱۰ سال گارانتی پس از فروش'}
                      </p>
                      <p className="tabular-nums-fa mt-3 text-[16px] font-bold text-[#241416]">
                        {formatToman(unit * item.quantity, lang)}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-[#EDE4D8] pt-3.5">
                        <div className="flex items-center gap-3 text-[13px]">
                          <span className="text-[#5E4A4C]">{lang === 'en' ? 'Qty:' : 'تعداد:'}</span>
                          <div className="flex items-center border border-[#D4C5B4]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#F3ECE2]"
                              aria-label="Decrease"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="tabular-nums-fa w-8 text-center font-semibold">
                              {toLocalizedDigits(item.quantity, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#F3ECE2]"
                              aria-label="Increase"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          className="cursor-pointer text-[12.5px] font-medium text-[#6E141E] hover:underline underline-offset-4"
                        >
                          {lang === 'en' ? 'Remove' : 'حذف از سبد'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Warm Installment Callout Banner */}
              <div className="border border-[#E6DDD0] bg-[#EFE8DD] px-6 py-5">
                <p className="text-[14px] font-bold text-[#241416]">
                  {lang === 'en'
                    ? 'Installment purchase with our Mashhad showroom'
                    : 'خرید اقساطی، با همراهی نمایندگی مشهد'}
                </p>
                <p className="mt-1 text-[12.5px] text-[#6C585A]">
                  {lang === 'en'
                    ? 'Choose installment payment on the next step; final upfront and monthly schedules are confirmed by the branch.'
                    : 'در مرحله بعد روش اقساطی را انتخاب کنید؛ جزئیات پیش‌پرداخت و اقساط پس از استعلام به شما اعلام می‌شود.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#6E141E] hover:underline underline-offset-4"
              >
                <span>{lang === 'en' ? 'Continue browsing carpets' : 'ادامه بررسی فرش‌ها'}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Sticky Order Summary Box */}
            <aside className="border border-[#E6DDD0] bg-[#FFFFFF] p-6 lg:col-span-4 lg:sticky lg:top-24">
              <h2 className="border-b border-[#E6DDD0] pb-4 text-[18px] font-bold text-[#241416]">
                {lang === 'en' ? 'Order Summary' : 'خلاصه سفارش'}
              </h2>
              <div className="mt-4 space-y-3 text-[13.5px]">
                <div className="flex justify-between">
                  <span className="text-[#7E6769]">{lang === 'en' ? 'Items' : 'تعداد کالا'}</span>
                  <span className="tabular-nums-fa font-semibold text-[#241416]">
                    {toLocalizedDigits(totalCount, lang)} {lang === 'en' ? '' : 'عدد'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7E6769]">{lang === 'en' ? 'Subtotal' : 'جمع کالاها'}</span>
                  <span className="tabular-nums-fa font-semibold text-[#241416]">
                    {formatToman(subtotal, lang)}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#E6DDD0] pb-4">
                  <span className="text-[#7E6769]">{lang === 'en' ? 'Shipping' : 'هزینه ارسال'}</span>
                  <span className="text-[12.5px] font-medium text-[#3C2629]">
                    {lang === 'en' ? 'After address check' : 'پس از بررسی آدرس'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <span className="text-[13px] text-[#7E6769]">{lang === 'en' ? 'Total (excl. shipping)' : 'جمع قابل پرداخت'}</span>
                <span className="tabular-nums-fa text-[20px] font-bold text-[#241416]">
                  {formatToman(subtotal, lang)}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] text-[#8C7678]">
                {lang === 'en'
                  ? 'Final shipping cost is confirmed after branch coordination.'
                  : 'هزینه ارسال پس از هماهنگی با شعبه به مبلغ سفارش افزوده می‌شود.'}
              </p>

              <button
                type="button"
                onClick={onProceedCheckout}
                className="mt-6 w-full cursor-pointer bg-[#6E141E] py-3.5 text-[14px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
              >
                {lang === 'en' ? 'Continue to Checkout' : 'ادامه و تکمیل سفارش'}
              </button>

              <p className="mt-3 text-center text-[11.5px] font-semibold text-[#6E141E]">
                {lang === 'en'
                  ? 'Installment option available on next step'
                  : 'امکان انتخاب خرید اقساطی در مرحله بعد'}
              </p>
              <p className="mt-1 text-center text-[11px] text-[#9A8587]">
                {lang === 'en' ? 'Sample showroom price displayed.' : 'قیمت نمایش‌داده‌شده نمونه است.'}
              </p>
            </aside>
          </div>
        )}
      </div>

      <TrustStrip lang={lang} variant="inner" />
    </div>
  );
};

/* ========================= PAGE 4: CHECKOUT PAGE ========================= */
export const CheckoutPage: React.FC<{
  lang: Lang;
  items: CartItem[];
  products: CarpetProduct[];
  onGoHome: () => void;
  onGoCart: () => void;
  onSubmitOrder: (details: {
    customerName: string;
    phone: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
    paymentMethod: PaymentMethod;
  }) => void;
}> = ({ lang, items, products, onGoHome, onGoCart, onSubmitOrder }) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState(lang === 'en' ? 'Khorasan Razavi' : 'خراسان رضوی');
  const [city, setCity] = useState(lang === 'en' ? 'Mashhad' : 'مشهد');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('installment');
  const [errorMsg, setErrorMsg] = useState('');

  // Keep default province/city label in sync when language changes (only if user hasn't typed)
  const defaultProvince = lang === 'en' ? 'Khorasan Razavi' : 'خراسان رضوی';
  const defaultCity = lang === 'en' ? 'Mashhad' : 'مشهد';
  useEffect(() => {
    setProvince((prev) =>
      prev === 'Khorasan Razavi' || prev === 'خراسان رضوی' ? defaultProvince : prev,
    );
    setCity((prev) =>
      prev === 'Mashhad' || prev === 'مشهد' ? defaultCity : prev,
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const subtotal = computeSubtotal(items, products);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your name, phone number, and delivery address.'
          : 'لطفاً نام و نام خانوادگی، شماره همراه و نشانی کامل را وارد کنید.',
      );
      return;
    }
    const phoneClean = normalizeDigits(phone).trim().replace(/[\s-]/g, '');
    if (!/^(\+98|0098|0)?9\d{9}$/.test(phoneClean)) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid phone number (e.g. 09151234567).'
          : 'لطفاً یک شماره همراه معتبر وارد کنید (مثلاً ۰۹۱۵۱۲۳۴۵۶۷).',
      );
      return;
    }
    setErrorMsg('');
    onSubmitOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      province: province.trim(),
      city: city.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
    });
  };

  return (
    <div className="bg-[#FAF6F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-12 lg:py-14">
        <nav className="text-[12px] text-[#8C7678]">
          <button type="button" onClick={onGoHome} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Home' : 'خانه'}
          </button>
          <span className="mx-2">/</span>
          <button type="button" onClick={onGoCart} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Shopping Bag' : 'سبد خرید'}
          </button>
          <span className="mx-2">/</span>
          <span className="text-[#3C2629]">{lang === 'en' ? 'Checkout' : 'تسویه‌حساب'}</span>
        </nav>

        <h1 className="mt-4 text-[clamp(1.9rem,3vw,2.5rem)] font-bold text-[#241416]">
          {lang === 'en' ? 'Complete Order' : 'تکمیل سفارش'}
        </h1>

        <StepProgress lang={lang} activeStep={2} />

        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Form Sections (Right in RTL) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Contact Info */}
            <div className="border border-[#E6DDD0] bg-[#FAF6F0] p-6">
              <h2 className="text-[17px] font-bold text-[#241416]">
                {lang === 'en' ? 'Contact Details' : 'اطلاعات تماس'}
              </h2>
              <p className="mt-1 text-[12px] text-[#8C7678]">
                {lang === 'en'
                  ? 'Enter recipient details for branch follow-up.'
                  : 'برای پیگیری سفارش، اطلاعات گیرنده را وارد کنید.'}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                    {lang === 'en' ? 'Full Name' : 'نام و نام خانوادگی'}
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                    {lang === 'en' ? 'Mobile Number' : 'شماره همراه'}
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                  />
                </label>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="border border-[#E6DDD0] bg-[#FAF6F0] p-6">
              <h2 className="text-[17px] font-bold text-[#241416]">
                {lang === 'en' ? 'Delivery Address' : 'نشانی تحویل'}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                    {lang === 'en' ? 'Province' : 'استان'}
                  </span>
                  <input
                    type="text"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                    {lang === 'en' ? 'City' : 'شهر'}
                  </span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                  {lang === 'en' ? 'Full Street Address' : 'نشانی کامل'}
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                />
              </label>
              <label className="mt-4 block max-w-xs">
                <span className="mb-1.5 block text-[12.5px] font-medium text-[#3C2629]">
                  {lang === 'en' ? 'Postal Code' : 'کد پستی'}
                </span>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full border border-[#D8CBB9] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#6E141E]"
                />
              </label>
            </div>

            {/* Shipping Method */}
            <div className="border border-[#E6DDD0] bg-[#FAF6F0] p-6">
              <h2 className="text-[17px] font-bold text-[#241416]">
                {lang === 'en' ? 'Shipping Method' : 'روش ارسال'}
              </h2>
              <div className="mt-4 border border-[#6E141E]/40 bg-[#F3ECE2] p-4">
                <p className="text-[13.5px] font-bold text-[#241416]">
                  ● {lang === 'en' ? 'Coordinated delivery via Mashhad branch' : 'ارسال با هماهنگی شعبه'}
                </p>
                <p className="mt-1 text-[12px] text-[#6C585A]">
                  {lang === 'en'
                    ? 'Exact shipping time and fee are confirmed after reviewing your address.'
                    : 'هزینه و زمان ارسال پس از بررسی نشانی به شما اعلام می‌شود.'}
                </p>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border border-[#E6DDD0] bg-[#FAF6F0] p-6">
              <h2 className="text-[17px] font-bold text-[#241416]">
                {lang === 'en' ? 'Payment Method' : 'روش پرداخت'}
              </h2>
              <p className="mt-1 text-[12px] text-[#8C7678]">
                {lang === 'en' ? 'Select your preferred option.' : 'روش دلخواه خود را انتخاب کنید.'}
              </p>

              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('installment')}
                  className={`w-full cursor-pointer border p-4 text-start transition-colors ${
                    paymentMethod === 'installment'
                      ? 'border-[#6E141E] bg-[#F3ECE2]'
                      : 'border-[#E6DDD0] bg-[#FFFFFF] hover:border-[#B88A62]'
                  }`}
                >
                  <p className="text-[14px] font-bold text-[#241416]">
                    {paymentMethod === 'installment' ? '● ' : '○ '}
                    {lang === 'en' ? 'Installment Purchase' : 'خرید اقساطی'}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6C585A]">
                    {lang === 'en'
                      ? 'Upfront and monthly checks are finalized with our showroom desk.'
                      : 'پیش‌پرداخت و تعداد اقساط پس از استعلام و تأیید شعبه مشخص می‌شود.'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('full')}
                  className={`w-full cursor-pointer border p-4 text-start transition-colors ${
                    paymentMethod === 'full'
                      ? 'border-[#6E141E] bg-[#F3ECE2]'
                      : 'border-[#E6DDD0] bg-[#FFFFFF] hover:border-[#B88A62]'
                  }`}
                >
                  <p className="text-[14px] font-bold text-[#241416]">
                    {paymentMethod === 'full' ? '● ' : '○ '}
                    {lang === 'en' ? 'Full Payment' : 'پرداخت یکجا'}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6C585A]">
                    {lang === 'en'
                      ? 'Final amount confirmed once delivery schedule is set.'
                      : 'مبلغ نهایی پس از تعیین هزینه ارسال اعلام می‌شود.'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full cursor-pointer border p-4 text-start transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#6E141E] bg-[#F3ECE2]'
                      : 'border-[#E6DDD0] bg-[#FFFFFF] hover:border-[#B88A62]'
                  }`}
                >
                  <p className="text-[14px] font-bold text-[#241416]">
                    {paymentMethod === 'cod' ? '● ' : '○ '}
                    {lang === 'en' ? 'Cash on Delivery' : 'پرداخت درب منزل'}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6C585A]">
                    {lang === 'en'
                      ? 'Pay in full at the time of delivery by our courier.'
                      : 'مبلغ را هنگام تحویل به مأمور ارسال پرداخت می‌کنید.'}
                  </p>
                </button>
              </div>
              <p className="mt-3 text-[11.5px] text-[#8C7678]">
                {lang === 'en'
                  ? 'Submitting a request does not bind final installment approval.'
                  : 'ثبت درخواست به معنی تأیید نهایی شرایط اقساط نیست.'}
              </p>
            </div>
          </div>

          {/* Sticky Order Summary Box (Left in RTL) */}
          <aside className="border border-[#E6DDD0] bg-[#FFFFFF] p-6 lg:col-span-4 lg:sticky lg:top-24">
            <h2 className="border-b border-[#E6DDD0] pb-4 text-[18px] font-bold text-[#241416]">
              {lang === 'en' ? 'Your Order' : 'سفارش شما'}
            </h2>

            <ul className="mt-4 space-y-4 border-b border-[#E6DDD0] pb-4">
              {items.map((item) => {
                const p = products.find((x) => x.id === item.productId);
                if (!p) return null;
                const sw = p.swatches.find((s) => s.id === item.swatchId) ?? p.swatches[0];
                return (
                  <li key={item.key} className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt={p.name[lang]}
                      referrerPolicy="no-referrer"
                      className="h-16 w-14 shrink-0 border border-[#E6DDD0] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-bold text-[#241416]">{p.name[lang]}</p>
                      <p className="text-[11.5px] text-[#7E6769]">
                        {SIZE_META[item.size].label[lang]} • {sw.label[lang]} •{' '}
                        {toLocalizedDigits(item.quantity, lang)} {lang === 'en' ? 'qty' : 'عدد'}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#7E6769]">{lang === 'en' ? 'Subtotal' : 'جمع کالاها'}</span>
                <span className="tabular-nums-fa font-semibold text-[#241416]">
                  {formatToman(subtotal, lang)}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#E6DDD0] pb-3">
                <span className="text-[#7E6769]">{lang === 'en' ? 'Shipping' : 'هزینه ارسال'}</span>
                <span className="text-[12px] text-[#3C2629]">
                  {lang === 'en' ? 'After address check' : 'پس از بررسی آدرس'}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <span className="text-[13px] text-[#7E6769]">{lang === 'en' ? 'Total (excl. shipping)' : 'جمع قابل پرداخت'}</span>
              <span className="tabular-nums-fa text-[20px] font-bold text-[#241416]">
                {formatToman(subtotal, lang)}
              </span>
            </div>

            {errorMsg && (
              <p className="mt-4 border border-[#6E141E]/40 bg-[#FDF3F3] px-3 py-2 text-[12px] text-[#6E141E]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 w-full cursor-pointer bg-[#6E141E] py-3.5 text-[14px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
            >
              {lang === 'en' ? 'Submit Request & Continue' : 'ثبت درخواست و ادامه'}
            </button>

            <p className="mt-3 text-center text-[11.5px] font-semibold text-[#6E141E]">
              {lang === 'en'
                ? 'Coordinate terms with our Mashhad showroom after submission.'
                : 'برای هماهنگی شرایط پس از ثبت درخواست، با شعبه در تماس باشید.'}
            </p>
          </aside>
        </form>
      </div>

      <TrustStrip lang={lang} variant="inner" />
    </div>
  );
};

/* ========================= PAGE 5: CONFIRMATION PAGE ========================= */
export const ConfirmationPage: React.FC<{
  lang: Lang;
  order: OrderRecord;
  onGoHome: () => void;
  onOpenShowroom: () => void;
}> = ({ lang, order, onGoHome, onOpenShowroom }) => {
  return (
    <div className="bg-[#FAF6F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-12 lg:py-14">
        <nav className="text-[12px] text-[#8C7678]">
          <button type="button" onClick={onGoHome} className="cursor-pointer hover:text-[#33090E]">
            {lang === 'en' ? 'Home' : 'خانه'}
          </button>
          <span className="mx-2">/</span>
          <span>{lang === 'en' ? 'Checkout' : 'تسویه‌حساب'}</span>
          <span className="mx-2">/</span>
          <span className="text-[#3C2629]">{lang === 'en' ? 'Request Submitted' : 'ثبت درخواست'}</span>
        </nav>

        <h1 className="mt-4 text-[clamp(1.9rem,3vw,2.5rem)] font-bold text-[#241416]">
          {lang === 'en' ? 'Request Submitted' : 'ثبت درخواست'}
        </h1>

        <StepProgress lang={lang} activeStep={3} />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Confirmation Box (Right in RTL) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border border-[#E6DDD0] bg-[#FFFFFF] p-7 sm:p-10">
              <div className="border border-[#DFD3C3] bg-[#F4EDE3] px-5 py-3 text-center text-[12.5px] font-bold text-[#6E141E]">
                {lang === 'en' ? 'Awaiting Branch Coordination' : 'در انتظار هماهنگی شعبه'}
              </div>

              <h2 className="mt-7 text-[clamp(1.6rem,2.6vw,2.15rem)] font-bold text-[#241416]">
                {lang === 'en' ? 'Your request has been received' : 'درخواست شما ثبت شد'}
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.85] text-[#6C585A]">
                {order.paymentMethod === 'installment'
                  ? lang === 'en'
                    ? `Request #${order.id} for installment purchase has been recorded. Stay in touch with our Mashhad showroom for next steps.`
                    : `درخواست خرید اقساطی شما (${order.id}) ثبت شده است. برای بررسی درخواست و هماهنگی مراحل بعد، با نمایندگی مشهد در تماس باشید.`
                  : order.paymentMethod === 'cod'
                  ? lang === 'en'
                    ? `Order #${order.id} with cash-on-delivery has been recorded. Our courier will collect payment at the time of delivery.`
                    : `سفارش شما (${order.id}) با روش پرداخت درب منزل ثبت شده است. مأمور ارسال هنگام تحویل مبلغ را دریافت خواهد کرد.`
                  : lang === 'en'
                    ? `Order request #${order.id} has been recorded. Our Mashhad showroom will coordinate delivery shortly.`
                    : `درخواست سفارش شما (${order.id}) ثبت شده است. برای بررسی و هماهنگی ارسال با نمایندگی مشهد در تماس باشید.`}
              </p>

              <div className="mt-8 border-t border-[#E6DDD0] pt-6">
                <h3 className="text-[16px] font-bold text-[#241416]">
                  {lang === 'en' ? 'Next Steps' : 'مراحل پیش رو'}
                </h3>

                <div className="mt-5 divide-y divide-[#EDE4D8] text-[13.5px]">
                  {[
                    {
                      step: lang === 'en' ? '01. Request Submitted' : '۰۱. ثبت درخواست',
                      desc: lang === 'en' ? 'Your order details are saved.' : 'درخواست شما ثبت شده است.',
                    },
                    {
                      step: lang === 'en' ? '02. Branch Coordination' : '۰۲. هماهنگی با شعبه',
                      desc: lang === 'en'
                        ? 'Reach out to our Mashhad branch to review details.'
                        : 'برای پیگیری و بررسی درخواست با شعبه مشهد در تماس باشید.',
                    },
                    {
                      step: lang === 'en' ? '03. Review & Finalization' : '۰۳. بررسی و تصمیم‌گیری',
                      desc: lang === 'en'
                        ? 'Payment and delivery terms are confirmed after coordination.'
                        : 'جزئیات پس از هماهنگی با شعبه بررسی می‌شود.',
                    },
                  ].map((s, idx) => (
                    <div key={idx} className="py-3.5">
                      <p className="font-bold text-[#241416]">{s.step}</p>
                      <p className="mt-0.5 text-[12.5px] text-[#7E6769]">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-[11.5px] text-[#8C7678]">
                {lang === 'en'
                  ? 'Submitting a request does not constitute final payment or purchase.'
                  : 'ثبت درخواست به معنی نهایی شدن خرید نیست.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={onOpenShowroom}
                className="cursor-pointer bg-[#6E141E] py-3.5 text-[14px] font-semibold text-[#FAF6F0] transition-colors hover:bg-[#851B27]"
              >
                {lang === 'en' ? 'Mashhad Showroom Info' : 'اطلاعات شعبه مشهد'}
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="cursor-pointer border border-[#6E141E] bg-transparent py-3.5 text-[14px] font-semibold text-[#6E141E] transition-colors hover:bg-[#F3ECE2]"
              >
                {lang === 'en' ? 'Return to Store' : 'بازگشت به فروشگاه'}
              </button>
            </div>
          </div>

          {/* Request Summary Card (Left in RTL) */}
          <aside className="border border-[#E6DDD0] bg-[#FFFFFF] p-6 lg:col-span-4">
            <h2 className="border-b border-[#E6DDD0] pb-4 text-[18px] font-bold text-[#241416]">
              {lang === 'en' ? 'Request Summary' : 'خلاصه درخواست'}
            </h2>

            <ul className="mt-4 space-y-3 border-b border-[#E6DDD0] pb-4">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-14 shrink-0 border border-[#E6DDD0] object-cover"
                  />
                  <div>
                    <p className="text-[13.5px] font-bold text-[#241416]">{item.name}</p>
                    <p className="text-[11.5px] text-[#7E6769]">
                      {item.sizeLabel} • {item.swatchLabel} • {toLocalizedDigits(item.quantity, lang)}{' '}
                      {lang === 'en' ? 'qty' : 'عدد'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#7E6769]">{lang === 'en' ? 'Request Type' : 'نوع درخواست'}</span>
                <span className="font-bold text-[#241416]">
                  {order.paymentMethod === 'installment'
                    ? lang === 'en'
                      ? 'Installment Purchase'
                      : 'خرید اقساطی'
                    : order.paymentMethod === 'cod'
                    ? lang === 'en'
                      ? 'Cash on Delivery'
                      : 'پرداخت درب منزل'
                    : lang === 'en'
                      ? 'Full Payment'
                      : 'پرداخت یکجا'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E6769]">{lang === 'en' ? 'Status' : 'وضعیت'}</span>
                <span className="font-bold text-[#6E141E]">
                  {lang === 'en' ? 'Awaiting Coordination' : 'در انتظار هماهنگی'}
                </span>
              </div>
            </div>

            <p className="mt-5 border-t border-[#E6DDD0] pt-4 text-[11.5px] text-[#8C7678]">
              {lang === 'en'
                ? 'View Mashhad branch info to follow up on this request.'
                : 'برای پیگیری درخواست، اطلاعات شعبه مشهد را ببینید.'}
            </p>
          </aside>
        </div>
      </div>

      <TrustStrip lang={lang} variant="inner" />
    </div>
  );
};
