import Link from 'next/link';
import { SITE } from '@/lib/site';

const col = { marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 };
const plain = { textDecoration: 'none' };

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="dark" style={{ background: '#0E1730', color: '#C9D2E3', fontFamily: 'var(--font-body), Arial, sans-serif', fontSize: 15, lineHeight: 1.6 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 20px 40px', display: 'flex', flexWrap: 'wrap', gap: 48, justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 300px', maxWidth: 360 }}>
          <img src="/img/logo-light.webp" alt="Elortech" width={163} height={84} style={{ height: 84, width: 'auto', display: 'block' }} />
          <p style={{ marginTop: 12 }}>Websites, apps and software products, built in Nigeria for clients across Africa, the US, Europe and Asia.</p>
        </div>
        <div>
          <p style={{ color: '#F7F6F2', fontWeight: 600 }}>Company</p>
          <p style={col}>
            <Link href="/about" style={plain}>About</Link>
            <Link href="/services" style={plain}>Services</Link>
            <Link href="/work" style={plain}>Work</Link>
            <Link href="/pricing" style={plain}>Pricing and hosting</Link>
            <Link href="/careers" style={plain}>Careers</Link>
            <Link href="/contact" style={plain}>Contact</Link>
          </p>
        </div>
        <div>
          <p style={{ color: '#F7F6F2', fontWeight: 600 }}>Products</p>
          <p style={col}>
            <a href="https://elorchurchos.org" style={plain}>ChurchOS</a>
            <a href="https://elorpos.com" style={plain}>ElorPOS</a>
            <a href="https://elorbake.org" style={plain}>ElorBake</a>
            <a href="https://www.elorpra.org" style={plain}>ElorPra</a>
          </p>
        </div>
        <div>
          <p style={{ color: '#F7F6F2', fontWeight: 600 }}>Contact</p>
          <address style={{ ...col, fontStyle: 'normal' }}>
            <a href={SITE.phoneHref} style={plain}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} style={plain}>{SITE.email}</a>
            <a href={SITE.whatsapp} style={plain}>WhatsApp</a>
            <span>{SITE.address.street}, {SITE.address.city}, {SITE.address.region}, {SITE.address.country}</span>
          </address>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 20px 32px', borderTop: '1px solid #2E3D5E', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', fontSize: 14 }}>
        <p>© {year} {SITE.legalName} · {SITE.rc} · Registered in Nigeria. All rights reserved.</p>
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          <a href={SITE.socials.linkedin} style={plain} rel="noopener">LinkedIn</a>
          <a href={SITE.socials.x} style={plain} rel="noopener">X</a>
          <a href={SITE.socials.instagram} style={plain} rel="noopener">Instagram</a>
          <a href={SITE.socials.facebook} style={plain} rel="noopener">Facebook</a>
          <Link href="/privacy" style={plain}>Privacy</Link>
          <Link href="/cookies" style={plain}>Cookies</Link>
          <Link href="/terms" style={plain}>Terms</Link>
        </p>
      </div>
    </footer>
  );
}
