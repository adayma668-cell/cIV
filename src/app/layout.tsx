import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
      title: 'cIV - Continuous Intelligence Validation',
      description:
        'A modern platform for continuous intelligence validation and analytics',
  keywords: [
      'continuous intelligence',
      'validation',
      'analytics',
      'data',
    'AI',
    'machine learning',
    ],
    authors: [{ name: 'cIV Team' }],
    openGraph: {
    title: 'cIV - Continuous Intelligence Validation',
      description:
      'A modern platform for continuous intelligence validation and analytics',
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
    title: 'cIV - Continuous Intelligence Validation',
      description:
      'A modern platform for continuous intelligence validation and analytics',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    manifest: '/site.webmanifest',
  };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
