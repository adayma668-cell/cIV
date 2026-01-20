'use client';

import React from 'react';
import Image from 'next/image';
import { useSectionParallax } from '@/hooks/useParallax';

const Footer: React.FC = () => {
  const parallaxRef = useSectionParallax('footer');

  const offices = [
    {
      location: 'USA HEADQUARTERS',
      address: [
        '10151 Deerwood Park Boulevard,',
        'Suite 250, Building 200,',
        'Deerwood Park Center,',
        'Jacksonville, FL - 32256, USA',
      ],
      phone: '+1 302-319-4827',
    },
    {
      location: 'USA NORTHEAST LOCATION',
      address: [
        '1055 Westlakes Drive,',
        '3 Westlakes,',
        'Suite 300,',
        'Berwyn, Pennsylvania, USA',
      ],
      phone: '+1 484-238-6915',
    },
    {
      location: 'India Office - Nashik',
      address: [
        'Regus - Uttam Towers,',
        '411 - 412, 4th Floor,',
        'Sharanpur Link Rd.,',
        'Nashik - 422005',
      ],
      phone: '+91 81049 82660',
    },
    {
      location: 'India Office - Mumbai',
      address: [
        'Teloz Spaces, AJ House,',
        '1st floor, Suite 6 - 11,',
        'Marol Maroshi Rd, Gamdevi,',
        'Andheri (E), Mumbai - 400059',
      ],
      phone: '+91 81049 82660',
    },
  ];

  return (
    <>
      {/* Unified Footer Section with consistent theme */}
      <footer
        ref={parallaxRef}
        className="bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden"
      >
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100/20 via-transparent to-blue-100/20"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl translate-x-48 translate-y-48"></div>

        {/* CTA Section - now integrated */}
        <div className="relative z-10">
          <div className="max-w-4xl mx-auto text-center px-4 py-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              Start Validating Smarter Today!
            </h2>
            <a
              href="https://www.continuousintelligence.ai/contact"
              target="_blank"
            >
              <button className="bg-[#06C285] hover:bg-[#05A670] text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Get Started Now →
              </button>
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="relative z-10">
          {/* Top Section */}
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            {/* Header with Logo and Social */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 pb-8">
              <div className="mb-6 lg:mb-0">
                <div className="flex items-center mb-4">
                  <Image
                    src="/civ-logo.svg"
                    alt="cIV Logo"
                    width={200}
                    height={100}
                    className="h-16 w-auto"
                  />
                </div>
                <p className="text-gray-600 max-w-md leading-relaxed">
                  Revolutionizing GxP validation with AI-powered continuous
                  intelligence. Empowering life sciences companies to achieve
                  90% faster validation while maintaining 100% compliance
                  through our innovative cIV platform.
                </p>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/company/xlm-llc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-purple-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                  aria-label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    width="20"
                    viewBox="0 0 448 512"
                  >
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/xLMCV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-blue-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                  aria-label="X (Twitter)"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.1761 4H19.9362L13.9061 10.7774L21 20H15.4456L11.0951 14.4066L6.11723 20H3.35544L9.80517 12.7508L3 4H8.69545L12.6279 9.11262L17.1761 4ZM16.2073 18.3754H17.7368L7.86441 5.53928H6.2232L16.2073 18.3754Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@xLMContinuousTV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-pink-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                  aria-label="YouTube"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    width="20"
                    viewBox="0 0 576 512"
                  >
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                  </svg>
                </a>

                <a
                  href="https://continuoustv.beehiiv.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-orange-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                  aria-label="Beehiiv Newsletter"
                >
                  <Image
                    src="/beehiiv_logo.png"
                    alt="Beehiiv Newsletter"
                    width={25}
                    height={25}
                    className="text-orange-600"
                  />
                </a>
              </div>
            </div>

            {/* Main Footer Content - Matching screenshot layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Side - Get In Touch with 2x2 Office Grid */}
              <div className="lg:col-span-7">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Get in touch
                </h3>
                {/* 2x2 Grid for Offices */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {offices.map((office, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                        {office.location}
                      </h4>
                      <div className="space-y-1 text-sm">
                        <div className="text-gray-600 leading-relaxed">
                          {office.address.map((line, lineIndex) => (
                            <div key={lineIndex}>{line}</div>
                          ))}
                        </div>
                        <p className="text-gray-600 font-medium pt-1">
                          {office.phone}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side - Company, Resources, and More Columns (3 columns) */}
              <div className="lg:col-span-5">
                {/* Add invisible heading to match left side spacing */}
                <div className="h-[calc(1.22rem*1.5)] mb-6"></div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {/* Company Column */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Company
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/about"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          About
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/partners"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Partners
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/terms-and-condition"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Terms & Conditions
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/privacy-and-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Privacy and Policies
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Resources Column */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Resources
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/success-stories"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Success Stories
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/trust-center"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Trust Center
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/careers"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Careers
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/faqs"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          FAQs
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* More Column */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      More
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/event"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Events
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/blog"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Blogs
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/press-release"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          Press Releases
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.continuousintelligence.ai/continuoustv"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          ContinuousTV
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="bg-white/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0">
                <p className="text-gray-600 text-sm">
                  Copyright © {new Date().getFullYear()} xLM, LLC. All rights
                  reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
