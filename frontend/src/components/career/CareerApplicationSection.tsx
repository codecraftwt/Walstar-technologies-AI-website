'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
} from '@/components/common/SectionPrimitives';
import { WalstarButtonArrow } from '@/components/common/WalstarButton';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { getStrapiMediaUrl, STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';
import type { ContactSectionBlock } from '@/types/strapi';

const POSITIONS = [
  'Web Development',
  'UI/UX Design',
  'Digital Marketing',
  'Full Stack Development',
  'QA & Testing',
  'Other',
];

const EXPERIENCE_OPTIONS = [
  'Fresher (0-1 Years)',
  '1-3 Years',
  '3-5 Years',
  '5+ Years',
];

export function CareerApplicationSection({
  section,
  openPositions,
}: {
  section: ContactSectionBlock;
  openPositions?: string[];
}) {
  const positionsList =
    openPositions && openPositions.length > 0 ? openPositions : POSITIONS;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState('');
  const [experience, setExperience] = useState('');
  const [address, setAddress] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const pillText = cleanPill((section as any).pill) || 'APPLY';
  const imageUrl =
    getStrapiMediaUrl((section as any).image?.url) ||
    STRAPI_IMAGE_PLACEHOLDER;

  function validateFields() {
    const errors: Record<string, string> = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!/^[A-Za-z\s.'-]{2,80}$/.test(trimmedName)) {
      errors.name = 'Please enter a valid name (letters only, min 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!/^\+?\d[\d\s-]{8,15}$/.test(trimmedPhone)) {
      errors.phone = 'Please enter a valid mobile number (10–15 digits).';
    }
    if (!position) {
      errors.position = 'Please select a position.';
    }
    if (!experience) {
      errors.experience = 'Please select your experience.';
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const errors = validateFields();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    setSubmitting(true);
    try {
      const resumeInfo = resumeFile
        ? ` | Resume: ${resumeFile.name} (${Math.round(resumeFile.size / 1024)} KB)`
        : '';
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'career-application',
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          serviceInterest: position,
          projectBudget: experience,
          message: `${address.trim() || `Career application for ${position} (${experience})`}${resumeInfo}`,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(json.error || 'Failed to submit application. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="w-full bg-[#F3F4F6] py-6 sm:py-12">
      <div className="section-container-80">
        <div className="rounded-[24px] bg-[#DFEEFF] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="lg:col-span-5">
              <span className="section-pill">{pillText}</span>
              <h2 className="section-heading mt-3">
                {renderHeadingParts(
                  section.headingPrefix?.trim() || "Let's ",
                  section.headingSerif?.trim() || 'Connect',
                  (section as any).headingSuffix
                )}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4B5563]">
                {(section as any).description?.trim() ? (
                  (section as any).description
                ) : (
                  <>
                    Send your resume to{' '}
                    <a
                      href={`mailto:${(section as any).email?.trim() || 'career@walstartechnologies.com'}`}
                      className="font-medium text-[#2563EB] hover:underline"
                    >
                      {(section as any).email?.trim() || 'career@walstartechnologies.com'}
                    </a>{' '}
                    or apply directly through our website.
                    <br />
                    Even if there&apos;s no open role, we&apos;re always excited to
                    connect with talented individuals.
                  </>
                )}
              </p>

              <div className="mt-6 overflow-hidden rounded-[20px] bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={imageUrl}
                    alt="Let's Connect at Walstar Technologies"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>

            {/* Right column: Application Form */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-center rounded-[20px] bg-white p-6 shadow-sm sm:p-8">
                {submitted ? (
                  <div className="py-12 text-center">
                    <p className="text-lg font-semibold text-[#001930]">
                      Application Submitted!
                    </p>
                    <p className="mt-2 text-sm text-[#4B5563]">
                      Thank you for applying. Our talent team will review your
                      details and get back to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setPosition('');
                        setExperience('');
                        setAddress('');
                      }}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#EA580C]"
                    >
                      Submit another application
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmit} className="space-y-5">
                    {errorMsg ? (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                        {errorMsg}
                      </div>
                    ) : null}
                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                        }}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                      {fieldErrors.name ? (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
                      ) : null}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                        }}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                      {fieldErrors.email ? (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10–15 digit mobile number"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                        }}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                      {fieldErrors.phone ? (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                      ) : null}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Position looking for
                      </label>
                      <select
                        required
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#4B5563] outline-none transition focus:border-[#2563EB]"
                      >
                        <option value="">Select position</option>
                        {positionsList.map((pos) => (
                          <option key={pos} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Experience
                      </label>
                      <select
                        required
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#4B5563] outline-none transition focus:border-[#2563EB]"
                      >
                        <option value="">Select Experience</option>
                        {EXPERIENCE_OPTIONS.map((exp) => (
                          <option key={exp} value={exp}>
                            {exp}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Address
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#111827]">
                        Upload Resume (PDF, DOC, DOCX)
                      </label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs text-[#4B5563] file:mr-3 file:rounded-full file:border-0 file:bg-[#E8F3FF] file:px-3 file:py-1 file:text-xs file:font-medium file:text-[#0A76E8] hover:file:bg-[#D6E9FF]"
                      />
                      {resumeFile ? (
                        <div className="mt-2 flex items-center justify-between rounded-lg bg-[#F3F4F6] px-3 py-1.5 text-xs text-[#374151]">
                          <span className="truncate">{resumeFile.name}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setResumeFile(null);
                              if (fileInputRef.current) {
                                fileInputRef.current.value = '';
                              }
                            }}
                            className="ml-2 shrink-0 font-medium text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      ) : null}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#EA580C] disabled:opacity-60"
                      >
                        <span>{submitting ? 'Submitting...' : 'Submit application'}</span>
                        <WalstarButtonArrow />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThankYouPopupModal
        open={submitted}
        onClose={() => {
          setSubmitted(false);
          setName('');
          setEmail('');
          setPhone('');
          setPosition('');
          setExperience('');
          setAddress('');
        }}
        title="Thank You for Applying!"
        message="Your application has been received. Our talent team will reach back to you shortly."
      />
    </section>
  );
}
