import { createHash } from 'crypto';

export interface MailchimpSubscribeResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
}

export async function subscribeToMailchimp(
  email: string,
  tag = 'footer-newsletter'
): Promise<MailchimpSubscribeResult> {
  const apiKey = process.env.MAILCHIMP_API_KEY?.trim();
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID?.trim();

  if (!apiKey || !audienceId) {
    return {
      ok: false,
      skipped: true,
      error: 'MAILCHIMP_API_KEY or MAILCHIMP_AUDIENCE_ID is not configured',
    };
  }

  const dc =
    process.env.MAILCHIMP_SERVER_PREFIX?.trim() || apiKey.split('-').pop() || '';
  if (!dc) {
    return {
      ok: false,
      error: 'Unable to determine Mailchimp server prefix from API key',
    };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const subscriberHash = createHash('md5').update(normalizedEmail).digest('hex');
  const url = `https://${dc}.api.mailchimp.com/3.0/lists/${audienceId}/members/${subscriberHash}`;
  const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString('base64')}`;

  try {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: normalizedEmail,
        status_if_new: 'subscribed',
        tags: tag ? [tag] : undefined,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        ok: false,
        error:
          (data as { detail?: string; title?: string })?.detail ||
          (data as { title?: string })?.title ||
          `Mailchimp error (${res.status})`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Mailchimp request failed',
    };
  }
}
