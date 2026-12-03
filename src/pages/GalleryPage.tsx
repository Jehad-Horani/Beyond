import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import { usePageMeta } from '../utils/seo';

export function GalleryPage() {
  usePageMeta({
    title: 'Gallery | Beyond Community',
    description:
      'Explore visual stories representing Beyond Community’s sports sessions, volunteering initiatives, creative workshops, and community life in Jordan.',
    path: '/gallery',
  });

  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, handleNext, handlePrev]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const aspectClasses = {
    tall: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    wide: 'aspect-[16/10]',
    square: 'aspect-square',
  };

  return (
    <Layout darkHero>
      {/* HERO */}
      <section className="bg-[#071B46] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Community Gallery"
            title="Every Moment Has a Story."
            description="Explore the experiences, connections, and memories created by our community."
          />
        </div>
      </section>

      {/* FILTER BAR & EDITORIAL DISCLOSURE */}
      <section className="bg-white border-b border-[#E9EAE8] py-5">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter gallery by program"
            className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#071B46] text-white'
                      : 'bg-[#F7F7F4] text-[#4B5563] hover:bg-[#E9EAE8] hover:text-[#071B46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#4B5563]">
            Representative activity photography shown while Beyond curates its official archival
            photo library.
          </p>
        </div>
      </section>

      {/* EDITORIAL MASONRY GRID */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid group border border-[#E9EAE8] bg-[#F7F7F4] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in full view`}
                  className={`block w-full text-left cursor-pointer focus-visible:outline-none`}
                >
                  <div className={`w-full overflow-hidden ${aspectClasses[item.aspect]}`}>
                    <EditorialImage
                      src={item.image}
                      alt={item.alt}
                      hoverZoom
                      className="h-full w-full"
                    />
                  </div>
                  <figcaption className="p-5 bg-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      {item.editorialNote}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-[#071B46] group-hover:text-[#102754]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>

          <div className="mt-16 border-t border-[#E9EAE8] pt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#071B46]">
                Want to Be Part of the Next Story?
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Join our upcoming sessions across sport, volunteering, and Beyond the Box.
              </p>
            </div>
            <Button to="/join" variant="gold" size="md">
              Join the Community
            </Button>
          </div>
        </div>
      </section>

      {/* ACCESSIBLE LIGHTBOX */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B46]/95 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 sm:right-6 sm:top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#F9C52B] hover:text-[#F9C52B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071B46]/70 text-white hover:border-[#F9C52B] hover:text-[#F9C52B] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071B46]/70 text-white hover:border-[#F9C52B] hover:text-[#F9C52B] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] overflow-hidden flex items-center justify-center bg-black/30">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="mt-5 w-full flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F9C52B]">
                  {activePhoto.editorialNote}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-white/80 max-w-2xl">{activePhoto.caption}</p>
              </div>
              <p className="text-xs font-semibold text-white/65 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
