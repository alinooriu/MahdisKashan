import React, { useEffect, useMemo, useState } from 'react';
import { Clock, MapPin, Phone, Search, Trash2, X } from 'lucide-react';
import {
  CarpetProduct,
  CarpetSize,
  Lang,
  SIZE_META,
  formatToman,
  toLocalizedDigits,
} from '../data/catalog';
import { OrderRecord } from './CartCheckoutPages';

function useModalBehavior(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);
}

/* --------------------- Installment Calculator Modal --------------------- */
export const InstallmentModal: React.FC<{
  lang: Lang;
  open: boolean;
  products: CarpetProduct[];
  initialProduct?: CarpetProduct | null;
  initialSize?: CarpetSize;
  onClose: () => void;
  onSelectForCheckout: (p: CarpetProduct, size: CarpetSize) => void;
}> = ({ lang, open, products, initialProduct, initialSize = '12m', onClose, onSelectForCheckout }) => {
  useModalBehavior(open, onClose);
  const [selectedId, setSelectedId] = useState(initialProduct?.id ?? products[0].id);
  const [size, setSize] = useState<CarpetSize>(initialSize);
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(10);

  useEffect(() => {
    if (open) {
      if (initialProduct?.id) setSelectedId(initialProduct.id);
      if (initialSize) setSize(initialSize);
    }
  }, [open, initialProduct?.id, initialSize]);

  if (!open) return null;

  const product = products.find((p) => p.id === selectedId) ?? initialProduct ?? products[0];
  const total =
    Math.round((product.basePrice12m * SIZE_META[size].multiplier) / 100000) * 100000;
  const upfront = Math.round((total * downPct) / 100 / 100000) * 100000;
  const remaining = Math.max(0, total - upfront);
  const monthly = Math.round((remaining / months) / 100000) * 100000;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0407]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto border border-[#B88A62]/50 bg-[#FAF6F0] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 end-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E6DDD0] text-[#3C2629] hover:bg-[#33090E] hover:text-[#FAF6F0]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[12px] font-medium text-[#9A6A42]">
          {lang === 'en' ? 'Mashhad Showroom Estimate' : 'برآورد خرید اقساطی نمایندگی مشهد'}
        </p>
        <h2 className="mt-1.5 text-[22px] font-bold text-[#241416]">
          {lang === 'en' ? 'Installment Calculator' : 'استعلام شرایط اقساط'}
        </h2>

        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#3C2629]">
                {lang === 'en' ? 'Carpet Design' : 'انتخاب فرش'}
              </span>
              <select
                value={product.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full cursor-pointer border border-[#D4C5B4] bg-[#FFFFFF] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#6E141E]"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name[lang]}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#3C2629]">
                {lang === 'en' ? 'Size' : 'ابعاد'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['6m', '9m', '12m'] as CarpetSize[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`cursor-pointer border py-2 text-[12.5px] font-semibold ${
                      size === sz
                        ? 'border-[#6E141E] bg-[#6E141E] text-[#FAF6F0]'
                        : 'border-[#D4C5B4] bg-[#FFFFFF] text-[#3C2629]'
                    }`}
                  >
                    {SIZE_META[sz].label[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#3C2629]">
                {lang === 'en' ? 'Down payment' : 'درصد پیش‌پرداخت'}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[20, 30, 40, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPct(pct)}
                    className={`tabular-nums-fa cursor-pointer border py-2 text-[12px] font-semibold ${
                      downPct === pct
                        ? 'border-[#33090E] bg-[#33090E] text-[#FAF6F0]'
                        : 'border-[#D4C5B4] bg-[#FFFFFF] text-[#3C2629]'
                    }`}
                  >
                    {toLocalizedDigits(pct, lang)}٪
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-[12.5px] font-semibold text-[#3C2629]">
                {lang === 'en' ? 'Months' : 'تعداد اقساط'}
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[6, 10, 12, 18].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`tabular-nums-fa cursor-pointer border py-2 text-[12px] font-semibold ${
                      months === m
                        ? 'border-[#33090E] bg-[#33090E] text-[#FAF6F0]'
                        : 'border-[#D4C5B4] bg-[#FFFFFF] text-[#3C2629]'
                    }`}
                  >
                    {toLocalizedDigits(m, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border border-[#B88A62]/40 bg-[#33090E] p-5 text-[#FAF6F0] sm:grid-cols-3">
            <div>
              <p className="text-[11.5px] text-[#D9B89C]">{lang === 'en' ? 'Total' : 'قیمت کل'}</p>
              <p className="tabular-nums-fa mt-1 text-[15px] font-bold">{formatToman(total, lang)}</p>
            </div>
            <div>
              <p className="text-[11.5px] text-[#D9B89C]">
                {lang === 'en' ? 'Upfront' : 'پیش‌پرداخت'} ({toLocalizedDigits(downPct, lang)}٪)
              </p>
              <p className="tabular-nums-fa mt-1 text-[15px] font-bold">{formatToman(upfront, lang)}</p>
            </div>
            <div>
              <p className="text-[11.5px] text-[#D9B89C]">
                {lang === 'en' ? `Monthly (${months} mo)` : `هر قسط (${toLocalizedDigits(months, lang)} ماه)`}
              </p>
              <p className="tabular-nums-fa mt-1 text-[16px] font-bold text-[#FAF6F0]">
                {formatToman(monthly, lang)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectForCheckout(product, size);
              onClose();
            }}
            className="w-full cursor-pointer bg-[#6E141E] py-3.5 text-[14px] font-semibold text-[#FAF6F0] hover:bg-[#851B27]"
          >
            {lang === 'en' ? 'View Product & Request Plan' : 'مشاهده محصول و ثبت درخواست اقساطی'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* --------------------- Mashhad Showroom Info Modal --------------------- */
export const ShowroomModal: React.FC<{
  lang: Lang;
  open: boolean;
  onClose: () => void;
}> = ({ lang, open, onClose }) => {
  useModalBehavior(open, onClose);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0407]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg border border-[#B88A62]/50 bg-[#FAF6F0] p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 end-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E6DDD0] text-[#3C2629] hover:bg-[#33090E] hover:text-[#FAF6F0]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[12px] font-medium text-[#9A6A42]">
          {lang === 'en' ? 'Official Showroom' : 'نمایندگی مستقیم'}
        </p>
        <h2 className="mt-1.5 text-[24px] font-bold text-[#241416]">
          {lang === 'en' ? 'Mashhad Branch Details' : 'اطلاعات شعبه مشهد'}
        </h2>

        <div className="mt-6 space-y-5 border-t border-[#E6DDD0] pt-6 text-[14px]">
          <div className="flex items-start gap-3.5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#6E141E]" strokeWidth={1.6} />
            <div>
              <p className="font-bold text-[#241416]">{lang === 'en' ? 'Address' : 'نشانی نمایشگاه'}</p>
              <p className="mt-1 text-[#5E4A4C] leading-[1.8]">
                {lang === 'en'
                  ? 'No. 12, First Floor, Specialized Carpet Gallery, North Khayyam Blvd, Mashhad'
                  : 'مشهد، بلوار خیام شمالی، مجتمع تخصصی فرش و دکوراسیون، طبقه اول، پلاک ۱۲'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-[#6E141E]" strokeWidth={1.6} />
            <div>
              <p className="font-bold text-[#241416]">{lang === 'en' ? 'Hours' : 'ساعت کاری'}</p>
              <p className="mt-1 text-[#5E4A4C]">
                {lang === 'en'
                  ? 'Daily 09:30 – 21:00 (Fridays 16:00 – 21:00)'
                  : 'همه‌روزه ۹:۳۰ تا ۲۱:۰۰ (جمعه‌ها ۱۶:۰۰ تا ۲۱:۰۰)'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-[#6E141E]" strokeWidth={1.6} />
            <div>
              <p className="font-bold text-[#241416]">{lang === 'en' ? 'Phone' : 'شماره تماس'}</p>
              <p className="tabular-nums-fa mt-1 font-semibold text-[#33090E]" dir="ltr">
                051-37654210 · 0915-512-4090
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full cursor-pointer bg-[#33090E] py-3 text-[13.5px] font-semibold text-[#FAF6F0] hover:bg-[#6E141E]"
        >
          {lang === 'en' ? 'Close' : 'بستن'}
        </button>
      </div>
    </div>
  );
};

/* --------------------- Live Search Overlay --------------------- */
export const SearchOverlay: React.FC<{
  lang: Lang;
  open: boolean;
  products: CarpetProduct[];
  onClose: () => void;
  onSelect: (p: CarpetProduct) => void;
}> = ({ lang, open, products, onClose, onSelect }) => {
  useModalBehavior(open, onClose);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.fa.toLowerCase().includes(q) ||
        p.name.ar.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q),
    );
  }, [query, products]);

  const hasQuery = query.trim().length > 0;

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#180306]/70 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-[#B88A62]/45 bg-[#FAF6F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E6DDD0] px-5 py-4">
          <Search className="h-5 w-5 text-[#6E141E]" strokeWidth={1.6} />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en' ? 'Search rugs (e.g. Mahoor, Heriz)...' : 'جستجوی نام فرش (مثلاً ماهور، هریس)...'
            }
            className="flex-1 bg-transparent text-[14.5px] outline-none"
          />
          <button type="button" onClick={onClose} className="cursor-pointer p-1 text-[#5E4A4C]">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#EDE4D8]">
          {!hasQuery ? (
            <p className="px-6 py-8 text-center text-[13px] text-[#9A8587]">
              {lang === 'en' ? 'Start typing to search carpets...' : 'نام فرش مورد نظر را تایپ کنید...'}
            </p>
          ) : results.length === 0 ? (
            <p className="px-6 py-8 text-center text-[13.5px] text-[#7E6769]">
              {lang === 'en' ? 'No results found.' : 'نتیجه‌ای یافت نشد.'}
            </p>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelect(p);
                  onClose();
                }}
                className="flex w-full cursor-pointer items-center gap-4 px-5 py-3.5 text-start hover:bg-[#F3ECE2]"
              >
                <img
                  src={p.image}
                  alt={p.name[lang]}
                  referrerPolicy="no-referrer"
                  className="h-14 w-12 shrink-0 border border-[#E6DDD0] object-cover"
                />
                <div className="flex-1">
                  <p className="text-[14px] font-bold text-[#241416]">{p.name[lang]}</p>
                  <p className="text-[12px] text-[#7E6769]">{p.code}</p>
                </div>
                <span className="tabular-nums-fa text-[13px] font-semibold text-[#33090E]">
                  {formatToman(p.basePrice12m, lang)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* --------------------- Account / Saved Orders Drawer --------------------- */
export const AccountDrawer: React.FC<{
  lang: Lang;
  open: boolean;
  orders: OrderRecord[];
  onClose: () => void;
  onClearOrders: () => void;
}> = ({ lang, open, orders, onClose, onClearOrders }) => {
  useModalBehavior(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#180306]/60 backdrop-blur-xs" onClick={onClose}>
      <aside
        className={`flex h-full w-full max-w-md flex-col border-s border-[#E6DDD0] bg-[#FAF6F0] ${lang === 'en' ? 'ms-auto' : 'me-auto'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6DDD0] px-6 py-5">
          <h3 className="text-[17px] font-bold text-[#241416]">
            {lang === 'en' ? 'Submitted Requests' : 'درخواست‌های ثبت‌شده'}
          </h3>
          <button type="button" onClick={onClose} className="cursor-pointer p-1 hover:bg-[#EFE8DC]">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orders.length === 0 ? (
            <p className="text-center text-[13.5px] text-[#7E6769] py-12">
              {lang === 'en' ? 'No requests submitted yet.' : 'هنوز درخواستی ثبت نشده است.'}
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-[#E6DDD0] bg-[#FFFFFF] p-4 text-[13px]">
                  <div className="flex items-center justify-between font-bold text-[#33090E]">
                    <span>{order.id}</span>
                    <span className="tabular-nums-fa text-[11px] font-normal text-[#8C7678]">
                      {order.createdAt}
                    </span>
                  </div>
                  <p className="mt-1 text-[#5E4A4C]">
                    {order.customerName} • {order.phone}
                  </p>
                  <p className="mt-1 text-[12px] text-[#6E141E] font-semibold">
                    {order.paymentMethod === 'installment'
                      ? lang === 'en'
                        ? 'Installment Purchase • Awaiting coordination'
                        : 'خرید اقساطی • در انتظار هماهنگی'
                      : order.paymentMethod === 'cod'
                      ? lang === 'en'
                        ? 'Cash on Delivery • Awaiting dispatch'
                        : 'پرداخت درب منزل • در انتظار ارسال'
                      : lang === 'en'
                        ? 'Full Payment • Awaiting coordination'
                        : 'پرداخت یکجا • در انتظار هماهنگی'}
                  </p>
                  <p className="tabular-nums-fa mt-2 border-t border-[#EDE4D8] pt-2 font-bold text-[#241416]">
                    {formatToman(order.total, lang)}
                  </p>
                </div>
              ))}
              <button
                type="button"
                onClick={onClearOrders}
                className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#E6DDD0] py-2 text-[12px] text-[#7E6769] hover:text-[#6E141E]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Clear local history' : 'پاک کردن تاریخچه'}</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
