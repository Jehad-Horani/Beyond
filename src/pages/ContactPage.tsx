import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Globe, Instagram, Mail, MapPin } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import {
  FormField,
  SubmissionFeedback,
  TextArea,
  TextInput,
} from '../components/ui/FormControls';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SITE } from '../data/site';
import { submitContactMessage } from '../utils/api';
import { usePageMeta } from '../utils/seo';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us | Beyond Community',
    description:
      'Get in touch with Beyond Community in Amman, Jordan for membership questions, collaborations, volunteering, or speaking inquiries.',
    path: '/contact',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
    referenceId?: string;
  }>({ status: 'idle', message: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFeedback({ status: 'idle', message: '' });

    const errors: Record<string, string> = {};
    if (formData.name.trim().length < 2) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.subject.trim().length < 3) errors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      errors.message = 'Please write a message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({ status: 'error', message: 'Please review the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactMessage(formData);
      setFeedback({
        status: 'success',
        message: res.message,
        referenceId: res.referenceId,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      const errorObj = err as Error & { fieldErrors?: Record<string, string> };
      if (errorObj.fieldErrors) setFieldErrors(errorObj.fieldErrors);
      setFeedback({
        status: 'error',
        message: errorObj.message || 'Unable to send your message right now. Please try again.',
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
            eyebrow="Contact Beyond"
            title="Let’s Start Something Meaningful."
            description="Have a question, an idea for a community collaboration, or want to get involved in Amman? Write to us directly."
          />
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Verified Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                  Official Channels
                </h2>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Reach the Beyond Community organizing team through our verified channels below.
                </p>
              </div>

              <dl className="divide-y divide-[#E9EAE8] border-y border-[#E9EAE8]">
                <div className="py-5 flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#071B46] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      Location
                    </dt>
                    <dd className="mt-1 font-display text-lg font-bold text-[#071B46]">
                      {SITE.location}
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Instagram
                    className="mt-0.5 h-5 w-5 text-[#071B46] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      Instagram
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={SITE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-[#071B46] hover:text-[#102754] underline decoration-[#F9C52B] underline-offset-4"
                      >
                        <span>{SITE.instagramHandle}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 text-[#071B46] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      Official Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-display text-lg font-bold text-[#071B46] hover:text-[#102754] break-all underline decoration-[#F9C52B] underline-offset-4"
                      >
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Globe className="mt-0.5 h-5 w-5 text-[#071B46] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                      Website
                    </dt>
                    <dd className="mt-1 font-display text-lg font-bold text-[#071B46]">
                      {SITE.websiteDisplay}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Honest Geographic Presence Note (no invented street address) */}
              <div className="bg-[#071B46] text-white p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F9C52B]">
                  Where We Gather
                </p>
                <p className="font-display text-xl font-bold text-white">
                  Active Across Amman &amp; Jordan
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  Beyond Community hosts activities across partner sports courts, outdoor hiking
                  trails, creative studio spaces, universities, and neighborhood sites throughout
                  Amman and Jordan. Exact venue details are always shared directly with registered
                  participants prior to each event.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 border border-[#E9EAE8] bg-[#F7F7F4] p-6 sm:p-10">
              <div className="pb-6 mb-6 border-b border-[#E9EAE8]">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                  Send a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  We read every message and respond as soon as our team can.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <SubmissionFeedback
                  status={feedback.status}
                  message={feedback.message}
                  referenceId={feedback.referenceId}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField id="contact-name" label="Name" required error={fieldErrors.name}>
                    <TextInput
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      hasError={Boolean(fieldErrors.name)}
                      autoComplete="name"
                    />
                  </FormField>

                  <FormField id="contact-email" label="Email" required error={fieldErrors.email}>
                    <TextInput
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      hasError={Boolean(fieldErrors.email)}
                      autoComplete="email"
                    />
                  </FormField>
                </div>

                <FormField id="contact-subject" label="Subject" required error={fieldErrors.subject}>
                  <TextInput
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="What is your message about?"
                    hasError={Boolean(fieldErrors.subject)}
                  />
                </FormField>

                <FormField id="contact-message" label="Message" required error={fieldErrors.message}>
                  <TextArea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    hasError={Boolean(fieldErrors.message)}
                  />
                </FormField>

                <Button type="submit" variant="gold" size="lg" disabled={submitting}>
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
