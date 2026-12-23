import Link from 'next/link';

const LINKS = [
  ['home', 'Home', '/'],
  ['about', 'About', '/about'],
  ['services', 'Services', '/services'],
  ['products', 'Products', '/products'],
  ['work', 'Work', '/work'],
  ['pricing', 'Pricing', '/pricing'],
  ['careers', 'Careers', '/careers'],
];

function Links({ active, className }) {
  return (
    <nav aria-label="Main" className={className}>
      {LINKS.map(([id, label, href]) => (
        <Link key={id} href={href} aria-current={id === active ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

const CTA = {
  background: '#E8A33D', color: '#0E1730', padding: '11px 22px', borderRadius: 999, fontWeight: 600,
  fontSize: 16, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center',
};

export default function Nav({ active = 'home', transparent = false }) {
  return (
    <header
      className="dark"
      style={{
        position: 'relative', zIndex: 10,
        background: transparent ? 'transparent' : '#0E1730',
        fontFamily: 'var(--font-body), Arial, sans-serif',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: transparent ? '24px 20px' : '14px 20px', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" aria-label="Elortech home">
          <img src="/img/logo-light.webp" alt="Elortech" width={124} height={64} style={{ height: transparent ? 64 : 60, width: 'auto', display: 'block' }} />
        </Link>
        <Links active={active} className="nav-links desktop" />
        <Link className="btn nav-cta desktop" href="/contact" style={CTA}>Start a project</Link>
        <details className="nav-toggle">
          <summary aria-label="Open menu">Menu</summary>
          <Links active={active} className="nav-links" />
          <Link className="btn" href="/contact" style={{ ...CTA, marginTop: 8 }}>Start a project</Link>
        </details>
      </div>
    </header>
  );
}
