'use client';

import Image from 'next/image';
import { useSectionParallax } from '../hooks/useParallax';

// Component for the rectangle with corner squares (outlined)
function RectangleText({
  children,
  textClass = 'text-base sm:text-lg',
}: {
  children: React.ReactNode;
  textClass?: string;
}) {
  return (
    <div className="relative inline-block">
      {/* Main rectangle background - More rectangular shape and responsive sizing */}
      <div className="relative bg-gradient-to-r from-purple-100 to-blue-100 px-6 py-4 sm:px-8 sm:py-5 md:px-10 md:py-6 lg:px-12 lg:py-7 xl:px-14 xl:py-8 border-2 sm:border-3 border-purple-400 rounded-lg">
        {/* Corner squares - Responsive sizing and positioning */}
        <div className="absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 md:-top-3 md:-left-3 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-purple-200 bg-white"></div>
        <div className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 md:-top-3 md:-right-3 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-purple-200 bg-white"></div>
        <div className="absolute -bottom-1.5 -left-1.5 sm:-bottom-2 sm:-left-2 md:-bottom-3 md:-left-3 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-purple-200 bg-white"></div>
        <div className="absolute -bottom-1.5 -right-1.5 sm:-bottom-2 sm:-right-2 md:-bottom-3 md:-right-3 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-purple-200 bg-white"></div>

        {/* Text content - Custom responsive font sizing */}
        <span className={`relative z-10 text-gray-900 font-bold ${textClass}`}>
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
    <div className="flex items-center justify-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-gray-200 shadow-lg mb-6 sm:mb-8 max-w-fit mx-auto">
      {/* Corporate Icons - Responsive sizing */}
      <div className="flex -space-x-1 sm:-space-x-2">
        {corporateIcons.map((item, index) => (
          <div
            key={index}
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center"
          >
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600"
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

      {/* Text - Responsive sizing */}
      <span className="text-xs sm:text-sm font-medium text-gray-700">
        Trusted by 100+ clients
      </span>
    </div>
  );
}

// Component for logo carousel
function LogoCarousel() {
  const logos = [
    { name: 'AstraZeneca', logo: '/client logos/Astrzeneca.png' },
    // { name: 'AODocs', logo: '/client logos/AODocs.webp' }, // TODO: Add AODocs logo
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
    { name: 'Nestle', logo: '/client logos/Nestle_logo.png' },
    { name: 'Hyland', logo: '/client logos/hyland.png' },
  ];

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="mt-12 sm:mt-16 mb-12 sm:mb-16 overflow-hidden">
      <h3 className="text-center text-base sm:text-lg font-semibold text-gray-600 mb-6 sm:mb-8 px-4">
        Trusted by Leading Life Sciences Companies
      </h3>

      <div className="relative">
        {/* Left fade - Responsive width */}
        <div className="absolute left-0 top-0 w-8 sm:w-16 lg:w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>

        {/* Right fade - Responsive width */}
        <div className="absolute right-0 top-0 w-8 sm:w-16 lg:w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling container - Improved mobile spacing */}
        <div
          className="flex space-x-6 sm:space-x-8 lg:space-x-12 logo-scroll logo-carousel"
          style={{ width: 'max-content' }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-24 h-12 sm:w-28 sm:h-14 lg:w-32 lg:h-16 mt-2 mb-2 sm:mt-4 sm:mb-4 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl border border-gray-200/50 shadow-sm hover:shadow-md"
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
  const parallaxRef = useSectionParallax('hero');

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

      {/* Improved mobile padding and spacing */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 sm:pt-48 md:pt-52 lg:pt-56 pb-12 sm:pb-16">
        <div className="text-center max-w-4xl mx-auto hero-content">
          {/* Client Trust Badge */}
          <ClientTrustBadge />

          {/* Main Headline - Improved mobile responsiveness */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-6 md:mb-8 relative z-10">
            Smart Solutions for Modern
            <span className="block mt-2 sm:mt-4">
              <RectangleText textClass="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                GxP Validation
              </RectangleText>
            </span>
          </h1>

          {/* Subheading - Better mobile text scaling */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto relative z-10 px-4 sm:px-0">
            Transform weeks of manual validation into hours of AI-powered
            automation. Meet cIV - the intelligent engine that delivers 90%
            faster validation for life sciences companies.
          </p>

          {/* Get Started Button */}
          <div className="max-w-lg mx-auto mb-8 sm:mb-12 relative z-10 px-4 sm:px-0">
            <a
              href="https://www.continuousintelligence.ai/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl min-h-[56px]"
            >
              Get Started →
            </a>
          </div>

          {/* Hero Image */}
          <div className="relative max-w-5xl mx-auto z-10 px-4 sm:px-0">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/section images/hero_image.png"
                alt="AI-Powered GxP Validation Platform"
                width={1200}
                height={800}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Logo Carousel */}
            <LogoCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
