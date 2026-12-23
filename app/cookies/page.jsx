import LegalPage from '@/components/LegalPage';
import CookieSettingsButton from '@/components/CookieSettingsButton';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Cookie policy', alternates: { canonical: '/cookies' } };

export default function Cookies() {
  return (
    <LegalPage title="Cookie policy" updated="December 2026">
      <p>Cookies are small files a website saves in your browser. This page explains the ones elortech.com uses.</p>

      <h2>Cookies we always use</h2>
      <p>
        We save your cookie choice in your browser&apos;s local storage so we don&apos;t ask you again on every page. This is needed
        for the site to respect your choice and does not track you.
      </p>

      <h2>Cookies we only use with your consent</h2>
      <p>
        If you click &quot;Accept analytics&quot;, Google Analytics sets cookies (named <code>_ga</code> and <code>_ga_*</code>) to count
        visits and see which pages are useful. They last up to 2 years. If you click &quot;Reject&quot;, or ignore the banner, these
        cookies are never set.
      </p>

      <h2>Change your choice</h2>
      <p>You can change your mind at any time with the button below, or by clearing cookies in your browser.</p>
      <CookieSettingsButton />

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <a href="/privacy">privacy policy</a>.
      </p>
    </LegalPage>
  );
}
