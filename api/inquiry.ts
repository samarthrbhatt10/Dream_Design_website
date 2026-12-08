import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_RECIPIENT = 'dreamdesignoffficial10@gmail.com';
const RESEND_FALLBACK_FROM = 'Dream Design <onboarding@resend.dev>';
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const UPSTREAM_TIMEOUT_MS = 10_000;
const MAX_BODY_BYTES = 32 * 1024;

const CONSUMER_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
]);

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface InquiryPayload {
  name: string;
  email: string;
  brandUrl: string;
  scopes: string[];
  notes: string;
}

function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: Record<string, unknown>
): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.end(JSON.stringify(payload));
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }

  const existing = rateBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0\u0001-\u001F\u007F]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 200 || /[\r\n\0\s]/.test(email)) {
    return false;
  }
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || !domain || domain.length > 190) {
    return false;
  }
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
    return false;
  }
  return /^[^\s@]+$/.test(local) && /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain);
}

function extractClientIp(
  headers: IncomingMessage['headers'],
  fallbackAddress?: string | null
): string {
  const vercelForwarded = headers['x-vercel-forwarded-for'];
  if (typeof vercelForwarded === 'string' && vercelForwarded.trim()) {
    return vercelForwarded.split(',')[0].trim();
  }

  const realIp = headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }

  const forwarded = headers['x-forwarded-for'];
  const forwardedStr = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof forwardedStr === 'string' && forwardedStr.trim()) {
    const hops = forwardedStr
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (hops.length > 0) {
      return hops[hops.length - 1];
    }
  }

  return fallbackAddress?.trim() || 'unknown';
}

