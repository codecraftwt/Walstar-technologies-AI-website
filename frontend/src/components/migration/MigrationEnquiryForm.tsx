'use client';

import { useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { WalstarButton } from '@/components/common/WalstarButton';

export interface MigrationEnquiryData {
  name: string;
  email: string;
  phone: string;
  website: string;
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitted(false);
    setError('');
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
    } catch {
      setError('Network error submitting request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id="migration-enquiry"
      className="flex w-full max-w-[460px] flex-none flex-col gap-5 self-start rounded-[16px] bg-white p-4 text-[#04152d] md:p-10 xl:w-[40%] xl:max-w-none"
      onSubmit={handleSubmit}
    >
      <h2 className="text-md leading-[26px] font-medium text-black md:text-2xl">{title}</h2>
      <div>
        <label htmlFor="dm-name" className="mb-1 block text-[14px] leading-[20px] font-medium">
          Name
        </label>
        <input
          id="dm-name"
          name="name"
          type="text"
          placeholder="Enter your name"
          autoComplete="name"
          required
          value={formData.name}
          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
          className="h-[40px] w-full rounded-[20px] border border-[#c9c9c9] bg-white px-4 font-[Poppins,sans-serif] text-[14px] text-[#04152d] placeholder:text-[#8c8c8c] focus:outline-2 focus:outline-offset-1 focus:outline-[#43a3ff]"
        />
      </div>
      <div>
        <label htmlFor="dm-email" className="mb-1 block text-[14px] leading-[20px] font-medium">
          Email
        </label>
        <input
          id="dm-email"
          name="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          className="h-[40px] w-full rounded-[20px] border border-[#c9c9c9] bg-white px-4 font-[Poppins,sans-serif] text-[14px] text-[#04152d] placeholder:text-[#8c8c8c] focus:outline-2 focus:outline-offset-1 focus:outline-[#43a3ff]"
        />
      </div>
      <div>
        <label htmlFor="dm-phone" className="mb-1 block text-[14px] leading-[20px] font-medium">
          Phone number
        </label>
        <input
          id="dm-phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          autoComplete="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
          className="h-[40px] w-full rounded-[20px] border border-[#c9c9c9] bg-white px-4 font-[Poppins,sans-serif] text-[14px] text-[#04152d] placeholder:text-[#8c8c8c] focus:outline-2 focus:outline-offset-1 focus:outline-[#43a3ff]"
        />
      </div>
      <div>
        <label htmlFor="dm-url" className="mb-1 block text-[14px] leading-[20px] font-medium">
          Website URL
        </label>
        <input
          id="dm-url"
          name="website"
          type="url"
          placeholder="Enter your website URL"
          required
          value={formData.website}
          onChange={(e) => setFormData((prev) => ({ ...prev, website: e.target.value }))}
          className="h-[40px] w-full rounded-[20px] border border-[#c9c9c9] bg-white px-4 font-[Poppins,sans-serif] text-[14px] text-[#04152d] placeholder:text-[#8c8c8c] focus:outline-2 focus:outline-offset-1 focus:outline-[#43a3ff]"
        />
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
      {submitted && (
        <p className="mt-3.5 text-center text-[14px] text-[#0a72dc]" role="status">
          Thank you! Your migration estimate request has been received.
        </p>
      )}
    </form>
  );
}
