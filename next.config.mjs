/** @type {import('next').NextConfig} */
const old = ['about', 'services', 'products', 'pricing', 'contact'];

const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...old.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
      { source: '/hosting', destination: '/pricing#hosting', permanent: true },
      { source: '/hosting.html', destination: '/pricing#hosting', permanent: true },
      { source: '/jobs', destination: '/careers', permanent: true },
      { source: '/jobs.html', destination: '/careers', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
        ],
      },
    ];
  },
};

export default nextConfig;
