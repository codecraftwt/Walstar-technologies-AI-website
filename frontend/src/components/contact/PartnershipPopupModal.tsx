'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { isValidUrl } from '@/lib/form-validation';
import { usePopupSettings } from '@/components/common/PopupSettingsContext';

const PARTNERSHIP_TYPES = [
  'White Label',
  'Agency Partner',
  'Referral Partner',
  'Outsourcing Partner',
  'Technology Partner',
];

const SERVICES_INTERESTED = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'E-Commerce',
  'AI & Automation',
  'Digital Marketing',
  'Custom Software',
];

export function PartnershipPopupModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const popupSettings = usePopupSettings();
  const partnerSettings = popupSettings?.agencyPartner;
  const theme = partnerSettings?.theme ?? 'light';
  const isDark = theme === 'dark';
  const badgeLabel = partnerSettings?.badgeLabel ?? 'Agency Partnership';
  const title = partnerSettings?.title ?? 'Start Your Partnership';
  const buttonLabel = partnerSettings?.buttonLabel ?? 'Submit';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [country, setCountry] = useState('');
  const [partnershipType, setPartnershipType] = useState(PARTNERSHIP_TYPES[0]);
  const [serviceInterest, setServiceInterest] = useState(SERVICES_INTERESTED[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) return;
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setWebsiteUrl('');
    setCountry('');
    setPartnershipType(PARTNERSHIP_TYPES[0]);
    setServiceInterest(SERVICES_INTERESTED[0]);
    setMessage('');
    setErrorMsg(null);
    setFieldErrors({});
  }, [open]);

  if (!open && !submitted) return null;
  if (typeof document === 'undefined') return null;

  if (submitted) {
    return (
      <ThankYouPopupModal
        open={submitted}
        onClose={() => {
          setSubmitted(false);
          onClose();
        }}
        title="Thank You!"
        message="Your partnership request has been received. Our team will reach back to you shortly."
      />
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const errors: Record<string, string> = {};

    if (!/^[A-Za-z\s.'-]{2,80}$/.test(name.trim())) {
      errors.name = 'Please enter a valid name (letters only, min 2 characters).';
    }
    if (!/[A-Za-z]/.test(company.trim()) || company.trim().length < 2) {
      errors.company = 'Please enter a valid company name (at least 2 characters, must include letters).';
    }
    if (!/^\+?\d[\d\s-]{8,15}$/.test(phone.trim())) {
      errors.phone = 'Please enter a valid phone number (10-15 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!isValidUrl(websiteUrl)) {
      errors.websiteUrl = 'Please enter a valid website URL (e.g., https://example.com).';
    }
    if (!/^[A-Za-z\s.'-]{2,60}$/.test(country.trim())) {
      errors.country = 'Please enter a valid country name (letters only, min 2 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'agency-partnership',
          name: name.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: email.trim(),
          websiteUrl: websiteUrl.trim(),
          websiteType: partnershipType,
          serviceInterest,
          message: `Country: ${country.trim()} | Partnership: ${partnershipType} | ${message.trim()}`,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(json.error || 'Failed to submit. Please try again.');
        return;
      }
      setName('');
      setCompany('');
      setPhone('');
      setEmail('');
      setWebsiteUrl('');
      setCountry('');
      setMessage('');
      setFieldErrors({});
      setErrorMsg(null);
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        className={`relative w-full max-w-[660px] rounded-[24px] border p-6 shadow-2xl sm:p-8 ${
          isDark
            ? 'border-white/15 bg-[#041428] text-white'
            : 'border-slate-200 bg-white text-[#001930]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                isDark
                  ? 'bg-white/10 text-[#60A5FA]'
                  : 'bg-[#E8F3FF] text-[#0A76E8]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A76E8]" />
              {badgeLabel}
            </span>
            <h3 className={`mt-2 text-xl font-bold ${isDark ? 'text-white' : 'text-[#001930]'}`}>
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <h3 className="text-lg font-semibold text-[#001930]">
              Partnership Request Submitted!
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Thank you for reaching out. Our partnership team will contact you
              shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 rounded bg-[#0A5688] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#08446C]"
            >
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="space-y-3.5 pt-2">
            {errorMsg ? (
              <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {errorMsg}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                    if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.name ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your company name"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value.replace(/[^A-Za-z0-9\s.&,'-]/g, '').replace(/^\s+/, ''));
                    if (fieldErrors.company) setFieldErrors((p) => ({ ...p, company: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.company ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.company}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/[^\d+\s-]/g, '').replace(/^\s+/, '').slice(0, 20));
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.phone ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value.replace(/\s+/g, ''));
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.email ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Website URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your website URL"
                  value={websiteUrl}
                  onChange={(e) => {
                    setWebsiteUrl(e.target.value.replace(/\s+/g, ''));
                    if (fieldErrors.websiteUrl) setFieldErrors((p) => ({ ...p, websiteUrl: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.websiteUrl ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.websiteUrl}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Country <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your country"
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                    if (fieldErrors.country) setFieldErrors((p) => ({ ...p, country: '' }));
                  }}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                />
                {fieldErrors.country ? (
                  <p className="mt-1 text-xs text-red-500">{fieldErrors.country}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Partnership Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={partnershipType}
                  onChange={(e) => setPartnershipType(e.target.value)}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                >
                  {PARTNERSHIP_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#374151]">
                  Services Interested In <span className="text-red-500">*</span>
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
                >
                  {SERVICES_INTERESTED.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#374151]">
                Message
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your partnership requirements*"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#0A5688]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#F97316] py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C] disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : buttonLabel}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
