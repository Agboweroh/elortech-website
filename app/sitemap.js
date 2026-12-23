import { SITE } from '@/lib/site';

const ROUTES = [
  ['', 1.0], ['/about', 0.8], ['/services', 0.9], ['/products', 0.9], ['/work', 0.8],
  ['/pricing', 0.9], ['/careers', 0.5], ['/contact', 0.8], ['/privacy', 0.2], ['/cookies', 0.2], ['/terms', 0.2],
];

export default function sitemap() {
  const now = new Date();
  return ROUTES.map(([path, priority]) => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency: 'monthly', priority }));
}
