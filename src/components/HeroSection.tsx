'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useSectionParallax } from '@/hooks/useParallax';

// Component for the rectangle with corner squares (outlined)
function RectangleText({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-block">
      {/* Main rectangle background */}
      <div className="relative bg-gradient-to-r from-purple-100 to-blue-100 px-6 py-4 border-3 border-purple-400 rounded-lg">
        {/* Corner squares - outlined only */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-2 border-purple-200 bg-white "></div>
        <div className="absolute -top-2 -right-2 w-4 h-4 border-2 border-purple-200 bg-white "></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-2 border-purple-200 bg-white "></div>
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-2 border-purple-200 bg-white"></div>

        {/* Text content - simple text without gradient */}
        <span className="relative z-10 text-gray-900 font-bold">
          {children}
        </span>
      </div>
    </div>
  );
}

// Component for client trust badge with corporate icons
function ClientTrustBadge() {
  const corporateIcons = [
    {
      name: 'Office Building',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    },
    {
      name: 'Corporate',
      icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2m-8-2v2m0 0v8a2 2 0 002 2h4a2 2 0 002-2V8m-8 0h8',
    },
    {
      name: 'Business',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8h4M10 12h4',
    },
  ];

  return (
    <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-200 shadow-lg mb-8 max-w-fit mx-auto">
      {/* Corporate Icons */}
      <div className="flex -space-x-2">
        {corporateIcons.map((item, index) => (
          <div
            key={index}
            className="w-8 h-8 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center"
          >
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
                d={item.icon}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Text */}
      <span className="text-sm font-medium text-gray-700">
        Trusted by 100+ clients
      </span>
    </div>
  );
}

// Component for logo carousel
function LogoCarousel() {
  const logos = [
    { name: 'AstraZeneca', logo: '/client logos/Astrzeneca.png' },
    { name: 'AODOcs', logo: '/client logos/AODOcs.png' },
    { name: 'Battelle', logo: '/client logos/Battelle.png' },
    { name: 'Veeva', logo: '/client logos/veeva.png' },
    { name: 'Veloxis', logo: '/client logos/veloxis.png' },
    { name: 'Allovir', logo: '/client logos/allovir.webp' },
    { name: 'Bio-Rad', logo: '/client logos/bio rad.webp' },
    { name: 'BioSB', logo: '/client logos/biosb.webp' },
    { name: 'Cardiolos', logo: '/client logos/Cardiolos.webp' },
    { name: 'Dental Monitoring', logo: '/client logos/DentalMonitoring.webp' },
    { name: 'Flatiron Health', logo: '/client logos/flatrion.webp' },
    { name: 'Galvani Bioelectronics', logo: '/client logos/Galvani.webp' },
    { name: 'Google Health', logo: '/client logos/google health.webp' },
    { name: 'GRAIL', logo: '/client logos/grail.webp' },
    { name: 'OrganaBio', logo: '/client logos/Organabio.webp' },
    { name: 'Rhythm Pharmaceuticals', logo: '/client logos/Rhythm.webp' },
    { name: 'Romark', logo: '/client logos/Romark.webp' },
    { name: 'SCA Pharmaceuticals', logo: '/client logos/sca pharma.webp' },
    { name: 'TrialSpark', logo: '/client logos/Trialspark.webp' },
  ];

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="mt-16 mb-16 overflow-hidden">
      <h3 className="text-center text-lg font-semibold text-gray-600 mb-8">
        Trusted by Leading Life Sciences Companies
      </h3>

      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>

        {/* Right fade */}
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling container */}
        <div
          className="flex space-x-12 logo-scroll logo-carousel"
          style={{ width: 'max-content' }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-32 h-16 mt-4 mb-4 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm hover:shadow-md"
            >
              <Image
                src={logo.logo}
                alt={logo.name}
                width={120}
                height={60}
                className="max-w-full max-h-full object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [email, setEmail] = useState('');
  const parallaxRef = useSectionParallax('hero');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Demo requested for:', email);
    // Handle demo request logic here
  };

  return (
    <section
      ref={parallaxRef}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"
          data-parallax-bg
          data-parallax-speed="0.3"
        ></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"
          style={{ animationDelay: '2s' }}
          data-parallax-bg
          data-parallax-speed="0.2"
        ></div>
      </div>

      {/* Hero Gradient Effect - Smooth fading from center to all corners */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full opacity-40"
          style={{
            background: `
              radial-gradient(ellipse at center, 
                hsla(161, 66%, 62%, 0.8) 0%, 
                hsla(161, 66%, 62%, 0.6) 15%, 
                hsla(220, 97%, 30%, 0.5) 35%, 
                hsla(220, 97%, 30%, 0.3) 50%, 
                hsla(161, 66%, 62%, 0.2) 65%, 
                hsla(220, 97%, 30%, 0.1) 75%, 
                transparent 85%
              )
            `,
            filter: 'blur(0.5px)',
          }}
        />
      </div>

      {/* Increased top padding to account for floating header + announcement bar */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 sm:pt-52 lg:pt-56 pb-16">
        <div className="text-center max-w-4xl mx-auto hero-content">
          {/* Client Trust Badge */}
          <ClientTrustBadge />

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 relative z-10">
          Smart Solutions for Modern
          <span className="block mt-4">
              <RectangleText>GxP Validation</RectangleText>
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto relative z-10">
          Transform weeks of manual validation into hours of AI-powered automation. 
          Meet cIV - the intelligent engine that delivers 90% faster validation for life sciences companies.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-4 relative z-10">
            <form onSubmit={handleEmailSubmit} className="relative">
              <input
                type="email"
                placeholder="Enter your E-mail"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 pr-32 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/90 backdrop-blur-sm"
                required
              />
              <Button
                type="submit"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 py-2 text-sm rounded-full whitespace-nowrap transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Request a demo
              </Button>
            </form>
          </div>

          {/* Small text */}
          <p className="text-sm text-gray-500 mb-12 relative z-10">
            Book a demo to see how we can help you run your space like
            clockwork.
          </p>

          {/* Dashboard Mockup Placeholder */}
          <div className="relative max-w-5xl mx-auto z-10">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8">
              {/* Mock Dashboard */}
              <div className="bg-gray-50 rounded-xl p-6 min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mx-auto flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700">
                    Dashboard Preview
                  </h3>
                  <p className="text-gray-500">
                    Interactive workspace management interface coming soon...
                  </p>

                  {/* Mock interface elements */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-purple-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-blue-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-green-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Logo Carousel */}
            <LogoCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
