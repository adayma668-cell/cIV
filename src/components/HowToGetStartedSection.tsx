'use client';

import { useState, useEffect } from 'react';
import { useSectionParallax } from '@/hooks/useParallax';

interface StartedStep {
  id: number;
  icon: string;
  title: string;
  description: string;
  image: string;
  color: string;
  bgColor: string;
}

const startedSteps: StartedStep[] = [
  {
    id: 1,
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'Compare & Save',
    description:
      'With access to 100+ carriers and exclusive volume savings, get the best rates through eShipper.',
    image: '/api/placeholder/400/300',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 2,
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 011-1h1m-1 1v1m0 0h1m-1 0l3 3m0 0V5a2 2 0 011-1h1m-1 1v1m0 0h1',
    title: 'Omnichannel Order Management',
    description:
      'Sync, manage, and control inventory across all sales channels from one dashboard.',
    image: '/api/placeholder/400/300',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: 3,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Powerful Automations',
    description:
      'Set preferences for free shipping and returns, enable insurance, automatic label generation and more.',
    image: '/api/placeholder/400/300',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
];

export function HowToGetStartedSection() {
  const parallaxRef = useSectionParallax('started');
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-switching timer
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveTab(prev => (prev + 1) % startedSteps.length);
    }, 4000); // Switch every 4 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    setIsPaused(true);

    // Resume auto-switching after 8 seconds of manual interaction
    setTimeout(() => setIsPaused(false), 8000);
  };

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

      {/* Started Gradient Effect */}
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
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            How to Get Started?
            <span className="block text-purple-600 mt-2">
              An Intuitive Platform Built to Streamline
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Get up and running in minutes with our simple three-step process
            designed for modern co-working spaces.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Simple Dynamic Image */}
          <div className="relative order-2 lg:order-1">
            {/* Simple Image Container */}
            <div
              className={`relative w-full transition-all duration-700 ease-in-out rounded-2xl overflow-hidden shadow-lg`}
            >
              {/* Dynamic Images */}
              <div className="relative" style={{ height: '480px' }}>
                {/* Compare & Save Image */}
                <div
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    activeTab === 0
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <div
                    className="w-full h-full bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100 flex items-center justify-center"
                    style={{
                      backgroundImage: 'url(/api/placeholder/600/480)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg max-w-md">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-8 text-blue-600"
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
                        <h3 className="text-lg font-semibold text-gray-900">
                          Rate Comparison
                        </h3>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">
                            Carrier A
                          </span>
                          <span className="font-semibold text-gray-900">
                            $12.50
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">
                            Carrier B
                          </span>
                          <span className="font-semibold text-gray-900">
                            $10.80
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                          <span className="text-sm text-green-700 font-medium">
                            Best Rate
                          </span>
                          <span className="font-bold text-green-700">
                            $9.95
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Management Image */}
                <div
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    activeTab === 1
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <div
                    className="w-full h-full bg-gradient-to-br from-purple-100 via-purple-50 to-blue-100 flex items-center justify-center"
                    style={{
                      backgroundImage: 'url(/api/placeholder/600/480)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg max-w-md">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-8 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 011-1h1m-1 1v1m0 0h1m-1 0l3 3m0 0V5a2 2 0 011-1h1m-1 1v1m0 0h1"
                            />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Order Dashboard
                        </h3>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-orange-50 rounded-lg">
                          <div className="text-2xl font-bold text-orange-600">
                            24
                          </div>
                          <div className="text-xs text-orange-600 font-medium">
                            Pending
                          </div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">
                            12
                          </div>
                          <div className="text-xs text-blue-600 font-medium">
                            Processing
                          </div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            156
                          </div>
                          <div className="text-xs text-green-600 font-medium">
                            Shipped
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Automation Image */}
                <div
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    activeTab === 2
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <div
                    className="w-full h-full bg-gradient-to-br from-green-100 via-green-50 to-blue-100 flex items-center justify-center"
                    style={{
                      backgroundImage: 'url(/api/placeholder/600/480)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg max-w-md">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-12 text-green-600"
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
                        <h3 className="text-lg font-semibold text-gray-900">
                          Automation Rules
                        </h3>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">
                            Auto-generate labels
                          </span>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">
                            Send tracking emails
                          </span>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">
                            Update inventory
                          </span>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">
                            Process returns
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Step Tabs with Numbers and Connectors */}
          <div
            className="relative order-1 lg:order-2"
            style={{ minHeight: '480px' }}
          >
            <div className="space-y-0">
              {startedSteps.map((step, index) => (
                <div key={step.id} className="step-item relative">
                  {/* Step Card */}
                  <div
                    className={`cursor-pointer transition-all duration-500 relative ${
                      activeTab === index
                        ? 'bg-white/95 shadow-xl scale-105 z-10'
                        : 'bg-white/70 hover:bg-white/85 hover:shadow-lg z-0'
                    }`}
                    style={{
                      borderRadius: '20px',
                      padding: '28px',
                      border:
                        activeTab === index
                          ? '3px solid #8b5cf6'
                          : '2px solid transparent',
                      marginBottom:
                        index < startedSteps.length - 1 ? '56px' : '0',
                    }}
                    onClick={() => handleTabClick(index)}
                  >
                    <div className="flex items-start gap-6">
                      {/* Step Number */}
                      <div
                        className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                          activeTab === index
                            ? 'bg-purple-600 text-white shadow-lg scale-110'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {index + 1}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div
                            className={`w-12 h-12 ${step.bgColor} rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                              activeTab === index ? 'scale-110 shadow-lg' : ''
                            }`}
                          >
                            <svg
                              className={`w-6 h-12 ${step.color} transition-all duration-300`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={step.icon}
                              />
                            </svg>
                          </div>

                          {/* Text Content */}
                          <div className="flex-1">
                            <h3
                              className={`font-bold text-xl mb-3 transition-all duration-300 ${
                                activeTab === index
                                  ? 'text-purple-700'
                                  : 'text-gray-800'
                              }`}
                            >
                              {step.title}
                            </h3>

                            {/* Description - Only visible when active */}
                            <div
                              className={`overflow-hidden transition-all duration-500 ${
                                activeTab === index
                                  ? 'max-h-24 opacity-100'
                                  : 'max-h-0 opacity-0'
                              }`}
                            >
                              <p className="text-gray-600 leading-relaxed text-base">
                                {step.description}
                              </p>
                            </div>
                          </div>

                          {/* Active Indicator */}
                          <div
                            className={`w-4 h-4 rounded-full transition-all duration-300 ${
                              activeTab === index
                                ? 'bg-purple-600 scale-100 shadow-lg'
                                : 'bg-gray-300 scale-75'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hand-drawn Arrow Doodle to the side of steps */}
                  {index < startedSteps.length - 1 && (
                    <div className="absolute top-6/5 -right-24 transform -translate-y-1/2 z-20 hidden lg:block">
                      {/* Handwritten Text Over Arrow */}
                      <div className="absolute -top-0 left-46 -rotate-6 transform -translate-x-1/2 z-30">
                        <span
                          className={`text-purple-600 text-xl transform -rotate-12 block whitespace-nowrap transition-all duration-700 ${
                            activeTab === index
                              ? 'opacity-100 scale-110'
                              : 'opacity-80 scale-100'
                          }`}
                          style={{
                            fontFamily: "'Just Another Hand', cursive",
                            fontWeight: '400',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
                          }}
                        >
                          {index === 0 ? 'Then check this!' : 'Now see this!'}
                        </span>
                      </div>

                      <div
                        className={`transition-all duration-700 ${
                          activeTab === index
                            ? 'opacity-100 scale-110'
                            : 'opacity-70 scale-100'
                        }`}
                        style={{
                          animation:
                            activeTab === index
                              ? 'drawArrow 2s ease-in-out infinite'
                              : 'none',
                        }}
                      >
                        {/* Hand-drawn Arrow SVG - Points downward */}
                        <svg
                          width="100"
                          height="120"
                          viewBox="0 0 270 391"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M129.517 382.312C122.331 377.821 114.267 374.921 105.866 373.808C220.742 364.249 276.582 263.102 235.065 157.076C197.586 65.5219 97.5598 12.7646 3.35164 0.502415C3.00247 0.461137 2.64854 0.492856 2.31227 0.595566C1.976 0.698275 1.66472 0.86971 1.39819 1.09904C1.13167 1.32838 0.91571 1.61055 0.763992 1.92775C0.612274 2.24494 0.528122 2.59021 0.516861 2.94164C0.495468 3.54025 0.685104 4.12737 1.05264 4.60035C1.42018 5.07333 1.94223 5.4021 2.52757 5.52925C90.0442 24.4335 182.786 77.0918 214.199 164.46C241.806 258.256 192.773 334.417 103.773 367.001C110.751 356.394 115.423 344.44 117.486 331.912C117.527 331.676 117.486 331.433 117.368 331.224C117.251 331.015 117.065 330.854 116.841 330.766C116.618 330.679 116.372 330.672 116.144 330.745C115.916 330.819 115.72 330.969 115.591 331.17C106.361 344.85 97.6752 357.755 84.424 370.99C76.414 378.967 73.6122 382.378 86.7479 382.378C102.702 382.378 120.189 382.378 134.627 389.976C134.921 390.108 135.253 390.136 135.565 390.054C135.878 389.972 136.153 389.786 136.346 389.527C136.538 389.267 136.636 388.949 136.623 388.626C136.61 388.304 136.487 387.995 136.275 387.751C134.25 385.673 131.981 383.847 129.517 382.312Z"
                            fill={activeTab === index ? '#7c3aed' : '#6b7280'}
                            className="transition-colors duration-700"
                          />
                          <path
                            d="M186.247 45.909C233.515 69.461 271.95 119.449 268.934 173.377C268.903 173.653 268.775 173.909 268.573 174.1C268.371 174.29 268.107 174.402 267.83 174.416C267.552 174.43 267.278 174.345 267.058 174.176C266.838 174.006 266.685 173.764 266.627 173.492C257.529 122.482 224.187 80.7014 184.977 47.8044C184.774 47.6181 184.644 47.3651 184.611 47.0913C184.578 46.8174 184.645 46.5408 184.798 46.3116C184.951 46.0824 185.182 45.9158 185.448 45.842C185.713 45.7681 185.997 45.7918 186.247 45.909Z"
                            fill={activeTab === index ? '#7c3aed' : '#6b7280'}
                            className="transition-colors duration-700"
                          />
                          <path
                            d="M167.441 37.075C160.812 35.63 154.737 32.3122 149.938 27.5157C149.756 27.3426 149.627 27.1204 149.569 26.8761C149.51 26.6317 149.523 26.3756 149.607 26.1386C149.691 25.9016 149.841 25.6939 150.04 25.5406C150.239 25.3872 150.478 25.2946 150.729 25.2742C154.352 25.1896 157.934 26.0586 161.116 27.7942C164.298 29.5297 166.968 32.0709 168.859 35.1631C168.983 35.3823 169.04 35.6329 169.025 35.8843C169.009 36.1358 168.921 36.3774 168.771 36.5798C168.621 36.7821 168.416 36.9367 168.18 37.0246C167.943 37.1125 167.687 37.13 167.441 37.075Z"
                            fill={activeTab === index ? '#7c3aed' : '#6b7280'}
                            className="transition-colors duration-700"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Get Started Button */}
            <div className="pt-8">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-3 text-lg">
                Sign up
                <svg
                  className="w-5 h-5"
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
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
