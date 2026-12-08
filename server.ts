import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DEFAULT_RECIPIENT = 'dreamdesignoffficial10@gmail.com';

// Lightweight in-memory rate limiter (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  // Periodic cleanup to keep memory bounded
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }

  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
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
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email);
}

interface InquiryPayload {
  name: string;
  email: string;
  brandUrl: string;
  scopes: string[];
  notes: string;
}

function buildEmailContent(inquiry: InquiryPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const safeName = sanitizeHeaderValue(inquiry.name);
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

async function sendViaSmtp(
  recipient: string,
  inquiry: InquiryPayload
): Promise<boolean> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '');
  if (!smtpUser || !smtpPass) return false;

  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT) || 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const { subject, text, html } = buildEmailContent(inquiry);

  await transporter.sendMail({
    from: `"Dream Design Website" <${smtpUser}>`,
    to: recipient,
    replyTo: sanitizeHeaderValue(inquiry.email),
    subject,
    text,
    html,
  });

  return true;
}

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

const RESEND_FALLBACK_FROM = 'Dream Design <onboarding@resend.dev>';

function resolveResendFromAddress(): string {
  const configured = process.env.RESEND_FROM_EMAIL?.trim();
  if (!configured) return RESEND_FALLBACK_FROM;

  const angleMatch = configured.match(/<([^>]+)>/);
  const address = (angleMatch ? angleMatch[1] : configured).trim().toLowerCase();
  const domain = address.split('@')[1] || '';

  if (!domain || CONSUMER_EMAIL_DOMAINS.has(domain)) {
    return RESEND_FALLBACK_FROM;
  }

  return configured;
}

async function sendViaResend(
  recipient: string,
  inquiry: InquiryPayload
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const initialFrom = resolveResendFromAddress();
  const { subject, text, html } = buildEmailContent(inquiry);

  const dispatch = async (fromAddress: string, toAddress: string) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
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

  let activeFrom = initialFrom;
  let res = await dispatch(activeFrom, recipient);

  // If a custom domain isn't verified yet in Resend, automatically fall back to onboarding@resend.dev
  if (res.status === 403 && activeFrom !== RESEND_FALLBACK_FROM) {
    activeFrom = RESEND_FALLBACK_FROM;
    res = await dispatch(activeFrom, recipient);
  }

  // If CONTACT_TO_EMAIL differs from the verified Resend account email (dreamdesignoffficial10@gmail.com), retry to DEFAULT_RECIPIENT
  if (res.status === 403 && recipient.toLowerCase() !== DEFAULT_RECIPIENT) {
    res = await dispatch(activeFrom, DEFAULT_RECIPIENT);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  return true;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/inquiry/status', (_req: Request, res: Response) => {
    const hasSmtp = Boolean(
      process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.replace(/\s+/g, '')
    );
    const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
    res.status(200).json({
      configured: hasSmtp || hasResend,
      transport: hasSmtp ? 'smtp' : hasResend ? 'resend' : 'mailto_fallback',
    });
  });

  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error:
          'Too many inquiry attempts. Please wait a few minutes or email dreamdesignoffficial10@gmail.com directly.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Honeypot spam trap — silently accept without sending mail
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim() !== '') {
      res.status(200).json({ ok: true, delivered: true });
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
      res.status(400).json({ error: 'Please provide a valid name (under 120 characters).' });
      return;
    }

    if (!email || email.length > 200 || !isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid work email address.' });
      return;
    }

    if (brandUrl.length > 300) {
      res.status(400).json({ error: 'Website or Instagram handle must be under 300 characters.' });
      return;
    }

    if (notes.length > 2000) {
      res.status(400).json({ error: 'Project notes must be under 2,000 characters.' });
      return;
    }

    const inquiry: InquiryPayload = {
      name,
      email,
      brandUrl,
      scopes: scopes.length > 0 ? scopes : ['General Brand & Packaging Audit'],
      notes,
    };

    const recipient = sanitizeHeaderValue(
      process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT
    );

    try {
      const sentSmtp = await sendViaSmtp(recipient, inquiry);
      if (sentSmtp) {
        res.status(200).json({ ok: true, delivered: true, transport: 'smtp' });
        return;
      }

      const sentResend = await sendViaResend(recipient, inquiry);
      if (sentResend) {
        res.status(200).json({ ok: true, delivered: true, transport: 'resend' });
        return;
      }

      // Neither SMTP nor Resend secrets configured yet — let frontend offer 1-click pre-filled email handoff
      res.status(200).json({
        ok: true,
        delivered: false,
        transport: 'mailto_fallback',
      });
    } catch (err) {
      console.error('Failed to deliver client inquiry email:', err);
      res.status(200).json({
        ok: true,
        delivered: false,
        transport: 'mailto_fallback',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dream Design server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
