'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { WalstarButton } from '@/components/common/WalstarButton';
import { usePopupCollections, usePopupSettings } from '@/components/common/PopupSettingsContext';

interface ServiceQuotePopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
  source?: string;
  defaultService?: string;
  title?: string;
  buttonLabel?: string;
}

const SERVICE_OPTIONS = [
  'AI & Automation Solutions',
  'ERP & CRM Development',
  'Custom Software Development',
  'Web & E-commerce Development',
  'Mobile App Development',
  'UI/UX Design',
  'Digital Marketing & SEO',
  'Cloud & DevOps',
  'Dedicated Development Team',
] as const;

function resolveServiceFromPath(pathname: string | null): string {
  const p = (pathname || '').toLowerCase();
  if (p.includes('mobile')) return 'Mobile App Development';
  if (p.includes('custom-software')) return 'Custom Software Development';
  if (p.includes('erp') || p.includes('crm')) return 'ERP & CRM Development';
  if (p.includes('ai')) return 'AI & Automation Solutions';
  if (p.includes('web') || p.includes('ecommerce') || p.includes('saas')) return 'Web & E-commerce Development';
  if (p.includes('ui-ux') || p.includes('design')) return 'UI/UX Design';
  if (p.includes('marketing') || p.includes('seo')) return 'Digital Marketing & SEO';
  if (p.includes('cloud') || p.includes('devops')) return 'Cloud & DevOps';
  if (p.includes('dedicated') || p.includes('team')) return 'Dedicated Development Team';
  return SERVICE_OPTIONS[0];
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;

export function ServiceQuotePopupModal({
  isOpen,
  onClose,
  theme: themeProp,
  source,
  defaultService,
  title: titleProp,
  buttonLabel: buttonLabelProp,
}: ServiceQuotePopupModalProps) {
  const popupSettings = usePopupSettings();
  const sectionSettings = popupSettings?.services;
  const theme = themeProp ?? sectionSettings?.theme ?? 'light';
  const title = titleProp ?? sectionSettings?.title ?? 'Request a Quote';
  const buttonLabel = buttonLabelProp ?? sectionSettings?.buttonLabel ?? 'Submit';
  const pathname = usePathname();
  const resolvedSource =
    source ||
    `service-${(pathname || 'services').replace(/^\/+|\/+$/g, '').split('/').pop() || 'page'}`;

  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const { services: strapiServices } = usePopupCollections();
  const serviceOptions =
    strapiServices.length > 0
      ? strapiServices.map((s) => s.title)
      : [...SERVICE_OPTIONS];

  const matchServiceForPath = () => {
    if (defaultService) return defaultService;
    const p = (pathname || '').toLowerCase();
    const lastSeg = p.replace(/^\/+|\/+$/g, '').split('/').pop() || '';
    const exact = strapiServices.find(
      (s) => s.slug.toLowerCase() === lastSeg || (lastSeg && s.slug.toLowerCase().includes(lastSeg))
    );
    if (exact) return exact.title;
    const partial = strapiServices.find((s) => p.includes(s.slug.toLowerCase()));
    if (partial) return partial.title;
    return resolveServiceFromPath(pathname);
  };

  const [selectedService, setSelectedService] = useState<string>(matchServiceForPath);

  useEffect(() => {
    if (!defaultService) {
      setSelectedService(matchServiceForPath());
    }
  }, [pathname, strapiServices, defaultService]);
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const serviceMenuRef = useRef<HTMLDivElement>(null);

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
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setMessage('');
    setServiceMenuOpen(false);
    setSelectedService(matchServiceForPath());
    const timer = setTimeout(() => setRendered(false), 300);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!serviceMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (serviceMenuRef.current && !serviceMenuRef.current.contains(e.target as Node)) {
        setServiceMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [serviceMenuOpen]);

  useEffect(() => {
    if (!rendered) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [rendered]);

  function validate(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!NAME_REGEX.test(firstName.trim())) {
      errors.firstName = 'Please enter your first name.';
    }
    if (!NAME_REGEX.test(lastName.trim())) {
      errors.lastName = 'Please enter your last name.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid business email.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number (10–15 digits).';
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

    const combinedMessage = [
      address.trim() ? `Address: ${address.trim()}` : undefined,
      message.trim() || undefined,
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${firstName.trim()} ${lastName.trim()}`.trim(),
          email: email.trim(),
          phone: phone.trim(),
          serviceInterest: selectedService,
          message: combinedMessage || undefined,
          source: resolvedSource,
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

      setStatus('idle');
      setFeedback('');
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setMessage('');
      onClose();
      setShowThankYou(true);
    } catch {
      setStatus('error');
      setFeedback('Network error submitting request. Please try again.');
    }
  }

  if (!rendered || typeof document === 'undefined') {
    return (
      <ThankYouPopupModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message="Your quote request has been submitted. Our team will reach back to you shortly."
      />
    );
  }

  const isLight = theme === 'light';
  const inputBase = isLight
    ? 'w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-200 focus:border-[#0A76E8] focus:bg-white'
    : 'w-full rounded-xl border bg-white/[0.05] px-3.5 py-2.5 text-sm text-[#f3f5ff] placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-[#0A76E8] focus:bg-white/[0.08]';
  const labelClass = isLight
    ? 'mb-1 block text-xs font-medium text-slate-700'
    : 'mb-1 block text-xs font-medium text-white/80';
  const defaultBorder = isLight ? 'border-slate-200' : 'border-white/15';

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto overscroll-contain p-3 sm:items-center sm:p-4 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-quote-popup-title"
    >
      {/* Backdrop (no click-to-close) */}
      <div
        className="absolute inset-0 bg-[#030516]/75 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className={`relative w-full max-w-[620px] overflow-hidden rounded-3xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLight
            ? 'border-slate-200/80 bg-white text-slate-900 shadow-[0_32px_80px_-16px_rgba(15,23,42,0.35)]'
            : 'border-white/15 bg-[#0a0c2b]/95 text-[#f3f5ff] shadow-[0_32px_80px_-16px_rgba(4,6,30,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl'
        } ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div
          className={`relative flex items-center justify-center border-b px-6 py-3.5 ${
            isLight ? 'border-slate-100 bg-[#f0f7ff]' : 'border-white/10 bg-white/[0.03]'
          }`}
        >
          <h2
            id="service-quote-popup-title"
            className={`text-lg sm:text-xl font-semibold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className={`absolute right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A76E8] ${
              isLight
                ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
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
        </div>

        {/* Form Body */}
        <form noValidate onSubmit={handleSubmit} className="space-y-3 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-first-name" className={labelClass}>
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                id="quote-first-name"
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                  if (fieldErrors.firstName) setFieldErrors((p) => ({ ...p, firstName: '' }));
                }}
                placeholder="Enter your first name"
                className={`${inputBase} ${fieldErrors.firstName ? 'border-red-400/80' : defaultBorder}`}
              />
              {fieldErrors.firstName ? (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.firstName}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="quote-last-name" className={labelClass}>
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                id="quote-last-name"
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                  if (fieldErrors.lastName) setFieldErrors((p) => ({ ...p, lastName: '' }));
                }}
                placeholder="Enter your last name"
                className={`${inputBase} ${fieldErrors.lastName ? 'border-red-400/80' : defaultBorder}`}
              />
              {fieldErrors.lastName ? (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.lastName}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-email" className={labelClass}>
                Business Email <span className="text-red-500">*</span>
              </label>
              <input
                id="quote-email"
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
              <label htmlFor="quote-phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="quote-phone"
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

          <div>
            <label id="quote-service-label" className={labelClass}>
              Select Service <span className="text-red-500">*</span>
            </label>
            <div ref={serviceMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={serviceMenuOpen}
                aria-labelledby="quote-service-label"
                onClick={() => setServiceMenuOpen((prev) => !prev)}
                className={`${inputBase} ${defaultBorder} flex items-center justify-between text-left ${
                  isLight ? 'bg-slate-50' : 'bg-[#0e1238]'
                }`}
              >
                <span className="truncate">{selectedService}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`ml-2 shrink-0 transition-transform duration-200 ease-out ${
                    serviceMenuOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                role="listbox"
                aria-labelledby="quote-service-label"
                className={`absolute left-0 right-0 z-20 mt-1.5 max-h-52 overflow-y-auto rounded-xl border p-1 shadow-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${
                  serviceMenuOpen
                    ? 'scale-100 opacity-100 translate-y-0 pointer-events-auto'
                    : 'scale-95 opacity-0 -translate-y-1 pointer-events-none'
                } ${
                  isLight
                    ? 'border-slate-200 bg-white text-slate-900'
                    : 'border-white/15 bg-[#0e1238] text-white'
                }`}
              >
                {serviceOptions.map((svc) => {
                  const active = svc === selectedService;
                  return (
                    <button
                      key={svc}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedService(svc);
                        setServiceMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        active
                          ? isLight
                            ? 'bg-[#0A76E8]/10 font-medium text-[#0A76E8]'
                            : 'bg-[#0A76E8]/25 font-medium text-white'
                          : isLight
                          ? 'hover:bg-slate-100 text-slate-700'
                          : 'hover:bg-white/10 text-white/80'
                      }`}
                    >
                      <span>{svc}</span>
                      {active ? (
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="quote-address" className={labelClass}>
              Address
            </label>
            <textarea
              id="quote-address"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your address"
              className={`${inputBase} ${defaultBorder} resize-y`}
            />
          </div>

          <div>
            <label htmlFor="quote-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="quote-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message"
              className={`${inputBase} ${defaultBorder} resize-y`}
            />
          </div>

          {feedback ? (
            <p
              className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                status === 'success'
                  ? isLight
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                  : isLight
                  ? 'border border-red-200 bg-red-50 text-red-700'
                  : 'border border-red-400/30 bg-red-500/10 text-red-300'
              }`}
            >
              {feedback}
            </p>
          ) : null}

          <div className="pt-1">
            <WalstarButton
              type="submit"
              variant="blue"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto justify-center !min-h-[40px] !py-2 !px-6 !text-sm"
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
