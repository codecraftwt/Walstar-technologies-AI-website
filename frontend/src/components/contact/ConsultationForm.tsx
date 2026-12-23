'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ContactSelect } from '@/components/contact/ContactSelect';
import { WalstarButton } from '@/components/common/WalstarButton';

interface ConsultationFormProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  variant?: 'footer' | 'card' | 'contact';
  source?: string;
  anchorId?: string;
  budgetOptions?: string[];
  serviceOptions?: string[];
}

const INTEREST_STORAGE_KEY = 'walstar-contact-interests';
const INTEREST_EVENT = 'walstar-contact-interests';

function readStoredInterests(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(INTEREST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;

const COUNTRY_PHONE_CODES = [
  { code: '+91', label: '🇮🇳 +91', min: 10, max: 10 },
  { code: '+1', label: '🇺🇸 +1', min: 10, max: 10 },
  { code: '+44', label: '🇬🇧 +44', min: 10, max: 11 },
  { code: '+61', label: '🇦🇺 +61', min: 9, max: 9 },
  { code: '+971', label: '🇦🇪 +971', min: 9, max: 9 },
  { code: '+49', label: '🇩🇪 +49', min: 10, max: 11 },
  { code: '+33', label: '🇫🇷 +33', min: 9, max: 9 },
  { code: '+65', label: '🇸🇬 +65', min: 8, max: 8 },
  { code: '+81', label: '🇯🇵 +81', min: 10, max: 10 },
  { code: '+', label: '🌐 Other', min: 7, max: 20 },
] as const;

function getPhoneRule(countryCode: string) {
  return COUNTRY_PHONE_CODES.find((c) => c.code === countryCode) ?? COUNTRY_PHONE_CODES[COUNTRY_PHONE_CODES.length - 1];
}

function isValidPhone(value: string, countryCode = '+91'): boolean {
  const digits = value.trim();
  const rule = getPhoneRule(countryCode);
  return new RegExp(`^\\d{${rule.min},${rule.max}}$`).test(digits);
}

function validateField(
  field: string,
  value: string,
  variant: 'footer' | 'card' | 'contact',
  countryCode = '+91',
): string | undefined {
  const trimmed = String(value).trim();

  switch (field) {
    case 'name':
      if (variant === 'contact' || variant === 'card') {
        if (trimmed.length < 2) {
          return 'Please enter your full name (at least 2 characters).';
        }
      }
      break;
    case 'company':
      if (variant === 'contact' || variant === 'card') {
        if (!trimmed) {
          return 'Please enter your company or organization name.';
        }
      }
      break;
    case 'email':
      if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
        return variant === 'contact'
          ? 'Please enter a valid work email address.'
          : 'Please enter a valid email address.';
      }
      break;
    case 'phone':
      if (variant === 'contact') {
        if (!trimmed || !isValidPhone(trimmed)) {
          return 'Please enter a valid phone number (7–20 digits).';
        }
      }
      break;
    case 'budget':
      if (variant === 'contact') {
        if (!trimmed) {
          return 'Please select an estimated project budget.';
        }
      }
      break;
    case 'service':
      if (variant === 'contact') {
        if (!trimmed) {
          return 'Please select the service you are interested in.';
        }
      }
      break;
    case 'message':
      if (variant === 'contact' || variant === 'card') {
        if (trimmed.length < 10) {
          return 'Please share a brief project description (at least 10 characters).';
        }
      }
      break;
  }
  return undefined;
}

function validateAll(
  name: string,
  company: string,
  email: string,
  phone: string,
  budget: string,
  service: string,
  message: string,
  variant: 'footer' | 'card' | 'contact',
): Record<string, string> {
  const errors: Record<string, string> = {};
  const checks: Array<[string, string]> = [
    ['name', name],
    ['company', company],
    ['email', email],
    ['phone', phone],
    ['budget', budget],
    ['service', service],
    ['message', message],
  ];
  for (const [field, value] of checks) {
    const error = validateField(field, value, variant);
    if (error) errors[field] = error;
  }
  return errors;
}

export function ConsultationForm({
  title,
  subtitle,
  buttonLabel,
  variant = 'footer',
  source = 'footer-consultation',
  anchorId = 'footer-consultation',
  budgetOptions = [],
  serviceOptions = [],
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [budget, setBudget] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const setSingleFieldError = (field: string, error: string | undefined) => {
    setFieldErrors((prev) => {
      if (error) return { ...prev, [field]: error };
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  useEffect(() => {
    if (variant !== 'contact') return;

    const syncFromStorage = () => {
      const interests = readStoredInterests();
      setService((current) => current || interests[interests.length - 1] || '');
    };

    const handleInterestChange = (event: Event) => {
      const detail = (event as CustomEvent<string[]>).detail;
      const interests = Array.isArray(detail) ? detail : readStoredInterests();
      setService(interests.length > 0 ? interests[interests.length - 1] : '');
    };

    syncFromStorage();
    window.addEventListener(INTEREST_EVENT, handleInterestChange);
    return () => window.removeEventListener(INTEREST_EVENT, handleInterestChange);
  }, [variant]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateAll(
      name,
      company,
      email,
      phone,
      budget,
      service,
      message,
      variant,
    );

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields below.');
      return;
    }

    setFieldErrors({});

    setStatus('submitting');
    setFeedback('');

    const interests = readStoredInterests();
    const selectedService = service.trim() || interests[0] || undefined;
    const detailParts = [
      message.trim() || undefined,
      interests.length > 0 ? `Interests: ${interests.join(', ')}` : undefined,
    ].filter(Boolean);

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name:
            variant === 'card' || variant === 'contact'
              ? name.trim() || undefined
              : undefined,
          company:
            variant === 'card' || variant === 'contact'
              ? company.trim() || undefined
              : undefined,
          phone:
            variant === 'contact' && phone.trim()
              ? `${countryCode === '+' ? '+' : `${countryCode} `}${phone.trim()}`
              : undefined,
          projectBudget:
            variant === 'contact' ? budget.trim() || undefined : undefined,
          serviceInterest:
            variant === 'contact' ? selectedService : undefined,
          message:
            variant === 'card' || variant === 'contact'
              ? detailParts.join('\n\n') || undefined
              : undefined,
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
      setFeedback('Thanks! Your consultation request has been saved.');
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setBudget('');
      setService('');
      setMessage('');
      try {
        window.sessionStorage.removeItem(INTEREST_STORAGE_KEY);
      } catch {
        // Ignore storage failures
      }
    } catch {
      setStatus('error');
      setFeedback('Network error submitting request. Please try again.');
    }
  }

  if (variant === 'contact') {
    return (
      <div id={anchorId} className="contact-card-form contact-card-form--figma">
        <h3 className="contact-card-title">{title}</h3>
        <p className="contact-card-sub">{subtitle}</p>
        <form noValidate onSubmit={handleSubmit} className="contact-form-grid contact-form-grid--figma">
          <div className="contact-form-row">
            <div className="flex flex-col">
              <label className="contact-field contact-field--pill">
                <span className="sr-only">Full Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value.replace(/[^A-Za-z\s.'-]/g, ''));
                    if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('name', name, variant);
                    setSingleFieldError('name', error);
                  }}
                  placeholder="FULL NAME *"
                  aria-label="Full Name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  required
                />
              </label>
              {fieldErrors.name ? (
                <span className="mt-1 px-2 text-[11px] text-red-600 font-medium">
                  {fieldErrors.name}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col">
              <label className="contact-field contact-field--pill">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('email', email, variant);
                    setSingleFieldError('email', error);
                  }}
                  placeholder="EMAIL *"
                  aria-label="Email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  required
                />
              </label>
              {fieldErrors.email ? (
                <span className="mt-1 px-2 text-[11px] text-red-600 font-medium">
                  {fieldErrors.email}
                </span>
              ) : null}
            </div>
          </div>
          <div className="contact-form-row">
            <div className="flex flex-col">
              <label className="contact-field contact-field--pill">
                <span className="sr-only">Company</span>
                <input
                  type="text"
                  value={company}
                  onChange={(event) => {
                    setCompany(event.target.value);
                    if (fieldErrors.company) setFieldErrors((prev) => ({ ...prev, company: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('company', company, variant);
                    setSingleFieldError('company', error);
                  }}
                  placeholder="COMPANY *"
                  aria-label="Company"
                  aria-invalid={Boolean(fieldErrors.company)}
                  required
                />
              </label>
              {fieldErrors.company ? (
                <span className="mt-1 px-2 text-[11px] text-red-600 font-medium">
                  {fieldErrors.company}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col">
              <div className="contact-field contact-field--pill !flex !items-center !gap-2 !rounded-full !border !border-slate-300 !bg-white !px-4 !py-0">
                <span className="sr-only">Country Code and Phone</span>
                <select
                  value={countryCode}
                  onChange={(event) => {
                    const nextCode = event.target.value;
                    setCountryCode(nextCode);
                    if (phone.trim()) {
                      setSingleFieldError('phone', validateField('phone', phone, variant, nextCode));
                    }
                  }}
                  aria-label="Country code"
                  className="shrink-0 bg-transparent text-[0.875rem] font-medium text-[var(--color-navy)] outline-none cursor-pointer pr-1 border-r border-slate-200"
                >
                  {COUNTRY_PHONE_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value.replace(/\D/g, '').slice(0, 20));
                    if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('phone', phone, variant, countryCode);
                    setSingleFieldError('phone', error);
                  }}
                  inputMode="numeric"
                  maxLength={20}
                  placeholder="PHONE *"
                  aria-label="Phone"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  required
                  className="min-w-0 flex-1 !border-0 !bg-transparent !px-0 !shadow-none !outline-none"
                />
              </div>
              {fieldErrors.phone ? (
                <span className="mt-1 px-2 text-[11px] text-red-600 font-medium">
                  {fieldErrors.phone}
                </span>
              ) : null}
            </div>
          </div>
          <div className="flex flex-col">
            <ContactSelect
              label="Project Budget*"
              value={budget}
              options={budgetOptions}
              placeholder="Select Your Range"
              required
              onChange={(val) => {
                setBudget(val);
                if (fieldErrors.budget) setFieldErrors((prev) => ({ ...prev, budget: '' }));
              }}
              onBlur={() => {
                const error = validateField('budget', budget, variant);
                setSingleFieldError('budget', error);
              }}
            />
            {fieldErrors.budget ? (
              <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
                {fieldErrors.budget}
              </span>
            ) : null}
          </div>
          <div className="flex flex-col">
            <ContactSelect
              label="Select service*"
              value={service}
              options={serviceOptions}
              placeholder="Select a service"
              required
              onChange={(val) => {
                setService(val);
                if (fieldErrors.service) setFieldErrors((prev) => ({ ...prev, service: '' }));
              }}
              onBlur={() => {
                const error = validateField('service', service, variant);
                setSingleFieldError('service', error);
              }}
            />
            {fieldErrors.service ? (
              <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
                {fieldErrors.service}
              </span>
            ) : null}
          </div>
          <div className="flex flex-col">
            <label className="contact-field contact-field--area">
              <span className="contact-field-label">Project details*</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('message', message, variant);
                    setSingleFieldError('message', error);
                  }}
                  placeholder="How Can We Help To Move Forward ?"
                  aria-invalid={Boolean(fieldErrors.message)}
                  required
                />
            </label>
            {fieldErrors.message ? (
              <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
                {fieldErrors.message}
              </span>
            ) : null}
          </div>
          {feedback ? (
            <p
              aria-live="polite"
              className={`mt-2 text-xs font-medium ${
                status === 'success' ? 'text-emerald-700' : 'text-red-600'
              }`}
            >
              {feedback}
            </p>
          ) : null}
          <div className="contact-form-actions">
            <WalstarButton
              type="submit"
              variant="blue"
              className="contact-submit-btn"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : buttonLabel}
            </WalstarButton>
          </div>
        </form>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div id={anchorId} className="contact-card-form">
        <h3 className="contact-card-title">{title}</h3>
        <p className="contact-card-sub">{subtitle}</p>
        <form noValidate onSubmit={handleSubmit} className="contact-form-grid">
          <div className="contact-form-row">
            <div className="flex flex-col">
              <label className="contact-field">
                <span className="contact-field-label">Your Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value.replace(/[^A-Za-z\s.'-]/g, ''));
                    if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('name', name, variant);
                    setSingleFieldError('name', error);
                  }}
                  placeholder="Jane Doe"
                />
              </label>
              {fieldErrors.name ? (
                <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
                  {fieldErrors.name}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col">
              <label className="contact-field">
                <span className="contact-field-label">Company</span>
                <input
                  type="text"
                  value={company}
                  onChange={(event) => {
                    setCompany(event.target.value);
                    if (fieldErrors.company) setFieldErrors((prev) => ({ ...prev, company: '' }));
                  }}
                  onBlur={() => {
                    const error = validateField('company', company, variant);
                    setSingleFieldError('company', error);
                  }}
                  placeholder="Acme Corp"
                />
              </label>
              {fieldErrors.company ? (
                <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
                  {fieldErrors.company}
                </span>
              ) : null}
            </div>
          </div>
          <label className="contact-field">
            <span className="contact-field-label">Work Email *</span>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              onBlur={() => {
                const error = validateField('email', email, variant);
                setSingleFieldError('email', error);
              }}
              placeholder="you@company.com"
              required
            />
          </label>
          {fieldErrors.email ? (
            <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
              {fieldErrors.email}
            </span>
          ) : null}
          <label className="contact-field">
            <span className="contact-field-label">Project Details</span>
            <textarea
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: '' }));
              }}
              onBlur={() => {
                const error = validateField('message', message, variant);
                setSingleFieldError('message', error);
              }}
              placeholder="Tell us about your AI workflow, product scope, or timeline..."
            />
          </label>
          {fieldErrors.message ? (
            <span className="mt-1 px-1 text-[11px] text-red-600 font-medium">
              {fieldErrors.message}
            </span>
          ) : null}
          <div className="contact-form-actions">
            <WalstarButton
              type="submit"
              variant="orange"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : buttonLabel}
            </WalstarButton>
          </div>
        </form>
        {feedback ? (
          <p
            aria-live="polite"
            className={`mt-3 text-xs font-medium ${
              status === 'success' ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {feedback}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div id={anchorId} className="footer-newsletter-wrapper !flex !flex-col !items-start">
      <form className="fnews footer-newsletter-form" onSubmit={handleSubmit}>
        <div className="fnews-label footer-newsletter-label">
          {title}
          <small className="fnews-subtitle footer-newsletter-subtitle">{subtitle}</small>
        </div>
        <div className="nf footer-newsletter-input-group">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            required
          />
          <WalstarButton
            type="submit"
            variant="orange"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Sending...' : buttonLabel}
          </WalstarButton>
        </div>
      </form>
      {feedback ? (
        <p
          aria-live="polite"
          className={`mt-4 text-left text-sm ${
            status === 'success' ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
