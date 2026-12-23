import PricingBody from '@/lib/pages/Pricing';

export const metadata = {
  title: 'Pricing and hosting',
  description: 'Website plans from $250 and managed hosting from $20 a month with a 99.9% uptime target.',
  alternates: { canonical: '/pricing' },
  openGraph: { title: 'Pricing and hosting | Elortech', description: 'Website plans from $250 and managed hosting from $20 a month with a 99.9% uptime target.', url: '/pricing' },
};

export default function Page() {
  return <PricingBody />;
}
