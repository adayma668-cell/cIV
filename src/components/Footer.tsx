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
      location: 'New York Office',
      address: '123, Chalight Super Market, New York USA',
      hours: 'Mon-Sat: 9am to 7pm',
      phone: '(+12) 123 456 7890',
      email: 'ny@civ.com',
    },
    {
      location: 'London Office',
      address: '456, Oxford Street, London UK',
      hours: 'Mon-Fri: 8am to 6pm',
      phone: '(+44) 987 654 3210',
      email: 'london@civ.com',
    },
    {
      location: 'Tokyo Office',
      address: '789, Shibuya District, Tokyo Japan',
      hours: 'Mon-Sat: 10am to 8pm',
      phone: '(+81) 555 123 4567',
      email: 'tokyo@civ.com',
    },
  ];

  const usefulLinks = [
    {
      title: 'Company',
      links: [
        'About Us',
        'Careers',
        'Contact Us',
        'Terms of Service',
        'Privacy Policy',
      ],
    },
    {
      title: 'Resources',
      links: [
        'Recent Posts',
        'Product Updates',
        'Business Resources',
        'Case Studies',
        'White Papers',
      ],
    },
    {
      title: 'Support',
      links: [
        'Documentation',
        '24/7 Support',
        'Developer Docs',
        'Terms & Conditions',
        'Help Center',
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
              Start Building Your Website!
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
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-blue-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                >
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/80 backdrop-blur-sm hover:bg-pink-100 border border-purple-200/50 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-md"
                >
                  <svg
                    className="w-5 h-5 text-pink-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.222.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Main Footer Content */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Get In Touch - 3 Offices */}
              <div className="lg:col-span-2">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {offices.map((office, index) => (
                    <div key={index} className="space-y-3">
                      <h4 className="font-semibold text-gray-800 text-sm">
                        {office.location}
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-600 leading-relaxed">
                          {office.address}
                        </p>
                        <p className="text-gray-600">{office.phone}</p>
                        <p className="text-purple-600 hover:text-purple-700">
                          <a href={`mailto:${office.email}`}>{office.email}</a>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Useful Links Columns */}
              {usefulLinks.map((column, index) => (
                <div key={index}>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">
                    {column.title}
                  </h3>
                  <ul className="space-y-3">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href="#"
                          className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                        >
                          {link}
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
                  Copyright © 2024 cIV. All rights reserved.
                </p>
                <div className="flex space-x-6">
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    Terms of service
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    Sitemap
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
