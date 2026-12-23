import { createServerFn } from '@tanstack/react-start';
import { rsvpSchema } from './wedding';

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

export const submitRSVP = createServerFn({ method: 'POST' })
  .inputValidator(rsvpSchema)
  .handler(async ({ data }) => {
    // Silently accept honeypot submissions without storing or notifying.
    if (data.trap) return { ok: true, id: '', notified: false, spam: true };

    const databaseUrl = process.env['DATABASE_URL'] || process.env['POSTGRES_URL'];
    if (!databaseUrl) {
      console.error('[RSVP] Missing DATABASE_URL (or POSTGRES_URL).');
      return { ok: false, id: '', notified: false, spam: false };
    }

    const id = crypto.randomUUID();
    try {
      const postgres = (await import('postgres')).default;
      const vercelDatabaseAuth = process.env['VERCEL']
        ? {
            password: async () => {
              const { getIntegrationToken } = await import('@vercel/integrations');
              return getIntegrationToken('neon');
            },
          }
        : {};

      const sql = postgres(databaseUrl, {
        ssl: 'require',
        max: 1,
        prepare: false,
        connect_timeout: 10,
        ...vercelDatabaseAuth,
      });

      try {
        await sql`
          INSERT INTO wedding_rsvps
            (id, name, email, attending, guests, events, message)
          VALUES
            (${id}, ${data.name}, ${data.email}, ${data.attending},
             ${data.guests}, ${JSON.stringify(data.events)}::jsonb, ${data.message})
        `;
      } finally {
        await sql.end({ timeout: 5 });
      }
    } catch (error) {
      console.error('[RSVP] Could not save RSVP to Neon:', error);
      return { ok: false, id: '', notified: false, spam: false };
    }

    // Email delivery is independent of the database save. A mail-provider
    // failure must not cause guests to submit duplicate RSVP records.
    let notified = false;
    const apiKey = process.env['RESEND_API_KEY'];
    const to = process.env['RSVP_NOTIFICATION_EMAIL'] || 'prateek01sinha@gmail.com';
    const from = process.env['RESEND_FROM'] || 'Wedding RSVP <onboarding@resend.dev>';

    if (apiKey) {
      const attendingText = data.attending ? 'Yes' : 'No';
      const eventsText = data.events.length ? data.events.join(', ') : 'None';
      const subject = `New wedding RSVP — ${data.name}`;
      const text = [
        'A new RSVP was submitted for Saakshi & Harsh.',
        '',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Attending: ${attendingText}`,
        `Guests: ${data.guests}`,
        `Celebrations: ${eventsText}`,
        `Message: ${data.message || 'No message'}`,
        `RSVP ID: ${id}`,
      ].join('\\n');
      const html = `
        <h2>New wedding RSVP — Saakshi &amp; Harsh</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Attending:</strong> ${attendingText}</p>
        <p><strong>Guests:</strong> ${data.guests}</p>
        <p><strong>Celebrations:</strong> ${escapeHtml(eventsText)}</p>
        <p><strong>Message:</strong><br>${escapeHtml(data.message || 'No message').replace(/\\n/g, '<br>')}</p>
        <small>RSVP ID: ${id}</small>
      `;

      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from,
            to: [to],
            reply_to: data.email,
            subject,
            text,
            html,
          }),
        });
        if (!response.ok) {
          console.error('[RSVP] Resend rejected notification:', await response.text());
        } else {
          notified = true;
        }
      } catch (error) {
        console.error('[RSVP] Could not send notification email:', error);
      }
    } else {
      console.warn('[RSVP] RESEND_API_KEY is not configured; RSVP saved without email notification.');
    }

    return { ok: true, id, notified, spam: false };
  });
