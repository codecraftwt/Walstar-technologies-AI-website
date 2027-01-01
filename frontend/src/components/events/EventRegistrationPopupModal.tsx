'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePopupSettings } from '@/components/common/PopupSettingsContext';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { WalstarButton } from '@/components/common/WalstarButton';

interface EventRegistrationPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  source?: string;
  theme?: 'dark' | 'light';
  buttonLabel?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;
const PHONE_REGEX = /^\+?[\d\s().-]{10,20}$/;
const TEXT_REGEX = /^[A-Za-z0-9\s.,'()-]{2,100}$/;

export function EventRegistrationPopupModal({
  isOpen,
  onClose,
  eventTitle,
  source: sourceProp,
  theme: themeProp,
  buttonLabel: buttonLabelProp,
}: EventRegistrationPopupModalProps) {
  const pathname = usePathname();
  const popupSettings = usePopupSettings();
  const eventSettings = popupSettings?.eventRegistration;

  const theme = themeProp ?? eventSettings?.theme ?? 'light';
  const isDark = theme === 'dark';
  const buttonLabel = buttonLabelProp ?? eventSettings?.buttonLabel ?? 'Submit';
  const occupationRequired = Boolean(eventSettings?.occupationRequired);
  const locationRequired = Boolean(eventSettings?.locationRequired);

  const slugSegment = decodeURIComponent(
    (pathname || '').replace(/^\/+|\/+$/g, '').split('/').pop() || 'event'
  );
  const resolvedSource = sourceProp || `event-${slugSegment}`;

  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occupation, setOccupation] = useState('');
  const [location, setLocation] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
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
    setName('');
    setEmail('');
    setPhone('');
    setOccupation('');
    setLocation('');
    const timer = setTimeout(() => setRendered(false), 300);
    return () => clearTimeout(timer);
  }, [isOpen]);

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
    if (!NAME_REGEX.test(name.trim())) {
      errors.name = 'Please enter your name (at least 2 letters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const trimmedPhone = phone.trim();
    const digits = trimmedPhone.replace(/\D/g, '');
    if (!PHONE_REGEX.test(trimmedPhone) || digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number (10-15 digits, numbers only).';
    }
    if (occupationRequired && !occupation.trim()) {
      errors.occupation = 'Please enter your occupation.';
    } else if (occupation.trim() && !TEXT_REGEX.test(occupation.trim())) {
      errors.occupation = 'Please enter a valid occupation (2-100 characters).';
    }
    if (locationRequired && !location.trim()) {
      errors.location = 'Please enter your location.';
    } else if (location.trim() && !TEXT_REGEX.test(location.trim())) {
      errors.location = 'Please enter a valid location (2-100 characters).';
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          occupation: occupation.trim() || undefined,
          location: location.trim() || undefined,
          eventTitle,
          source: resolvedSource,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data?.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setOccupation('');
      setLocation('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please check your connection and try again.');
    }
  }

  if (!rendered && status !== 'success') return null;
  if (typeof document === 'undefined') return null;

  if (status === 'success') {
    return (
      <ThankYouPopupModal
        open={true}
        onClose={() => {
          setStatus('idle');
          onClose();
        }}
        title="Thank You!"
        message="Your event registration has been received. We look forward to seeing you!"
      />
    );
  }

  const inputClass = isDark
    ? 'w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#0A76E8]'
    : 'w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#0A76E8]';

  const labelClass = isDark
    ? 'mb-1.5 block text-xs font-medium text-white/80'
    : 'mb-1.5 block text-xs font-medium text-[#374151]';

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/60 p-3 backdrop-blur-sm transition-opacity duration-300 sm:items-center sm:p-4 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`relative w-full max-w-[640px] rounded-[20px] border p-6 shadow-2xl transition-transform duration-300 sm:p-8 ${
          visible ? 'scale-100' : 'scale-95'
        } ${
          isDark
            ? 'border-white/15 bg-[#041428] text-white'
            : 'border-[#E5E7EB] bg-white text-[#111827]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h3
            className={`text-lg font-bold leading-snug sm:text-xl ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            {eventTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={`rounded-full p-1.5 transition ${
              isDark
                ? 'text-white/60 hover:bg-white/10 hover:text-white'
                : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
            }`}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M18 6L6 18M6 6l12 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className={labelClass}>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, ''));
                setFieldErrors((prev) => ({ ...prev, name: '' }));
              }}
              className={`${inputClass} ${fieldErrors.name ? '!border-red-400/80' : ''}`}
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value.replace(/\s+/g, ''));
                  setFieldErrors((prev) => ({ ...prev, email: '' }));
                }}
                className={`${inputClass} ${fieldErrors.name ? '!border-red-400/80' : ''}`}
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                inputMode="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => {
                  const sanitized = e.target.value.replace(/[^\d+\s()-]/g, '');
                  setPhone(sanitized);
                  setFieldErrors((prev) => ({ ...prev, phone: '' }));
                }}
                className={`${inputClass} ${fieldErrors.name ? '!border-red-400/80' : ''}`}
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Occupation</label>
              <input
                type="text"
                placeholder="Enter your occupation"
                value={occupation}
                onChange={(e) => {
                  setOccupation(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, occupation: '' }));
                }}
                className={`${inputClass} ${fieldErrors.name ? '!border-red-400/80' : ''}`}
              />
              {fieldErrors.occupation && (
                <p className="mt-1 text-xs text-red-500">
                  {fieldErrors.occupation}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Location</label>
              <input
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, location: '' }));
                }}
                className={`${inputClass} ${fieldErrors.name ? '!border-red-400/80' : ''}`}
              />
              {fieldErrors.location && (
                <p className="mt-1 text-xs text-red-500">
                  {fieldErrors.location}
                </p>
              )}
            </div>
          </div>

          {status === 'error' && feedback && (
            <p className="text-xs text-red-500">{feedback}</p>
          )}

          <div className="pt-2">
            <WalstarButton
              type="submit"
              variant="blue"
              disabled={status === 'submitting'}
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
