'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useGSAPHeader } from '@/hooks/useGSAPHeader';

interface HeaderProps {
  announcementBarHeight: number;
}

export function Header({ announcementBarHeight }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
                ? 'h-18 sm:h-20 lg:h-24'
                : 'h-18 sm:h-20 lg:h-24'
            }`}
          >
            {/* Logo/Brand */}
            <div className="flex items-center">
              <Image
                src="/cIV logo.svg"
                alt="cIV Logo"
                width={160}
                height={80}
                priority
                className={`transition-all duration-300 ease-in-out ${
                  isStickyState || isTransitioningState
                    ? 'h-8 sm:h-9 lg:h-24 w-auto'
                    : 'h-10 sm:h-12 lg:h-24 w-auto'
                }`}
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 xl:space-x-10">
              <a
                href="#"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                Services
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>
              <div className="relative group">
                <button
                  className={`flex items-center font-medium transition-all duration-200 ease-out ${
                    isStickyState || isTransitioningState
                      ? 'text-gray-800 hover:text-gray-900'
                      : 'text-gray-800 hover:text-gray-900'
                  }`}
                >
                  Projects
                  <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-180" />
                </button>

                {/* Modern Dropdown Menu */}
                <div className="absolute top-full left-0 mt-3 w-100 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform group-hover:translate-y-0 translate-y-2 z-[60]">
                  <div className="p-6">
                    {/* FOR STARTUPS Section */}
                    <a
                      href="#startups"
                      className="block mb-6 p-3 -m-3 rounded-xl hover:bg-purple-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center mb-3">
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
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                        </div>
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide group-hover/item:text-purple-700 transition-colors duration-200">
                          FOR STARTUPS
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed group-hover/item:text-gray-700 transition-colors duration-200">
                        Scalable workspace solutions designed for growing teams
                        and innovative companies.
                      </p>
                    </a>

                    {/* FOR ENTERPRISES Section */}
                    <a
                      href="#enterprises"
                      className="block mb-6 p-3 -m-3 rounded-xl hover:bg-blue-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center mb-3">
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
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                            />
                          </svg>
                        </div>
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide group-hover/item:text-blue-700 transition-colors duration-200">
                          FOR ENTERPRISES
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed group-hover/item:text-gray-700 transition-colors duration-200">
                        Enterprise-grade solutions for large organizations with
                        complex workspace needs.
                      </p>
                    </a>

                    {/* FOR CO-WORKING SPACES Section */}
                    <a
                      href="#coworking"
                      className="block mb-6 p-3 -m-3 rounded-xl hover:bg-green-50 transition-colors duration-200 ease-out group/item"
                    >
                      <div className="flex items-center mb-3">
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
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                        </div>
                        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide group-hover/item:text-green-700 transition-colors duration-200">
                          FOR CO-WORKING SPACES
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed group-hover/item:text-gray-700 transition-colors duration-200">
                        Comprehensive management tools for co-working space
                        operators and community builders.
                      </p>
                    </a>

                    {/* CTA Button */}
                    <div className="pt-4 border-t border-gray-100">
                      <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ease-out transform hover:scale-[1.02] hover:shadow-lg">
                        View All Projects →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <a
                href="#"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                About
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>
              <a
                href="#"
                className={`font-medium transition-all duration-200 ease-out relative group ${
                  isStickyState || isTransitioningState
                    ? 'text-gray-800 hover:text-gray-900'
                    : 'text-gray-800 hover:text-gray-900'
                }`}
              >
                Contact
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"></span>
              </a>
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4 xl:space-x-5">
              <Button className="bg-white/90 backdrop-blur-sm border border-purple-200 text-purple-700 hover:bg-purple-50 hover:text-purple-800 px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 text-sm lg:text-base rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-out transform active:scale-95">
                Download E-book
              </Button>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-5 lg:px-6 xl:px-7 py-2.5 lg:py-3 text-sm lg:text-base rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-out transform active:scale-95 relative overflow-hidden group">
                <span className="relative z-10">Contact Us</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 ease-out"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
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

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 animate-in slide-in-from-top-2 duration-200 ease-out">
              <div className="py-4 sm:py-6 space-y-3 sm:space-y-4">
                <a
                  href="#"
                  className="block text-gray-700 hover:text-gray-900 font-medium text-base sm:text-lg transition-all duration-150 ease-out hover:translate-x-2 transform"
                >
                  Services
                </a>
                <a
                  href="#"
                  className="block text-gray-700 hover:text-gray-900 font-medium text-base sm:text-lg transition-all duration-150 ease-out hover:translate-x-2 transform"
                >
                  Projects
                </a>
                <a
                  href="#"
                  className="block text-gray-700 hover:text-gray-900 font-medium text-base sm:text-lg transition-all duration-150 ease-out hover:translate-x-2 transform"
                >
                  About
                </a>
                <a
                  href="#"
                  className="block text-gray-700 hover:text-gray-900 font-medium text-base sm:text-lg transition-all duration-150 ease-out hover:translate-x-2 transform"
                >
                  Contact
                </a>
                <div className="pt-4 sm:pt-6 border-t border-gray-200 space-y-3 sm:space-y-4">
                  <Button className="w-full bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 hover:text-purple-800 py-2.5 sm:py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-out">
                    Download E-book
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-2.5 sm:py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-200 ease-out">
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
