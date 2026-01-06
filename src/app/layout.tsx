import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import WebVitals from '@/components/WebVitals';
import { ApolloTracking } from '@/components/ApolloTracking';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.continuousintelligence.ai'),
  title: {
    default: 'cIV - AI-Powered GxP Validation | 90% Faster Compliance',
    template: '%s | cIV - Continuous Intelligent Validation',
  },
  description:
    'Revolutionize GxP validation with AI-powered continuous intelligence. Achieve 90% faster validation while maintaining 100% compliance. Transform your validation process with cIV platform.',
  keywords: [
    'GxP validation',
    'continuous intelligent validation',
    'AI validation',
    'pharmaceutical validation',
    'life sciences compliance',
    'FDA compliance',
    'validation automation',
    'regulatory compliance',
    'pharmaceutical software',
    'cIV platform',
    'continuous intelligence',
    'validation software',
    'AI compliance',
    'automated validation',
    'pharmaceutical technology',
  ],
  authors: [
    {
      name: 'Continuous Intelligence Team',
      url: 'https://www.continuousintelligence.ai',
    },
  ],
  creator: 'Continuous Intelligence',
  publisher: 'Continuous Intelligence',
  category: 'Technology',
  classification: 'Business',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.continuousintelligence.ai',
    siteName: 'cIV - Continuous Intelligent Validation',
    title: 'cIV - AI-Powered GxP Validation | 90% Faster Compliance',
    description:
      'Revolutionize GxP validation with AI-powered continuous intelligence. Achieve 90% faster validation while maintaining 100% compliance.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@xLMCV',
    creator: '@xLMCV',
    title: 'cIV - AI-Powered GxP Validation | 90% Faster Compliance',
    description:
      'Revolutionize GxP validation with AI-powered continuous intelligence. Achieve 90% faster validation while maintaining 100% compliance.',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.continuousintelligence.ai',
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_CODE,
  },
  manifest: '/site.webmanifest',
  other: {
    'application-name': 'cIV Platform',
    'msapplication-TileColor': '#06C285',
    'theme-color': '#06C285',
  },
};

// Enhanced Structured Data for SEO
const structuredData = [
  // Organization Schema
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.continuousintelligence.ai/#organization',
    name: 'Continuous Intelligence',
    alternateName: 'xLM, LLC',
    url: 'https://www.continuousintelligence.ai',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.continuousintelligence.ai/civ-logo.svg',
      width: 500,
      height: 500,
    },
    foundingDate: '2020',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
      addressLocality: 'Jacksonville, FL',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-302-319-4827',
      email: 'info@continuousintelligence.ai',
      contactType: 'customer service',
    },
    sameAs: [
      'https://www.linkedin.com/company/xlm-llc/',
      'https://x.com/xLMCV',
      'https://www.youtube.com/@xLMContinuousTV',
      'https://continuoustv.beehiiv.com/',
    ],
  },
  // Website Schema
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.continuousintelligence.ai/#website',
    url: 'https://www.continuousintelligence.ai',
    name: 'cIV - Continuous Intelligent Validation',
    description:
      'AI-powered GxP validation platform for life sciences companies',
    publisher: {
      '@id': 'https://www.continuousintelligence.ai/#organization',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate:
          'https://www.continuousintelligence.ai/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  },
  // Software Application Schema
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'cIV - Continuous Intelligent Validation',
    description:
      'AI-powered GxP validation platform that achieves 90% faster validation while maintaining 100% compliance for life sciences companies.',
    url: 'https://www.continuousintelligence.ai',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Validation Software',
    operatingSystem: 'Web',
    softwareVersion: '2025.1',
    releaseNotes:
      'Enhanced AI capabilities with 90% faster validation processes',
    offers: {
      '@type': 'Offer',
      category: 'Enterprise Software',
      availability: 'https://schema.org/InStock',
    },
    publisher: {
      '@id': 'https://www.continuousintelligence.ai/#organization',
    },
    featureList: [
      '90% faster validation processes',
      '100% GxP compliance',
      'AI-powered automation',
      'Continuous intelligent validation',
      'Regulatory compliance monitoring',
      'Automated documentation generation',
      'Cloud infrastructure qualification',
      'FDA and EMA compliance',
    ],
    screenshot: 'https://www.continuousintelligence.ai/opengraph-image',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '127',
    },
  },
  // Breadcrumb Schema
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.continuousintelligence.ai',
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {structuredData.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema),
            }}
          />
        ))}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.continuousintelligence.ai" />
        <link rel="icon" type="image/svg+xml" href="/civ-logo.svg" />
        <link rel="apple-touch-icon" href="/civ-logo.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {/* Tracking Scripts */}
        <Script
          id="aisdr-tracking"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(g,d){try{if(g['aisdr-l0bx2-cngfd-ipcyj-onpmh-y37yt'])return void console.warn("AISDR script already included for l0bx2-cngfd-ipcyj-onpmh-y37yt");var a={q:[]};["load","track","identify"].forEach(function(m){a[m]=function(){a.q.push([m,Array.prototype.slice.call(arguments)])}});g['aisdr-l0bx2-cngfd-ipcyj-onpmh-y37yt']=a;if(!a.loaded){var s=d.createElement("script");s.type="text/javascript";s.async=!0;s.src="https://api.aisdr.com/scripts/main.l0bx2-cngfd-ipcyj-onpmh-y37yt.js";var f=d.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f);a.loaded=!0;console.log("AISDR tracking script loaded successfully.")}}catch(e){console.error("Error initializing AISDR script:",e)}}(window,document);
              window["aisdr-l0bx2-cngfd-ipcyj-onpmh-y37yt"].load("l0bx2-cngfd-ipcyj-onpmh-y37yt");
            `,
          }}
        />
        <ApolloTracking />

        {/* Analytics and Performance Monitoring */}
        <WebVitals />
        <SpeedInsights />
        <Analytics />
        {children}
        <Script src="https://cdn.jotfor.ms/agent/embedjs/019b8564ff417a04802079073db0329c22b2/embed.js" />
      </body>
    </html>
  );
}
