import ServicesBody from '@/lib/pages/Services';

export const metadata = {
  title: 'Services',
  description: 'Web development, mobile apps, UX/UI design, branding, SEO and managed hosting from one team.',
  alternates: { canonical: '/services' },
  openGraph: { title: 'Services | Elortech', description: 'Web development, mobile apps, UX/UI design, branding, SEO and managed hosting from one team.', url: '/services' },
};

export default function Page() {
  return <ServicesBody />;
}
