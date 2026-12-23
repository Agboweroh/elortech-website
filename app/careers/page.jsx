import CareersBody from '@/lib/pages/Careers';

export const metadata = {
  title: 'Careers',
  description: 'Join the Elortech talent pool. We will contact you when a role that fits you opens.',
  alternates: { canonical: '/careers' },
  openGraph: { title: 'Careers | Elortech', description: 'Join the Elortech talent pool. We will contact you when a role that fits you opens.', url: '/careers' },
};

export default function Page() {
  return <CareersBody />;
}
