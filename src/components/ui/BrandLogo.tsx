import { SITE } from '../../data/site';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const imageSizes = {
    sm: 'h-9 w-9',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const textColor = variant === 'light' ? 'text-white' : 'text-[#071B46]';
  const ringStyle =
    variant === 'light'
      ? 'ring-1 ring-white/20 bg-[#071B46]'
      : 'ring-1 ring-[#071B46]/10 bg-[#071B46]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ${imageSizes[size]} ${ringStyle}`}
      >
        <img
          src={SITE.logoPath}
          alt="Beyond Community official emblem"
          className="h-full w-full object-cover scale-[1.16]"
          referrerPolicy="no-referrer"
        />
      </span>
      <span
        className={`font-display font-bold tracking-[0.06em] uppercase leading-none ${textSizes[size]} ${textColor}`}
      >
        {SITE.shortName}
      </span>
    </span>
  );
}
