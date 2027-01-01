import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  className = '',
  variant = 'light',
}) => {
  const primaryColor = variant === 'light' ? '#FFFFFF' : '#079B91';
  const secondaryColor = variant === 'light' ? '#D6F4EF' : '#263746';
  const titleClass = variant === 'light' ? 'text-white' : 'text-[#263746]';
  const subClass = variant === 'light' ? 'text-[#E3F8F5]' : 'text-[#079B91]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon points="60,14 68,22 60,30 52,22" fill={primaryColor} />
        <path
          d="M16 95 L60 23 L104 95 Z"
          stroke={primaryColor}
          strokeWidth="7.5"
          strokeLinejoin="miter"
        />
        <path
          d="M37 95 L60 55 L83 95"
          stroke={secondaryColor}
          strokeWidth="4.8"
          strokeLinejoin="miter"
        />
        <line
          x1="60"
          y1="56"
          x2="60"
          y2="95"
          stroke={primaryColor}
          strokeWidth="4.8"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17.5px] sm:text-[19.5px] font-extrabold tracking-[0.09em] uppercase whitespace-nowrap ${titleClass}`}
        >
          Royal House
        </span>
        {!compact && (
          <span
            className={`text-[11px] sm:text-[12px] font-semibold tracking-[0.28em] uppercase mt-1 whitespace-nowrap ${subClass}`}
          >
            Design
          </span>
        )}
      </span>
    </span>
  );
};
