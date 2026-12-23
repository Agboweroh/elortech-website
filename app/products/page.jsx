import ProductsBody from '@/lib/pages/Products';

export const metadata = {
  title: 'Products',
  description: 'ChurchOS, ElorPOS, ElorBake and ElorPra: software we built for churches, shops, bakeries and growing businesses.',
  alternates: { canonical: '/products' },
  openGraph: { title: 'Products | Elortech', description: 'ChurchOS, ElorPOS, ElorBake and ElorPra: software we built for churches, shops, bakeries and growing businesses.', url: '/products' },
};

export default function Page() {
  return <ProductsBody />;
}
