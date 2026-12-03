interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isDark = tone === 'dark';

  const headingColor = isDark ? 'text-white' : 'text-[#071B46]';
  const descColor = isDark ? 'text-white/80' : 'text-[#4B5563]';
  const eyebrowColor = isDark ? 'text-[#F9C52B]' : 'text-[#071B46]';
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  const sizeClasses =
    as === 'h1'
      ? 'text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.06]'
      : as === 'h2'
        ? 'text-[clamp(1.95rem,3.4vw,3rem)] leading-[1.1]'
        : 'text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.18]';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="mb-3.5 flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#F9C52B] shrink-0" aria-hidden="true" />
          <span className={`text-xs font-semibold tracking-[0.14em] uppercase ${eyebrowColor}`}>
            {eyebrow}
          </span>
        </div>
      )}
      <HeadingTag className={`font-display font-bold ${sizeClasses} ${headingColor} max-w-3xl`}>
        {title}
      </HeadingTag>
      {description && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
