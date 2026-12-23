import AboutBody from '@/lib/pages/About';

export const metadata = {
  title: 'About us',
  description: 'Founded in 2019 in Jos, Nigeria, Elortech builds websites, apps and software for organisations across Africa, the US, Europe and Asia.',
  alternates: { canonical: '/about' },
  openGraph: { title: 'About us | Elortech', description: 'Founded in 2019 in Jos, Nigeria, Elortech builds websites, apps and software for organisations across Africa, the US, Europe and Asia.', url: '/about' },
};

export default function Page() {
  return <AboutBody />;
}
