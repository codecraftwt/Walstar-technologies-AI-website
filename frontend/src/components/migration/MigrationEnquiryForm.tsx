'use client';

import { useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { ThankYouPopupModal } from '@/components/common/ThankYouPopupModal';
import { WalstarButton } from '@/components/common/WalstarButton';

export interface MigrationEnquiryData {
  name: string;
  email: string;
  phone: string;
  website: string;
}

type FieldName = keyof MigrationEnquiryData;
type FieldErrors = Partial<Record<FieldName, string>>;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name': {
      if (!trimmed) return 'Please enter your name.';
      if (/\d/.test(trimmed)) return 'Name cannot contain numbers.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return undefined;
    }
    case 'email': {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return undefined;
    }
    case 'phone': {
      if (!trimmed) return 'Please enter your phone number.';
      if (/[a-zA-Z]/.test(trimmed)) return 'Phone number cannot contain letters.';
      if (!/^[+\d\s()-]+$/.test(trimmed)) {
        return 'Please enter a valid phone number.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Please enter a valid phone number (7 to 15 digits).';
      }
      return undefined;
    }
    case 'website': {
      if (!trimmed) return 'Please enter your website URL.';
      if (/\s/.test(trimmed)) return 'Please enter a valid website URL.';
      try {
        const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes('.')) {
          return 'Please enter a valid website URL (e.g., https://example.com).';
        }
      } catch {
        return 'Please enter a valid website URL (e.g., https://example.com).';
      }
      return undefined;
    }
  }
}

function validateAllFields(data: MigrationEnquiryData): FieldErrors {
  const errors: FieldErrors = {};
  (Object.keys(data) as FieldName[]).forEach((field) => {
    const err = validateField(field, data[field]);
    if (err) errors[field] = err;
  });
  return errors;
}

export interface MigrationEnquiryFormProps {
  title?: string;
  submitLabel?: string;
  migrationType?: string;
  source?: string;
  onSubmit?: (data: MigrationEnquiryData) => void | Promise<void>;
}

export function MigrationEnquiryForm({
  title = 'Drupal To WordPress Migration',
  submitLabel = 'Get free migration estimate',
  migrationType,
  source,
  onSubmit,
}: MigrationEnquiryFormProps) {
  const pathname = usePathname();
  const resolvedSource =
    source ||
    `migration-${(pathname || 'drupal-to-wordpress').replace(/^\/+|\/+$/g, '') || 'page'}`;
  const [formData, setFormData] = useState<MigrationEnquiryData>({
    name: '',
    email: '',
    phone: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleFieldChange = (field: FieldName, value: string) => {
    let nextValue = value;
    if (field === 'name') {
      nextValue = value.replace(/\d/g, '').replace(/^\s+/, '');
    } else if (field === 'phone') {
      nextValue = value.replace(/[^+\d\s()-]/g, '').replace(/^\s+/, '');
    } else if (field === 'email' || field === 'website') {
      nextValue = value.replace(/\s+/g, '');
    }
    setFormData((prev) => ({ ...prev, [field]: nextValue }));
    if (nextValue.length > 0 || touched[field] || fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: validateField(field, nextValue) }));
    }
  };

  const handleFieldBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    setError('');

    const errors = validateAllFields(formData);
    setFieldErrors(errors);
    setTouched({ name: true, email: true, phone: true, website: true });
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        const response = await fetch('/api/consultation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            websiteUrl: formData.website.trim() || undefined,
            serviceInterest: migrationType || title,
            source: resolvedSource,
          }),
        });
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        if (!response.ok) {
          setError(body?.error || 'Could not submit request. Please try again.');
          return;
        }
      }
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', website: '' });
      setFieldErrors({});
      setTouched({});
    } catch {
      setError('Network error submitting request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: FieldName) =>
    `h-[40px] w-full rounded-[20px] border bg-white px-4 font-[Poppins,sans-serif] text-[14px] text-[#04152d] placeholder:text-[#8c8c8c] focus:outline-2 focus:outline-offset-1 focus:outline-[#43a3ff] ${
      fieldErrors[field] ? 'border-red-500' : 'border-[#c9c9c9]'
    }`;

  return (
    <>
      <form
        id="migration-enquiry"
        noValidate
        className="flex w-full max-w-[460px] flex-none flex-col gap-5 self-start rounded-[16px] bg-white p-4 text-[#04152d] md:p-10 xl:w-[40%] xl:max-w-none"
        onSubmit={handleSubmit}
      >
        <h2 className="text-md leading-[26px] font-medium text-black md:text-2xl">{title}</h2>
        <div>
          <label htmlFor="dm-name" className="mb-1 block text-[14px] leading-[20px] font-medium">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="dm-name"
            name="name"
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'dm-name-error' : undefined}
            value={formData.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            className={inputClass('name')}
          />
          {fieldErrors.name && (
            <p id="dm-name-error" className="mt-1 text-[12px] text-red-600" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="dm-email" className="mb-1 block text-[14px] leading-[20px] font-medium">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="dm-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'dm-email-error' : undefined}
            value={formData.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            className={inputClass('email')}
          />
          {fieldErrors.email && (
            <p id="dm-email-error" className="mt-1 text-[12px] text-red-600" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="dm-phone" className="mb-1 block text-[14px] leading-[20px] font-medium">
            Phone number <span className="text-red-500">*</span>
          </label>
          <input
            id="dm-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'dm-phone-error' : undefined}
            value={formData.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            onBlur={() => handleFieldBlur('phone')}
            className={inputClass('phone')}
          />
          {fieldErrors.phone && (
            <p id="dm-phone-error" className="mt-1 text-[12px] text-red-600" role="alert">
              {fieldErrors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="dm-url" className="mb-1 block text-[14px] leading-[20px] font-medium">
            Website URL <span className="text-red-500">*</span>
          </label>
          <input
            id="dm-url"
            name="website"
            type="url"
            placeholder="Enter your website URL"
            required
            aria-invalid={Boolean(fieldErrors.website)}
            aria-describedby={fieldErrors.website ? 'dm-url-error' : undefined}
            value={formData.website}
            onChange={(e) => handleFieldChange('website', e.target.value)}
            onBlur={() => handleFieldBlur('website')}
            className={inputClass('website')}
          />
          {fieldErrors.website && (
            <p id="dm-url-error" className="mt-1 text-[12px] text-red-600" role="alert">
              {fieldErrors.website}
            </p>
          )}
        </div>
        {error && (
          <p className="text-center text-[13px] text-red-600" role="alert">
            {error}
          </p>
        )}
        <WalstarButton
          type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full justify-center"
        >
          {isSubmitting ? 'Submitting...' : submitLabel}
        </WalstarButton>
      </form>
      <ThankYouPopupModal
        open={submitted}
        onClose={() => setSubmitted(false)}
        title="Thank You!"
        message="Your migration estimate request has been received. Our team will reach back to you shortly."
      />
    </>
  );
}
