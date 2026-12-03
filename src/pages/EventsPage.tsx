import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Instagram, MapPin, X } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { EventCard } from '../components/ui/EventCard';
import {
  FormField,
  SelectInput,
  SubmissionFeedback,
  TextArea,
  TextInput,
} from '../components/ui/FormControls';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  EVENT_CATEGORIES,
  INTEREST_TRACK_OPTIONS,
  PAST_EVENTS,
  UPCOMING_EVENTS,
  type BeyondEvent,
  type EventCategory,
} from '../data/events';
import { SITE } from '../data/site';
import { submitEventRegistration } from '../utils/api';
import { usePageMeta } from '../utils/seo';

export function EventsPage() {
  usePageMeta({
    title: 'Events | Beyond Community',
    description:
      'Discover Beyond Community events in Amman and across Jordan—sports tournaments, volunteering drives, and Beyond the Box skill workshops.',
    path: '/events',
  });

  const [activeCategory, setActiveCategory] = useState<'All Events' | EventCategory>('All Events');
  const [selectedEvent, setSelectedEvent] = useState<BeyondEvent | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    organization: '',
    selectedEvent: UPCOMING_EVENTS[0]?.title ?? INTEREST_TRACK_OPTIONS[0],
    notes: '',
    consent: false,
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
    referenceId?: string;
  }>({ status: 'idle', message: '' });

  const filteredUpcoming = useMemo(() => {
    if (activeCategory === 'All Events') return UPCOMING_EVENTS;
    return UPCOMING_EVENTS.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  const filteredPast = useMemo(() => {
    if (activeCategory === 'All Events') return PAST_EVENTS;
    return PAST_EVENTS.filter((e) => e.category === activeCategory);
  }, [activeCategory]);

  const eventSelectOptions = useMemo(() => {
    const liveTitles = UPCOMING_EVENTS.map((e) => `${e.title} (${e.date})`);
    return [...liveTitles, ...INTEREST_TRACK_OPTIONS];
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEvent]);

  const handleJumpToRegistration = (eventTitle: string) => {
    setSelectedEvent(null);
    setFormData((prev) => ({ ...prev, selectedEvent: eventTitle }));
    const target = document.getElementById('register-interest');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFeedback({ status: 'idle', message: '' });

    const errors: Record<string, string> = {};
    if (formData.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s\-()]{7,20}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    const ageNum = Number(formData.age);
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 65) {
      errors.age = 'Please enter your age (15–65).';
    }
    if (!formData.organization.trim()) {
      errors.organization = 'Please enter your university or organization.';
    }
    if (!formData.selectedEvent) {
      errors.selectedEvent = 'Please choose an event or activity track.';
    }
    if (!formData.consent) {
      errors.consent = 'Please confirm consent to submit your registration.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({ status: 'error', message: 'Please review the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEventRegistration(formData);
      setFeedback({
        status: 'success',
        message: res.message,
        referenceId: res.referenceId,
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        age: '',
        organization: '',
        selectedEvent: UPCOMING_EVENTS[0]?.title ?? INTEREST_TRACK_OPTIONS[0],
        notes: '',
        consent: false,
      });
    } catch (err) {
      const errorObj = err as Error & { fieldErrors?: Record<string, string> };
      if (errorObj.fieldErrors) setFieldErrors(errorObj.fieldErrors);
      setFeedback({
        status: 'error',
        message: errorObj.message || 'Could not complete registration. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout darkHero>
      {/* HERO */}
      <section className="bg-[#071B46] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="Community Events"
            title="Find Your Next Experience."
            description="Discover activities, meet new people, learn something new, and make every moment count."
          />
        </div>
      </section>

      {/* CATEGORY FILTER BAR */}
      <section className="bg-white border-b border-[#E9EAE8] py-5">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter events by category"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {EVENT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#071B46] text-white'
                      : 'bg-[#F7F7F4] text-[#4B5563] hover:bg-[#E9EAE8] hover:text-[#071B46]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[#E9EAE8]">
            <SectionHeading
              eyebrow="Upcoming Schedule"
              title="Open & Announced Sessions"
            />
            <p className="text-xs font-semibold text-[#4B5563] tabular-nums">
              Showing {filteredUpcoming.length} confirmed upcoming{' '}
              {filteredUpcoming.length === 1 ? 'event' : 'events'}
            </p>
          </div>

          {filteredUpcoming.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredUpcoming.map((ev) => (
                <EventCard key={ev.id} event={ev} onSelect={setSelectedEvent} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-[#E9EAE8] bg-[#F7F7F4] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#071B46]">
                  Live Schedule Update
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                  No Confirmed Dates Published Yet
                  {activeCategory !== 'All Events' ? ` in ${activeCategory}` : ''}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl">
                  We never publish tentative or unconfirmed dates. Register your interest below to
                  receive priority notifications the moment the next Beyond Sport session,
                  volunteering drive, or workshop opens—or follow our official Instagram announcements.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Button href="#register-interest" variant="gold" size="md" className="w-full">
                  <span>Register Interest</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={SITE.instagramUrl}
                  target="_blank"
                  variant="outline-navy"
                  size="md"
                  className="w-full"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Follow {SITE.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PAST EVENTS ARCHIVE */}
      <section className="bg-[#F7F7F4] py-16 lg:py-24 border-y border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-[#E9EAE8]">
            <SectionHeading
              eyebrow="Past Events Archive"
              title="Moments Already Made Beyond."
              description="Verified historical records from Beyond Community’s 60+ sports events and 30+ volunteering and extracurricular gatherings."
            />
          </div>

          {filteredPast.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPast.map((ev) => (
                <EventCard key={ev.id} event={ev} onSelect={setSelectedEvent} />
              ))}
            </div>
          ) : (
            <div className="mt-8 bg-white border border-[#E9EAE8] p-8 text-sm text-[#4B5563]">
              No individual archived events are published under <strong>{activeCategory}</strong>{' '}
              yet. Select <strong>All Events</strong> to view our published archive.
            </div>
          )}
        </div>
      </section>

      {/* EVENT REGISTRATION / INTEREST FORM */}
      <section id="register-interest" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Event Registration"
                title="Reserve Your Place or Join the Next Session List."
                description="Submit your details once. Whether you are registering for a confirmed session or requesting early notice for an upcoming track, your submission goes directly to our organizing team."
              />
              <div className="border-t border-[#E9EAE8] pt-6 space-y-3 text-sm text-[#4B5563]">
                <p>
                  <strong className="text-[#071B46]">Location:</strong> {SITE.location}
                </p>
                <p>
                  <strong className="text-[#071B46]">Direct Inquiries:</strong>{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="underline decoration-[#F9C52B] underline-offset-4 text-[#071B46]"
                  >
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#E9EAE8] bg-[#F7F7F4] p-6 sm:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <SubmissionFeedback
                  status={feedback.status}
                  message={feedback.message}
                  referenceId={feedback.referenceId}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="ev-fullName"
                    label="Full Name"
                    required
                    error={fieldErrors.fullName}
                  >
                    <TextInput
                      id="ev-fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      hasError={Boolean(fieldErrors.fullName)}
                      autoComplete="name"
                    />
                  </FormField>

                  <FormField id="ev-email" label="Email Address" required error={fieldErrors.email}>
                    <TextInput
                      id="ev-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      hasError={Boolean(fieldErrors.email)}
                      autoComplete="email"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField id="ev-phone" label="Phone Number" required error={fieldErrors.phone}>
                    <TextInput
                      id="ev-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+962 7X XXX XXXX"
                      hasError={Boolean(fieldErrors.phone)}
                      autoComplete="tel"
                    />
                  </FormField>

                  <FormField id="ev-age" label="Age" required error={fieldErrors.age}>
                    <TextInput
                      id="ev-age"
                      name="age"
                      type="number"
                      min={15}
                      max={65}
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="e.g. 23"
                      hasError={Boolean(fieldErrors.age)}
                    />
                  </FormField>
                </div>

                <FormField
                  id="ev-org"
                  label="University or Organization"
                  required
                  error={fieldErrors.organization}
                >
                  <TextInput
                    id="ev-org"
                    name="organization"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="University, company, or independent"
                    hasError={Boolean(fieldErrors.organization)}
                  />
                </FormField>

                <FormField
                  id="ev-selected"
                  label="Selected Event or Activity Track"
                  required
                  error={fieldErrors.selectedEvent}
                >
                  <SelectInput
                    id="ev-selected"
                    name="selectedEvent"
                    value={formData.selectedEvent}
                    onChange={(e) => setFormData({ ...formData, selectedEvent: e.target.value })}
                    hasError={Boolean(fieldErrors.selectedEvent)}
                  >
                    {eventSelectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </SelectInput>
                </FormField>

                <FormField
                  id="ev-notes"
                  label="Additional Notes (Optional)"
                  hint="Let us know if you have accessibility needs, team preferences, or questions."
                >
                  <TextArea
                    id="ev-notes"
                    name="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Optional details..."
                  />
                </FormField>

                <div>
                  <label className="flex items-start gap-3 text-sm text-[#4B5563] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 accent-[#071B46] shrink-0"
                    />
                    <span>
                      I agree that Beyond Community may use these details to coordinate my event
                      registration and share related session updates.
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {fieldErrors.consent}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="gold" size="lg" disabled={submitting}>
                  {submitting ? 'Submitting Registration...' : 'Submit Registration'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* EVENT DETAILS MODAL */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B46]/80 p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white text-[#071B46] overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#071B46] text-white hover:bg-[#102754] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <EditorialImage
                src={selectedEvent.image}
                alt={selectedEvent.imageAlt}
                className="h-full w-full"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#4B5563]">
                <span className="font-semibold text-[#071B46]">{selectedEvent.category}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{selectedEvent.registrationStatus}</span>
              </div>

              <h2
                id="event-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]"
              >
                {selectedEvent.title}
              </h2>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#4B5563]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#071B46]" aria-hidden="true" />
                  <span>
                    {selectedEvent.date}
                    {selectedEvent.time ? ` · ${selectedEvent.time}` : ''}
                  </span>
                </span>
                {selectedEvent.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#071B46]" aria-hidden="true" />
                    <span>{selectedEvent.location}</span>
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {selectedEvent.fullDescription}
              </p>

              <div className="border-t border-[#E9EAE8] pt-5">
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.1em] text-[#071B46]">
                  What Participants Experience
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                  {selectedEvent.whatToExpect.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5">
                      <span className="text-[#F9C52B] font-bold" aria-hidden="true">
                        &mdash;
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E9EAE8] flex flex-wrap items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="gold"
                  size="md"
                  onClick={() =>
                    handleJumpToRegistration(
                      selectedEvent.isHistoricalArchive
                        ? INTEREST_TRACK_OPTIONS[0]
                        : `${selectedEvent.title} (${selectedEvent.date})`,
                    )
                  }
                >
                  {selectedEvent.isHistoricalArchive
                    ? 'Notify Me for Next Edition'
                    : 'Register for This Event'}
                </Button>
                <Button
                  type="button"
                  variant="outline-navy"
                  size="md"
                  onClick={() => setSelectedEvent(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
