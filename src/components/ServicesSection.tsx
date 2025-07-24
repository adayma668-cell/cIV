'use client';

import { useState, useEffect } from 'react';
import { useSectionParallax } from '@/hooks/useParallax';

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    title: 'Space Management',
    description:
      'Optimize your workspace layout, track occupancy, and manage room bookings efficiently.',
  },
  {
    id: 2,
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
    title: 'Member Management',
    description:
      'Handle member registrations, subscriptions, and community engagement seamlessly.',
  },
  {
    id: 3,
    icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z',
    title: 'Billing & Payments',
    description:
      'Automate invoicing, process payments, and manage financial transactions effortlessly.',
  },
  {
    id: 4,
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    title: 'Mobile Access Control',
    description:
      'Enable keyless entry with mobile apps and smart access management systems.',
  },
  {
    id: 5,
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'Analytics & Reporting',
    description:
      'Get insights into space utilization, member behavior, and business performance metrics.',
  },
  {
    id: 6,
    icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    title: 'Community Platform',
    description:
      'Foster collaboration with integrated messaging, events, and networking features.',
  },
  {
    id: 7,
    icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4',
    title: 'Resource Management',
    description:
      'Track and manage shared resources like printers, meeting rooms, and equipment.',
  },
  {
    id: 8,
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    title: 'Visitor Management',
    description:
      'Streamline guest registration, visitor tracking, and security protocols.',
  },
  {
    id: 9,
    icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z',
    title: 'Event Management',
    description:
      'Plan, schedule, and manage community events, workshops, and networking sessions.',
  },
  {
    id: 10,
    icon: 'M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z',
    title: 'Maintenance Tracking',
    description:
      'Schedule maintenance, track repairs, and ensure optimal facility conditions.',
  },
  {
    id: 11,
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    title: 'Security & Compliance',
    description:
      'Ensure data security, privacy compliance, and maintain audit trails.',
  },
  {
    id: 12,
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    title: 'Customer Support',
    description:
      'Provide 24/7 support with integrated helpdesk and ticket management system.',
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="service-card bg-white/80 backdrop-blur-sm rounded-xl p-6 hover:bg-white/90 transition-all duration-300 group cursor-pointer border border-gray-200">
      {/* Icon */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-8 h-8 flex items-center justify-center">
          <svg
            className="w-6 h-6 text-purple-600 group-hover:text-purple-700 transition-colors duration-300"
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
        <div className="w-4 h-4 flex items-center justify-center">
          <svg
            className="w-3 h-3 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all duration-300"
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

      {/* Content */}
      <div>
        <h3 className="text-gray-900 font-semibold text-lg mb-2 group-hover:text-purple-700 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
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
    <div className="flex justify-center space-x-2 mt-8">
      {Array.from({ length: totalPages }).map((_, index) => (
        <div
          key={index}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            index === currentPage
              ? 'bg-purple-600 w-8'
              : 'bg-gray-300 hover:bg-purple-400'
          }`}
        />
      ))}
    </div>
  );
}

export function ServicesSection() {
  const parallaxRef = useSectionParallax('services');
  const [currentPage, setCurrentPage] = useState(0);
  const servicesPerPage = 6;
  const totalPages = Math.ceil(services.length / servicesPerPage);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage(prev => (prev + 1) % totalPages);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [totalPages]);

  // Get current page services
  const getCurrentServices = () => {
    const start = currentPage * servicesPerPage;
    return services.slice(start, start + servicesPerPage);
  };
  const currentServices = getCurrentServices();

  return (
    <section
      ref={parallaxRef}
      className="bg-gradient-to-br from-purple-50 via-white to-purple-100 py-20 relative overflow-hidden"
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
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Efficient and Integrated
            <span className="block text-purple-600">Co-Working Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Simplify operations with our efficient, quality-focused services
            designed for modern co-working spaces.
          </p>
        </div>

        {/* Services Grid Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentPage * 100}%)`,
            }}
          >
            {Array.from({ length: totalPages }).map((_, pageIndex) => (
              <div key={pageIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentServices.map(service => (
                    <div
                      key={service.id}
                      className="transform transition-all duration-300 hover:scale-105"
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
