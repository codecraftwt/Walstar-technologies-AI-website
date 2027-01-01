export function sanitizeName(value: string): string {
  return value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, '');
}

export function isValidName(value: string): boolean {
  const trimmed = value.trim();
  return /^[A-Za-z\s.'-]{2,80}$/.test(trimmed);
}

export function sanitizeEmail(value: string): string {
  return value.replace(/\s+/g, '');
}

export function isValidEmail(value: string): boolean {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim());
}

export function sanitizePhone(value: string): string {
  return value.replace(/[^\d+\s-]/g, '').replace(/^\s+/, '').slice(0, 20);
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /[a-zA-Z]/.test(trimmed) || !/^[+\d\s()-]+$/.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function sanitizeCompany(value: string): string {
  return value.replace(/[^A-Za-z0-9\s.&,'-]/g, '').replace(/^\s+/, '');
}

export function isValidCompany(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 2 && /[A-Za-z]/.test(trimmed);
}

export function sanitizeCountry(value: string): string {
  return value.replace(/[^A-Za-z\s.'-]/g, '').replace(/^\s+/, '');
}

export function isValidCountry(value: string): boolean {
  return /^[A-Za-z\s.'-]{2,60}$/.test(value.trim());
}

export function sanitizeUrl(value: string): string {
  return value.replace(/\s+/g, '');
}

export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(normalized);
    if (!parsed.hostname || !parsed.hostname.includes('.')) return false;
    // Reject invalid TLDs like .com35353453453
    return /\.[a-zA-Z]{2,24}$/.test(parsed.hostname);
  } catch {
    return false;
  }
}
