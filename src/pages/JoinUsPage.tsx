import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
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
import { PORTFOLIO_FACTS } from '../data/site';
import { submitJoinApplication } from '../utils/api';
import { usePageMeta } from '../utils/seo';

const JOIN_BENEFITS = [
  'Meet like-minded young people face-to-face across Amman and Jordan',
  'Participate in real-world sports, outdoor hikes, and community sessions',
  'Develop practical professional, digital, and personal skills',
  'Discover new career, entrepreneurship, and mentorship opportunities',
  'Build meaningful friendships that last beyond a single event',
  'Contribute directly to youth-led civic and volunteering impact',
  'Become part of a growing network of 1,000+ engaged young Jordanians',
];

const JORDAN_CITIES = [
  'Amman',
  'Irbid',
  'Zarqa',
  'Aqaba',
  'Salt (Balqa)',
  'Madaba',
  'Jerash',
  'Ajloun',
  'Karak',
  'Mafraq',
  'Ma’an',
  'Tafilah',
  'Other',
];

const STATUS_OPTIONS = ['University Student', 'Recent Graduate', 'Employed', 'Other'] as const;
const INTEREST_OPTIONS = ['Sport', 'Volunteering', 'Beyond the Box', 'All Programs'] as const;

export function JoinUsPage() {
  usePageMeta({
    title: 'Join Us | Beyond Community',
    description:
      'Become a member of Beyond Community in Jordan. Join sports sessions, volunteering initiatives, and Beyond the Box skill-building workshops.',
    path: '/join',
  });

  const [searchParams] = useSearchParams();
  const initialInterest = searchParams.get('interest');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    city: 'Amman',
    institution: '',
    currentStatus: 'Recent Graduate',
    interests:
      initialInterest && (INTEREST_OPTIONS as readonly string[]).includes(initialInterest)
        ? [initialInterest]
        : (['All Programs'] as string[]),
    motivation: '',
    consent: false,
  });

  useEffect(() => {
    if (initialInterest && (INTEREST_OPTIONS as readonly string[]).includes(initialInterest)) {
      setFormData((prev) => ({ ...prev, interests: [initialInterest] }));
    }
  }, [initialInterest]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
    referenceId?: string;
  }>({ status: 'idle', message: '' });

  const toggleInterest = (option: string) => {
    setFormData((prev) => {
      if (option === 'All Programs') {
        return {
          ...prev,
          interests: prev.interests.includes('All Programs') ? [] : ['All Programs'],
        };
      }
      const withoutAll = prev.interests.filter((i) => i !== 'All Programs');
      const next = withoutAll.includes(option)
        ? withoutAll.filter((i) => i !== option)
        : [...withoutAll, option];
      return { ...prev, interests: next };
    });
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
      errors.age = 'Please enter a valid age (15–65).';
    }
    if (!formData.city) errors.city = 'Please select your city or governorate.';
    if (!formData.institution.trim()) {
      errors.institution = 'Please enter your university or institution.';
    }
    if (!formData.currentStatus) errors.currentStatus = 'Please select your current status.';
    if (formData.interests.length === 0) {
      errors.interests = 'Please choose at least one area of interest.';
    }
    if (!formData.consent) {
      errors.consent = 'Please confirm privacy consent to submit your registration.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({ status: 'error', message: 'Please review the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitJoinApplication(formData);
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
        city: 'Amman',
        institution: '',
        currentStatus: 'Recent Graduate',
        interests: ['All Programs'],
        motivation: '',
        consent: false,
      });
    } catch (err) {
      const errorObj = err as Error & { fieldErrors?: Record<string, string> };
      if (errorObj.fieldErrors) setFieldErrors(errorObj.fieldErrors);
      setFeedback({
        status: 'error',
        message: errorObj.message || 'Could not submit your application. Please try again.',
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
            eyebrow="Become a Member"
            title="Your Place Is Beyond."
            description="Whether you want to play, volunteer, learn, or lead, there’s a place for you in the Beyond community."
          />
        </div>
      </section>

      {/* WHY JOIN + REGISTRATION FORM */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Why Join? */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
              <div>
                <SectionHeading
                  eyebrow="Why Join Beyond?"
                  title="Step Into Something Real."
                  description={`Designed primarily for Jordanian youth aged ${PORTFOLIO_FACTS.coreAgeRange}, welcoming university students, recent graduates, and early-career builders.`}
                />
              </div>

              <ul className="divide-y divide-[#E9EAE8] border-y border-[#E9EAE8]">
                {JOIN_BENEFITS.map((benefit, idx) => (
                  <li key={benefit} className="py-4 flex items-baseline gap-4">
                    <span className="font-display text-sm font-bold text-[#F9C52B] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-[#071B46] font-medium leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Membership Registration Form */}
            <div className="lg:col-span-7 border border-[#E9EAE8] bg-[#F7F7F4] p-6 sm:p-10">
              <div className="pb-6 mb-6 border-b border-[#E9EAE8]">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B46]">
                  Membership Registration
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Takes less than two minutes. Required fields are marked with *.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <SubmissionFeedback
                  status={feedback.status}
                  message={feedback.message}
                  referenceId={feedback.referenceId}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="join-fullName"
                    label="Full Name"
                    required
                    error={fieldErrors.fullName}
                  >
                    <TextInput
                      id="join-fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      hasError={Boolean(fieldErrors.fullName)}
                      autoComplete="name"
                    />
                  </FormField>

                  <FormField
                    id="join-email"
                    label="Email Address"
                    required
                    error={fieldErrors.email}
                  >
                    <TextInput
                      id="join-email"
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
                  <FormField
                    id="join-phone"
                    label="Phone Number"
                    required
                    error={fieldErrors.phone}
                  >
                    <TextInput
                      id="join-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+962 7X XXX XXXX"
                      hasError={Boolean(fieldErrors.phone)}
                      autoComplete="tel"
                    />
                  </FormField>

                  <FormField id="join-age" label="Age" required error={fieldErrors.age}>
                    <TextInput
                      id="join-age"
                      type="number"
                      min={15}
                      max={65}
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="e.g. 22"
                      hasError={Boolean(fieldErrors.age)}
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    id="join-city"
                    label="City / Governorate"
                    required
                    error={fieldErrors.city}
                  >
                    <SelectInput
                      id="join-city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      hasError={Boolean(fieldErrors.city)}
                    >
                      {JORDAN_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>

                  <FormField
                    id="join-status"
                    label="Current Status"
                    required
                    error={fieldErrors.currentStatus}
                  >
                    <SelectInput
                      id="join-status"
                      value={formData.currentStatus}
                      onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value })}
                      hasError={Boolean(fieldErrors.currentStatus)}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </SelectInput>
                  </FormField>
                </div>

                <FormField
                  id="join-institution"
                  label="University or Institution"
                  required
                  error={fieldErrors.institution}
                >
                  <TextInput
                    id="join-institution"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="University name, workplace, or independent"
                    hasError={Boolean(fieldErrors.institution)}
                  />
                </FormField>

                {/* Areas of Interest */}
                <fieldset className="space-y-2.5">
                  <legend className="text-sm font-semibold text-[#071B46]">
                    Areas of Interest <span className="text-[#B45309]">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {INTEREST_OPTIONS.map((option) => {
                      const checked = formData.interests.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 border px-4 py-3 text-sm font-medium rounded-sm cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#071B46] bg-[#071B46] text-white'
                              : 'border-[#071B46]/20 bg-white text-[#071B46] hover:border-[#071B46]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleInterest(option)}
                            className="h-4 w-4 accent-[#F9C52B]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {fieldErrors.interests && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {fieldErrors.interests}
                    </p>
                  )}
                </fieldset>

                <FormField
                  id="join-motivation"
                  label="Why would you like to join Beyond? (Optional)"
                  hint="Tell us what you are hoping to experience, build, or contribute."
                >
                  <TextArea
                    id="join-motivation"
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                    placeholder="Share a quick note..."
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
                      I consent to Beyond Community storing my registration details to contact me
                      regarding community membership, programs, and upcoming opportunities.
                    </span>
                  </label>
                  {fieldErrors.consent && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {fieldErrors.consent}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? 'Submitting Application...' : 'Complete Membership Registration'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
