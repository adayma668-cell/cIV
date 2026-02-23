'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react';
import { useGSAPHeader } from '@/hooks/useGSAPHeader';
import { EbookDownloadForm } from '@/components/EbookDownloadForm';

interface HeaderProps {
  announcementBarHeight: number;
}

export function Header({ announcementBarHeight }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [isEbookFormOpen, setIsEbookFormOpen] = useState(false);
  const { headerState, headerRef } = useGSAPHeader(announcementBarHeight);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;

      // Apply styles to prevent scrolling
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';

      return () => {
        // Restore scroll position and remove fixed positioning
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isMenuOpen]);

  // Use GSAP state for more nuanced styling
  const isFloatingState = headerState.isFloating;
  const isStickyState = headerState.isSticky;
  const isTransitioningState = headerState.isTransitioning;

  return (
    <header
      ref={headerRef}
      className={`fixed z-40 transition-all duration-300 ease-in-out ${
        isStickyState || isTransitioningState
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50'
          : 'bg-transparent'
      }`}
      // Remove inline styles as GSAP will handle positioning
    >
      <div
        className={`transition-all duration-300 ease-in-out ${
          isStickyState
            ? 'max-w-7xl mx-auto px-3 sm:px-4 lg:px-8'
            : 'max-w-none px-0'
        }`}
      >
        <div
          className={`transition-all duration-300 ease-in-out relative ${
            isStickyState || isTransitioningState
              ? 'bg-transparent rounded-none border-none px-0'
              : 'bg-white/90 backdrop-blur-md rounded-b-2xl shadow-lg border border-white/20 border-t-0 px-4 sm:px-6 lg:px-8 xl:px-10'
          }`}
        >
          {/* Floating header gradient overlay */}
          {isFloatingState && (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-purple-500/5 opacity-50 pointer-events-none rounded-b-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-60 pointer-events-none rounded-b-2xl"></div>
            </>
          )}

          <div
            className={`flex items-center justify-between transition-all duration-300 ease-in-out relative z-10 ${
              isStickyState || isTransitioningState
                ? 'h-16 sm:h-18 md:h-20 lg:h-22'
                : 'h-18 sm:h-20 md:h-22 lg:h-24'
            }`}
          >
            {/* Logo/Brand - Simplified responsive scaling */}
            <div className="flex items-center">
              <Image
                src="/civ-logo.svg"
                alt="cIV Logo"
                width={160}
                height={80}
                priority
                className={`transition-all duration-300 ease-in-out w-auto ${
                  isStickyState || isTransitioningState
                    ? 'h-8 sm:h-10 md:h-12 lg:h-16'
                    : 'h-10 sm:h-12 md:h-14 lg:h-20'
                }`}
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 xl:space-x-10">
              {/* About Link */}
              <a
                href="https://www.continuousintelligence.ai/about"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                About
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>

              {/* Use Case Link */}
              <Link
                href="/usecase"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                Use Cases
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </Link>
              <a
                href="https://www.continuousintelligence.ai/services"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                AI Apps
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>
              <a
                href="https://www.continuousintelligence.ai/partners"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                Partners
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>

              {/* Resources Dropdown */}
              <div className="relative group">
                <button
                  className={`flex items-center font-medium transition-all duration-200 ease-out ${
                    isStickyState || isTransitioningState
                      ? 'text-gray-800 hover:text-gray-900'
                      : 'text-gray-800 hover:text-gray-900'
                  }`}
                >
                  Resources
                  <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-180" />
                </button>

                {/* Resources Dropdown Menu */}
                <div className="absolute top-full left-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform group-hover:translate-y-0 translate-y-2 z-[60]">
                  <div className="p-6">
                    {/* Event */}
                    <a
                      href="https://www.continuousintelligence.ai/event"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-purple-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-purple-200 group-hover/item:to-purple-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-purple-700 transition-colors duration-200">
                            Events
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Upcoming webinars and events
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* Blogs */}
                    <a
                      href="https://www.continuousintelligence.ai/blog"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-blue-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-blue-200 group-hover/item:to-blue-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-blue-700 transition-colors duration-200">
                            Blogs
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Latest insights and articles
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* Press Releases */}
                    <a
                      href="https://www.continuousintelligence.ai/press-release"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-green-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-green-200 group-hover/item:to-green-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-green-700 transition-colors duration-200">
                            Press Releases
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Company news and announcements
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* ContinuousTV */}
                    <a
                      href="https://www.continuousintelligence.ai/continuoustv"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-orange-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-orange-200 group-hover/item:to-orange-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-orange-700 transition-colors duration-200">
                            ContinuousTV
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Watch product demos and videos
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* More Dropdown */}
              <div className="relative group">
                <button
                  className={`flex items-center font-medium transition-all duration-200 ease-out ${
                    isStickyState || isTransitioningState
                      ? 'text-gray-800 hover:text-gray-900'
                      : 'text-gray-800 hover:text-gray-900'
                  }`}
                >
                  More
                  <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-180" />
                </button>

                {/* More Dropdown Menu */}
                <div className="absolute top-full left-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform group-hover:translate-y-0 translate-y-2 z-[60]">
                  <div className="p-6">
                    {/* Success Stories */}
                    <a
                      href="https://www.continuousintelligence.ai/success-stories"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-purple-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-purple-200 group-hover/item:to-purple-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-purple-700 transition-colors duration-200">
                            Success Stories
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            See how customers succeed
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* Trust Center */}
                    <a
                      href="https://www.continuousintelligence.ai/trust-center"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-blue-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-blue-200 group-hover/item:to-blue-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-blue-700 transition-colors duration-200">
                            Trust Center
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Security and compliance info
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* Careers */}
                    <a
                      href="https://www.continuousintelligence.ai/careers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-green-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-green-200 group-hover/item:to-green-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0h2a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-green-700 transition-colors duration-200">
                            Careers
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Browse job openings
                          </p>
                        </div>
                      </div>
                    </a>

                    {/* FAQs */}
                    <a
                      href="https://www.continuousintelligence.ai/faqs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-4 p-3 -m-3 rounded-xl hover:bg-orange-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center mr-3 group-hover/item:from-orange-200 group-hover/item:to-orange-300 transition-colors duration-200">
                          <svg
                            className="w-4 h-4 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900 group-hover/item:text-orange-700 transition-colors duration-200">
                            FAQs
                          </h3>
                          <p className="text-xs text-gray-600 group-hover/item:text-gray-700">
                            Quick answers to questions
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4 xl:space-x-5">
              <button
                onClick={() => setIsEbookFormOpen(true)}
                className="inline-flex items-center bg-white backdrop-blur-sm border border-gray-300 text-black hover:bg-gray-50 hover:text-black px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 text-sm lg:text-base rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-out transform active:scale-95 font-medium"
              >
                Download E-book
              </button>
              <a
                href="https://www.continuousintelligence.ai/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 text-sm lg:text-base rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-out transform active:scale-95 relative overflow-hidden group font-medium"
              >
                <span className="relative z-10">Contact Us</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
              </a>
            </div>

            {/* Mobile menu button - Improved touch target */}
            <button
              className="md:hidden p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors duration-200 ease-out"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <X
                  className={`w-6 h-6 transition-all duration-200 ease-out ${
                    isStickyState || isTransitioningState
                      ? 'text-gray-800'
                      : 'text-gray-800'
                  }`}
                />
              ) : (
                <Menu
                  className={`w-6 h-6 transition-all duration-200 ease-out ${
                    isStickyState || isTransitioningState
                      ? 'text-gray-800'
                      : 'text-gray-800'
                  }`}
                />
              )}
            </button>
          </div>

          {/* Mobile Navigation - Improved responsiveness and touch targets */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 animate-in slide-in-from-top-2 duration-200 ease-out overflow-y-auto max-h-[calc(100vh-80px)]">
              <div className="py-4 px-4 space-y-2">
                {/* About Link */}
                <a
                  href="https://www.continuousintelligence.ai/about"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-700 hover:text-gray-900 active:text-purple-600 font-medium text-base py-2.5 px-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                >
                  About
                </a>

                {/* Use Case Link */}
                <Link
                  href="/usecase"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-700 hover:text-gray-900 active:text-purple-600 font-medium text-base py-2.5 px-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                >
                  Use Cases
                </Link>
                <a
                  href="https://www.continuousintelligence.ai/services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-700 hover:text-gray-900 active:text-purple-600 font-medium text-base py-2.5 px-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                >
                  AI Apps
                </a>
                <a
                  href="https://www.continuousintelligence.ai/partners"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-700 hover:text-gray-900 active:text-purple-600 font-medium text-base py-2.5 px-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                >
                  Partners
                </a>

                {/* Resources Mobile Section - Collapsible dropdown */}
                <div className="pt-2 border-t border-gray-100">
                  <button
                    onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                    className="w-full flex items-center justify-between text-gray-700 font-semibold text-base tracking-wide px-2 py-2.5 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  >
                    Resources
                    {mobileResourcesOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {mobileResourcesOpen && (
                    <div className="space-y-1 overflow-hidden animate-in slide-in-from-top-2 duration-200 ease-out">
                      <a
                        href="https://www.continuousintelligence.ai/event"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Events
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/blog"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Blogs
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/press-release"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Press Releases
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/continuoustv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        ContinuousTV
                      </a>
                    </div>
                  )}
                </div>

                {/* More Mobile Section - Collapsible dropdown */}
                <div className="pt-2 border-t border-gray-100">
                  <button
                    onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                    className="w-full flex items-center justify-between text-gray-700 font-semibold text-base tracking-wide px-2 py-2.5 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  >
                    More
                    {mobileMoreOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {mobileMoreOpen && (
                    <div className="space-y-1 overflow-hidden animate-in slide-in-from-top-2 duration-200 ease-out">
                      <a
                        href="https://www.continuousintelligence.ai/success-stories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Success Stories
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/trust-center"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Trust Center
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/careers"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        Careers
                      </a>
                      <a
                        href="https://www.continuousintelligence.ai/faqs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-600 hover:text-gray-900 active:text-purple-600 font-medium text-sm py-2 px-4 ml-2 rounded-lg hover:bg-gray-50 active:bg-purple-50 transition-all duration-150 ease-out"
                      >
                        FAQs
                      </a>
                    </div>
                  )}
                </div>

                {/* Mobile CTA Buttons - Improved touch targets and spacing */}
                <div className="pt-4 border-t border-gray-200 space-y-3 pb-2">
                  <button
                    onClick={() => {
                      setIsEbookFormOpen(true);
                      setIsMenuOpen(false); // Close mobile menu when opening form
                    }}
                    className="w-full inline-flex items-center justify-center bg-white border-2 border-gray-300 text-black hover:bg-gray-50 hover:text-black active:bg-gray-100 py-3 text-base rounded-full shadow-md hover:shadow-lg active:shadow-sm transition-all duration-200 ease-out font-semibold min-h-[48px]"
                  >
                    Download E-book
                  </button>
                  <a
                    href="https://www.continuousintelligence.ai/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white py-3 text-base rounded-full shadow-md hover:shadow-lg active:shadow-sm transition-all duration-200 ease-out font-semibold min-h-[48px]"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ebook Download Form Modal */}
      <EbookDownloadForm
        isOpen={isEbookFormOpen}
        onClose={() => setIsEbookFormOpen(false)}
      />
    </header>
  );
}
