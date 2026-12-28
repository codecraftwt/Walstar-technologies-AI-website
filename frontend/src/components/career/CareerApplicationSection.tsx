'use client';

import { useState, type FormEvent } from 'react';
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
}: {
  section: ContactSectionBlock;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState('');
  const [experience, setExperience] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const pillText = cleanPill((section as any).pill) || 'APPLY';
  const imageUrl =
    getStrapiMediaUrl((section as any).image?.url) ||
    STRAPI_IMAGE_PLACEHOLDER;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!/^[A-Za-z\s.'-]{2,80}$/.test(trimmedName)) {
      setErrorMsg('Please enter a valid full name (letters only, min 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^\+?\d[\d\s-]{8,15}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid phone number (10-15 digits).');
      return;
    }
    if (!position) {
      setErrorMsg('Please select a position.');
      return;
    }
    if (!experience) {
      setErrorMsg('Please select your experience.');
      return;
    }

    setSubmitting(true);
    try {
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
          message: address.trim() || `Career application for ${position} (${experience})`,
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
                Send your resume to{' '}
                <a
                  href="mailto:sales@walstartechnologies.com"
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  sales@walstartechnologies.com
                </a>{' '}
                or apply directly through our website.
                <br />
                Even if there&apos;s no open role, we&apos;re always excited to
                connect with talented individuals.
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
                  <form onSubmit={handleSubmit} className="space-y-5">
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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm md:texl-xl font-medium text-[#111827]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]"
                      />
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
                        {POSITIONS.map((pos) => (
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
