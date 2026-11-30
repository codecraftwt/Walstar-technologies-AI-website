'use client';

import { ConsultationForm } from '@/components/contact/ConsultationForm';
import {
  cleanPill,
  renderMultilineText,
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.02l-2.2 2.19Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  );
}

export function ContactSectionView({
  section,
  siteSetting,
}: {
  section: ContactSectionBlock;
  siteSetting: SiteSetting;
}) {
  const rawPill = section.tag || 'Contact Walstar';
  const pillText = cleanPill(rawPill);
  const prefix = section.headingPrefix?.trim();
  const serif = section.headingSerif?.trim();

  const phones = splitLines(
    section.callPhones || siteSetting.officePhones
  );
  const emails = splitLines(
    section.emailAddresses ||
      [siteSetting.contactEmail, siteSetting.topbarEmail]
        .filter(Boolean)
        .join('\n')
  );

  const budgetOptions =
    section.budgetOptions?.map((item) => item.label).filter(Boolean) ?? [
      'Under $5,000',
      '$5,000 – $15,000',
      '$15,000 – $50,000',
      '$50,000+',
      'Not sure yet',
    ];

  const serviceOptions =
    section.serviceOptions?.map((item) => item.label).filter(Boolean) ??
    DEFAULT_INTEREST_OPTIONS;

  return (
    <section className="w-full py-2" id="contact-form">
      <div className="section-container-90">
        <div className="rounded-[24px] bg-[#DDEFFF] py-12 md:py-16">
          <div className="section-container-80 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.35fr] lg:gap-8">
            <div className="flex flex-col items-start gap-4">
              {pillText ? <span className="section-pill">{pillText}</span> : null}
              <h2 className="section-heading">
                {prefix ? <span>{renderMultilineText(prefix)} </span> : null}
                {serif ? <span className="section-heading-serif">{serif}</span> : null}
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
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF]"
                          aria-hidden="true"
                        >
                          <img
                            src={
                              getStrapiMediaUrl(section.callIcon?.url) ||
                              'https://strapicrm.walstartechnologies.com/uploads/call_933c700878.png'
                            }
                            alt=""
                            className="h-5 w-5 object-contain"
                          />
                        </div>
                        <h3 className="font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#41A3FF]">
                          {section.callLabel || 'Call Us :'}
                        </h3>
                      </div>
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
                    </article>
                  ) : null}

                  {emails.length > 0 ? (
                    <article className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF]"
                          aria-hidden="true"
                        >
                          <img
                            src={
                              getStrapiMediaUrl(section.emailIcon?.url) ||
                              'https://strapicrm.walstartechnologies.com/uploads/mail_737ae9e6f4.png'
                            }
                            alt=""
                            className="h-5 w-5 object-contain"
                          />
                        </div>
                        <h3 className="font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#41A3FF]">
                          {section.emailLabel || 'Email Us :'}
                        </h3>
                      </div>
                      <ul className="flex list-none flex-col gap-2 p-0 font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0] text-[#666666]">
                        {emails.map((email) => (
                          <li key={email}>
                            <a
                              href={`mailto:${email}`}
                              className="break-all transition-colors hover:text-[#2F8BFF]"
                            >
                              {email}
                            </a>
                          </li>
                        ))}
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
