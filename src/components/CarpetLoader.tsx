import React from 'react';
import { Lang } from '../data/catalog';

interface CarpetLoaderProps {
  visible: boolean;
  lang: Lang;
}

/**
 * Persian carpet-inspired loading indicator featuring a rotating Shamseh
 * medallion loom frame and an animated weaving shuttle bar.
 */
export const CarpetLoader: React.FC<CarpetLoaderProps> = ({ visible, lang }) => {
  if (!visible) return null;

  const label =
    lang === 'en' ? 'Weaving your view...' : lang === 'ar' ? 'جارٍ التحضير...' : 'در حال بارگذاری...';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#24060A]/20 backdrop-blur-[1.5px]"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="animate-carpet-loader-in flex flex-col items-center gap-3 border border-[#B88A62]/70 bg-[#FAF6F0]/95 px-7 py-5 shadow-2xl">
        {/* Rotating Toranj / Shamseh Carpet Medallion SVG */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          {/* Outer woven stitch ring */}
          <svg
            viewBox="0 0 80 80"
            className="animate-carpet-spin absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="#B88A62"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <rect
              x="16"
              y="16"
              width="48"
              height="48"
              transform="rotate(45 40 40)"
              stroke="#6E141E"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
          </svg>

          {/* Inner counter-rotating Persian star medallion */}
          <svg
            viewBox="0 0 64 64"
            className="animate-carpet-spin-rev h-11 w-11"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M32 4L38 22L56 32L38 42L32 60L26 42L8 32L26 22L32 4Z"
              fill="#6E141E"
              stroke="#B88A62"
              strokeWidth="1.2"
            />
            <path
              d="M32 14L36 28L50 32L36 36L32 50L28 36L14 32L28 28L32 14Z"
              fill="#33090E"
              stroke="#D9B89C"
              strokeWidth="1"
            />
            <circle cx="32" cy="32" r="4.2" fill="#D9B89C" />
          </svg>
        </div>

        {/* Miniature Carpet Loom Shuttle Bar */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="relative h-[5px] w-28 overflow-hidden rounded-full bg-[#E6DDD0]">
            {/* Warp vertical thread ticks */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #9A6A42 0px, #9A6A42 1px, transparent 1px, transparent 6px)',
              }}
            />
            {/* Sliding golden crimson shuttle */}
            <div className="animate-carpet-shuttle absolute inset-y-0 start-0 w-1/2 rounded-full bg-gradient-to-r from-[#33090E] via-[#6E141E] to-[#B88A62]" />
          </div>
          <span className="text-[11.5px] font-semibold tracking-wide text-[#33090E]">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};
