import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'header' | 'footer';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'header',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`font-display text-lg font-semibold tracking-tight text-wave-900 whitespace-nowrap shrink-0 ${className}`}
      >
        WaveloT.tech
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/assets/aistudio/1_cd02d562.png"
        alt="WaveloT.tech"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${
          size === 'footer' ? 'h-9 sm:h-10' : 'h-8 sm:h-9'
        } w-auto object-contain block`}
      />
    </span>
  );
};
