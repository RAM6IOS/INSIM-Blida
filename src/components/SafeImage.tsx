import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'INSIM Blida',
  fallbackIcon = 'school',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high text-light-primary p-6 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-4xl text-light-secondary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-headline text-label-lg text-light-primary">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
