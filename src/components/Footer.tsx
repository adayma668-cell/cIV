'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useSectionParallax } from '@/hooks/useParallax';

const Footer: React.FC = () => {
  const parallaxRef = useSectionParallax('footer');
  const [formData, setFormData] = useState({
    firstName: '',
    email: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', formData);
    // Reset form
    setFormData({ firstName: '', email: '' });
  };

  const offices = [
    {
      location: 'USA',
      address: '10151 Deerwood Park, Blvd Bldg 200, Suite 250, Jacksonville, FL 32256, USA',
      phone: '+1 302-319-4827',
    },
    {
      location: 'USA NORTHEAST',
      address: '1055 Westlakes Drive, Suite 300, Berwyn, PA 19312, USA',
      phone: '+1 484-238-6915',
    },
    {
      location: 'INDIA',
      address: 'H-1, Shrinivas, Bhramani Park Hirawadi Road, Panchvati, Nashik, Maharashtra, 422003,INDIA',
      phone: '+91 81049 82660',
    },
  ];

  const usefulLinks: Array<{
    title: string;
    links: Array<string | { text: string; url: string }>;
  }> = [
    {
      title: 'Company',
      links: [
        { text: 'About', url: 'https://www.continuousintelligence.ai/about' },
        { text: 'Partners', url: 'https://www.continuousintelligence.ai/partners' },
        { text: 'Terms & Conditions', url: 'https://www.continuousintelligence.ai/terms-and-condition' },
        { text: 'Privacy and Policies', url: 'https://www.continuousintelligence.ai/privacy-and-policy' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { text: 'Success Stories', url: 'https://www.continuousintelligence.ai/success-stories' },
        { text: 'Trust Center', url: 'https://www.continuousintelligence.ai/trust-center' },
        { text: 'Careers', url: 'https://www.continuousintelligence.ai/careers' },
        { text: 'FAQs', url: 'https://www.continuousintelligence.ai/faqs' },
      ],
    },
    {
      title: '',
      links: [
        { text: 'Events', url: 'https://www.continuousintelligence.ai/event' },
        { text: 'Blogs', url: 'https://www.continuousintelligence.ai/blog' },
        { text: 'Press Releases', url: 'https://www.continuousintelligence.ai/press-release' },
        { text: 'ContinuousTV', url: 'https://www.continuousintelligence.ai/continuoustv' },
      ],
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
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Get Started Now →
            </button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="relative z-10">
          {/* Top Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            {/* Header with Logo and Social */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 pb-8">
              <div className="mb-6 lg:mb-0">
                <div className="flex items-center mb-4">
                  <Image
                    src="/cIV logo.svg"
                    alt="cIV Logo"
                    width={200}
                    height={100}
                    className="h-16 w-auto"
                  />
                </div>
                <p className="text-gray-600 max-w-md leading-relaxed">
                  Transforming workspace experiences through innovative
                  solutions. Building the future of collaborative environments
                  for startups, enterprises, and co-working spaces.
                </p>
              </div>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-purple-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" height="20" width="17.5" viewBox="0 0 448 512">
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-blue-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                >
                  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.1761 4H19.9362L13.9061 10.7774L21 20H15.4456L11.0951 14.4066L6.11723 20H3.35544L9.80517 12.7508L3 4H8.69545L12.6279 9.11262L17.1761 4ZM16.2073 18.3754H17.7368L7.86441 5.53928H6.2232L16.2073 18.3754Z" fill="currentColor"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-pink-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" height="20" width="22.5" viewBox="0 0 576 512">
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
                  </svg>
                </a>

                <a href="#" className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-pink-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    xmlnsXlink="http://www.w3.org/1999/xlink" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 375 374.999991" 
                    preserveAspectRatio="xMidYMid meet" 
                    version="1.0"
                  >
                    <defs>
                      <clipPath id="e74b7d7da5">
                        <path d="M 102 46.429688 L 252 46.429688 L 252 105 L 102 105 Z M 102 46.429688 " clipRule="nonzero"/>
                      </clipPath>
                      <clipPath id="0b6d92a3c9">
                        <path d="M 212 270 L 298 270 L 298 328.429688 L 212 328.429688 Z M 212 270 " clipRule="nonzero"/>
                      </clipPath>
                      <clipPath id="13d26ce96f">
                        <path d="M 55 270 L 142 270 L 142 328.429688 L 55 328.429688 Z M 55 270 " clipRule="nonzero"/>
                      </clipPath>
                    </defs>
                    <path 
                      fill="#2b145a" 
                      d="M 287.601562 179.050781 L 66.394531 179.050781 C 60.761719 179.050781 56.152344 174.441406 56.152344 168.808594 L 56.152344 153.191406 C 56.152344 135.523438 70.492188 121.1875 88.15625 121.1875 L 265.582031 121.1875 C 283.25 121.1875 297.585938 135.523438 297.585938 153.191406 L 297.585938 168.808594 C 297.84375 174.441406 293.234375 179.050781 287.601562 179.050781 Z M 287.601562 179.050781 " 
                      fillOpacity="1" 
                      fillRule="nonzero"
                    />
                    <g clipPath="url(#e74b7d7da5)">
                      <path 
                        fill="#2b145a" 
                        d="M 241.003906 104.289062 L 112.992188 104.289062 C 107.359375 104.289062 102.496094 99.679688 102.496094 93.792969 C 102.496094 67.679688 123.746094 46.429688 149.859375 46.429688 L 204.136719 46.429688 C 230.25 46.429688 251.5 67.679688 251.5 93.792969 C 251.5 99.679688 246.894531 104.289062 241.003906 104.289062 Z M 241.003906 104.289062 " 
                        fillOpacity="1" 
                        fillRule="nonzero"
                      />
                    </g>
                    <path 
                      fill="#2b145a" 
                      d="M 297.84375 195.945312 L 56.152344 195.945312 C 40.28125 195.945312 27.222656 209.003906 27.222656 224.878906 C 27.222656 240.75 40.28125 253.808594 56.152344 253.808594 L 141.921875 253.808594 C 144.996094 237.421875 159.332031 224.878906 176.742188 224.878906 C 194.152344 224.878906 208.746094 237.421875 211.816406 253.808594 L 297.585938 253.808594 C 313.460938 253.808594 326.515625 240.75 326.515625 224.878906 C 326.515625 209.003906 313.714844 195.945312 297.84375 195.945312 Z M 297.84375 195.945312 " 
                      fillOpacity="1" 
                      fillRule="nonzero"
                    />
                    <g clipPath="url(#0b6d92a3c9)">
                      <path 
                        fill="#2b145a" 
                        d="M 287.34375 270.707031 L 212.328125 270.707031 L 212.328125 328.570312 L 268.65625 328.570312 C 284.527344 328.570312 297.585938 315.511719 297.585938 299.636719 L 297.585938 281.203125 C 297.84375 275.570312 293.234375 270.707031 287.34375 270.707031 Z M 287.34375 270.707031 " 
                        fillOpacity="1" 
                        fillRule="nonzero"
                      />
                    </g>
                    <g clipPath="url(#13d26ce96f)">
                      <path 
                        fill="#2b145a" 
                        d="M 66.394531 270.707031 C 60.761719 270.707031 55.898438 275.316406 55.898438 281.203125 L 55.898438 299.636719 C 55.898438 315.511719 68.957031 328.570312 84.828125 328.570312 L 141.15625 328.570312 L 141.15625 270.707031 C 141.410156 270.707031 66.394531 270.707031 66.394531 270.707031 Z M 66.394531 270.707031 " 
                        fillOpacity="1" 
                        fillRule="nonzero"
                      />
                    </g>
                  </svg>
                </a>
              </div>
            </div>

            {/* Main Footer Content */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
              {/* Get In Touch - 3 Offices */}
              <div className="lg:col-span-3 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                  {offices.map((office, index) => (
                    <div key={index} className="space-y-3 flex flex-col">
                      <h4 className="font-semibold text-gray-800 text-sm">
                        {office.location}
                      </h4>
                      <div className="space-y-2 text-sm flex-1">
                        <p className="text-gray-600 leading-relaxed">
                          {office.address}
                        </p>
                        <p className="text-gray-600">{office.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Useful Links Columns */}
              {usefulLinks.map((column, index) => (
                <div key={index} className="flex flex-col">
                  {column.title && (
                    <h3 className="text-xl font-bold text-gray-900 mb-6">
                      {column.title}
                    </h3>
                  )}
                  {!column.title && <div className="h-[calc(1.25rem*1.5+1.5rem)]"></div>}
                  <ul className="space-y-4 flex-1">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href={typeof link === 'object' ? link.url : "#"}
                          target={typeof link === 'object' ? "_blank" : undefined}
                          rel={typeof link === 'object' ? "noopener noreferrer" : undefined}
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm block py-1"
                        >
                          {typeof link === 'object' ? link.text : link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="bg-white/30 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
              >
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-200 whitespace-nowrap shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="bg-white/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <p className="text-gray-600 text-sm">
                  Copyright © 2025 xLM. All rights reserved.
                </p>
                <div className="flex space-x-6">
                  <a
                    href="https://www.continuousintelligence.ai/terms-and-condition"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    Terms of service
                  </a>
                  <a
                    href="https://www.continuousintelligence.ai/privacy-and-policy"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
