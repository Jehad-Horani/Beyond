import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import {
  FormField,
  SelectInput,
  SubmissionFeedback,
  TextArea,
  TextInput,
} from '../components/ui/FormControls';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  PARTNERSHIP_OPPORTUNITIES,
  PARTNERSHIP_TYPES,
  PARTNERSHIP_VALUES,
  REVENUE_MODEL,
  VERIFIED_PARTNERS,
} from '../data/partners';
import { PORTFOLIO_FACTS, SITE } from '../data/site';
import { submitPartnershipInquiry } from '../utils/api';
import { usePageMeta } from '../utils/seo';

export function PartnersPage() {
  usePageMeta({
    title: 'Partners & Sponsors | Beyond Community',
    description:
      'Partner with Beyond Community in Jordan to reach 1,000+ engaged youth, deliver authentic CSR impact, co-brand events, and connect with graduate talent.',
    path: '/partners',
  });

  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    businessEmail: '',
    phone: '',
    partnershipType: PARTNERSHIP_TYPES[0] as string,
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
    if (formData.organizationName.trim().length < 2) {
      errors.organizationName = 'Please enter your organization name.';
    }
    if (formData.contactPerson.trim().length < 2) {
      errors.contactPerson = 'Please enter a contact person name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.businessEmail.trim())) {
      errors.businessEmail = 'Please enter a valid business email.';
    }
    if (!/^[+\d\s\-()]{7,20}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.partnershipType) {
      errors.partnershipType = 'Please select a partnership type.';
    }
    if (formData.message.trim().length < 15) {
      errors.message = 'Please share a brief overview of your collaboration idea (15+ characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({ status: 'error', message: 'Please review the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitPartnershipInquiry(formData);
      setFeedback({
        status: 'success',
        message: res.message,
        referenceId: res.referenceId,
      });
      setFormData({
        organizationName: '',
        contactPerson: '',
        businessEmail: '',
        phone: '',
        partnershipType: PARTNERSHIP_TYPES[0],
        message: '',
      });
    } catch (err) {
      const errorObj = err as Error & { fieldErrors?: Record<string, string> };
      if (errorObj.fieldErrors) setFieldErrors(errorObj.fieldErrors);
      setFeedback({
        status: 'error',
        message: errorObj.message || 'Unable to submit your inquiry right now. Please try again.',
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <SectionHeading
                as="h1"
                tone="dark"
                eyebrow="Partners & Sponsors"
                title="Together, We Create Greater Impact."
                description="Partner with Beyond Community to engage young people, create meaningful experiences, and support positive social change."
              />
              <div className="pt-2">
                <Button href="#partnership-form" variant="gold" size="lg">
                  <span>Start a Partnership</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8 space-y-4">
              <div>
                <p className="font-display text-4xl font-bold text-[#F9C52B] tabular-nums">40+</p>
                <p className="text-sm text-white/80">
                  Company &amp; community partnerships established
                </p>
              </div>
              <div className="pt-4 border-t border-white/15">
                <p className="font-display text-4xl font-bold text-white tabular-nums">
                  {PORTFOLIO_FACTS.graduatesShare}
                </p>
                <p className="text-sm text-white/80">
                  of participants are university graduates (ages 18–27)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARTNER WITH BEYOND */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Partner Value"
                title="Why Partner With Beyond?"
                description="Collaborations with Beyond connect your organization with motivated Jordanian youth through tangible, high-trust real-world experiences."
              />
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E9EAE8] border-y border-[#E9EAE8]">
              {PARTNERSHIP_VALUES.map((item) => (
                <div key={item.number} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <span className="sm:col-span-2 font-display text-lg font-bold text-[#F9C52B] tabular-nums">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071B46]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP OPPORTUNITIES */}
      <section className="bg-[#F7F7F4] py-20 lg:py-28 border-y border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Collaboration Tracks"
            title="Ways Organizations Collaborate With Us."
            description="Structured for private-sector firms, universities, NGOs, and civic institutions."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERSHIP_OPPORTUNITIES.map((opp) => (
              <article
                key={opp.id}
                className="bg-white border border-[#E9EAE8] p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#071B46]">{opp.title}</h3>
                  <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">{opp.summary}</p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#E9EAE8] text-xs font-medium text-[#071B46]">
                  {opp.examples}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL ENTERPRISE SUSTAINABILITY MODEL */}
      <section className="bg-[#071B46] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionHeading
                tone="dark"
                eyebrow="Social Enterprise Model"
                title="Built for Self-Financing Impact."
                description="Beyond Community operates a diversified revenue model (2025 Portfolio) to sustain long-term youth impact toward our 2028 target of engaging 100,000+ youth across Jordan."
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {REVENUE_MODEL.map((stream) => (
                <div key={stream.label} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg font-bold text-white">
                      {stream.label}
                    </span>
                    <span className="font-display text-xl font-bold text-[#F9C52B] tabular-nums">
                      {stream.percentage}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#F9C52B]"
                      style={{ width: `${stream.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-white/70">{stream.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED PARTNER LOGOS DIRECTORY */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E9EAE8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Partners"
            title="Official Partner Directory"
            description="Only verified partner logos with approved brand-usage permission are displayed."
          />

          {VERIFIED_PARTNERS.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {VERIFIED_PARTNERS.map((p) => (
                <div
                  key={p.id}
                  className="border border-[#E9EAE8] bg-[#F7F7F4] p-6 flex items-center justify-center"
                >
                  <img src={p.logoPath} alt={p.name} className="max-h-12 object-contain" />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-[#E9EAE8] bg-[#F7F7F4] p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-display text-xl font-bold text-[#071B46]">
                  40+ Active Company &amp; Community Partnerships Across Jordan
                </p>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Verified partner marks are being prepared for public web display. To protect
                  brand accuracy, we do not place unverified or placeholder sponsor logos in this
                  showcase.
                </p>
              </div>
              <Button href="#partnership-form" variant="navy" size="md">
                Become a Partner
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* PARTNERSHIP INQUIRY FORM */}
      <section id="partnership-form" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="Start a Conversation"
                title="Partnership Inquiry"
                description="Tell us about your organization and objectives. Our partnerships team will follow up with tailored collaboration options."
              />
              <p className="text-sm text-[#4B5563] pt-4 border-t border-[#E9EAE8]">
                Prefer email directly? Write to{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold text-[#071B46] underline decoration-[#F9C52B] underline-offset-4"
                >
                  {SITE.email}
                </a>
                .
              </p>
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
                    id="partner-org"
                    label="Organization Name"
                    required
                    error={fieldErrors.organizationName}
                  >
                    <TextInput
                      id="partner-org"
                      value={formData.organizationName}
                      onChange={(e) =>
                        setFormData({ ...formData, organizationName: e.target.value })
                      }
                      placeholder="Company, university, or NGO"
                      hasError={Boolean(fieldErrors.organizationName)}
                    />
                  </FormField>

                  <FormField
                    id="partner-person"
                    label="Contact Person"
                    required
                    error={fieldErrors.contactPerson}
                  >
                    <TextInput
                      id="partner-person"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      placeholder="Full name"
                      hasError={Boolean(fieldErrors.contactPerson)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="partner-email"
                    label="Business Email"
                    required
                    error={fieldErrors.businessEmail}
                  >
                    <TextInput
                      id="partner-email"
                      type="email"
                      value={formData.businessEmail}
                      onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                      placeholder="name@organization.com"
                      hasError={Boolean(fieldErrors.businessEmail)}
                    />
                  </FormField>

                  <FormField id="partner-phone" label="Phone" required error={fieldErrors.phone}>
                    <TextInput
                      id="partner-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+962 7X XXX XXXX"
                      hasError={Boolean(fieldErrors.phone)}
                    />
                  </FormField>
                </div>

                <FormField
                  id="partner-type"
                  label="Partnership Type"
                  required
                  error={fieldErrors.partnershipType}
                >
                  <SelectInput
                    id="partner-type"
                    value={formData.partnershipType}
                    onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                    hasError={Boolean(fieldErrors.partnershipType)}
                  >
                    {PARTNERSHIP_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </SelectInput>
                </FormField>

                <FormField
                  id="partner-message"
                  label="Message"
                  required
                  error={fieldErrors.message}
                  hint="Share your timeline, goals, or the program pillar you are most excited about."
                >
                  <TextArea
                    id="partner-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us how you'd like to collaborate..."
                    hasError={Boolean(fieldErrors.message)}
                  />
                </FormField>

                <Button type="submit" variant="gold" size="lg" disabled={submitting}>
                  {submitting ? 'Sending Inquiry...' : 'Start a Partnership'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
