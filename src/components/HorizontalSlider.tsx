import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Lang } from '../data/catalog';

interface HorizontalSliderProps {
  lang: Lang;
  children: React.ReactNode;
  className?: string;
  itemGapClass?: string;
}

/**
 * Digikala-style smooth horizontal side-scrolling slider with touch swipe,
 * snap points, and RTL/LTR-aware floating side arrow controls.
 */
export const HorizontalSlider: React.FC<HorizontalSliderProps> = ({
  lang,
  children,
  className = '',
  itemGapClass = 'gap-4 sm:gap-5 lg:gap-6',
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const isRtl = lang !== 'en';

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const current = Math.abs(el.scrollLeft);
    setCanPrev(current > 8);
    setCanNext(current < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = trackRef.current;
    if (!el) return;

    const handleResize = () => updateScrollButtons();
    window.addEventListener('resize', handleResize);
    el.addEventListener('scroll', updateScrollButtons, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      el.removeEventListener('scroll', updateScrollButtons);
    };
  }, [updateScrollButtons, children, lang]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.78));
    // In RTL browsers, scrolling forward (next) moves toward negative scrollLeft
    const sign = isRtl ? (direction === 'next' ? -1 : 1) : direction === 'next' ? 1 : -1;
    el.scrollBy({ left: sign * step, behavior: 'smooth' });
  };

  return (
    <div className={`relative group/slider ${className}`}>
      {/* Start / Previous floating arrow */}
      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByStep('prev')}
          aria-label={isRtl ? 'موارد قبلی' : 'Previous items'}
          className="hidden sm:flex absolute top-[38%] start-2 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D8CBB9] bg-[#FAF6F0]/95 text-[#33090E] shadow-lg backdrop-blur-xs transition-all hover:border-[#6E141E] hover:bg-[#33090E] hover:text-[#FAF6F0] focus-visible:outline-2 focus-visible:outline-[#6E141E]"
        >
          {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      )}

      {/* End / Next floating arrow */}
      {canNext && (
        <button
          type="button"
          onClick={() => scrollByStep('next')}
          aria-label={isRtl ? 'موارد بعدی' : 'Next items'}
          className="hidden sm:flex absolute top-[38%] end-2 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D8CBB9] bg-[#FAF6F0]/95 text-[#33090E] shadow-lg backdrop-blur-xs transition-all hover:border-[#6E141E] hover:bg-[#33090E] hover:text-[#FAF6F0] focus-visible:outline-2 focus-visible:outline-[#6E141E]"
        >
          {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </button>
      )}

      {/* Soft side edge fade hints (matches Digikala visual affordance) */}
      {canNext && (
        <div
          className={`pointer-events-none absolute inset-y-0 end-0 z-10 w-8 sm:w-12 ${
            isRtl
              ? 'bg-gradient-to-r from-[#FAF6F0]/70 to-transparent'
              : 'bg-gradient-to-l from-[#FAF6F0]/70 to-transparent'
          }`}
          aria-hidden="true"
        />
      )}

      <div
        ref={trackRef}
        className={`no-scrollbar flex overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 ${itemGapClass}`}
      >
        {children}
      </div>
    </div>
  );
};