function buildEmailContent(inquiry: InquiryPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const safeName = sanitizeHeaderValue(inquiry.name).slice(0, 80);
  const subject = `New Dream Design Audit Inquiry — ${safeName}`;

  const textLines = [
    'NEW CLIENT INQUIRY · DREAM DESIGN STUDIO',
    '========================================',
    `Name: ${inquiry.name}`,
    `Work Email: ${inquiry.email}`,
    `Website / Instagram: ${inquiry.brandUrl || 'Not provided'}`,
    `Selected Scope: ${inquiry.scopes.join(', ')}`,
    '',
    'Project Context / Timeline:',
    inquiry.notes || 'Not provided',
    '',
    'Reply directly to this email to respond to the founder.',
  ];

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #23120F; color: #F6F3EC; padding: 32px; max-width: 620px; margin: 0 auto; border: 1px solid #D8B994;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.16em; color: #D8B994; margin: 0 0 8px;">DREAM DESIGN STUDIO · NEW CLIENT INQUIRY</p>
      <h1 style="font-family: Georgia, serif; font-size: 26px; font-weight: 400; margin: 0 0 24px; color: #F6F3EC;">15-Minute Packaging &amp; Brand Audit Request</h1>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #D8B994; width: 160px;">Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #F6F3EC;">${escapeHtml(inquiry.name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #D8B994;">Work Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #F6F3EC;">${escapeHtml(inquiry.email)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #D8B994;">Website / Instagram</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #F6F3EC;">${escapeHtml(inquiry.brandUrl || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #D8B994;">Selected Scope</td>
          <td style="padding: 10px 0; border-bottom: 1px solid rgba(216,185,148,0.2); color: #F6F3EC;">${escapeHtml(inquiry.scopes.join(' · '))}</td>
        </tr>
      </table>
      <div style="margin-top: 20px; padding: 16px; background: #120907; border: 1px solid rgba(216,185,148,0.25);">
        <p style="font-family: monospace; font-size: 10px; letter-spacing: 0.14em; color: #D8B994; margin: 0 0 8px;">PROJECT CONTEXT / TIMELINE</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #F6F3EC;">${escapeHtml(inquiry.notes || 'Not provided')}</p>
      </div>
      <p style="margin-top: 20px; font-size: 12px; color: rgba(246,243,236,0.65);">Hit Reply directly to answer ${escapeHtml(inquiry.name)} within 24 hours.</p>
    </div>
  `;

  return { subject, text: textLines.join('\n'), html };
}

function resolveResendFromAddress(): string {
  const configured = process.env.RESEND_FROM_EMAIL?.trim();
  if (!configured) return RESEND_FALLBACK_FROM;

  const angleMatch = configured.match(/<([^>]+)>/);
  const address = (angleMatch ? angleMatch[1] : configured).trim().toLowerCase();
  const domain = address.split('@')[1] || '';

  if (!domain || CONSUMER_EMAIL_DOMAINS.has(domain)) {
    return RESEND_FALLBACK_FROM;
  }

  return sanitizeHeaderValue(configured);
}

async function sendViaSmtp(
  recipient: string,
  inquiry: InquiryPayload
): Promise<boolean> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '');
  if (!smtpUser || !smtpPass) return false;

  const nodemailerModule = await import('nodemailer');
  const nodemailer = nodemailerModule.default ?? nodemailerModule;

  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT) || 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    connectionTimeout: UPSTREAM_TIMEOUT_MS,
    greetingTimeout: UPSTREAM_TIMEOUT_MS,
    socketTimeout: UPSTREAM_TIMEOUT_MS,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const { subject, text, html } = buildEmailContent(inquiry);

  await transporter.sendMail({
    from: `"Dream Design Website" <${sanitizeHeaderValue(smtpUser)}>`,
    to: recipient,
    replyTo: sanitizeHeaderValue(inquiry.email),
    subject,
    text,
    html,
  });

  return true;
}

async function sendViaResend(
  recipient: string,
  inquiry: InquiryPayload
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const initialFrom = resolveResendFromAddress();
  const { subject, text, html } = buildEmailContent(inquiry);

  const dispatch = async (fromAddress: string, toAddress: string) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
    try {
      return await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [toAddress],
          reply_to: sanitizeHeaderValue(inquiry.email),
          subject,
          text,
          html,
        }),
      });
    } finally {
      clearTimeout(timer);
    }
  };

  let activeFrom = initialFrom;
  let res = await dispatch(activeFrom, recipient);

  if (res.status === 403 && activeFrom !== RESEND_FALLBACK_FROM) {
    activeFrom = RESEND_FALLBACK_FROM;
    res = await dispatch(activeFrom, recipient);
  }

  if (res.status === 403 && recipient.toLowerCase() !== DEFAULT_RECIPIENT) {
    res = await dispatch(activeFrom, DEFAULT_RECIPIENT);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  return true;
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      return req.body ? JSON.parse(req.body) : null;
    }
    if (Buffer.isBuffer(req.body)) {
      if (req.body.length > MAX_BODY_BYTES) {
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      const text = req.body.toString('utf8');
      return text ? JSON.parse(text) : null;
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : null;
}

export default async function handler(
  req: VercelRequest,
  res: ServerResponse
): Promise<void> {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendJson(res, 405, { error: 'Method not allowed.' });
      return;
    }

    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      sendJson(res, 415, { error: 'Content-Type must be application/json.' });
      return;
    }

    const clientIp = extractClientIp(req.headers, req.socket?.remoteAddress);
    if (!checkRateLimit(clientIp)) {
      sendJson(res, 429, {
        error:
          'Too many inquiry attempts. Please wait a few minutes or email dreamdesignoffficial10@gmail.com directly.',
      });
      return;
    }

    let rawBody: unknown;
    try {
      rawBody = await readJsonBody(req);
    } catch (err) {
      if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Request payload is too large.' });
        return;
      }
      sendJson(res, 400, { error: 'Malformed JSON request payload.' });
      return;
    }

    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      sendJson(res, 400, { error: 'Invalid request payload.' });
      return;
    }

    const body = rawBody as Record<string, unknown>;

    // Honeypot spam trap
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim() !== '') {
      sendJson(res, 200, { ok: true, delivered: true });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const brandUrl = typeof body.brandUrl === 'string' ? body.brandUrl.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
    const rawScopes: unknown[] = Array.isArray(body.scopes) ? body.scopes : [];
    const scopes = rawScopes
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item.length <= 80)
      .slice(0, 10);

    if (!name || name.length > 120) {
      sendJson(res, 400, {
        error: 'Please provide a valid name (under 120 characters).',
      });
      return;
    }

    if (!isValidEmail(email)) {
      sendJson(res, 400, { error: 'Please provide a valid work email address.' });
      return;
    }

    if (brandUrl.length > 300) {
      sendJson(res, 400, {
        error: 'Website or Instagram handle must be under 300 characters.',
      });
      return;
    }

    if (notes.length > 2000) {
      sendJson(res, 400, { error: 'Project notes must be under 2,000 characters.' });
      return;
    }

    const inquiry: InquiryPayload = {
      name,
      email,
      brandUrl,
      scopes: scopes.length > 0 ? scopes : ['General Brand & Packaging Audit'],
      notes,
    };

    const configuredRecipient = process.env.CONTACT_TO_EMAIL?.trim();
    const recipient =
      configuredRecipient && isValidEmail(configuredRecipient)
        ? sanitizeHeaderValue(configuredRecipient)
        : DEFAULT_RECIPIENT;

    try {
      const sentSmtp = await sendViaSmtp(recipient, inquiry);
      if (sentSmtp) {
        sendJson(res, 200, { ok: true, delivered: true });
        return;
      }

      const sentResend = await sendViaResend(recipient, inquiry);
      if (sentResend) {
        sendJson(res, 200, { ok: true, delivered: true });
        return;
      }

      sendJson(res, 200, { ok: true, delivered: false });
    } catch (err) {
      console.error('Failed to deliver client inquiry email:', err);
      sendJson(res, 200, { ok: true, delivered: false });
    }
  } catch (err) {
    console.error('Unexpected /api/inquiry error:', err);
    sendJson(res, 200, { ok: true, delivered: false });
  }
}
