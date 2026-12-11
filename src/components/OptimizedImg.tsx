import React from 'react';

interface OptimizedImgProps {
  src: string;
  alt: string;
  webpSrc?: string;
  pictureClassName?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  referrerPolicy?:
    | 'no-referrer'
    | 'no-referrer-when-downgrade'
    | 'origin'
    | 'origin-when-cross-origin'
    | 'same-origin'
    | 'strict-origin'
    | 'strict-origin-when-cross-origin'
    | 'unsafe-url';
}

export default function OptimizedImg({
  src,
  alt,
  webpSrc,
  pictureClassName,
  ...imgProps
}: OptimizedImgProps) {
  const derivedWebp =
    webpSrc ||
    (src.startsWith('/images/opt/') && (src.endsWith('.jpg') || src.endsWith('.jpeg'))
      ? src.replace(/\.(jpg|jpeg)$/i, '.webp')
      : undefined);

  if (!derivedWebp) {
    return <img src={src} alt={alt} {...imgProps} />;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={derivedWebp} type="image/webp" />
      <img src={src} alt={alt} {...imgProps} />
    </picture>
  );
}
