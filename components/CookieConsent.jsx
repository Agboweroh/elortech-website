'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

const KEY = 'elortech-cookie-consent';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

function read() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function write(v) {
  try { localStorage.setItem(KEY, v); } catch {}
}

// Asks before loading Google Analytics (GDPR / Nigeria Data Protection Act).
// Nothing is shown and nothing loads if NEXT_PUBLIC_GA_ID is not set.
export default function CookieConsent() {
  const [choice, setChoice] = useState(undefined); // undefined = not read yet

  useEffect(() => {
    setChoice(read());
    const reopen = () => setChoice(null);
    window.addEventListener('elortech:cookie-settings', reopen);
    return () => window.removeEventListener('elortech:cookie-settings', reopen);
  }, []);

  if (!GA_ID || choice === undefined) return null;

  function decide(v) {
    const before = read();
    write(v);
    if (v === 'denied' && before === 'granted') {
      window.location.reload(); // unload analytics already running
      return;
    }
    setChoice(v);
  }

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice !== 'granted' && choice !== 'denied' && (
        <div className="cookie-banner" role="dialog" aria-label="Cookie choice">
          <p>
            We use analytics cookies to see which pages help visitors, but only if you agree. Read our{' '}
            <a href="/cookies">cookie policy</a>.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => decide('denied')} style={{ background: 'transparent', color: '#F7F6F2', border: '1.5px solid #3A4A6B' }}>
              Reject
            </button>
            <button type="button" onClick={() => decide('granted')} style={{ background: '#E8A33D', color: '#0E1730', border: 0 }}>
              Accept analytics
            </button>
          </div>
        </div>
      )}
    </>
  );
}
