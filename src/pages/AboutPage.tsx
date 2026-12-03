import { ArrowRight, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  AUDIENCE_PROFILES,
  MEDIA,
  MISSION_POINTS,
  PORTFOLIO_FACTS,
  SITE,
  VISION_STATEMENT,
} from '../data/site';
import { ORGANIZING_UNITS, TEAM_MEMBERS } from '../data/team';
import { usePageMeta } from '../utils/seo';

const PROBLEM_DIMENSIONS = [
  {
    index: '01',
    title: 'Anxiety & Mental Fatigue',
    detail:
      'Constant streams of curated feeds and notifications leave many young adults feeling overwhelmed, restless, and mentally stretched.',
  },
  {
    index: '02',
    title: 'Reduced Productivity',
    detail:
      'Fragmented attention and hours lost to passive scrolling make it harder to build focused career habits during post-graduation transitions.',
  },
  {
    index: '03',
    title: 'Distorted Self-Image',
    detail:
      'Algorithmic comparison encourages unrealistic benchmarks, eroding self-confidence when young people are still shaping their identity.',
  },
  {
    index: '04',
    title: 'Social Isolation',
    detail:
      'Digital connectivity often replaces true belonging, leaving young adults with hundreds of online contacts but few real-world allies.',
  },
  {
    index: '05',
    title: 'Reduced Real-World Interaction',
    detail:
      'Fewer face-to-face community spaces mean fewer chances to practice communication, teamwork, leadership, and civic engagement.',
  },
];

