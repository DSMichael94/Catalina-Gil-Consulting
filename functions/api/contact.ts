/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Flujo:
 *  1. Valida el cuerpo JSON (nombre, email, servicio, mensaje, honeypot).
 *  2. Verifica Cloudflare Turnstile si TURNSTILE_SECRET_KEY está configurado.
 *  3. Envía el correo con Resend si RESEND_API_KEY, CONTACT_TO_EMAIL y
 *     CONTACT_FROM_EMAIL están configurados; si faltan devuelve 503 para que
 *     el cliente abra el fallback mailto.
 *
 * Variables de entorno: ver .env.example
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

type Lang = 'es' | 'en';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
  lang?: unknown;
  'cf-turnstile-response'?: unknown;
}

const labels: Record<
  Lang,
  {
    subjectPrefix: string;
    noService: string;
    name: string;
    email: string;
    company: string;
    service: string;
    message: string;
    notProvided: string;
    footer: string;
  }
> = {
  es: {
    subjectPrefix: 'Nueva solicitud de contacto',
    noService: 'Sin servicio especificado',
    name: 'Nombre',
    email: 'Email',
    company: 'Empresa',
    service: 'Servicio',
    message: 'Mensaje',
    notProvided: '—',
    footer: 'Enviado desde el formulario de catalinagil.com',
  },
  en: {
    subjectPrefix: 'New contact request',
    noService: 'No service specified',
    name: 'Name',
    email: 'Email',
    company: 'Company',
    service: 'Service',
    message: 'Message',
    notProvided: '—',
    footer: 'Sent from the catalinagil.com contact form',
  },
};

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });

const asString = (value: unknown, maxLength: number): string =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const verifyTurnstile = async (
  secret: string,
  token: string,
  remoteIp: string | null,
): Promise<boolean> => {
  try {
    const body = new FormData();
    body.append('secret', secret);
    body.append('response', token);
    if (remoteIp) body.append('remoteip', remoteIp);

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body },
    );
    if (!res.ok) return false;

    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success === true;
  } catch {
    return false;
  }
};

export const onRequestPost = async ({
  request,
  env,
}: PagesContext): Promise<Response> => {
  try {
    // ── 1. Parseo y validación ──────────────────────────────────────────────
    let payload: ContactPayload;
    try {
      payload = (await request.json()) as ContactPayload;
    } catch {
      return json({ ok: false, error: 'invalid_json' }, 400);
    }

    if (!payload || typeof payload !== 'object') {
      return json({ ok: false, error: 'invalid_payload' }, 400);
    }

    const name = asString(payload.name, 80);
    const email = asString(payload.email, 160);
    const company = asString(payload.company, 120);
    const service = asString(payload.service, 140);
    const message = asString(payload.message, 4000);
    const website = asString(payload.website, 200);
    const lang: Lang = payload.lang === 'en' ? 'en' : 'es';

    // Honeypot: si un bot lo completa, respondemos OK sin enviar nada.
    if (website.length > 0) {
      return json({ ok: true });
    }

    if (name.length < 2) {
      return json({ ok: false, error: 'invalid_name' }, 400);
    }
    if (!isEmail(email)) {
      return json({ ok: false, error: 'invalid_email' }, 400);
    }
    if (message.length < 20) {
      return json({ ok: false, error: 'invalid_message' }, 400);
    }

    // ── 2. Turnstile (opcional en desarrollo, recomendado en producción) ────
    const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim();
    if (turnstileSecret) {
      const token =
        request.headers.get('cf-turnstile-response')?.trim() ||
        asString(payload['cf-turnstile-response'], 2048);

      if (!token) {
        return json({ ok: false, error: 'captcha_required' }, 403);
      }

      const verified = await verifyTurnstile(
        turnstileSecret,
        token,
        request.headers.get('CF-Connecting-IP'),
      );
      if (!verified) {
        return json({ ok: false, error: 'captcha_failed' }, 403);
      }
    }

    // ── 3. Envío por Resend ─────────────────────────────────────────────────
    const apiKey = env.RESEND_API_KEY?.trim();
    const to = env.CONTACT_TO_EMAIL?.trim();
    const from = env.CONTACT_FROM_EMAIL?.trim();

    // Sin configuración de correo → 503 para que el cliente use mailto.
    if (!apiKey || !to || !from) {
      return json({ ok: false, error: 'email_not_configured' }, 503);
    }

    const t = labels[lang];
    const subject = `${t.subjectPrefix} — ${service || t.noService}`;

    const rows: [string, string][] = [
      [t.name, name],
      [t.email, email],
      [t.company, company || t.notProvided],
      [t.service, service || t.notProvided],
    ];

    const rowsHtml = rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:6px 14px 6px 0;color:#6b5e86;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td><td style="padding:6px 0;color:#1f1633;font-weight:600;">${escapeHtml(value)}</td></tr>`,
      )
      .join('');

    const html = `<!doctype html>
<html lang="${lang}">
  <body style="margin:0;padding:24px;background:#f7f5fc;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4ddf5;border-radius:16px;padding:28px;">
      <p style="margin:0 0 18px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6d28d9;">Catalina Gil · Psicometría y Talento Humano</p>
      <h1 style="margin:0 0 18px;font-size:22px;color:#1b0b33;">${escapeHtml(subject)}</h1>
      <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:20px;">${rowsHtml}</table>
      <div style="padding:16px 18px;background:#f5f3ff;border-left:3px solid #a855f7;border-radius:0 10px 10px 0;color:#1f1633;white-space:pre-wrap;">${escapeHtml(message)}</div>
      <p style="margin:22px 0 0;font-size:12px;color:#6b5e86;">${escapeHtml(t.footer)}</p>
    </div>
  </body>
</html>`;

    const text = [
      `${t.name}: ${name}`,
      `${t.email}: ${email}`,
      `${t.company}: ${company || t.notProvided}`,
      `${t.service}: ${service || t.notProvided}`,
      '',
      `${t.message}:`,
      message,
      '',
      t.footer,
    ].join('\n');

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      console.error('Resend error', resendRes.status, await resendRes.text());
      return json({ ok: false, error: 'email_failed' }, 502);
    }

    return json({ ok: true });
  } catch (error) {
    console.error('Unexpected contact error', error);
    return json({ ok: false, error: 'unexpected_error' }, 500);
  }
};
