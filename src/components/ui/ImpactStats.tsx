import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMPACT_METRICS, PORTFOLIO_FACTS } from '../../data/site';

gsap.registerPlugin(ScrollTrigger);

interface ImpactStatsProps {
  showContextNote?: boolean;
}

export function ImpactStats({ showContextNote = true }: ImpactStatsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      IMPACT_METRICS.forEach((metric, index) => {
        const el = numberRefs.current[index];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.value,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toLocaleString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className="bg-[#071B46] text-white py-20 lg:py-24 border-y border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F9C52B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                Verified Footprint
              </span>
            </div>
            <h2
              id="impact-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-white"
            >
              Real-World Momentum Across Jordan
            </h2>
          </div>
          {showContextNote && (
            <p className="max-w-md text-sm text-white/75 leading-relaxed">
              Every figure reflects verified community milestones documented in the Beyond Community
              2025 Social Enterprise Portfolio.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 lg:gap-x-10 pt-12">
          {IMPACT_METRICS.map((metric, index) => (
            <div
              key={metric.id}
              className="py-6 sm:py-4 flex flex-col justify-between lg:border-r lg:last:border-r-0 lg:border-white/10 lg:pr-8"
            >
              <div className="font-display text-5xl xl:text-6xl font-bold text-[#F9C52B] tabular-nums leading-none">
                <span
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                >
                  {metric.value.toLocaleString()}
                </span>
                <span>{metric.suffix}</span>
              </div>
              <div className="mt-4">
                <p className="font-display text-lg font-semibold text-white leading-snug">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs text-white/65 leading-relaxed">
                  {metric.context}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs sm:text-sm text-white/75">
          <div>
            <span className="font-semibold text-white">Core Audience:</span> Ages{' '}
            {PORTFOLIO_FACTS.coreAgeRange} · {PORTFOLIO_FACTS.graduatesShare}{' '}
            {PORTFOLIO_FACTS.graduatesNote}
          </div>
          <div className="text-[#F9C52B] font-medium">
            2028 Target: Engage {PORTFOLIO_FACTS.targetYouth2028} youth across Jordan
          </div>
        </div>
      </div>
    </section>
  );
}
