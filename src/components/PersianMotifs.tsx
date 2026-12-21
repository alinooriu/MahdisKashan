import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Geometric nested diamond emblem inspired by Kashan medallion weaves
 * and matching the top-bar mark in the Figma reference.
 */
export const BrandDiamondEmblem: React.FC<IconProps> = ({ className = 'w-8 h-8 text-[#33090E]' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2L31 18L18 34L5 18L18 2Z" stroke="currentColor" strokeWidth="1.35" />
    <path d="M18 6.5L27 18L18 29.5L9 18L18 6.5Z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M18 11.5L23 18L18 24.5L13 18L18 11.5Z" stroke="currentColor" strokeWidth="1" />
    <path d="M18 15.5L20 18L18 20.5L16 18L18 15.5Z" fill="currentColor" />
  </svg>
);

/**
 * Refined hairline horizontal divider with centered Persian Shamseh star.
 */
export const ShamsehDivider: React.FC<{ tone?: 'light' | 'dark'; className?: string }> = ({
  tone = 'light',
  className = '',
}) => {
  const stroke = tone === 'dark' ? '#D9B89C' : '#B88A62';
  const line = tone === 'dark' ? 'bg-[#D9B89C]/35' : 'bg-[#B88A62]/35';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-[140px] ${line}`} />
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <rect
          x="11.5"
          y="11.5"
          width="9"
          height="9"
          transform="rotate(45 16 16)"
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="1.8" fill={stroke} />
      </svg>
      <span className={`h-px flex-1 max-w-[140px] ${line}`} />
    </div>
  );
};

/**
 * Subtle geometric Persian corner ornament placed on the hero photo frame.
 */
export const FrameCornerOrnament: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({
  position,
  className = '',
}) => {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'rotate-90'
        : position === 'br'
          ? 'rotate-180'
          : '-rotate-90';

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none select-none ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path d="M1 23V1H23" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 17V5H17" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <path d="M9 9L12 6L15 9L12 12L9 9Z" fill="currentColor" opacity="0.85" />
    </svg>
  );
};

/**
 * Bespoke geometric SVG woven pattern preview for secondary product categories
 * (wall tapestry, runner, kitchen rug) so secondary cards carry authentic Persian
 * motif beauty without relying on broken URLs or repetitive photography.
 */
export const PersianPatternArt: React.FC<{ variant: 'tableau' | 'runner' | 'kitchen' }> = ({ variant }) => {
  if (variant === 'tableau') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#2A080C] p-6 overflow-hidden">
        <svg viewBox="0 0 320 220" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="12" y="12" width="296" height="196" stroke="#B88A62" strokeWidth="1.5" />
          <rect x="22" y="22" width="276" height="176" stroke="#D9B89C" strokeWidth="0.75" opacity="0.65" />
          <rect x="34" y="34" width="252" height="152" fill="#3B0C13" stroke="#B88A62" strokeWidth="0.9" />
          <path d="M160 44L204 110L160 176L116 110L160 44Z" stroke="#D9B89C" strokeWidth="1.2" />
          <path d="M160 58L192 110L160 162L128 110L160 58Z" fill="#5A131C" stroke="#B88A62" strokeWidth="1" />
          <circle cx="160" cy="110" r="26" stroke="#D9B89C" strokeWidth="1.1" />
          <path
            d="M160 76L168 98L190 110L168 122L160 144L152 122L130 110L152 98L160 76Z"
            fill="#B88A62"
            opacity="0.78"
          />
          <circle cx="160" cy="110" r="7" fill="#FAF6F0" opacity="0.9" />
          {[
            [52, 52],
            [268, 52],
            [52, 168],
            [268, 168],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <path
                d={`M${cx} ${cy - 14}L${cx + 14} ${cy}L${cx} ${cy + 14}L${cx - 14} ${cy}Z`}
                stroke="#D9B89C"
                strokeWidth="0.9"
                opacity="0.85"
              />
              <circle cx={cx} cy={cy} r="3" fill="#B88A62" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'runner') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#EFE6D8] p-6 overflow-hidden">
        <svg viewBox="0 0 320 220" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="14" y="48" width="292" height="124" fill="#1D2B3E" stroke="#B88A62" strokeWidth="1.6" />
          <rect x="24" y="58" width="272" height="104" stroke="#D9B89C" strokeWidth="0.8" strokeDasharray="4 4" />
          <rect x="34" y="68" width="252" height="84" stroke="#B88A62" strokeWidth="1" />
          {[80, 160, 240].map((x) => (
            <g key={x}>
              <path d={`M${x} 76L${x + 30} 110L${x} 144L${x - 30} 110Z`} stroke="#D9B89C" strokeWidth="1.2" />
              <path d={`M${x} 86L${x + 19} 110L${x} 134L${x - 19} 110Z`} fill="#6E141E" stroke="#B88A62" strokeWidth="0.9" />
              <circle cx={x} cy="110" r="6" fill="#D9B89C" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F3ECE2] p-6 overflow-hidden">
      <svg viewBox="0 0 320 220" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="24" y="24" width="272" height="172" fill="#E9DEC9" stroke="#6E141E" strokeWidth="1.2" />
        <rect x="36" y="36" width="248" height="148" stroke="#B88A62" strokeWidth="0.9" />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const cx = 64 + col * 48;
            const cy = 56 + row * 36;
            const alt = (row + col) % 2 === 0;
            return (
              <g key={`${row}-${col}`}>
                <path
                  d={`M${cx} ${cy - 14}L${cx + 18} ${cy}L${cx} ${cy + 14}L${cx - 18} ${cy}Z`}
                  fill={alt ? '#6E141E' : '#B88A62'}
                  fillOpacity={alt ? '0.88' : '0.45'}
                  stroke="#33090E"
                  strokeWidth="0.6"
                />
                <circle cx={cx} cy={cy} r="3" fill="#FAF6F0" />
              </g>
            );
          }),
        )}
      </svg>
    </div>
  );
};
