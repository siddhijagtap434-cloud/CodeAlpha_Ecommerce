
import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <img
      src={hasError || !src ? 'https://placehold.co/600x800?text=Image+Unavailable' : src}
      alt={alt || 'Product image'}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}
