import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PAST_EVENTS, UPCOMING_EVENTS } from '../data/events';
import { PROGRAMS, type ProgramPillar } from '../data/programs';
import { usePageMeta } from '../utils/seo';

export function WhatWeDoPage() {
  usePageMeta({
    title: 'What We Do | Beyond Community Programs',
    description:
      'Explore Beyond Sport, Beyond Volunteering, and Beyond the Box—practical youth programs in sport, civic impact, and skill-building across Jordan.',
    path: '/what-we-do',
  });

  const [activeId, setActiveId] = useState<ProgramPillar['id']>('beyond-sport');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id as ProgramPillar['id']);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );

    PROGRAMS.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToPillar = (id: ProgramPillar['id']) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const allKnownEvents = [...UPCOMING_EVENTS, ...PAST_EVENTS];

  return (
    <Layout darkHero>
      {/* HERO */}
      <section className="bg-[#071B46] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="What We Do"
            title="Three Practical Pillars Built for Real-World Growth."
            description="We don’t ask young people to simply disconnect from their screens—we give them sports courts, community projects, and creative workshops worth showing up for."
          />
        </div>
      </section>

      {/* INTERACTIVE PILLAR JUMP NAVIGATION */}
      <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Jump to program pillar"
            className="flex items-center gap-2 sm:gap-4 overflow-x-auto py-3"
          >
            {PROGRAMS.map((pillar) => {
              const isActive = activeId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollToPillar(pillar.id)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#071B46] text-white'
                      : 'text-[#4B5563] hover:bg-[#F7F7F4] hover:text-[#071B46]'
                  }`}
                >
                  <span
                    className={`font-display tabular-nums ${
                      isActive ? 'text-[#F9C52B]' : 'text-[#071B46]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span>{pillar.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* THREE FULL PROGRAM SECTIONS */}
      <div>
        {PROGRAMS.map((pillar, index) => {
          const isAlternating = index === 1;
          const relatedEvents = allKnownEvents.filter(
            (ev) => ev.category === pillar.relatedEventCategory,
          );
          const interestParam = encodeURIComponent(
            pillar.id === 'beyond-sport'
              ? 'Sport'
              : pillar.id === 'beyond-volunteering'
                ? 'Volunteering'
                : 'Beyond the Box',
          );

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`scroll-mt-36 py-20 lg:py-28 ${
                isAlternating ? 'bg-[#F7F7F4] border-y border-[#E9EAE8]' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                {/* Top Header & Visual Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className={`lg:col-span-6 space-y-6 ${isAlternating ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold text-[#F9C52B] tabular-nums">
                        {pillar.number}
                      </span>
                      <span className="h-[2px] w-7 bg-[#071B46]" aria-hidden="true" />
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                        {pillar.name}
                      </span>
                    </div>

                    <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold text-[#071B46] leading-[1.08]">
                      {pillar.headline}
                    </h2>

                    {/* 1. Program Introduction */}
                    <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                      {pillar.introduction}
                    </p>

                    {/* 2. Purpose */}
                    <div className="border-t border-[#E9EAE8] pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#071B46]">
                        Program Purpose
                      </p>
                      <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        {pillar.purpose}
                      </p>
                    </div>

                    <p className="text-xs font-semibold text-[#071B46]">
                      Portfolio Milestone: {pillar.verifiedHighlight}
                    </p>
                  </div>

                  {/* 5. Related Photograph */}
                  <div className={`lg:col-span-6 ${isAlternating ? 'lg:order-1' : ''}`}>
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <EditorialImage
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        caption={pillar.imageNote}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Types of Activities + 4. What Participants Gain */}
                <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-[#E9EAE8]">
                  <div className="lg:col-span-6 bg-white border border-[#E9EAE8] p-7 sm:p-8">
                    <h3 className="font-display text-xl font-bold text-[#071B46]">
                      Types of Activities
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#071B46] font-medium">
                      {pillar.activities.map((activity) => (
                        <li key={activity} className="flex items-baseline gap-2.5">
                          <span className="text-[#F9C52B] font-bold" aria-hidden="true">
                            &mdash;
                          </span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-6 bg-[#071B46] text-white p-7 sm:p-8">
                    <h3 className="font-display text-xl font-bold text-[#F9C52B]">
                      What Participants Gain
                    </h3>
                    <ul className="mt-5 space-y-3.5 text-sm text-white/85 leading-relaxed">
                      {pillar.participantGains.map((gain, i) => (
                        <li key={gain} className="flex items-baseline gap-3">
                          <span className="font-display text-xs font-bold text-[#F9C52B] tabular-nums shrink-0">
                            0{i + 1}
                          </span>
                          <span>{gain}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 6. Related Events + 7. Join This Program CTA */}
                <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border border-[#E9EAE8] bg-white p-6 sm:p-8">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      Related Events &amp; Sessions
                    </p>
                    {relatedEvents.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#071B46]">
                        {relatedEvents.map((ev) => (
                          <Link
                            key={ev.id}
                            to="/events"
                            className="inline-flex items-center gap-2 font-semibold hover:text-[#102754] underline decoration-[#F9C52B] underline-offset-4"
                          >
                            <Calendar className="h-4 w-4 text-[#071B46]" aria-hidden="true" />
                            <span>
                              {ev.title} ({ev.date})
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#4B5563]">
                        Upcoming {pillar.name} dates are announced on our Events page and Instagram
                        (@beyond.cmty).
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Button to={`/join?interest=${interestParam}`} variant="gold" size="md">
                      <span>Join {pillar.name}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button to="/events" variant="outline-navy" size="md">
                      View Events
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </Layout>
  );
}
