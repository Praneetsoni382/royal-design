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
  if (compact) {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/assets/royal-house-icon.png"
          alt="Royal House Design"
          width={40}
          height={40}
          className="h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
          decoding="async"
        />
      </span>
    );
  }

  const src =
    variant === 'light'
      ? '/assets/royal-house-logo-white.png'
      : '/assets/royal-house-logo-teal.png';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt="Royal House Design"
        width={588}
        height={260}
        className="h-10 sm:h-11 lg:h-12 w-auto object-contain shrink-0"
        decoding="async"
      />
    </span>
  );
};
