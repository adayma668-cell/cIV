import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Home, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found - 404 | cIV',
  description:
    'The page you are looking for does not exist. Discover our AI-powered GxP validation solutions.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page Not Found',
    description: 'The requested page could not be found.',
    url: 'https://www.continuousintelligence.ai/404',
    mainEntity: {
      '@type': 'Thing',
      name: 'Error 404',
      description: 'Page not found error',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* Error Code */}
          <div className="mb-8">
            <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              404
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved. Let&apos;s get you back on track to discover our AI-powered
              GxP validation solutions.
            </p>
          </div>

          {/* Navigation Options */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-full bg-[#06C285] hover:bg-[#05A670] text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Link>

            <div className="flex gap-3">
              <Link
                href="javascript:history.back()"
                className="flex-1 inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-full transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Link>

              <Link
                href="/contact"
                className="flex-1 inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-full transition-colors duration-200"
              >
                <Search className="w-4 h-4 mr-2" />
                Contact Us
              </Link>
            </div>
          </div>

          {/* Popular Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">Popular pages:</p>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <Link
                href="/#services"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                Our Services
              </Link>
              <span className="text-gray-300">•</span>
              <Link
                href="/#testimonials"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                Customer Stories
              </Link>
              <span className="text-gray-300">•</span>
              <Link
                href="/#faq"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                FAQ
              </Link>
              <span className="text-gray-300">•</span>
              <Link
                href="/contact"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
