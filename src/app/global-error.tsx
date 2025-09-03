'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, Mail } from 'lucide-react';

interface GtagFunction {
  (command: string, action: string, parameters: Record<string, unknown>): void;
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error only in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Global error:', error);
    }
    // TODO: In production, send to error monitoring service (e.g., Sentry)

    // Track error in analytics
    if (typeof window !== 'undefined' && 'gtag' in window) {
      const gtag = (window as unknown as { gtag: GtagFunction }).gtag;
      gtag('event', 'exception', {
        description: error.message,
        fatal: true,
      });
    }
  }, [error]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Application Error',
    description: 'An unexpected error occurred in the application.',
    url: 'https://www.continuousintelligence.ai/error',
    mainEntity: {
      '@type': 'Thing',
      name: 'Application Error',
      description: 'Unexpected application error',
    },
  };

  return (
    <html>
      <head>
        <title>Something went wrong | cIV</title>
        <meta
          name="description"
          content="An unexpected error occurred. We're working to fix this issue."
        />
        <meta name="robots" content="noindex, nofollow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            {/* Error Icon */}
            <div className="mb-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 19c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
            </div>

            {/* Error Message */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                Something went wrong
              </h1>
              <p className="text-gray-600 mb-6">
                We apologize for the inconvenience. An unexpected error occurred
                while processing your request. Our team has been notified and is
                working to resolve this issue.
              </p>

              {process.env.NODE_ENV === 'development' && (
                <details className="mt-4 p-4 bg-gray-100 rounded-lg text-left text-sm">
                  <summary className="cursor-pointer font-medium text-gray-700 mb-2">
                    Error Details (Development)
                  </summary>
                  <pre className="text-red-600 whitespace-pre-wrap break-all">
                    {error.message}
                    {error.digest && `\nDigest: ${error.digest}`}
                  </pre>
                </details>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={reset}
                className="inline-flex items-center justify-center w-full bg-[#06C285] hover:bg-[#05A670] text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Try Again
              </button>

              <div className="flex gap-3">
                <Link
                  href="/"
                  className="flex-1 inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-full transition-colors duration-200"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Go Home
                </Link>

                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-full transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Link>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">
                If this problem persists, please contact our support team.
              </p>
              <div className="text-sm text-gray-400">
                Error ID: {error.digest || 'Unknown'}
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
