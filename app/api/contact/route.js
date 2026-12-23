// Contact form endpoint. Sends the enquiry to CONTACT_TO through Resend.
const hits = new Map(); // simple per-instance rate limit: 5 messages per IP per 10 minutes
const WINDOW = 10 * 60 * 1000;

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Bots: filled the hidden field, or submitted faster than a person can type.
  if (body.company_website || Number(body.elapsed) < 3000) {
    return Response.json({ ok: true });
  }

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) {
    return Response.json({ error: 'Too many messages in a short time.' }, { status: 429 });
  }

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const phone = clip(body.phone, 40);
  const service = clip(body.service, 80);
  const budget = clip(body.budget, 80);
  const details = clip(body.details, 5000);

  if (!name || !details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please fill in your name, a valid email and your project details.' }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json({ error: 'Our form is not connected yet.' }, { status: 503 });
  }

  const rows = [['Name', name], ['Email', email], ['Phone', phone || '—'], ['Service', service], ['Budget', budget]];
  const html = `<h2 style="font-family:Arial,sans-serif">New enquiry from elortech.com</h2>
<table style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#555">${k}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`)
    .join('')}</table>
<p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap;margin-top:16px">${esc(details)}</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${details}`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Elortech Website <website@elortech.com>',
      to: [process.env.CONTACT_TO || 'info@elortech.com'],
      reply_to: email,
      subject: `New enquiry: ${service} — ${name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return Response.json({ error: 'We could not send your message.' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