const BRAND_THEMES = [
  {
    title: 'Real Connection',
    description: 'Prioritizing face-to-face presence, genuine listening, and friendships that exist off the screen.',
  },
  {
    title: 'Youth Empowerment',
    description: 'Placing young Jordanians at the center—not as passive audiences, but as active decision-makers and leaders.',
  },
  {
    title: 'Positive Impact',
    description: 'Directing youthful energy toward tangible community wellbeing, neighborhood care, and shared progress.',
  },
  {
    title: 'Continuous Growth',
    description: 'Treating every match, project, and workshop as a practical step toward personal and professional maturity.',
  },
  {
    title: 'Community Collaboration',
    description: 'Building honest bridges between students, graduates, private companies, universities, and civil society.',
  },
  {
    title: 'Creativity & Initiative',
    description: 'Encouraging young people to think beyond conventional scripts, test ideas, and build new solutions.',
  },
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us | Beyond Community',
    description:
      'Learn the story, vision, mission, and youth audience behind Beyond Community—a Jordanian youth-led social enterprise empowering ages 18–27.',
    path: '/about',
  });

  return (
    <Layout darkHero>
      {/* SECTION 1: ABOUT HERO */}
      <section className="bg-[#071B46] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                as="h1"
                tone="dark"
                eyebrow="About Beyond Community"
                title="Meet the People Behind Beyond."
                description="A youth-led social enterprise creating meaningful alternatives to excessive screen time and empowering young people to build stronger futures."
              />
              <div className="pt-2 flex flex-wrap gap-4">
                <Button to="/what-we-do" variant="gold" size="md">
                  Explore What We Do
                </Button>
                <Button to="/join" variant="outline-light" size="md">
                  Join the Community
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={MEDIA.heroGathering}
                  alt="Young Jordanian community members gathered in warm conversation overlooking Amman"
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR STORY */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Story"
                title="Born in Jordan to Reclaim Real-World Connection."
              />
              <div className="mt-8 border-t border-[#E9EAE8] pt-6 space-y-4">
                <div>
                  <p className="font-display text-3xl font-bold text-[#071B46] tabular-nums">
                    {PORTFOLIO_FACTS.graduatesShare}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {PORTFOLIO_FACTS.graduatesNote}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E9EAE8]">
                  <p className="font-display text-3xl font-bold text-[#071B46] tabular-nums">
                    {PORTFOLIO_FACTS.targetYouth2028}
                  </p>
                  <p className="mt-1 text-sm text-[#4B5563]">{PORTFOLIO_FACTS.targetNote}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#4B5563] leading-relaxed">
              <p className="text-[#071B46] font-medium text-lg sm:text-xl leading-relaxed">
                Beyond Community was founded in Jordan to confront a quiet generational challenge:
                excessive social media consumption replacing genuine human experiences, energy, and
                direction.
              </p>
              <p>
                Rather than stopping at awareness talks or telling young people to spend less time
                online, Beyond was built around a practical conviction: when you offer welcoming,
                structured, real-world spaces that feel meaningful and alive, young people naturally
                choose real life over endless scrolling.
              </p>
              <p>
                Through three integrated pillars—<strong>Beyond Sport</strong>,{' '}
                <strong>Beyond Volunteering</strong>, and <strong>Beyond the Box</strong>—we serve
                Jordanian youth aged 18–27, with a strong focus on recent university graduates
                navigating the transition into professional life. Every activity is designed to
                cultivate real friendships, practical capabilities, and active civic leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROBLEM WE SOLVE */}
      <section className="bg-[#F7F7F4] py-20 lg:py-28 border-y border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why Beyond Exists"
                title="The Problem Is Real. So Is the Opportunity."
                description="Jordan’s youth are among the highest consumers of social media in the region. Research consistently associates excessive digital consumption with challenges that hit hardest during early adulthood—when habits, confidence, and career direction are still forming."
              />
              <div className="mt-8 aspect-[4/3] overflow-hidden">
                <EditorialImage
                  src={MEDIA.aboutCircle}
                  alt="Young adults collaborating face-to-face outdoors in an Amman courtyard"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E9EAE8] border-y border-[#E9EAE8] bg-white px-6 sm:px-8">
              {PROBLEM_DIMENSIONS.map((item) => (
                <div key={item.index} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <span className="sm:col-span-2 font-display text-lg font-bold text-[#F9C52B] tabular-nums">
                    {item.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold text-[#071B46]">{item.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR VISION */}
      <section className="bg-[#071B46] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-[2px] w-7 bg-[#F9C52B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
              Our Vision
            </span>
            <span className="h-[2px] w-7 bg-[#F9C52B]" aria-hidden="true" />
          </div>
          <blockquote className="font-display text-[clamp(1.75rem,3.4vw,2.85rem)] font-bold leading-[1.2] text-white">
            &ldquo;{VISION_STATEMENT}&rdquo;
          </blockquote>
        </div>
      </section>

      {/* SECTION 5: OUR MISSION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Our Mission"
                title="Five Commitments Driving Every Program."
                description="Structured as a self-financing social enterprise so impact stays resilient, youth-owned, and scalable across Jordan."
              />
            </div>

            <ol className="lg:col-span-8 divide-y divide-[#E9EAE8] border-y border-[#E9EAE8]">
              {MISSION_POINTS.map((point, index) => (
                <li key={point} className="py-6 flex items-baseline gap-5">
                  <span className="font-display text-xl font-bold text-[#F9C52B] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-base sm:text-lg font-medium text-[#071B46] leading-relaxed">
                    {point}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR AUDIENCE */}
      <section className="bg-[#F7F7F4] py-20 lg:py-28 border-y border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for Jordanian Youth Aged 18–27."
            description="Three primary journeys we support as young adults transition from university classrooms into leadership, work, and civic life."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {AUDIENCE_PROFILES.map((profile, idx) => (
              <article
                key={profile.id}
                className="bg-white border border-[#E9EAE8] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4B5563] pb-4 border-b border-[#E9EAE8]">
                    <span className="font-semibold text-[#071B46]">{profile.ageRange}</span>
                    <span className="font-display font-bold text-[#F9C52B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#071B46]">
                    {profile.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563]">
                    {profile.status}
                  </p>
                  <p className="mt-4 text-sm text-[#4B5563] leading-relaxed">{profile.summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E9EAE8]">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#071B46] mb-3">
                    What They Need Most
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#4B5563]">
                    {profile.needs.map((need) => (
                      <li key={need} className="flex items-baseline gap-2">
                        <span className="text-[#F9C52B] font-bold" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: BRAND THEMES / VALUES */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#E9EAE8]">
            <SectionHeading
              eyebrow="Guiding Themes"
              title="How Beyond Shows Up Every Day."
              description="Six design-organized brand themes reflecting Beyond Community’s youth-led culture and operational approach."
            />
            <p className="text-xs text-[#4B5563] max-w-xs">
              Note: Presented as editorial brand themes organized from Beyond’s portfolio philosophy,
              rather than a separate formal charter.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {BRAND_THEMES.map((theme, idx) => (
              <div key={theme.title} className="border-t-2 border-[#071B46] pt-5">
                <span className="font-display text-xs font-bold text-[#F9C52B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#071B46]">
                  {theme.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{theme.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: MEET THE TEAM (Editable CMS-Ready Directory) */}
      <section className="bg-[#F7F7F4] py-20 lg:py-28 border-t border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#E9EAE8]">
            <SectionHeading
              eyebrow="Leadership & Organizers"
              title="Meet the Team."
              description="Beyond Community is built and organized by Jordanian youth. Verified individual team profiles are managed via our editable directory."
            />
            <Button to="/join" variant="navy" size="md">
              <span>Volunteer or Organize With Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {TEAM_MEMBERS.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {TEAM_MEMBERS.map((member) => (
                <article key={member.id} className="bg-white border border-[#E9EAE8]">
                  {member.photo && (
                    <div className="aspect-[4/4] overflow-hidden">
                      <EditorialImage
                        src={member.photo}
                        alt={member.name}
                        className="h-full w-full"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#071B46]">{member.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#4B5563]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">{member.bio}</p>
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#071B46] hover:text-[#102754]"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#071B46] text-white p-8 sm:p-10">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F9C52B]">
                  Youth-Led Team Directory
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                  Individual Member Profiles Coming Soon
                </h3>
                <p className="mt-4 text-sm text-white/80 leading-relaxed">
                  To preserve complete accuracy, we never publish unverified names or placeholder
                  biographies. Individual leadership and volunteer organizer portraits, bios, and
                  LinkedIn links will appear here once supplied directly by {SITE.name}.
                </p>
                <div className="mt-6 pt-6 border-t border-white/15">
                  <Button to="/contact" variant="gold" size="sm">
                    Contact the Team
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {ORGANIZING_UNITS.map((unit) => (
                  <div key={unit.number} className="bg-white border border-[#E9EAE8] p-6">
                    <span className="font-display text-sm font-bold text-[#F9C52B] tabular-nums">
                      {unit.number}
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#071B46]">
                      {unit.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{unit.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
