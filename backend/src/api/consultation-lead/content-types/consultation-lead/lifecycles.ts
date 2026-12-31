import nodemailer, { type Transporter } from 'nodemailer';

let cachedTransporter: Transporter | null = null;
let cachedTransportKey = '';

function getTransporter(host: string, port: number, secure: boolean, user: string, pass: string): Transporter {
  const key = `${host}:${port}:${secure}:${user}`;
  if (!cachedTransporter || cachedTransportKey !== key) {
    cachedTransporter = nodemailer.createTransport({
      host,
      port,
      secure,
      pool: true,
      maxConnections: 3,
      maxMessages: 100,
      auth: { user, pass },
    });
    cachedTransportKey = key;
  }
  return cachedTransporter;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export default {
  async afterCreate(event: { result?: Record<string, unknown> }) {
    const lead = event.result;
    if (!lead || typeof lead.email !== 'string') return;

    const src = String(lead.source || '');
    if (src === 'footer-consultation' || src === 'footer-newsletter') return;

    const host = process.env.SMTP_HOST?.trim();
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();
    if (!host || !user || !pass) return;

    const port = Number(process.env.SMTP_PORT || 587);
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const to =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'sales@walstartechnologies.com';
    const from = process.env.SMTP_FROM?.trim() || user;

    const rawMessage = String(lead.message || '').trim();
    const interestMatch = rawMessage.match(/(?:^|\n+)Interests:\s*(.+)$/i);
    const withoutInterests = interestMatch
      ? rawMessage.slice(0, interestMatch.index).trim()
      : rawMessage;
    const selectedInterests = interestMatch?.[1]?.trim();

    const addressMatch = withoutInterests.match(/(?:^|\n+)Address:\s*([^\n]+)/i);
    const extractedAddress = addressMatch?.[1]?.trim();
    const messageMatch = withoutInterests.match(/(?:^|\n+)Message:\s*([\s\S]+)$/i);
    const extractedMessage = messageMatch?.[1]?.trim();

    const cleanMessage =
      extractedAddress || extractedMessage
        ? extractedMessage || ''
        : withoutInterests;

    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    });

    const rows: Array<[string, string]> = [
      ['Name', String(lead.name || '-')],
      ...(lead.company ? [['Company', String(lead.company)] as [string, string]] : []),
      ['Email', lead.email],
      ['Phone', String(lead.phone || '-')],
      ...(lead.websiteUrl ? [['Website URL', String(lead.websiteUrl)] as [string, string]] : []),
      ...(lead.websiteType ? [['Website Type', String(lead.websiteType)] as [string, string]] : []),
      ...(lead.serviceInterest ? [['Service Interest', String(lead.serviceInterest)] as [string, string]] : []),
      ...(lead.projectBudget ? [['Project Budget', String(lead.projectBudget)] as [string, string]] : []),
      ...(selectedInterests ? [['Selected Interests', selectedInterests] as [string, string]] : []),
      ...(extractedAddress ? [['Address', extractedAddress] as [string, string]] : []),
      ['Source', String(lead.source || '-')],
      ['Submitted At', `${submittedAt} IST`],
      ...(cleanMessage ? [[extractedAddress ? 'Message' : 'Project Details', cleanMessage] as [string, string]] : []),
    ];

    const inquiryTitle = src.startsWith('migration-')
      ? 'Migration Enquiry'
      : src.startsWith('service-')
      ? 'Services Enquiry'
      : src.startsWith('product-')
      ? 'Product Enquiry'
      : src.startsWith('industry-')
      ? 'Industry Enquiry'
      : src.startsWith('event-')
      ? 'Events Registration'
      : 'Consultation Inquiry';

    const text = [
      `New ${inquiryTitle}`,
      '------------------------',
      ...rows.map(([k, v]) => `${k}: ${v}`),
    ].join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;color:#1b2432;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0;overflow:hidden;">
    <div style="background:#001930;color:#ffffff;padding:18px 24px;">
      <h2 style="margin:0;font-size:18px;font-weight:600;">New ${inquiryTitle}</h2>
      <p style="margin:4px 0 0;font-size:13px;color:#cbd5e1;">Submitted via Walstar Technologies website (${escapeHtml(String(lead.source || 'contact-page'))})</p>
    </div>
    <div style="padding:20px 24px;">
      <p style="margin:0 0 14px;font-size:14px;color:#334155;">You have received a new consultation request. Here are the submitted details:</p>
      <table cellpadding="10" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><th align="left" style="width:150px;background:#f8fafc;border-bottom:1px solid #e2e8f0;color:#475569;font-weight:600;">${escapeHtml(k)}</th><td style="border-bottom:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(v).replaceAll('\n', '<br/>')}</td></tr>`
          )
          .join('')}
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:#64748b;">Tip: Hit <strong>Reply</strong> to respond directly to ${escapeHtml(String(lead.name || lead.email))}.</p>
    </div>
  </div>
</body>
</html>`;

    const transporter = getTransporter(host, port, secure, user, pass);
    const senderName = `Walstar Technologies <${from}>`;
    const leadName = String(lead.name || lead.email);
    const service = String(lead.serviceInterest || 'General Consultation');

    void transporter
      .sendMail({
        from: senderName,
        to,
        replyTo: lead.email,
        subject: `${inquiryTitle}: ${leadName} (${service})`,
        text,
        html,
      })
      .catch((error: unknown) => {
        strapi.log.error(
          `[consultation-lead] Failed to send email notification: ${
            error instanceof Error ? error.message : String(error)
          }`
        );
      });
  },
};
