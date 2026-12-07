import { NextResponse } from 'next/server';
import { getStrapiBaseUrl } from '@/lib/strapi';

interface ConsultationRequestBody {
  email?: unknown;
  name?: unknown;
  company?: unknown;
  message?: unknown;
  phone?: unknown;
  projectBudget?: unknown;
  serviceInterest?: unknown;
  source?: unknown;
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s\-().]{10,20}$/;

function isValidPhone(value: string): boolean {
  if (!PHONE_PATTERN.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export async function POST(request: Request) {
  let body: ConsultationRequestBody;
  try {
    body = (await request.json()) as ConsultationRequestBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  const name = optionalString(body.name);
  const company = optionalString(body.company);
  const phone = optionalString(body.phone);
  const projectBudget = optionalString(body.projectBudget);
  const serviceInterest = optionalString(body.serviceInterest);
  const message = optionalString(body.message);
  const source = optionalString(body.source) || 'footer-consultation';

  if (source.includes('contact')) {
    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }
    if (!phone || !isValidPhone(phone)) {
      return NextResponse.json(
        { error: 'Please enter a valid mobile number (10–15 digits).' },
        { status: 400 }
      );
    }
    if (!projectBudget) {
      return NextResponse.json(
        { error: 'Please select a project budget.' },
        { status: 400 }
      );
    }
    if (!serviceInterest) {
      return NextResponse.json(
        { error: 'Please select a service.' },
        { status: 400 }
      );
    }
    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a brief project message (at least 10 characters).' },
        { status: 400 }
      );
    }
  }

  const payload = {
    data: {
      email,
      name,
      company,
      message,
      phone,
      projectBudget,
      serviceInterest,
      source,
    },
  };

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (process.env.STRAPI_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.STRAPI_API_TOKEN}`;
    }

    let res = await fetch(`${getStrapiBaseUrl()}/api/consultation-leads`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });

    if (res.status === 401 && headers.Authorization) {
      const publicHeaders = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      res = await fetch(`${getStrapiBaseUrl()}/api/consultation-leads`, {
        method: 'POST',
        headers: publicHeaders,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
    }

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return NextResponse.json(
        { error: text || 'Strapi rejected consultation request.' },
        { status: res.status }
      );
    }

    const result = await res.json();
    return NextResponse.json({ ok: true, data: result.data }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          'Unable to reach Strapi CMS right now. Start PostgreSQL and Strapi backend first.',
      },
      { status: 503 }
    );
  }
}
