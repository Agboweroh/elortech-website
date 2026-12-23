import ContactBody from '@/lib/pages/Contact';

export const metadata = {
  title: 'Contact us',
  description: 'Tell us about your project. Call or WhatsApp +234 816 837 6606, email info@elortech.com, or use the form.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact us | Elortech', description: 'Tell us about your project. Call or WhatsApp +234 816 837 6606, email info@elortech.com, or use the form.', url: '/contact' },
};

export default function Page() {
  return <ContactBody />;
}
