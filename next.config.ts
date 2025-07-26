import { withSentryConfig } from '@sentry/nextjs';
import withBundleAnalyzer from '@next/bundle-analyzer';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      'www.continuousintelligence.ai',
      'continuousintelligence.ai',
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Performance optimizations for Next.js 15
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Enable experimental features for better SEO and performance
  experimental: {
    // Optimize package imports for better performance
    optimizePackageImports: ['lucide-react', 'date-fns'],
  },
  
  // Turbo configuration (stable in Next.js 15)
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  
  // Webpack optimizations
  webpack: (config, { dev, isServer }) => {
    // Optimize bundle size
    if (!dev && !isServer) {
      config.optimization.splitChunks.cacheGroups.commons = {
        name: 'commons',
        chunks: 'initial',
        minChunks: 2,
      };
    }
    
    return config;
  },
  
  // Headers for better SEO and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
    ];
  },
  
  // Redirects for SEO
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

// Only apply Sentry in production to avoid development issues
const config =
  process.env.NODE_ENV === 'production'
    ? withSentryConfig(
        bundleAnalyzer(
          withSentryConfig(nextConfig, {
            org: 'xlm-continuous-intelligence',
            project: 'javascript-nextjs',
            silent: !process.env.CI,
            widenClientFileUpload: true,
            tunnelRoute: '/monitoring',
            disableLogger: true,
            automaticVercelMonitors: true,
          })
        ),
        {
          org: 'xlm-continuous-intelligence',
          project: 'javascript-nextjs',
          silent: !process.env.CI,
          widenClientFileUpload: true,
          tunnelRoute: '/monitoring',
          disableLogger: true,
          automaticVercelMonitors: true,
        }
      )
    : bundleAnalyzer(nextConfig);

export default config;
