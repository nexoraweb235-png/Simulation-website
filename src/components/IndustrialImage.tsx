import { useState } from 'react';

interface IndustrialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  priority?: boolean;
}

export function IndustrialImage({
  src,
  alt,
  className = 'w-full h-48 object-cover',
  fallbackIcon = 'warehouse',
  priority = false,
}: IndustrialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} relative overflow-hidden bg-gradient-to-br from-[#0F2537] via-[#1D3245] to-[#334155] flex flex-col items-center justify-center p-4 text-center text-white select-none`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, #FFFFFF 0px, #FFFFFF 1px, transparent 1px, transparent 14px)',
          }}
        />
        <span
          className="material-symbols-outlined text-[36px] text-accent relative z-10 mb-2"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="relative z-10 text-[13px] leading-[18px] font-medium text-primary-tint max-w-[32ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
