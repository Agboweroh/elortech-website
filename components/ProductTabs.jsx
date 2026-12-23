'use client';

import { useState } from 'react';

const PRODUCTS = [
  { id: 'churchos', name: 'ChurchOS', status: 'Live', statusColor: '#1F6B4A', line: 'Members, giving, events and communication for churches and ministry networks, with a dashboard for every branch.', href: 'https://elorchurchos.org', cta: 'Visit ChurchOS', points: ['One dashboard across all your branches', 'Follow up members on WhatsApp and SMS', 'Track giving and pledges by branch'] },
  { id: 'elorpos', name: 'ElorPOS', status: 'Live · 7-day free trial', statusColor: '#1F6B4A', line: 'One point of sale for sales, stock, purchases, money and people, shaped for the business you run: pharmacies, retail stores and supermarkets, hotels, and restaurants.', href: 'https://elorpos.com', cta: 'Start free trial', img: '/img/elorpos.webp', imgAlt: 'ElorPOS website: choose pharmacy, retail, hotel or restaurant', points: ['Pharmacies: batch and expiry tracking, controlled-drug register', 'Retail and supermarkets: reorder alerts, fast checkout, many branches', 'Hotels and restaurants: bookings, guest folios, table tabs and a kitchen display', 'Runs in any web browser, with no special hardware'] },
  { id: 'bakery', name: 'ElorBake', status: 'New · 14-day free trial', statusColor: '#8F530A', line: 'Runs your whole bakery from one place: the till, the oven, the store, distributors, deliveries and your books. Keeps selling when the network drops.', href: 'https://elorbake.org', cta: 'Start free trial', img: '/img/elorbake-site.webp', imgAlt: 'ElorBake website homepage', points: ['Works offline on your tills: Windows, Mac, web and phone', 'Shows the real cost and margin of every loaf', 'Plans from ₦15,000 per outlet a month'] },
  { id: 'elorpra', name: 'ElorPra', status: 'Beta', statusColor: '#4A5568', line: 'HR, finance, CRM and WhatsApp orders in one place for growing SMEs.', href: 'https://elorpra.org', cta: 'Learn more', points: ['Staff, payroll and finance together', 'Take orders straight from WhatsApp', 'Built for Nigerian tax and payments'] },
];

const TAB = { font: '600 16px var(--font-body), Arial, sans-serif', padding: '12px 24px', minHeight: 44, borderRadius: 999, cursor: 'pointer', transition: 'background .25s, color .25s' };

export default function ProductTabs() {
  const [tab, setTab] = useState('churchos');
  const p = PRODUCTS.find((x) => x.id === tab);

  function onKey(e, i) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : PRODUCTS.length - 1)) % PRODUCTS.length;
    setTab(PRODUCTS[next].id);
    document.getElementById(`tab-${PRODUCTS[next].id}`)?.focus();
  }

  return (
    <>
      <div role="tablist" aria-label="Products" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 40 }}>
        {PRODUCTS.map((x, i) => {
          const on = x.id === tab;
          return (
            <button
              key={x.id}
              id={`tab-${x.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="product-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setTab(x.id)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ ...TAB, border: `1.5px solid ${on ? '#14213D' : '#C9C3B4'}`, background: on ? '#14213D' : 'transparent', color: on ? '#F7F6F2' : '#14213D' }}
            >
              {x.name}
            </button>
          );
        })}
      </div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="reveal" style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 40, background: '#FDFCF9', border: '1px solid #D9D5CA', borderRadius: 28, padding: 48 }}>
        {p.img && (
          <img key={p.img} src={p.img} alt={p.imgAlt} loading="lazy" style={{ flex: '1 1 100%', width: '100%', aspectRatio: '2.2 / 1', objectFit: 'cover', objectPosition: 'top', borderRadius: 18, border: '1px solid #D9D5CA', animation: 'rise .6s cubic-bezier(.2,.7,.2,1) both' }} />
        )}
        <div style={{ flex: '999 1 420px', minWidth: 0 }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: p.statusColor }}>● {p.status}</p>
          <h3 style={{ fontSize: 40, marginTop: 8 }}>{p.name}</h3>
          <p style={{ fontSize: 20, color: '#4A5568', marginTop: 12, maxWidth: 560 }}>{p.line}</p>
          <a className="btn" href={p.href} style={{ display: 'inline-block', marginTop: 28, background: '#14213D', color: '#F7F6F2', padding: '14px 26px', borderRadius: 999, fontWeight: 600, textDecoration: 'none' }}>{p.cta}</a>
        </div>
        <ul style={{ flex: '1 1 min(320px, 100%)', listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {p.points.map((pt) => (
            <li key={pt} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: '#F3EFE6', borderRadius: 16, padding: '18px 20px', fontSize: 17 }}>
              <span aria-hidden="true" style={{ color: '#8F530A', fontWeight: 700 }}>✓</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
