'use client';

import { useState, useEffect } from 'react';
import { useSectionParallax } from '@/hooks/useParallax';

interface Service {
  id: number;
  icon: string;
  metric: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    metric: '30+ Years',
    title: 'GxP Validation Excellence',
    description:
      'Three decades of regulatory expertise built into every AI decision. Your validation runs on proven knowledge, not experiments.',
  },
  {
    id: 2,
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    metric: '100%',
    title: 'Client Retention Rate',
    description:
      "Every client stays because cIV delivers. Join the companies who've found their permanent validation solution.",
  },
  {
    id: 3,
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    metric: '100+',
    title: 'Enterprise Deployments',
    description:
      'From startups to Fortune 500 life sciences leaders trust cIV for mission-critical validation.',
  },
  {
    id: 4,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    metric: '80-90%',
    title: 'Faster Validation Cycles',
    description:
      'What took weeks now takes hours. Your products reach market faster while maintaining full compliance.',
  },
  {
    id: 5,
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    metric: '75%',
    title: 'Timeline Compression',
    description:
      'Shrink 4-week validation projects into single-week sprint. Speed without sacrificing quality.',
  },
  {
    id: 6,
    icon: 'M12 19l9 2-9-18-9 18 9-2zm0 0v-8',
    metric: '2-8 Hours',
    title: 'Complete Validation Time',
    description:
      'From system assessment to validated state in less than a workday. Traditional methods take 4-8 weeks.',
  },
  {
    id: 7,
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    metric: '85%',
    title: 'Lower Validation Spend',
    description:
      'Slash validation budgets while improving quality. Redirect savings to innovation and growth.',
  },
  {
    id: 8,
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    metric: '<3 Months',
    title: 'Payback Period',
    description:
      'cIV pays for itself in under 90 days through efficiency gains and resource optimization.',
  },
  {
    id: 9,
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
    metric: '95%',
    title: 'Less Manual Effort',
    description:
      'One person manages what previously required entire teams. Your experts focus on strategy, not paperwork.',
  },
  {
    id: 10,
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    metric: '95%',
    title: 'Fewer Human Errors',
    description:
      'AI consistency eliminates manual mistakes. Every validation follows best practices perfectly.',
  },
  {
    id: 11,
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    metric: '100%',
    title: 'AI-Powered Testing',
    description:
      'Every regression test runs automatically with each system change. Never miss a validation requirement.',
  },
  {
    id: 12,
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    metric: 'Zero',
    title: 'Audit Findings',
    description:
      'Pre-built compliance with FDA 21 CFR Part 11, EU Annex 11, and GAMP 5. Walk into audits with confidence.',
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="service-card bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 hover:bg-white/90 transition-all duration-300 group cursor-pointer border border-gray-200 min-h-[280px] sm:min-h-[240px] md:h-60 flex flex-col hover:shadow-lg active:shadow-sm">
      {/* Icon and Metric - Improved mobile sizing */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center">
          <svg
            className="w-7 h-7 sm:w-6 sm:h-6 text-purple-600 group-hover:text-purple-700 transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d={service.icon}
            />
          </svg>
        </div>
        <div className="w-6 h-6 sm:w-4 sm:h-4 flex items-center justify-center">
          <svg
            className="w-4 h-4 sm:w-3 sm:h-3 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>

      {/* Metric - Responsive sizing */}
      <div className="mb-4 flex-shrink-0">
        <span className="text-2xl sm:text-3xl font-bold text-purple-600 group-hover:text-purple-700 transition-colors duration-300">
          {service.metric}
        </span>
      </div>

      {/* Content - Better mobile spacing */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-gray-900 font-semibold text-lg sm:text-lg mb-3 group-hover:text-purple-700 transition-colors duration-300 leading-tight">
          {service.title}
        </h3>
        <p className="text-gray-600 text-sm sm:text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300 flex-1">
          {service.description}
        </p>
      </div>
    </div>
  );
}

function PaginationDots({
  totalPages,
  currentPage,
}: {
  totalPages: number;
  currentPage: number;
}) {
  return (
    <div className="flex justify-center space-x-3 sm:space-x-2 mt-8">
      {Array.from({ length: totalPages }).map((_, index) => (
        <div
          key={index}
          className={`rounded-full transition-all duration-300 ${
            index === currentPage
              ? 'bg-purple-600 w-8 h-3 sm:w-8 sm:h-2'
              : 'bg-gray-300 hover:bg-purple-400 w-3 h-3 sm:w-2 sm:h-2'
          }`}
        />
      ))}
    </div>
  );
}

export function ServicesSection() {
  const parallaxRef = useSectionParallax('services');
  const [currentPage, setCurrentPage] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const servicesPerPage = 6;
  const totalPages = Math.ceil(services.length / servicesPerPage);

  // Auto-slide effect - Pause on mobile interaction
  useEffect(() => {
    if (isUserInteracting) return;

    const interval = setInterval(() => {
      setCurrentPage(prev => (prev + 1) % totalPages);
    }, 6000); // Slower on mobile for better UX

    return () => clearInterval(interval);
  }, [totalPages, isUserInteracting]);

  // Get current page services
  const getCurrentServices = () => {
    const start = currentPage * servicesPerPage;
    return services.slice(start, start + servicesPerPage);
  };
  const currentServices = getCurrentServices();

  return (
    <section
      ref={parallaxRef}
      className="bg-gradient-to-br from-purple-50 via-white to-purple-100 py-16 sm:py-20 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
      </div>

      {/* Services Gradient Effect */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full opacity-25"
          style={{
            background: `
              radial-gradient(ellipse at center, 
                hsla(220, 97%, 30%, 0.4) 0%, 
                hsla(161, 66%, 62%, 0.3) 25%, 
                hsla(220, 97%, 30%, 0.2) 50%, 
                hsla(161, 66%, 62%, 0.1) 70%, 
                transparent 85%
              )
            `,
            filter: 'blur(0.5px)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Improved mobile responsiveness */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-4 sm:px-0">
            Why Leading Life Sciences
            <span className="block text-purple-600">Companies Choose cIV</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Built for GxP teams who refuse to choose between speed and
            compliance
          </p>
        </div>

        {/* Services Grid Container - Improved mobile interaction */}
        <div
          className="relative overflow-hidden"
          onTouchStart={() => setIsUserInteracting(true)}
          onTouchEnd={() => setTimeout(() => setIsUserInteracting(false), 3000)}
          onMouseEnter={() => setIsUserInteracting(true)}
          onMouseLeave={() => setIsUserInteracting(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentPage * 100}%)`,
            }}
          >
            {Array.from({ length: totalPages }).map((_, pageIndex) => (
              <div key={pageIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {currentServices.map(service => (
                    <div
                      key={service.id}
                      className="transform transition-all duration-300 hover:scale-[1.02] sm:hover:scale-105 active:scale-[0.98]"
                    >
                      <ServiceCard service={service} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <PaginationDots totalPages={totalPages} currentPage={currentPage} />
      </div>
    </section>
  );
}
