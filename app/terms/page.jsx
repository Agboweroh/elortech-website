import LegalPage from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Terms of use', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="December 2026">
      <p>
        These terms cover your use of elortech.com, run by {SITE.legalName} ({SITE.rc}), a company registered in Nigeria. By
        using the site you agree to them.
      </p>

      <h2>Information on this site</h2>
      <p>
        We work to keep prices, product details and other information accurate, but they can change without notice. Prices
        shown are starting points. A project or subscription is only agreed once we confirm it with you in writing or you sign
        up inside the product.
      </p>

      <h2>Our products</h2>
      <p>
        ChurchOS, ElorPOS, ElorBake and ElorPra have their own terms, shown when you sign up. Those terms apply to your use of
        each product.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Elortech name, logo, text and design of this site belong to {SITE.legalName}. Screenshots of client websites remain the
        property of their owners. You may not copy or reuse site content without our written permission.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to client sites and our product sites. We are not responsible for the content of sites we do not run.</p>

      <h2>Liability</h2>
      <p>
        The site is provided as it is. As far as the law allows, we are not liable for any loss caused by using it or relying on
        its content. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>

      <h2>Contact</h2>
      <p>
        {SITE.address.street}, {SITE.address.city}, {SITE.address.region}, {SITE.address.country} ·{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={SITE.phoneHref}>{SITE.phone}</a>
      </p>
    </LegalPage>
  );
}
