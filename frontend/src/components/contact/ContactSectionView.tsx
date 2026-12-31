'use client';

import { ConsultationForm } from '@/components/contact/ConsultationForm';
import {
  cleanPill,
  renderHeadingParts,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { ContactSectionBlock, SiteSetting } from '@/types/strapi';

const DEFAULT_INTEREST_OPTIONS = [
  'ERP & CRM Development',
  'Web Development',
  'AI & Automation Solutions',
  'Cyber security',
  'Digital Marketing',
  'Maintenance & Support',
  'UX Design',
  'Mobile App Development',
  'Amazon Service',
];

function splitLines(value?: string | null): string[] {
  return (value || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function ContactSectionView({
  section,
  siteSetting,
  serviceOptionsOverride,
}: {
  section: ContactSectionBlock;
  siteSetting: SiteSetting;
  serviceOptionsOverride?: string[];
}) {
  const rawPill = section.tag || 'Contact Walstar';
  const pillText = cleanPill(rawPill);
  const prefix = resolveHeadingText(section.headingPrefix);
  const serif = resolveHeadingText(section.headingSerif);

  const phones = splitLines(
    section.callPhones || siteSetting.officePhones
  );
  const uniqueEmails = Array.from(
    new Set(
      splitLines(
        section.emailAddresses ||
          [siteSetting.contactEmail, siteSetting.topbarEmail]
            .filter(Boolean)
            .join('\n')
      )
    )
  );
  const emails = (
    uniqueEmails.length > 0
      ? [...uniqueEmails].sort((a, b) => {
          const aSales = a.toLowerCase().includes('sales') ? 0 : 1;
          const bSales = b.toLowerCase().includes('sales') ? 0 : 1;
          return aSales - bSales;
        })
      : ['sales@walstartechnologies.com', 'career@walstartechnologies.com']
  );
  const callIconUrl = getStrapiMediaUrl(section.callIcon?.url);
  const emailIconUrl = getStrapiMediaUrl(section.emailIcon?.url);

  const normalizedPhones = phones.map((raw) => raw.replace(/^(HR|Sales)\s*:\s*/i, '').trim());
  const hasStandardWalstarPhones =
    normalizedPhones.some((p) => p.includes('7775032331')) ||
    normalizedPhones.some((p) => p.includes('9665784568'));

  const budgetOptions = (
    section.budgetOptions?.map((item) => item.label).filter(Boolean) ?? [
      'Under $5,000',
      '$5,000 – $15,000',
      '$15,000 – $50,000',
      '$50,000+',
      'Not sure yet',
    ]
  ).map((label) => label.replace(/(\$[\d,]+)\s+(\$[\d,]+)/g, '$1 - $2'));

  const serviceOptions =
    (serviceOptionsOverride && serviceOptionsOverride.length > 0
      ? serviceOptionsOverride
      : section.serviceOptions?.map((item) => item.label).filter(Boolean)) ??
    DEFAULT_INTEREST_OPTIONS;

  return (
    <section className="w-full py-2" id="contact-form">
      <div className="section-container-90">
        <div className="rounded-[24px] bg-[#DDEFFF] py-6 md:py-16">
          <div className="section-container-80 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.35fr] lg:gap-8">
            <div className="flex flex-col items-start gap-4">
              {pillText ? <span className="section-pill">{pillText}</span> : null}
              <h2 className="section-heading">
                {renderHeadingParts(prefix, serif)}
              </h2>
              {section.subtitle ? (
                <p className="section-description mt-1">
                  {section.subtitle.replace(/\s*\n\s*/g, ' ').trim()}
                </p>
              ) : null}

              {section.showOfficeDetails !== false ? (
                <div className="mt-4 flex w-full max-w-[350px] flex-col gap-4">
                  {phones.length > 0 ? (
                    <article className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#41A3FF]"
                          aria-hidden="true"
                        >
                          {callIconUrl ? (
                            <img
                              src={callIconUrl}
                              alt=""
                              className="h-5 w-5 object-contain"
                            />
                          ) : (
                            <PhoneIcon />
                          )}
                        </div>
                        <h3 className="font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#41A3FF]">
                          {section.callLabel || 'Call Us :'}
                        </h3>
                      </div>
                      {hasStandardWalstarPhones ? (
                        <div className="flex flex-col gap-2 font-[Poppins,sans-serif] text-[15px] font-normal leading-snug text-[#666666]">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[#001930]">Sales:</span>
                            <a
                              href="tel:+919665784568"
                              className="transition-colors hover:text-[#2F8BFF]"
                            >
                              +91 96657 84568
                            </a>
                            <span className="text-[#cbd5e1]">|</span>
                            <a
                              href="tel:+16176101904"
                              className="transition-colors hover:text-[#2F8BFF]"
                            >
                              +1 617 610 1904
                            </a>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[#001930]">HR:</span>
                            <a
                              href="tel:+917775032331"
                              className="transition-colors hover:text-[#2F8BFF]"
                            >
                              +91 77750 32331
                            </a>
                          </div>
                        </div>
                      ) : (
                        <ul className="flex list-none flex-col gap-2 p-0 font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#666666]">
                          {phones.map((phone) => (
                            <li key={phone}>
                              <a
                                href={`tel:${phone.replace(/\s+/g, '')}`}
                                className="transition-colors hover:text-[#2F8BFF]"
                              >
                                {phone}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ) : null}

                  {emails.length > 0 ? (
                    <article className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#41A3FF]"
                          aria-hidden="true"
                        >
                          {emailIconUrl ? (
                            <img
                              src={emailIconUrl}
                              alt=""
                              className="h-5 w-5 object-contain"
                            />
                          ) : (
                            <EmailIcon />
                          )}
                        </div>
                        <h3 className="font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#41A3FF]">
                          {section.emailLabel || 'Email Us :'}
                        </h3>
                      </div>
                      <ul className="flex list-none flex-col gap-2 p-0 font-[Poppins,sans-serif] text-[15px] font-normal leading-snug tracking-[0] text-[#666666]">
                        {emails.map((email) => {
                          const lower = email.toLowerCase();
                          const label = lower.includes('career') || lower.includes('hr')
                            ? 'HR:'
                            : lower.includes('sales')
                              ? 'Sales:'
                              : null;
                          return (
                            <li key={email} className="flex flex-wrap items-center gap-1.5">
                              {label ? (
                                <span className="font-semibold text-[#001930]">{label}</span>
                              ) : null}
                              <a
                                href={`mailto:${email}`}
                                className="break-all transition-colors hover:text-[#2F8BFF]"
                              >
                                {email}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  ) : null}
                </div>
              ) : null}
            </div>

            <ConsultationForm
              title={section.formTitle || "Let's Get Started"}
              subtitle={
                section.formSubtitle ||
                'Receive a free consultation for your project to discuss ideas, solutions, and next steps.'
              }
              buttonLabel={section.formButtonLabel || 'Send Message ↗'}
              variant="contact"
              source={section.formSource || 'contact-page'}
              anchorId="contact-page-consultation"
              budgetOptions={budgetOptions}
              serviceOptions={serviceOptions}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
