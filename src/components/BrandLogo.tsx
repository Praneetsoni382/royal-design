import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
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
        <defs>
          <linearGradient id="rhdLogoGold" x1="16" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5E2BC" />
            <stop offset="50%" stopColor="#DFB977" />
            <stop offset="100%" stopColor="#B58940" />
          </linearGradient>
        </defs>
        <polygon points="60,12 68,20 60,28 52,20" fill="url(#rhdLogoGold)" />
        <path
          d="M16 94 L60 24 L104 94"
          stroke="url(#rhdLogoGold)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 94 L60 54 L84 94"
          stroke="#F4E9D8"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="60" y1="69" x2="60" y2="94" stroke="url(#rhdLogoGold)" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="12" y1="98" x2="108" y2="98" stroke="url(#rhdLogoGold)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] sm:text-[17px] font-semibold tracking-[0.14em] text-[#EBD09B] uppercase whitespace-nowrap">
          Royal House
        </span>
        {!compact && (
          <span className="text-[9.5px] sm:text-[10.5px] tracking-[0.34em] text-[#F4E9D8]/80 uppercase mt-0.5 whitespace-nowrap">
            Design
          </span>
        )}
      </span>
    </span>
  );
};
