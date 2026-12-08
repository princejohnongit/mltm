import { useState } from 'react';

/**
 * Image wrapper with graceful fallback support and smooth reveal.
 */
export default function ResponsiveImage({
  src,
  fallbackSrc = '/images/placeholder-ghats.svg',
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onLoad={() => setLoaded(true)}
      onError={handleError}
      className={className}
      style={{
        opacity: loaded ? 1 : 0.85,
        transition: 'opacity 320ms ease',
      }}
    />
  );
}
