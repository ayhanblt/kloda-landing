import React, { useState } from 'react';

interface KlodaLogoProps {
  className?: string;
  animated?: boolean;
}

export const KlodaLogo: React.FC<KlodaLogoProps> = ({ className = 'w-6 h-6', animated = false }) => (
  <svg viewBox="0 0 120 120" fill="none" className={`${className} text-dark-on-background`} aria-hidden="true">
    <circle
      cx="60"
      cy="60"
      r="26"
      stroke="currentColor"
      strokeWidth="10"
      strokeLinecap="round"
      strokeDasharray="122 41"
      transform="rotate(-90 60 60)"
      className={animated ? 'kloda-ring-anim' : undefined}
    />
    <circle
      cx="60"
      cy="60"
      r="7"
      fill="#E8C3A1"
      className={animated ? 'kloda-dot-anim' : undefined}
    />
  </svg>
);

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'photo',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-dark-surface-secondary via-dark-surface to-dark-background flex items-center justify-center text-dark-primary/70`}
      >
        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
