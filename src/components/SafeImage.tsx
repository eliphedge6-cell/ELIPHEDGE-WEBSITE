import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  containerClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F0] to-[#DCE6E1] text-[#063D2C] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'EliphEdge visual asset'}
      >
        <ImageOff className="w-7 h-7 opacity-60 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-tight opacity-80">
          {fallbackTitle || alt || 'Visual Asset'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-95'} ${className}`}
      {...rest}
    />
  );
}
