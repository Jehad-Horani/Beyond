import { useState } from 'react';
import { SITE } from '../../data/site';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  hoverZoom = false,
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div className="relative h-full w-full overflow-hidden bg-[#102754]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${
              hoverZoom
                ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
                : ''
            } ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full min-h-[220px] flex-col items-center justify-center bg-[#071B46] p-8 text-center text-white">
            <img
              src={SITE.logoPath}
              alt="Beyond Community"
              className="mb-3 h-12 w-12 rounded-full object-cover opacity-90"
            />
            <p className="font-display text-base font-semibold tracking-wide text-[#F9C52B]">
              Beyond Community
            </p>
            <p className="mt-1 max-w-xs text-xs text-white/75">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
