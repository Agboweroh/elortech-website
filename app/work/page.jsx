import WorkBody from '@/lib/pages/Work';

export const metadata = {
  title: 'Our work',
  description: 'Recent websites and products we have launched, and what our clients say about working with us.',
  alternates: { canonical: '/work' },
  openGraph: { title: 'Our work | Elortech', description: 'Recent websites and products we have launched, and what our clients say about working with us.', url: '/work' },
};

export default function Page() {
  return <WorkBody />;
}
