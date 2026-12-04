import nodemailer from 'nodemailer';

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

    const host = process.env.SMTP_HOST?.trim();
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();
    if (!host || !user || !pass) return;

    const port = Number(process.env.SMTP_PORT || 587);
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const to =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'sales@walstartechnologies.com';
    const from = process.env.SMTP_FROM?.trim() || user;

    const rows: Array<[string, string]> = [
      ['Name', String(lead.name || '-')],
      ['Company', String(lead.company || '-')],
      ['Email', lead.email],
      ['Phone', String(lead.phone || '-')],
      ['Project Budget', String(lead.projectBudget || '-')],
      ['Service Interest', String(lead.serviceInterest || '-')],
      ['Source', String(lead.source || '-')],
      ['Message', String(lead.message || '-')],
    ];

    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    const html = `
      <h2>New Contact / Consultation Inquiry</h2>
      <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><th align="left" style="background:#f3f6fb;">${escapeHtml(k)}</th><td>${escapeHtml(v).replaceAll('\n', '<br/>')}</td></tr>`
          )
          .join('')}
      </table>
    `;

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      });

      await transporter.sendMail({
        from,
        to,
        replyTo: lead.email,
        subject: `New Inquiry from ${String(lead.name || lead.email)} (${String(lead.serviceInterest || 'General')})`,
        text,
        html,
      });
    } catch (error) {
      strapi.log.error(
        `[consultation-lead] Failed to send email notification: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  },
};
