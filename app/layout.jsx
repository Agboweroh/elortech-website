import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import CookieConsent from '@/components/CookieConsent';
import { SITE } from '@/lib/site';
import './globals.css';


export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Elortech | Websites, apps and software from Nigeria to the world',
    template: '%s | Elortech',
  },
  description:
    'Elortech is a software studio in Jos, Nigeria. We build websites, web and mobile apps, and products like ChurchOS, ElorPOS and ElorBake for clients across Africa, the US, Europe and Asia.',
  applicationName: 'Elortech',
    openGraph: {
    type: 'website',
    siteName: 'Elortech',
    locale: 'en_NG',
    images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'Elortech' }],
  },
  twitter: { card: 'summary_large_image', site: '@elortech', images: ['/img/og.jpg'] },
  alternates: { canonical: '/' },
};

export const viewport = { themeColor: '#0E1730' };

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Elortech',
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/img/logo-dark.webp`,
  foundingDate: SITE.founded,
  email: SITE.email,
  telephone: '+2348168376606',
  identifier: SITE.rc,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.countryCode,
  },
  sameAs: Object.values(SITE.socials),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <CookieConsent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
