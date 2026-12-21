import React, { useState } from 'react';
import { CreditCard, Menu, MessageSquare, Search, ShieldCheck, ShoppingBag, Store, User, X } from 'lucide-react';
import { Lang, UI_COPY, toLocalizedDigits } from '../data/catalog';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onGoSection: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenShowroom: () => void;
  onOpenInstallments: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  cartCount,
  wishlistCount,
  onGoHome,
  onGoSection,
  onOpenSearch,
  onOpenCart,
  onOpenAccount,
  onOpenShowroom,
  onOpenInstallments,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: UI_COPY.nav.carpets[lang], action: () => onGoSection('selected-rugs') },
    { label: UI_COPY.nav.styles[lang], action: () => onGoSection('collection-styles') },
    { label: UI_COPY.nav.installments[lang], action: onOpenInstallments },
    { label: UI_COPY.nav.others[lang], action: () => onGoSection('the-home') },
    { label: UI_COPY.nav.branch[lang], action: onOpenShowroom },
  ];

  const languages: { code: Lang; label: string }[] = [
    { code: 'fa', label: 'FA' },
    { code: 'ar', label: 'AR' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6DDD0] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] sm:h-[74px] max-w-[1440px] items-center justify-between gap-2 sm:gap-6 px-3.5 sm:px-5 lg:px-12">
        {/* Brand Zone: Attached Custom Logo + Single Title */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex cursor-pointer items-center gap-2.5 sm:gap-3 min-w-0 shrink text-start group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E141E]"
        >
          <img
            src="/assets/aistudio/image_ac0ce007.png"
            alt={lang === 'en' ? 'Mahdis Kashan logo' : 'لوگوی فرش مهدیس کاشان'}
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 shrink-0"
          />
          <span className="truncate text-[14.5px] sm:text-[16.5px] font-bold tracking-tight text-[#241416] whitespace-nowrap">
            {lang === 'en' ? 'Mahdis Kashan' : lang === 'ar' ? 'سجاد مهديس كاشان' : 'فرش مهدیس کاشان'}
          </span>
        </button>

        {/* Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[13.5px] font-medium text-[#3C2629]">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={item.action}
              className="relative cursor-pointer py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#6E141E] after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-[#6E141E] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Utility Zone */}
        <div className="flex items-center gap-3 lg:gap-4 shrink-0">
          <div
            className="hidden sm:flex items-center gap-1.5 text-[11.5px] font-semibold tracking-wide text-[#5E4A4C] border-e border-[#DDD2C4] pe-4"
            role="group"
            aria-label="Language switcher"
          >
            {languages.map((item, i) => (
              <React.Fragment key={item.code}>
                <button
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`cursor-pointer px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 ${
                    lang === item.code
                      ? 'text-[#33090E] underline underline-offset-4 decoration-[#B88A62] decoration-2'
                      : 'text-[#8C7678] hover:text-[#33090E]'
                  }`}
                >
                  {item.label}
                </button>
                {i < languages.length - 1 && (
                  <span className="text-[#C9BCAE] select-none" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#2E1A1D] transition-colors hover:bg-[#F0E7DB] hover:text-[#6E141E]"
            aria-label={lang === 'en' ? 'Search' : 'جستجو'}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[#2E1A1D] transition-colors hover:bg-[#F0E7DB] hover:text-[#6E141E]"
            aria-label={lang === 'en' ? 'Saved items & orders' : 'علاقه‌مندی‌ها و سفارش‌ها'}
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="tabular-nums-fa absolute -top-0.5 -end-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B88A62] px-1 text-[10px] font-bold text-[#24060A]">
                {toLocalizedDigits(wishlistCount, lang)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[#2E1A1D] transition-colors hover:bg-[#F0E7DB] hover:text-[#6E141E]"
            aria-label={lang === 'en' ? 'Shopping bag' : 'سبد خرید'}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="tabular-nums-fa absolute -top-0.5 -end-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#6E141E] px-1 text-[10px] font-bold text-[#FAF6F0]">
                {toLocalizedDigits(cartCount, lang)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#2E1A1D] hover:bg-[#F0E7DB] lg:hidden"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E6DDD0] bg-[#FAF6F0] px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-3 text-[14px] font-medium text-[#2E1A1D]">
            {navItems.map((item, idx) => (
              <button
                key={`m-${idx}`}
                type="button"
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="cursor-pointer border-b border-[#EDE4D8] pb-2.5 text-start hover:text-[#6E141E]"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-2 text-[12px] font-semibold">
            {languages.map((item) => (
              <button
                key={`m-lang-${item.code}`}
                type="button"
                onClick={() => {
                  onChangeLang(item.code);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 border transition-colors ${
                  lang === item.code
                    ? 'border-[#6E141E] bg-[#6E141E] text-[#FAF6F0]'
                    : 'border-[#DDD2C4] text-[#5E4A4C]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

/* --------------------- Trust Strip (4-item Home & 3-item Inner) --------------------- */
export const TrustStrip: React.FC<{ lang: Lang; variant: 'home' | 'inner' }> = ({ lang, variant }) => {
  if (variant === 'home') {
    const items = [
      {
        icon: ShieldCheck,
        label: { fa: '۱۰ سال گارانتی پس از فروش', ar: 'ضمان ١٠ سنوات بعد البيع', en: '10-Year After-Sales Warranty' },
      },
      {
        icon: CreditCard,
        label: { fa: 'فروش اقساطی آسان', ar: 'تقسيط ميسّر', en: 'Easy Installment Plans' },
      },
      {
        icon: Store,
        label: { fa: 'نمایندگی رسمی مشهد', ar: 'الفرع الرسمي في مشهد', en: 'Official Mashhad Branch' },
      },
      {
        icon: MessageSquare,
        label: { fa: 'مشاوره چیدمان و ارسال', ar: 'استشارة تنسيق وتوصيل', en: 'Styling Advice & Delivery' },
      },
    ];

    return (
      <div className="border-y border-[#E6DDD0] bg-[#F1E8DD]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-4 px-4 py-5 sm:gap-6 sm:px-8 sm:py-6 md:grid-cols-4 lg:px-12">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-start sm:justify-center gap-2 text-[12px] sm:text-[13px] font-medium text-[#3C2629]"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#6E141E]" strokeWidth={1.6} />
                <span className="leading-snug sm:whitespace-nowrap">{item.label[lang]}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const innerItems = [
    {
      title: { fa: '۱۰ سال گارانتی', ar: 'ضمان ١٠ سنوات', en: '10-Year Warranty' },
      sub: { fa: 'خدمات پس از فروش', ar: 'خدمات ما بعد البيع', en: 'After-sales coverage' },
    },
    {
      title: { fa: 'خرید اقساطی', ar: 'شراء بالتقسيط', en: 'Installment Plans' },
      sub: { fa: 'استعلام شرایط پیش از تأیید', ar: 'استعلام قبل التأكيد', en: 'Confirm terms beforehand' },
    },
    {
      title: { fa: 'مشاوره و ارسال', ar: 'استشارة وتوصيل', en: 'Advice & Delivery' },
      sub: { fa: 'هماهنگی با نمایندگی مشهد', ar: 'بالتنسيق مع فرع مشهد', en: 'Coordinated via Mashhad branch' },
    },
  ];

  return (
    <div className="border-t border-[#E6DDD0] bg-[#F1E8DD]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-9 sm:grid-cols-3 lg:px-12">
        {innerItems.map((item, idx) => (
          <div key={idx} className="text-center">
            <p className="text-[14px] font-bold text-[#241416]">{item.title[lang]}</p>
            <p className="mt-1 text-[12px] text-[#7A6466]">{item.sub[lang]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* --------------------- Checkout 3-Step Horizontal Indicator --------------------- */
export const StepProgress: React.FC<{ lang: Lang; activeStep: 1 | 2 | 3 }> = ({ lang, activeStep }) => {
  const steps: { num: 1 | 2 | 3; label: { fa: string; ar: string; en: string } }[] = [
    { num: 1, label: { fa: '۰۱. سبد خرید', ar: '٠١. سلة التسوق', en: '01. Shopping Bag' } },
    { num: 2, label: { fa: '۰۲. اطلاعات و پرداخت', ar: '٠٢. المعلومات والدفع', en: '02. Details & Payment' } },
    { num: 3, label: { fa: '۰۳. ثبت سفارش', ar: '٠٣. تأكيد الطلب', en: '03. Confirmation' } },
  ];

  return (
    <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-[#E6DDD0] pb-4 text-[13px]">
      {steps.map((s, idx) => {
        const isActive = s.num === activeStep;
        return (
          <React.Fragment key={s.num}>
            <span
              className={`whitespace-nowrap transition-colors ${
                isActive ? 'font-bold text-[#6E141E]' : 'text-[#8C7678]'
              }`}
            >
              {s.label[lang]}
            </span>
            {idx < steps.length - 1 && (
              <span className="hidden h-px w-12 bg-[#D6C7B6] sm:inline-block" aria-hidden="true" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* --------------------- Shared Deep Oxblood Footer --------------------- */
export const Footer: React.FC<{
  lang: Lang;
  onGoSection: (id: string) => void;
  onOpenInstallments: () => void;
  onOpenShowroom: () => void;
  onChangeLang: (lang: Lang) => void;
}> = ({ lang, onGoSection, onOpenInstallments, onOpenShowroom, onChangeLang }) => (
  <footer className="bg-[#33090E] text-[#DFCFC5]">
    <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 lg:px-12">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Col 1: Brand */}
        <div>
          <p className="text-[20px] font-bold text-[#FAF6F0]">
            {lang === 'en' ? 'Mahdis Kashan' : 'فرش مهدیس کاشان'}
          </p>
          <p className="mt-1.5 text-[13px] text-[#D9B89C]">
            {lang === 'en' ? 'Mashhad Official Branch' : 'نمایندگی مشهد'}
          </p>
          <p className="mt-4 text-[12.5px] leading-[1.8] text-[#C8B2A4]">
            {lang === 'en'
              ? 'Kashan authenticity, shaped for modern living.'
              : 'اصالت کاشان، برای خانه‌های امروز'}
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-[13px] font-semibold text-[#FAF6F0]">
            {lang === 'en' ? 'Quick Links' : 'دسترسی سریع'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#C8B2A4]">
            <li>
              <button type="button" onClick={() => onGoSection('selected-rugs')} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Carpets' : 'فرش‌ها'}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onGoSection('collection-styles')} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Styles & Sizes' : 'ابعاد و سبک'}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenInstallments} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Installments & Warranty' : 'اقساط و گارانتی'}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Support */}
        <div>
          <h4 className="text-[13px] font-semibold text-[#FAF6F0]">
            {lang === 'en' ? 'We Are With You' : 'همراه شما هستیم'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#C8B2A4]">
            <li>
              <button type="button" onClick={onOpenShowroom} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Styling Advice & Delivery' : 'مشاوره چیدمان و ارسال'}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenShowroom} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Mashhad Showroom Info' : 'اطلاعات شعبه مشهد'}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenInstallments} className="cursor-pointer hover:text-[#FAF6F0]">
                {lang === 'en' ? 'Installment FAQ' : 'سؤالات متداول'}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Languages */}
        <div>
          <h4 className="text-[13px] font-semibold text-[#FAF6F0]">
            {lang === 'en' ? 'Three-Language Support' : 'پشتیبانی به سه زبان'}
          </h4>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#C8B2A4]">
            <button type="button" onClick={() => onChangeLang('fa')} className="cursor-pointer hover:text-[#FAF6F0]">
              فارسی
            </button>
            <span>/</span>
            <button type="button" onClick={() => onChangeLang('ar')} className="cursor-pointer hover:text-[#FAF6F0]">
              العربية
            </button>
            <span>/</span>
            <button type="button" onClick={() => onChangeLang('en')} className="cursor-pointer hover:text-[#FAF6F0]">
              English
            </button>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#B88A62]/25 pt-6 text-[11.5px] text-[#A99284] sm:flex-row">
        <p>
          {lang === 'en'
            ? '© 2026 Mahdis Kashan Carpet • Mashhad Showroom'
            : '© ۲۰۲۶ فرش مهدیس کاشان • نمایندگی مشهد'}
        </p>
        <p className="tracking-[0.18em] uppercase text-[#C9B3A5]">MAHDIS KASHAN CARPET</p>
      </div>
    </div>
  </footer>
);
