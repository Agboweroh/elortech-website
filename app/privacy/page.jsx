import LegalPage from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="December 2026">
      <p>
        This policy explains how {SITE.legalName} ({SITE.rc}), trading as Elortech, of {SITE.address.street},{' '}
        {SITE.address.city}, {SITE.address.region}, {SITE.address.country} (&quot;we&quot;, &quot;us&quot;) collects and uses personal
        data through elortech.com. We follow the Nigeria Data Protection Act 2023 and, for visitors in the European Union and the
        United Kingdom, the GDPR.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Contact form:</strong> your name, email address, phone number (if you give it), the service and budget you choose, and your message.</li>
        <li><strong>Email, phone and WhatsApp:</strong> whatever you send us when you contact us directly.</li>
        <li><strong>Analytics (only if you accept cookies):</strong> pages visited, approximate location, device and browser type, collected by Google Analytics.</li>
        <li><strong>Server logs:</strong> our hosting provider, Vercel, records IP addresses and request details to keep the site secure and running.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry and prepare a quote or proposal. Legal basis: steps you ask us to take before a contract, and our legitimate interest in answering messages.</li>
        <li>To deliver and support work you hire us for. Legal basis: contract.</li>
        <li>To understand how the site is used and improve it. Legal basis: your consent, which you can withdraw at any time on our <a href="/cookies">cookie page</a>.</li>
        <li>To keep the site secure and meet legal duties. Legal basis: legitimate interest and legal obligation.</li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for advertising.</p>

      <h2>Who we share it with</h2>
      <ul>
        <li>Vercel Inc. (website hosting)</li>
        <li>Resend (delivers contact-form messages to our inbox)</li>
        <li>Google (analytics, only with your consent, and email)</li>
      </ul>
      <p>
        Some of these providers process data outside Nigeria, including in the United States. Where that happens we rely on their
        standard contractual safeguards.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries that do not become projects are deleted within 24 months. Client records are kept for as long as the law
        requires for tax and accounting. Analytics data is kept for 14 months.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct, delete or receive a copy of your personal data, object to or restrict how we use it, and
        withdraw consent at any time. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will reply within 30 days.
        You can also complain to the Nigeria Data Protection Commission, or to your local data protection authority if you are
        in the EU or UK.
      </p>

      <h2>Contact</h2>
      <p>
        {SITE.legalName}, {SITE.address.street}, {SITE.address.city}, {SITE.address.region}, {SITE.address.country}.{' '}
        Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.
      </p>
    </LegalPage>
  );
}
