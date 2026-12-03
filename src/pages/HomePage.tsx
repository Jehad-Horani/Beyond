import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, Instagram, MapPin } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ImpactStats } from '../components/ui/ImpactStats';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PAST_EVENTS, UPCOMING_EVENTS } from '../data/events';
import { GALLERY_ITEMS } from '../data/gallery';
import { VERIFIED_PARTNERS } from '../data/partners';
import { PROGRAMS } from '../data/programs';
import { MEDIA, PORTFOLIO_FACTS, SITE } from '../data/site';
import { usePageMeta } from '../utils/seo';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_OUTCOMES = [
  {
    num: '01',
    title: 'Meeting new people',
    detail: 'Step into welcoming circles where conversations happen face-to-face, not through comment threads.',
  },
  {
    num: '02',
    title: 'Discovering interests',
    detail: 'Try a new sport, lead a local drive, or pick up a creative skill alongside curious peers.',
  },
  {
    num: '03',
    title: 'Developing confidence',
    detail: 'Move past hesitation by showing up, speaking up, and contributing to real team goals.',
  },
  {
    num: '04',
    title: 'Learning practical skills',
    detail: 'Gain hands-on digital, leadership, and project habits built for life after university.',
  },
  {
    num: '05',
    title: 'Creating meaningful memories',
    detail: 'Trade passive hours scrolling for stories, friendships, and impact that actually stay with you.',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'Beyond Community | Empowering Youth. Building Futures.',
    description:
      'Discover Beyond Community, a Jordanian youth-led social enterprise empowering young people through sport, volunteering, and skill-building experiences.',
    path: '/',
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const [sportPillar, volunteeringPillar, boxPillar] = PROGRAMS;

  return (
    <Layout darkHero>
      <div ref={pageRef}>
        {/* SECTION 1: HERO */}
        <section className="relative bg-[#071B46] text-white overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="hero-stagger flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#F9C52B]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                    {SITE.tagline}
                  </span>
                </div>

                <h1 className="hero-stagger font-display text-[clamp(2.55rem,5vw,4.35rem)] font-bold leading-[1.03] text-white">
                  There’s More to Life{' '}
                  <span className="text-[#F9C52B]">Beyond the Screen.</span>
                </h1>

                <p className="hero-stagger max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
                  Beyond Community brings young people together through sport, volunteering, and
                  skill-building experiences that create real connections, meaningful opportunities,
                  and lasting impact.
                </p>

                <div className="hero-stagger pt-2 flex flex-wrap items-center gap-4">
                  <Button to="/join" variant="gold" size="lg">
                    <span>Join the Community</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button href="#more-than-community" variant="outline-light" size="lg">
                    Discover Beyond
                  </Button>
                </div>

                <div className="hero-stagger pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70">
                  <span>Amman, Jordan</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Youth-Led Social Enterprise</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Ages {PORTFOLIO_FACTS.coreAgeRange}</span>
                </div>
              </div>

              {/* Right Art-Directed Photographic Composition */}
              <div className="lg:col-span-6 relative">
                <div className="hero-stagger relative lg:pl-6">
                  {/* Gold architectural corner bracket */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-3 right-3 h-20 w-20 border-t-2 border-r-2 border-[#F9C52B] pointer-events-none"
                  />

                  {/* Dominant Photography */}
                  <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                    <EditorialImage
                      src={MEDIA.heroGathering}
                      alt="Young Jordanian adults smiling and talking face-to-face on a sunlit terrace in Amman"
                      priority
                      className="h-full w-full"
                    />
                  </div>

                  {/* Overlapping Secondary Photograph + Editorial Label */}
                  <div className="mt-4 sm:mt-0 sm:grid sm:grid-cols-12 sm:items-end sm:gap-4 lg:-mt-16 lg:-ml-6 relative z-10">
                    <div className="hidden sm:block sm:col-span-6 aspect-[4/3] overflow-hidden border-4 border-[#071B46] shadow-2xl">
                      <EditorialImage
                        src={MEDIA.beyondSport}
                        alt="Young adults playing an outdoor team sport together in Amman"
                        priority
                        className="h-full w-full"
                      />
                    </div>
                    <div className="sm:col-span-6 bg-[#102754] border border-white/10 p-5">
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                        {SITE.campaignLine}
                      </p>
                      <p className="mt-2 text-xs text-white/80 leading-relaxed">
                        Sport, volunteering, and practical workshops built for young people ready to
                        trade endless scrolling for real life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Scroll Indicator */}
            <div className="mt-12 lg:mt-16 flex items-center justify-between border-t border-white/10 pt-6">
              <a
                href="#more-than-community"
                className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] uppercase text-white/70 hover:text-[#F9C52B] transition-colors"
              >
                <ArrowDown className="h-4 w-4 text-[#F9C52B]" aria-hidden="true" />
                <span>Scroll to explore</span>
              </a>
              <span className="text-xs text-white/55 hidden sm:inline">
                Representative community photography · Amman, Jordan
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 2: BRAND INTRODUCTION */}
        <section
          id="more-than-community"
          className="reveal-section bg-white py-20 lg:py-28 scroll-mt-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <SectionHeading
                    eyebrow="More Than a Community"
                    title="We Help Young People Rediscover Real Life."
                  />

                  <p className="mt-6 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
                    Excessive social media scrolling quietly drains focus, confidence, and genuine
                    human connection—especially during the pivotal years between university and
                    career life. Beyond Community doesn’t lecture young people to put down their
                    phones. We build real-world experiences so compelling that stepping outside
                    becomes the obvious choice.
                  </p>

                  {/* Editorial Contrast Strip: Screen vs. Real World */}
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-y border-[#E9EAE8] divide-y sm:divide-y-0 sm:divide-x divide-[#E9EAE8]">
                    <div className="py-6 sm:pr-8">
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4B5563]">
                        Behind the Screen
                      </p>
                      <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                        Passive scrolling, surface-level comparison, fragmented focus, and watching
                        life unfold from a feed.
                      </p>
                    </div>
                    <div className="py-6 sm:pl-8">
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#071B46]">
                        Beyond the Screen
                      </p>
                      <p className="mt-2 text-sm text-[#071B46] font-medium leading-relaxed">
                        Shared teammates, hands-on civic action, practical mentors, and friendships
                        built in real rooms across Jordan.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Three Visual Keywords (Typography-led, zero boxed card clones) */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                  {[
                    { word: 'Connect.', note: 'Meet peers face-to-face across Amman and Jordan.' },
                    { word: 'Experience.', note: 'Show up on the court, on the trail, and in neighborhoods.' },
                    { word: 'Grow.', note: 'Build practical skills, leadership habits, and career clarity.' },
                  ].map((item) => (
                    <div key={item.word} className="border-t-2 border-[#F9C52B] pt-4">
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                        {item.word}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <div className="flex-1 min-h-[340px] lg:h-full">
                  <EditorialImage
                    src={MEDIA.aboutCircle}
                    alt="Young Jordanian organizers sharing ideas in an outdoor courtyard circle in Amman"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs text-[#4B5563]">
                  Youth-led in Amman · Serving ages {PORTFOLIO_FACTS.coreAgeRange}, with{' '}
                  {PORTFOLIO_FACTS.graduatesShare} university graduates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: IMPACT NUMBERS */}
        <ImpactStats />

        {/* SECTION 4: OUR THREE PILLARS (Distinct Editorial Layouts) */}
        <section className="bg-[#F7F7F4] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="reveal-section flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-14 border-b border-[#E9EAE8]">
              <SectionHeading
                eyebrow="Our Three Pillars"
                title="Three Ways to Go Beyond."
                description="Every program is built to turn passive screen time into physical vitality, civic contribution, and real-world readiness."
              />
              <Button to="/what-we-do" variant="navy" size="md">
                <span>Explore Our Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-14 space-y-16 lg:space-y-24">
              {/* Pillar 01: Beyond Sport — Asymmetric 7/5 Split */}
              <article className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 group">
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <EditorialImage
                      src={sportPillar.image}
                      alt={sportPillar.imageAlt}
                      hoverZoom
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                    <span className="font-display text-base font-bold text-[#F9C52B] tabular-nums">
                      {sportPillar.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{sportPillar.name}</span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#071B46] leading-tight">
                    {sportPillar.headline}
                  </h3>
                  <p className="text-base text-[#4B5563] leading-relaxed">
                    {sportPillar.shortDescription}
                  </p>
                  <div className="pt-2 border-t border-[#E9EAE8]">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#071B46] mb-3">
                      Core Activities
                    </p>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {sportPillar.activities.join(' · ')}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="/what-we-do#beyond-sport"
                      className="editorial-link text-sm font-semibold text-[#071B46]"
                    >
                      <span>Discover Beyond Sport</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Pillar 02: Beyond Volunteering — High-Contrast Navy Editorial Split */}
              <article className="reveal-section bg-[#071B46] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
                <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 flex flex-col justify-between space-y-6 order-2 lg:order-1">
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                      <span className="font-display text-base font-bold tabular-nums">
                        {volunteeringPillar.number}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{volunteeringPillar.name}</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                      {volunteeringPillar.headline}
                    </h3>
                    <p className="text-base text-white/80 leading-relaxed">
                      {volunteeringPillar.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="pt-5 border-t border-white/15">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F9C52B] mb-3">
                        Initiatives on the Ground
                      </p>
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/85">
                        {volunteeringPillar.activities.map((act) => (
                          <li key={act}>{act}</li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      to="/what-we-do#beyond-volunteering"
                      className="editorial-link text-sm font-semibold text-[#F9C52B]"
                    >
                      <span>Explore Volunteering Initiatives</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 min-h-[300px] lg:min-h-[440px] order-1 lg:order-2 group">
                  <EditorialImage
                    src={volunteeringPillar.image}
                    alt={volunteeringPillar.imageAlt}
                    hoverZoom
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </article>

              {/* Pillar 03: Beyond the Box — Editorial Two-Tier Studio Layout */}
              <article className="reveal-section bg-white border border-[#E9EAE8] p-8 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                      <span className="font-display text-base font-bold text-[#F9C52B] tabular-nums">
                        {boxPillar.number}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{boxPillar.name}</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#071B46] leading-tight">
                      {boxPillar.headline}
                    </h3>
                    <p className="text-base text-[#4B5563] leading-relaxed">
                      {boxPillar.shortDescription}
                    </p>
                    <ul className="pt-4 border-t border-[#E9EAE8] grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#071B46] font-medium">
                      {boxPillar.activities.map((item) => (
                        <li key={item} className="flex items-baseline gap-2">
                          <span className="text-[#F9C52B] font-bold" aria-hidden="true">
                            &mdash;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3">
                      <Link
                        to="/what-we-do#beyond-the-box"
                        className="editorial-link text-sm font-semibold text-[#071B46]"
                      >
                        <span>Explore Beyond the Box</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 group">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <EditorialImage
                        src={boxPillar.image}
                        alt={boxPillar.imageAlt}
                        hoverZoom
                        className="h-full w-full"
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#4B5563]">
                      {boxPillar.verifiedHighlight}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 5: THE BEYOND EXPERIENCE */}
        <section className="reveal-section bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="The Beyond Experience"
                  title="Less Scrolling. More Living."
                />
              </div>
              <p className="lg:col-span-5 text-base text-[#4B5563] leading-relaxed">
                When young people step into a real room, a trail, or a community project, something
                shifts immediately. Here is what showing up looks like in practice.
              </p>
            </div>

            {/* Wide Cinematic Banner */}
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              <EditorialImage
                src={MEDIA.outdoorHike}
                alt="Group of young Jordanian friends hiking together along a sunlit limestone ridge trail"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/25 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                    Real-World Belonging
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl font-bold max-w-xl">
                    There is a bigger world beyond the screen. Come experience it.
                  </p>
                </div>
                <Button to="/join" variant="gold" size="sm">
                  Join Next Session
                </Button>
              </div>
            </div>

            {/* Five Experience Outcomes Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-8 border-t border-[#E9EAE8]">
              {EXPERIENCE_OUTCOMES.map((item) => (
                <div key={item.num} className="space-y-2">
                  <span className="font-display text-sm font-bold text-[#F9C52B] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#071B46] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: UPCOMING EVENTS PREVIEW */}
        <section className="reveal-section bg-[#F7F7F4] py-20 lg:py-24 border-y border-[#E9EAE8]">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-10 border-b border-[#E9EAE8]">
              <SectionHeading
                eyebrow="Community Calendar"
                title="What’s Happening Beyond?"
                description="Live sessions, tournaments, volunteering days, and workshops as they are officially confirmed."
              />
              <Link
                to="/events"
                className="editorial-link text-sm font-semibold text-[#071B46] shrink-0"
              >
                <span>Explore All Events</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {UPCOMING_EVENTS.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {UPCOMING_EVENTS.slice(0, 3).map((ev) => (
                  <article
                    key={ev.id}
                    className="bg-white border border-[#E9EAE8] flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <EditorialImage src={ev.image} alt={ev.imageAlt} className="h-full w-full" />
                    </div>
                    <div className="p-6 space-y-3">
                      <p className="text-xs font-medium text-[#4B5563]">
                        <span className="font-semibold text-[#071B46]">{ev.category}</span> &middot;{' '}
                        {ev.registrationStatus}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#071B46]">{ev.title}</h3>
                      <p className="text-xs text-[#4B5563]">
                        {ev.date}
                        {ev.location ? ` · ${ev.location}` : ''}
                      </p>
                      <p className="text-sm text-[#4B5563]">{ev.shortDescription}</p>
                      <div className="pt-2">
                        <Link
                          to={`/events?selected=${ev.id}`}
                          className="editorial-link text-sm font-semibold text-[#071B46]"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Honest Editorial Empty State + Verified Recent Archive */
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 bg-white border border-[#E9EAE8] p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                      Upcoming Schedule
                    </p>
                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                      Next Announcements Coming Soon
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-xl">
                      New Beyond Sport tournaments, volunteering drives, and Beyond the Box
                      workshops are announced first to our registered community and on Instagram.
                      We only list dates and venues once officially confirmed.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E9EAE8] flex flex-wrap items-center gap-4">
                    <Button to="/events#register-interest" variant="navy" size="md">
                      Get Notified First
                    </Button>
                    <Button
                      href={SITE.instagramUrl}
                      target="_blank"
                      variant="outline-navy"
                      size="md"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <span>Follow {SITE.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                {/* Verified Past Event Highlight */}
                {PAST_EVENTS[0] && (
                  <div className="lg:col-span-5 bg-[#071B46] text-white p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                        Recent Community Highlight &middot; {PAST_EVENTS[0].category}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-bold text-white">
                        {PAST_EVENTS[0].title}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#F9C52B]" aria-hidden="true" />
                          <span>{PAST_EVENTS[0].date}</span>
                        </span>
                        {PAST_EVENTS[0].location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#F9C52B]" aria-hidden="true" />
                            <span>{PAST_EVENTS[0].location}</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-sm text-white/80 leading-relaxed">
                        {PAST_EVENTS[0].shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/15">
                      <Link
                        to="/events"
                        className="editorial-link text-sm font-semibold text-[#F9C52B]"
                      >
                        <span>View Event Details &amp; Archive</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 7: COMMUNITY GALLERY PREVIEW */}
        <section className="reveal-section bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
              <SectionHeading
                eyebrow="Visual Stories"
                title="Real People. Real Moments."
                description="A glimpse into the energy across sport, volunteering, workshops, and community gatherings."
              />
              <Button to="/gallery" variant="outline-navy" size="md">
                <span>Explore the Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Asymmetric Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <Link
                to="/gallery"
                className="group md:col-span-7 relative overflow-hidden aspect-[4/3] block"
              >
                <EditorialImage
                  src={GALLERY_ITEMS[0].image}
                  alt={GALLERY_ITEMS[0].alt}
                  hoverZoom
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/30 to-transparent p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                    {GALLERY_ITEMS[0].category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{GALLERY_ITEMS[0].title}</p>
                </div>
              </Link>

              <Link
                to="/gallery"
                className="group md:col-span-5 relative overflow-hidden aspect-[4/3] md:aspect-auto block"
              >
                <EditorialImage
                  src={GALLERY_ITEMS[1].image}
                  alt={GALLERY_ITEMS[1].alt}
                  hoverZoom
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/30 to-transparent p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                    {GALLERY_ITEMS[1].category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{GALLERY_ITEMS[1].title}</p>
                </div>
              </Link>

              <Link
                to="/gallery"
                className="group md:col-span-4 relative overflow-hidden aspect-[4/3] block"
              >
                <EditorialImage
                  src={GALLERY_ITEMS[2].image}
                  alt={GALLERY_ITEMS[2].alt}
                  hoverZoom
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/30 to-transparent p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                    {GALLERY_ITEMS[2].category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{GALLERY_ITEMS[2].title}</p>
                </div>
              </Link>

              <Link
                to="/gallery"
                className="group md:col-span-4 relative overflow-hidden aspect-[4/3] block"
              >
                <EditorialImage
                  src={GALLERY_ITEMS[3].image}
                  alt={GALLERY_ITEMS[3].alt}
                  hoverZoom
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/30 to-transparent p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                    {GALLERY_ITEMS[3].category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{GALLERY_ITEMS[3].title}</p>
                </div>
              </Link>

              <Link
                to="/gallery"
                className="group md:col-span-4 relative overflow-hidden aspect-[4/3] block"
              >
                <EditorialImage
                  src={GALLERY_ITEMS[4].image}
                  alt={GALLERY_ITEMS[4].alt}
                  hoverZoom
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B46]/85 via-[#071B46]/30 to-transparent p-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                    {GALLERY_ITEMS[4].category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{GALLERY_ITEMS[4].title}</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 8: JOIN THE MOVEMENT CTA */}
        <section className="reveal-section bg-[#071B46] text-white py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[2px] w-7 bg-[#F9C52B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                Join the Movement
              </span>
              <span className="h-[2px] w-7 bg-[#F9C52B]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold leading-[1.08] text-white mx-auto max-w-3xl">
              Your Next Chapter Starts Beyond.
            </h2>
            <p className="mt-5 mx-auto max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
              Meet people, discover opportunities, build skills, and become part of something
              bigger.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button to="/join" variant="gold" size="lg">
                <span>Become Part of Beyond</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/what-we-do" variant="outline-light" size="lg">
                Explore Programs
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 9: PARTNERS PREVIEW */}
        <section className="reveal-section bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <SectionHeading
                  eyebrow="Partners & Sponsors"
                  title="40+ Company & Community Partnerships."
                  description="We collaborate with private-sector companies, universities, NGOs, and community institutions across Jordan to create authentic youth impact."
                />
                <div className="pt-2">
                  <Button to="/partners" variant="navy" size="md">
                    <span>Become a Partner</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                {VERIFIED_PARTNERS.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border border-[#E9EAE8] p-8">
                    {VERIFIED_PARTNERS.map((partner) => (
                      <div
                        key={partner.id}
                        className="flex items-center justify-center p-4 bg-[#F7F7F4]"
                      >
                        <img
                          src={partner.logoPath}
                          alt={partner.name}
                          className="max-h-12 object-contain"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-[#E9EAE8] bg-[#F7F7F4] p-8 sm:p-10">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                      Cross-Sector Collaboration Network
                    </p>
                    <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                      Beyond bridges Jordanian youth with organizations across four primary partner
                      sectors. Official partner logos are published here upon brand-usage sign-off.
                    </p>
                    <div className="mt-6 grid grid-cols-2 gap-4 pt-6 border-t border-[#E9EAE8]">
                      {[
                        { sector: 'Private Sector', detail: 'Corporate sports days & CSR activations' },
                        { sector: 'Universities', detail: 'Graduate transition & campus collaborations' },
                        { sector: 'NGOs & Civil Society', detail: 'Joint volunteering & civic impact' },
                        { sector: 'Venues & Ecosystem', detail: 'Courts, studios & community hosts' },
                      ].map((item) => (
                        <div key={item.sector} className="bg-white border border-[#E9EAE8] p-4">
                          <p className="font-display text-base font-bold text-[#071B46]">
                            {item.sector}
                          </p>
                          <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
