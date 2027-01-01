'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { WalstarButton } from '@/components/common/WalstarButton';
import { usePopupCollections, usePopupSettings } from '@/components/common/PopupSettingsContext';

interface ProductQuotePopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
  source?: string;
  defaultProduct?: string;
  title?: string;
  buttonLabel?: string;
}

const PRODUCT_OPTIONS = [
  'PanchayatPro',
  'TeamTrackify',
  'SwiftReach',
  'Talk2Site',
  'SmartAptitude',
  'NRI Circle',
  'Multispecialty Hospital',
  'ChatWalstar',
] as const;

function resolveProductFromPath(pathname: string | null): string {
  const p = (pathname || '').toLowerCase();
  if (p.includes('panchayat')) return 'PanchayatPro';
  if (p.includes('teamtrackify') || p.includes('team-trackify')) return 'TeamTrackify';
  if (p.includes('swiftreach') || p.includes('swift-reach')) return 'SwiftReach';
  if (p.includes('talk2site') || p.includes('talk-2-site')) return 'Talk2Site';
  if (p.includes('smartaptitude') || p.includes('smart-aptitude')) return 'SmartAptitude';
  if (p.includes('nricircle') || p.includes('nri-circle')) return 'NRI Circle';
  if (p.includes('hospital')) return 'Multispecialty Hospital';
  if (p.includes('chat')) return 'ChatWalstar';
  return PRODUCT_OPTIONS[0];
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;

export function ProductQuotePopupModal({
  isOpen,
  onClose,
  theme: themeProp,
  source,
  defaultProduct,
  title: titleProp,
  buttonLabel: buttonLabelProp,
}: ProductQuotePopupModalProps) {
  const popupSettings = usePopupSettings();
  const sectionSettings = popupSettings?.products;
  const theme = themeProp ?? sectionSettings?.theme ?? 'light';
  const title = titleProp ?? sectionSettings?.title ?? 'Request a Product Demo';
  const buttonLabel = buttonLabelProp ?? sectionSettings?.buttonLabel ?? 'Request Demo';
  const pathname = usePathname();
  const resolvedSource =
    source ||
    `product-${(pathname || 'products').replace(/^\/+|\/+$/g, '').split('/').pop() || 'page'}`;

  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const { products: strapiProducts } = usePopupCollections();
  const productOptions =
    strapiProducts.length > 0
      ? strapiProducts.map((p) => p.title)
      : [...PRODUCT_OPTIONS];

  const matchProductForPath = () => {
    if (defaultProduct) return defaultProduct;
    const p = (pathname || '').toLowerCase();
    const lastSeg = p.replace(/^\/+|\/+$/g, '').split('/').pop() || '';
    const exact = strapiProducts.find(
      (item) => item.slug.toLowerCase() === lastSeg || (lastSeg && item.slug.toLowerCase().includes(lastSeg))
    );
    if (exact) return exact.title;
    const partial = strapiProducts.find((item) => p.includes(item.slug.toLowerCase()));
    if (partial) return partial.title;
    return resolveProductFromPath(pathname);
  };

  const [selectedProduct, setSelectedProduct] = useState<string>(matchProductForPath);

  useEffect(() => {
    if (!defaultProduct) {
      setSelectedProduct(matchProductForPath());
    }
  }, [pathname, strapiProducts, defaultProduct]);
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const productMenuRef = useRef<HTMLDivElement>(null);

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
    setCompany('');
    setMessage('');
    setProductMenuOpen(false);
    setSelectedProduct(matchProductForPath());
    const timer = setTimeout(() => setRendered(false), 300);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!productMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (productMenuRef.current && !productMenuRef.current.contains(e.target as Node)) {
        setProductMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [productMenuOpen]);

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
    if (company.trim() && (!/[A-Za-z]/.test(company.trim()) || company.trim().length < 2)) {
      errors.company = 'Please enter a valid company name (at least 2 characters, must include letters).';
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
          name: `${firstName.trim()} ${lastName.trim()}`.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim() || undefined,
          serviceInterest: selectedProduct,
          message: message.trim() || undefined,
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
      setCompany('');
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
        message="Your product quote request has been submitted. Our team will reach back to you shortly."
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
      aria-labelledby="product-quote-popup-title"
    >
      <div className="absolute inset-0 bg-[#030516]/75 backdrop-blur-md" aria-hidden="true" />

      <div
        className={`relative w-full max-w-[620px] overflow-hidden rounded-3xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLight
            ? 'border-slate-200/80 bg-white text-slate-900 shadow-[0_32px_80px_-16px_rgba(15,23,42,0.35)]'
            : 'border-white/15 bg-[#0a0c2b]/95 text-[#f3f5ff] shadow-[0_32px_80px_-16px_rgba(4,6,30,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl'
        } ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
        }`}
      >
        <div
          className={`relative flex items-center justify-center border-b px-6 py-3.5 ${
            isLight ? 'border-slate-100 bg-[#f0f7ff]' : 'border-white/10 bg-white/[0.03]'
          }`}
        >
          <h2
            id="product-quote-popup-title"
            className={`text-lg sm:text-xl font-semibold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product quote modal"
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

        <form noValidate onSubmit={handleSubmit} className="space-y-3 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prod-first-name" className={labelClass}>
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                id="prod-first-name"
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
                <p className="mt-1 text-xs text-red-400">{fieldErrors.firstName}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="prod-last-name" className={labelClass}>
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                id="prod-last-name"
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
                <p className="mt-1 text-xs text-red-400">{fieldErrors.lastName}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prod-email" className={labelClass}>
                Business Email <span className="text-red-500">*</span>
              </label>
              <input
                id="prod-email"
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
                <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="prod-phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="prod-phone"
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
                <p className="mt-1 text-xs text-red-400">{fieldErrors.phone}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label id="prod-select-label" className={labelClass}>
              Select Product <span className="text-red-500">*</span>
            </label>
            <div ref={productMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={productMenuOpen}
                aria-labelledby="prod-select-label"
                onClick={() => setProductMenuOpen((prev) => !prev)}
                className={`${inputBase} ${defaultBorder} flex items-center justify-between text-left ${
                  isLight ? 'bg-slate-50' : 'bg-[#0e1238]'
                }`}
              >
                <span className="truncate">{selectedProduct}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`ml-2 shrink-0 transition-transform duration-200 ease-out ${
                    productMenuOpen ? 'rotate-180' : 'rotate-0'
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
                aria-labelledby="prod-select-label"
                className={`absolute left-0 right-0 z-20 mt-1.5 max-h-52 overflow-y-auto rounded-xl border p-1 shadow-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${
                  productMenuOpen
                    ? 'scale-100 opacity-100 translate-y-0 pointer-events-auto'
                    : 'scale-95 opacity-0 -translate-y-1 pointer-events-none'
                } ${
                  isLight
                    ? 'border-slate-200 bg-white text-slate-900'
                    : 'border-white/15 bg-[#0e1238] text-white'
                }`}
              >
                {productOptions.map((prod) => {
                  const active = prod === selectedProduct;
                  return (
                    <button
                      key={prod}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedProduct(prod);
                        setProductMenuOpen(false);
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
                      <span>{prod}</span>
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
            <label htmlFor="prod-company" className={labelClass}>
              Company / Organization
            </label>
            <input
              id="prod-company"
              type="text"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value.replace(/[^A-Za-z0-9\s.&,'-]/g, '').replace(/^\s+/, ''));
                if (fieldErrors.company) setFieldErrors((p) => ({ ...p, company: '' }));
              }}
              placeholder="Enter your company name"
              className={`${inputBase} ${fieldErrors.company ? 'border-red-400/80' : defaultBorder}`}
            />
            {fieldErrors.company ? (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.company}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="prod-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="prod-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your requirements"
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
              variant="orange"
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
