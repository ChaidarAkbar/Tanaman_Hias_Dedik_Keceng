import { useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBF1EC] text-[#2B593F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 shadow-xs mb-2.5">
          <Flower2 className="h-6 w-6 text-[#C95D78]" />
        </div>
        <p className="font-serif text-sm font-semibold text-[#1C2620] line-clamp-2">
          {fallbackLabel || alt}
        </p>
        <p className="mt-1 text-xs text-[#526058]">
          Usaha Tanaman Hias Dedik Keceng
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
