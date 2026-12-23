import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Nav active="" />
      <section style={{ maxWidth: 820, margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8F530A' }}>Error 404</p>
        <h1 style={{ fontSize: 52, lineHeight: 1.08, marginTop: 12 }}>We couldn&apos;t find that page.</h1>
        <p style={{ fontSize: 19, color: '#4A5568', marginTop: 16 }}>It may have moved when we redesigned the site.</p>
        <p style={{ marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn" href="/" style={{ background: '#14213D', color: '#F7F6F2', padding: '14px 26px', borderRadius: 999, fontWeight: 600, textDecoration: 'none' }}>Go to the homepage</Link>
          <Link href="/contact" style={{ border: '2px solid #14213D', padding: '12px 24px', borderRadius: 999, fontWeight: 600, textDecoration: 'none' }}>Contact us</Link>
        </p>
      </section>
      <Footer />
    </>
  );
}
