'use client';

import { useEffect, useRef, useState } from 'react';

const FIELD = { font: '400 16px var(--font-body), Arial, sans-serif', padding: '14px 16px', minHeight: 48, border: '1.5px solid #C9C3B4', borderRadius: 12, background: '#FFFFFF', color: '#14213D' };
const LABEL = { display: 'flex', flexDirection: 'column', gap: 8, fontWeight: 600, fontSize: 15 };
const SERVICES = ['Web Development', 'Mobile App Development', 'SEO & Marketing', 'Hosting & Maintenance', 'UX/UI Design', 'Brand Identity', 'Enterprise Software', 'A product demo', 'Other / Not sure'];
const BUDGETS = ['Under $500', '$500 – $2,000', '$2,000 – $5,000', '$5,000 – $20,000', '$20,000+'];

export default function ContactForm() {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [message, setMessage] = useState('');
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data.elapsed = Date.now() - started.current;
    setState('sending');
    setMessage('');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setState('sent');
        form.reset();
      } else {
        setState('error');
        setMessage(json.error || 'Something went wrong.');
      }
    } catch {
      setState('error');
      setMessage('We could not reach the server.');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" style={{ background: '#FDFCF9', border: '1px solid #1F6B4A', borderRadius: 22, padding: 40 }}>
        <h2 style={{ fontSize: 32 }}>Thank you, your message is on its way.</h2>
        <p style={{ marginTop: 12, color: '#4A5568', fontSize: 18 }}>We reply within 24 hours on working days. For anything urgent, message us on <a href="https://wa.me/2348168376606">WhatsApp</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="reveal" style={{ background: '#FDFCF9', border: '1px solid #D9D5CA', borderRadius: 22, padding: 'clamp(24px, 4vw, 40px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 20 }}>
      <label style={LABEL}>Full name *<input name="name" type="text" required maxLength={120} autoComplete="name" style={FIELD} /></label>
      <label style={LABEL}>Email address *<input name="email" type="email" required maxLength={200} autoComplete="email" style={FIELD} /></label>
      <label style={LABEL}>Phone (optional)<input name="phone" type="tel" maxLength={40} autoComplete="tel" style={FIELD} /></label>
      <label style={LABEL}>Service needed<select name="service" style={FIELD}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label style={LABEL}>Budget range<select name="budget" style={FIELD}>{BUDGETS.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label style={{ ...LABEL, gridColumn: '1 / -1' }}>Project details *<textarea name="details" rows={5} required maxLength={5000} style={{ ...FIELD, resize: 'vertical' }} /></label>
      {/* Spam trap: hidden from people, filled in by bots */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>Company website<input name="company_website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p style={{ gridColumn: '1 / -1', fontSize: 14, color: '#4A5568' }}>We use your details only to reply to you. See our <a href="/privacy">privacy policy</a>.</p>
      <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <button type="submit" className="btn" disabled={state === 'sending'} style={{ font: '600 16px var(--font-body), Arial, sans-serif', background: '#E8A33D', color: '#0E1730', border: 0, padding: '15px 30px', borderRadius: 999, cursor: 'pointer', minHeight: 48, opacity: state === 'sending' ? 0.7 : 1 }}>
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {state === 'error' && (
          <p role="alert" style={{ color: '#9B2C2C', fontSize: 15, flex: '1 1 280px' }}>
            {message} Please email <a href="mailto:info@elortech.com">info@elortech.com</a> or message us on <a href="https://wa.me/2348168376606">WhatsApp</a>.
          </p>
        )}
      </div>
    </form>
  );
}
