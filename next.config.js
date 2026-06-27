/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimize package imports to reduce bundle size
  modularizeImports: {
    '@heroicons/react/24/outline': {
      transform: '@heroicons/react/24/outline/{{member}}',
    },
    '@heroicons/react/24/solid': {
      transform: '@heroicons/react/24/solid/{{member}}',
    },
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },
  experimental: {
    // Optimize CSS loading
    optimizeCss: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
    // Use only WebP - AVIF takes 50% longer to encode and doubles cache storage
    formats: ['image/webp'],
    // Optimized device sizes for responsive images
    deviceSizes: [375, 640, 828, 1080, 1280, 1920],
    // Optimized image sizes for fixed-width images
    imageSizes: [48, 96, 128, 256, 384],
    // Cache images for 31 days
    minimumCacheTTL: 2678400,
    // Quality setting - 75 is default and good balance
    qualities: [75],
  },
  compress: true,
  poweredByHeader: false,
  // Proxy Supabase requests through Vercel to bypass ISP DNS issues
  // Browser requests go to /supabase-proxy/* → Vercel forwards to supabase.co
  // Safe to keep permanently — works even after DNS is fixed
  async rewrites() {
    return [
      {
        source: '/supabase-proxy/:path*',
        destination: 'https://mbukyorzigbsrnllesbs.supabase.co/:path*',
      },
    ]
  },
  // SINGLE headers function (merged from duplicate definitions)
  async headers() {
    return [
      {
        // Service Worker - NO CACHING to ensure updates
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        // Cache static assets in public folder (logo, section titles, etc)
        source: '/section-titles/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache logo
        source: '/gurtoy-logo.:ext(png|webp)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache optimized images for 31 days with stale-while-revalidate
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2678400, stale-while-revalidate=31536000',
          },
        ],
      },
      {
        // Security headers for all routes
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://checkout.razorpay.com https://www.googletagmanager.com https://connect.facebook.net https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; media-src 'self' https://*.supabase.co https://admin.gurtoy.in blob:; connect-src 'self' https://*.supabase.co https://admin.gurtoy.in https://api.razorpay.com https://lumberjack.razorpay.com https://www.google-analytics.com https://www.facebook.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://capig.stape.pw https://g3a3d23a843794-hgy3ps6pca-an.a.run.app; frame-src https://checkout.razorpay.com https://api.razorpay.com https://www.facebook.com https://www.youtube.com https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
