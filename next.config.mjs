import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
    // Keep navigated pages in the client-side Router Cache for a while so that
    // pressing "Back" (e.g. detail -> list) restores instantly from cache
    // instead of re-running the server render. Next 15 defaults dynamic to 0s,
    // which is why Back felt as slow as the forward navigation.
    staleTimes: {
      dynamic: 60,
      static: 180
    }
  },
  // Standalone static apps living in public/products/<id>/.
  // Serve each index.html at its clean entry path /products/<id>.
  // Sub-assets (css/js/data) are served directly from public by filename.
  async rewrites() {
    return [
      { source: '/products/nihongo', destination: '/products/nihongo/index.html' },
      { source: '/products/nihongo/', destination: '/products/nihongo/index.html' },
      { source: '/products/hoc-bo-thu', destination: '/products/hoc-bo-thu/index.html' },
      { source: '/products/hoc-bo-thu/', destination: '/products/hoc-bo-thu/index.html' },
      { source: '/products/owner-copilot', destination: '/products/owner-copilot/index.html' },
      { source: '/products/owner-copilot/', destination: '/products/owner-copilot/index.html' },
      { source: '/products/nihongo-flash', destination: 'https://nihongo-flash-five.vercel.app/' },
      { source: '/products/nihongo-flash/', destination: 'https://nihongo-flash-five.vercel.app/' },
      { source: '/products/nihongo-flash/:path*', destination: 'https://nihongo-flash-five.vercel.app/products/nihongo-flash/:path*' },
      // IPA Kids Galaxy (Vite app, build with base '/products/ipa-for-kids/') on its own Vercel project
      { source: '/products/ipa-for-kids', destination: 'https://ipa-for-kids.vercel.app/products/ipa-for-kids' },
      { source: '/products/ipa-for-kids/:path*', destination: 'https://ipa-for-kids.vercel.app/products/ipa-for-kids/:path*' }
    ];
  }
};

export default withNextIntl(nextConfig);
