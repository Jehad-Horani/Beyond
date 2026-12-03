import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FAQ_ITEMS, type FaqItem } from '../data/faq';
import { usePageMeta } from '../utils/seo';

type FaqFilter = 'All' | FaqItem['category'];
const FAQ_FILTERS: FaqFilter[] = ['All', 'General', 'Participation', 'Partnerships'];

export function FaqPage() {
  usePageMeta({
    title: 'FAQ | Beyond Community',
    description:
      'Answers to common questions about joining Beyond Community, our programs, volunteering, events, and corporate partnerships in Jordan.',
    path: '/faq',
  });

  const [filter, setFilter] = useState<FaqFilter>('All');

  const visibleItems = useMemo(() => {
    if (filter === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <Layout darkHero>
      {/* HERO */}
      <section className="bg-[#071B46] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Frequently Asked Questions"
            title="Clear Answers About Beyond."
            description="Everything you need to know about joining our community, participating in programs, volunteering, or collaborating with us."
          />
        </div>
      </section>

      {/* FILTER + ACCORDION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter FAQ topics"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            {FAQ_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#071B46] text-white'
                      : 'bg-[#F7F7F4] text-[#4B5563] hover:bg-[#E9EAE8] hover:text-[#071B46]'
                  }`}
                >
                  {cat === 'All' ? 'All Questions' : cat}
                </button>
              );
            })}
          </div>

          <FaqAccordion items={visibleItems} />

          {/* Bottom CTA */}
          <div className="mt-16 bg-[#071B46] text-white p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F9C52B]">
                Direct Support
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Still Have Questions? Talk to Us.
              </h2>
              <p className="mt-2 text-sm text-white/80 max-w-md">
                Reach out to our team directly and we will gladly point you to the right program or
                partnership contact.
              </p>
            </div>
            <Button to="/contact" variant="gold" size="lg">
              <span>Talk to Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
