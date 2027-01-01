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
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon points="60,12 68,20 60,28 52,20" fill={primaryColor} />
        <path
          d="M16 94 L60 24 L104 94"
          stroke={primaryColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 94 L60 54 L84 94"
          stroke={secondaryColor}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="60"
          y1="69"
          x2="60"
          y2="94"
          stroke={primaryColor}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="98"
          x2="108"
          y2="98"
          stroke={primaryColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] sm:text-[17px] font-bold tracking-[0.12em] uppercase whitespace-nowrap ${titleClass}`}
        >
          Royal House
        </span>
        {!compact && (
          <span
            className={`text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.3em] uppercase mt-0.5 whitespace-nowrap ${subClass}`}
          >
            Design
          </span>
        )}
      </span>
    </span>
  );
};
