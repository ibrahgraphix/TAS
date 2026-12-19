import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { z } from 'zod';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: Record<string, unknown>) => void;
}

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const rateLimitStore = new Map<string, number[]>();

const PROJECT_TYPE_LABELS: Record<string, string> = {
  website: 'Website',
  'web-system': 'Web System',
  'mobile-app': 'Mobile App',
  maintenance: 'Maintenance',
};

function normalizeTanzanianPhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-()]/g, '');
  if (/^\+255\d{9}$/.test(cleaned)) return cleaned;
  if (/^255\d{9}$/.test(cleaned)) return `+${cleaned}`;
  if (/^0\d{9}$/.test(cleaned)) return `+255${cleaned.slice(1)}`;
  if (/^\d{9}$/.test(cleaned)) return `+255${cleaned}`;
  return null;
}

const leadSchema = z.object({
  projectType: z.enum(['website', 'web-system', 'mobile-app', 'maintenance']),
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().refine((v) => normalizeTanzanianPhone(v) !== null, {
    message: 'Invalid Tanzanian phone number',
  }),
  description: z.string().trim().min(20).max(2000),
  language: z.enum(['en', 'sw']).optional().default('en'),
  sourcePage: z.string().trim().max(100).optional().default('/contact'),
  website_url: z.string().max(200).optional().default(''),
});

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (raw) {
    return raw.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 32);
}

function checkMemoryRateLimit(ipHash: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ipHash) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ipHash, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitStore.set(ipHash, timestamps);
  return true;
}

function formatDarEsSalaamTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Africa/Dar_es_Salaam',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let parsedBody: unknown = req.body;
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      return res.status(413).json({ ok: false, error: 'Payload too large' });
    }
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
    }
  } else if (req.body && Buffer.byteLength(JSON.stringify(req.body), 'utf8') > MAX_BODY_BYTES) {
    return res.status(413).json({ ok: false, error: 'Payload too large' });
  }

  const result = leadSchema.safeParse(parsedBody);
  if (!result.success) {
    return res.status(400).json({ ok: false, error: 'Please check your input fields.' });
  }

  const data = result.data;

  // Honeypot triggered: pretend success silently so bots receive no signal
  if (data.website_url && data.website_url.trim().length > 0) {
    return res.status(200).json({ ok: true, referenceId: 'TAS-OK' });
  }

  const ipHash = hashIp(getClientIp(req));
  if (!checkMemoryRateLimit(ipHash)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please try again later or message us on WhatsApp.',
    });
  }

  const normalizedPhone = normalizeTanzanianPhone(data.phone)!;
  const digitsOnly = normalizedPhone.replace(/\D/g, '');
  const typeLabel = PROJECT_TYPE_LABELS[data.projectType] || data.projectType;
  const receivedAt = formatDarEsSalaamTime(new Date());
  const referenceId = `TAS-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  let savedToDb = false;
  let sentEmail = false;

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseServiceKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });

      // Secondary DB-backed rate limit check across serverless cold starts
      const oneHourAgo = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
      const { count } = await supabase
        .from('leads')
        .select('id', { count: 'exact', head: true })
        .eq('ip_hash', ipHash)
        .gte('created_at', oneHourAgo);

      if (typeof count === 'number' && count >= RATE_LIMIT_MAX) {
        return res.status(429).json({
          ok: false,
          error: 'Too many requests. Please try again later or message us on WhatsApp.',
        });
      }

      const { error } = await supabase.from('leads').insert({
        project_type: data.projectType,
        name: data.name,
        phone: normalizedPhone,
        description: data.description,
        language: data.language,
        source_page: data.sourcePage,
        status: 'new',
        ip_hash: ipHash,
      });

      if (error) {
        console.error('Supabase insert error:', error.message);
      } else {
        savedToDb = true;
      }
    } catch (err) {
      console.error('Supabase client error:', err instanceof Error ? err.message : err);
    }
  } else {
    console.warn('Supabase env vars not configured; skipping database insert.');
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFrom = process.env.RESEND_FROM || 'TAS Website <onboarding@resend.dev>';
  const leadToEmail = process.env.LEAD_TO_EMAIL || 'tanzaniaappssolutions@gmail.com';

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const subject = `New Project Request: ${typeLabel} - ${data.name}`;

      const safeType = escapeHtml(typeLabel);
      const safeName = escapeHtml(data.name);
      const safePhone = escapeHtml(normalizedPhone);
      const safeDesc = escapeHtml(data.description).replace(/\n/g, '<br />');
      const safeLang = escapeHtml(data.language.toUpperCase());
      const safePage = escapeHtml(data.sourcePage);
      const safeTime = escapeHtml(receivedAt);
      const safeRef = escapeHtml(referenceId);
      const waLink = `https://wa.me/${digitsOnly}`;

      const textBody = [
        'NEW PROJECT REQUEST',
        '-------------------',
        `Project type: ${typeLabel}`,
        `Name: ${data.name}`,
        `Phone: ${normalizedPhone} (WhatsApp: ${waLink})`,
        `Description: ${data.description}`,
        `Language: ${data.language.toUpperCase()}`,
        `Page: ${data.sourcePage}`,
        `Received: ${receivedAt} (Africa/Dar_es_Salaam)`,
        `Reference ID: ${referenceId}`,
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Inter, Arial, sans-serif; color: #0F1B17; max-width: 600px; margin: 0 auto; border: 1px solid #E3E8E5; border-radius: 12px; overflow: hidden;">
          <div style="background: #0B3D2E; color: #FFFFFF; padding: 20px 24px;">
            <h1 style="margin: 0; font-size: 18px; letter-spacing: 0.04em;">NEW PROJECT REQUEST</h1>
            <p style="margin: 6px 0 0; font-size: 13px; color: #FFCC00;">Tanzania Apps Solutions · ${safeRef}</p>
          </div>
          <div style="padding: 24px; background: #FFFFFF;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; width: 130px; font-weight: 600;">Project type</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safeType}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Name</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Phone</td>
                <td style="padding: 8px 0;">
                  <a href="tel:${safePhone}" style="color: #009A4E; font-weight: 600; text-decoration: none;">${safePhone}</a>
                  &nbsp;·&nbsp;
                  <a href="${waLink}" style="color: #0B3D2E; font-weight: 600; text-decoration: underline;">Open WhatsApp</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600; vertical-align: top;">Description</td>
                <td style="padding: 8px 0; color: #0F1B17; line-height: 1.55;">${safeDesc}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Language</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safeLang}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Page</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safePage}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Received</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safeTime} (Africa/Dar_es_Salaam)</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #4B5B55; font-weight: 600;">Reference ID</td>
                <td style="padding: 8px 0; color: #0F1B17;">${safeRef}</td>
              </tr>
            </table>
          </div>
        </div>
      `;

      const { error } = await resend.emails.send({
        from: resendFrom,
        to: [leadToEmail],
        replyTo: leadToEmail,
        subject,
        text: textBody,
        html: htmlBody,
      });

      if (error) {
        console.error('Resend email error:', error.message);
      } else {
        sentEmail = true;
      }
    } catch (err) {
      console.error('Resend client error:', err instanceof Error ? err.message : err);
    }
  } else {
    console.warn('RESEND_API_KEY not configured; skipping email notification.');
  }

  if (!savedToDb && !sentEmail) {
    return res.status(503).json({
      ok: false,
      error: 'Unable to save request right now. Please contact us directly on WhatsApp.',
    });
  }

  return res.status(200).json({ ok: true, referenceId });
}
