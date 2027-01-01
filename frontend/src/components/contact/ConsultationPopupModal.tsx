'use client';

import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { WalstarButton } from '@/components/common/WalstarButton';
import { isValidUrl, sanitizeUrl } from '@/lib/form-validation';
import { usePopupCollections, usePopupSettings } from '@/components/common/PopupSettingsContext';

interface ConsultationPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  theme?: 'dark' | 'light';
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  selectLabel?: string;
  selectOptions?: readonly string[];
  defaultOption?: string;
}

const WEBSITE_TYPES = [
  'Small Website',
  'Medium Website',
  'Large / Enterprise Website',
  'E-commerce Website',
  'Custom Web Application',
] as const;

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;

export function ConsultationPopupModal({
  isOpen,
  onClose,
  source = 'navbar-free-consultation',
  theme: themeProp,
  title: titleProp,
  subtitle: subtitleProp,
  buttonLabel: buttonLabelProp,
  selectLabel = 'Website Type',
  selectOptions = WEBSITE_TYPES,
  defaultOption,
}: ConsultationPopupModalProps) {
  const popupSettings = usePopupSettings();
  const isIndustrySource = source.toLowerCase().includes('industry');
  const sectionSettings = isIndustrySource
    ? (popupSettings?.industries ?? popupSettings?.consultation)
    : popupSettings?.consultation;

  const theme = themeProp ?? sectionSettings?.theme ?? 'light';
  const title = titleProp ?? sectionSettings?.title ?? 'Book Your Free Consultation';
  const subtitle =
    subtitleProp ??
    sectionSettings?.subtitle ??
    'Share your details and website goals. Our team will get back to you within 24 hours.';
  const buttonLabel =
    buttonLabelProp ?? sectionSettings?.buttonLabel ?? 'Get Free Consultation';
  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const pathname = usePathname();
  const { industries: strapiIndustries } = usePopupCollections();
  const resolvedSelectOptions =
    isIndustrySource && strapiIndustries.length > 0
      ? strapiIndustries.map((ind) => ind.title)
      : selectOptions;

  const matchIndustryForPath = () => {
    if (defaultOption) return defaultOption;
    if (isIndustrySource && strapiIndustries.length > 0) {
      const p = (pathname || '').toLowerCase();
      const lastSeg = p.replace(/^\/+|\/+$/g, '').split('/').pop() || '';
      const exact = strapiIndustries.find(
        (ind) =>
          ind.slug.toLowerCase() === lastSeg ||
          (lastSeg && ind.slug.toLowerCase().includes(lastSeg))
      );
      if (exact) return exact.title;
      const partial = strapiIndustries.find((ind) =>
        p.includes(ind.slug.toLowerCase())
      );
      if (partial) return partial.title;
    }
    return resolvedSelectOptions[0];
  };

  const [websiteType, setWebsiteType] = useState<string>(matchIndustryForPath);

  useEffect(() => {
    if (isIndustrySource && !defaultOption) {
      setWebsiteType(matchIndustryForPath());
    }
  }, [pathname, strapiIndustries, isIndustrySource, defaultOption]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [showThankYou, setShowThankYou] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    setVisible(false);
    setStatus('idle');
    setFieldErrors({});
    setFeedback('');
    setShowThankYou(false);
    setName('');
    setEmail('');
    setPhone('');
    setWebsiteUrl('');
    setWebsiteType(matchIndustryForPath());
    const timer = setTimeout(() => setRendered(false), 300);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!rendered) return;
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [rendered]);

  function validate(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!NAME_REGEX.test(name.trim())) {
      errors.name = 'Please enter your name (at least 2 letters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number (10–15 digits).';
    }
    if (websiteUrl.trim() && !isValidUrl(websiteUrl)) {
      errors.websiteUrl = 'Please enter a valid website URL (e.g., https://example.com).';
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          websiteUrl: websiteUrl.trim() || undefined,
          websiteType,
          serviceInterest: websiteType,
          source,
        }),
      });

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        setStatus('error');
        setFeedback(body?.error || 'Could not submit request. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback('Thanks! Your free consultation request has been sent.');
      setName('');
      setEmail('');
      setPhone('');
      setWebsiteUrl('');
      setWebsiteType(WEBSITE_TYPES[0]);
    } catch {
      setStatus('error');
      setFeedback('Network error submitting request. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <ThankYouPopupModal
        open={true}
        onClose={() => {
          setStatus('idle');
          onClose();
        }}
        title="Thank You for Booking a Consultation!"
        message="Your consultation request has been received. Our team will reach back to you shortly."
      />
    );
  }

  if (!rendered || typeof document === 'undefined') {
    return (
      <ThankYouPopupModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message="Your consultation request has been received. Our team will reach out to you shortly."
      />
    );
  }

  const isLight = theme === 'light';
  const inputBase = isLight
    ? 'w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-200 focus:border-[#0A76E8] focus:bg-white'
    : 'w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-sm text-[#f3f5ff] placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-[#0A76E8] focus:bg-white/[0.08]';
  const labelClass = isLight
    ? 'mb-1.5 block text-xs font-medium text-slate-700'
    : 'mb-1.5 block text-xs font-medium text-white/80';
  const defaultBorder = isLight ? 'border-slate-200' : 'border-white/15';

  return createPortal(
    <div
      className={`fixed inset-0 z-[1200] flex items-start justify-center overflow-y-auto overscroll-contain p-3 sm:items-center sm:p-4 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-popup-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#030516]/75 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className={`relative w-full max-w-[620px] overflow-hidden rounded-3xl border p-6 sm:p-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLight
            ? 'border-slate-200/80 bg-white text-slate-900 shadow-[0_32px_80px_-16px_rgba(15,23,42,0.35)]'
            : 'border-white/15 bg-[#0a0c2b]/95 text-[#f3f5ff] shadow-[0_32px_80px_-16px_rgba(4,6,30,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl'
        } ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        }`}
      >
        {!isLight ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)]"
          />
        ) : null}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation modal"
          className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A76E8] ${
            isLight
              ? 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              : 'border-white/15 bg-white/[0.06] text-white/75 hover:bg-white/[0.14] hover:text-white'
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="mb-6 pr-8">
          <h2
            id="consultation-popup-title"
            className={`text-xl sm:text-2xl font-semibold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            {title}
          </h2>
          <p className={`mt-1.5 text-sm ${isLight ? 'text-slate-600' : 'text-white/65'}`}>
            {subtitle}
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="popup-name" className={labelClass}>
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="popup-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
              }}
              placeholder="Enter your name"
              className={`${inputBase} ${fieldErrors.name ? 'border-red-400/80' : defaultBorder}`}
            />
            {fieldErrors.name ? (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
            ) : null}
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="popup-email" className={labelClass}>
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="popup-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value.replace(/\s+/g, ''));
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                }}
                placeholder="Enter your email"
                className={`${inputBase} ${fieldErrors.email ? 'border-red-400/80' : defaultBorder}`}
              />
              {fieldErrors.email ? (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="popup-phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="popup-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/[^\d+\s-]/g, '').replace(/^\s+/, '').slice(0, 20));
                  if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                }}
                placeholder="Enter your phone number"
                className={`${inputBase} ${fieldErrors.phone ? 'border-red-400/80' : defaultBorder}`}
              />
              {fieldErrors.phone ? (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
              ) : null}
            </div>
          </div>

          {/* Website URL & Website Type */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="popup-website-url" className={labelClass}>
                Website URL
              </label>
              <input
                id="popup-website-url"
                type="url"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(sanitizeUrl(e.target.value));
                  if (fieldErrors.websiteUrl) setFieldErrors((p) => ({ ...p, websiteUrl: '' }));
                }}
                placeholder="Enter your Website URL"
                className={`${inputBase} ${fieldErrors.websiteUrl ? 'border-red-400/80' : defaultBorder}`}
              />
              {fieldErrors.websiteUrl ? (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.websiteUrl}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="popup-website-type" className={labelClass}>
                {selectLabel} <span className="text-red-500">*</span>
              </label>
              <select
                id="popup-website-type"
                value={websiteType}
                onChange={(e) => setWebsiteType(e.target.value)}
                className={`${inputBase} ${defaultBorder} ${isLight ? 'bg-slate-50' : 'bg-[#0e1238]'}`}
              >
                {resolvedSelectOptions.map((type) => (
                  <option
                    key={type}
                    value={type}
                    className={isLight ? 'bg-white text-slate-900' : 'bg-[#0a0c2b] text-white'}
                  >
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {feedback ? (
            <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300">
              {feedback}
            </p>
          ) : null}

          <div className="pt-2">
            <WalstarButton
              type="submit"
              variant="orange"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto justify-center"
            >
              {status === 'submitting' ? 'Submitting...' : buttonLabel}
            </WalstarButton>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
