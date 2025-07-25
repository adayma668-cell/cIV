'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useSectionParallax } from '@/hooks/useParallax';

interface Company {
  id: number;
  name: string;
  logo: string;
  testimonial: string;
  author: {
    name: string;
    title: string;
    image: string;
  };
  stats: {
    customerSatisfaction: number;
    operationalEfficiency: number;
  };
}

const TestimonialSection: React.FC = () => {
  const parallaxRef = useSectionParallax('testimonials');
  const [activeCompany, setActiveCompany] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const companies: Company[] = [
    {
      id: 1,
      name: 'meshMD',
      logo: 'https://via.placeholder.com/100x30/374151/ffffff?text=meshMD',
      testimonial:
        'We have had the pleasure of working with XLM\'s continuous validation which has significantly enhanced our company\'s operational efficiency and validation compliance. The platform\'s automated validation processes and real-time compliance monitoring has been instrumental in streamlining our workflows and ensuring stringent adherence to industry standards. XLM\'s profound GxP knowledge and IT expertise have been pivotal in bolstering our technology\'s data integrity and compliance, providing us with the confidence that our systems are both robust and reliable. The team\'s professionalism and ease of collaboration have made our journey towards GxP compliance not only successful but also highly rewarding. To other companies seeking to navigate the complex landscape of continuous validation and GxP compliance, partnering with XLM offers not just a solution but a transformative experience, ensuring that compliance is seamlessly integrated into the fabric of your operations.',
      author: {
        name: 'Gabriel Tick',
        title: 'CEO, meshMD',
        image: '/testimonial authors/Gabriel Tick,CEO, meshMD.png',
      },
      stats: {
        customerSatisfaction: 95,
        operationalEfficiency: 68,
      },
    },
    {
      id: 2,
      name: 'Omniscient',
      logo: 'https://via.placeholder.com/100x30/374151/ffffff?text=OMNISCIENT',
      testimonial:
        'Omniscient was developing its first software medical device to be submitted to the U.S. Food and Drug Administration. The Quicktome device is a brain mapping platform that backs clinical decisions with detailed, patient-specific knowledge of the brain\'s neural networks. We needed a partner who understood the qualification requirements of an AWS infrastructure and validation of a SaMD (Software As a Medical Device). XLM helped by augmenting our testing resources to qualify the cloud and to help with validation of our SaMD, delivering the project on-time and on-budget, which allowed us to seek clearance from the FDA and start commercializing the product.',
      author: {
        name: 'Arie Henkin',
        title: 'VP of Quality and Regulatory, Omniscient',
        image: '/testimonial authors/ARIE HENKIN, VP of Quality and Regulatory, Omniscient.png',
      },
      stats: {
        customerSatisfaction: 92,
        operationalEfficiency: 75,
      },
    },
    {
      id: 3,
      name: 'SCA Pharmaceuticals',
      logo: 'https://via.placeholder.com/100x30/374151/ffffff?text=SCA+PHARMA',
      testimonial:
        'XLM teams\' depth of expertise in IT xP Compliance and their unique toolsets that automates and accelerates manually labor intensive GxP Validation procedures have proved to be extremely valuable for SCA\'s GxP Compliance needs. Glad to have a partner in xLM for our GxP Systems support and validation requirements.',
      author: {
        name: 'Thena Alagappan',
        title: 'Head of IT, SCA Pharmaceuticals',
        image: '/testimonial authors/Thena Alagappan, Head of IT, SCA Pharmaceuticals.png',
      },
      stats: {
        customerSatisfaction: 88,
        operationalEfficiency: 62,
      },
    },
    {
      id: 4,
      name: 'OrganaBio',
      logo: 'https://via.placeholder.com/100x30/374151/ffffff?text=ORGANABIO',
      testimonial:
        'Mansi Joshi, Project Manager - Solution Delivery, worked in the validation of IQVIA SmartSolve Document, Training, Change, Deviation, and CAPA modules. The time frame of this work was from June 2022 through May 2023. Mansi\'s work was extraordinary and greatly exceeds expectations. During the validation runs, she worked tireless hours as OrganaBio is located in Miami Florida and Mansi is in India. There was no delay from xLM at any time. All deliverables were completed in time, as committed to do so. The technology and methodology to run validation is efficient and fast. I personally thanks Mansi for her dedication and commitment to this project. I strongly recommend xLM for all type of validation projects.',
      author: {
        name: 'Oscar Robles',
        title: 'Director, Quality Systems',
        image: '/testimonial authors/Oscar Robles, Director, Quality Systems.png',
      },
      stats: {
        customerSatisfaction: 97,
        operationalEfficiency: 85,
      },
    },
  ];

  // Auto-rotate companies
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveCompany(prev => (prev + 1) % companies.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, companies.length]);

  const handleCompanyClick = (index: number) => {
    setIsAutoPlaying(false);
    setActiveCompany(index);
    // Resume auto-play after 8 seconds
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const currentCompany = companies[activeCompany];

  return (
    <section
      ref={parallaxRef}
      className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Endorsed by industry leaders
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Industry leaders trust our commitment to excellence, validating our
            innovative solutions and fostering partnerships.
          </p>
        </div>

        {/* Company Logos Carousel */}
        <div className="flex justify-center items-center gap-8 mb-16 flex-wrap">
          {companies.map((company, index) => (
            <button
              key={company.id}
              onClick={() => handleCompanyClick(index)}
              className={`company-logo transition-all duration-500 ${
                index === activeCompany
                  ? 'scale-110 opacity-100'
                  : 'scale-75 opacity-40 hover:opacity-70'
              }`}
            >
              {index === activeCompany ? (
                // Active logo - full company logo image
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={120}
                  height={32}
                  className="h-8 object-contain shadow-lg"
                />
              ) : (
                // Inactive - just a dot
                <div className="w-4 h-4 bg-gray-400 rounded-full hover:bg-gray-600 transition-colors duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Main Content - Gray Container */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-purple-100/50">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 h-full">
              {/* Left Side - Testimonial Card (3/5 width) */}
              <div className="col-span-1 md:col-span-3 bg-white rounded-3xl shadow-lg p-8 relative flex flex-col justify-between md:min-h-[400px]">
                {/* 5 Stars */}
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg
                      key={star}
                      className="w-6 h-6 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <div className="flex-1">
                  <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    {currentCompany.testimonial}
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 mt-auto">
                  <Image
                    src={currentCompany.author.image}
                    alt={currentCompany.author.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {currentCompany.author.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {currentCompany.author.title}
                    </p>
                  </div>
                </div>

                {/* Quote Mark */}
                <div className="absolute bottom-6 right-6 opacity-10">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M7.325 14.02L9.34 11.02c.485-.698 1.03-1.353 1.696-1.971C12.736 7.406 14.18 6.87 16 6.87c.344 0 .686.033 1.021.085 2.134.284 3.811 1.352 4.805 2.852.993 1.5 1.28 3.25.814 4.955-.481 1.75-1.524 3.174-2.9 4.102-1.357.916-2.893 1.289-4.427 1.076-1.535-.213-2.908-.904-3.938-2.108-1.03-1.205-1.59-2.75-1.59-4.365 0-.662.097-1.313.291-1.93L7.325 14.02zm14 0L23.34 11.02c.485-.698 1.03-1.353 1.696-1.971C26.736 7.406 28.18 6.87 30 6.87c.344 0 .686.033 1.021.085 2.134.284 3.811 1.352 4.805 2.852.993 1.5 1.28 3.25.814 4.955-.481 1.75-1.524 3.174-2.9 4.102-1.357.916-2.893 1.289-4.427 1.076-1.535-.213-2.908-.904-3.938-2.108-1.03-1.205-1.59-2.75-1.59-4.365 0-.662.097-1.313.291-1.93L21.325 14.02z" />
                  </svg>
                </div>
              </div>

              {/* Right Side - Combined Statistics Card (2/5 width) */}
              <div className="col-span-1 md:col-span-2 bg-white rounded-3xl shadow-lg p-6 flex flex-col justify-center md:min-h-[400px]">
                {/* Customer Satisfaction Stat */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-4xl font-bold text-gray-900">
                      {currentCompany.stats.customerSatisfaction}%
                    </span>
                    <svg
                      className="w-6 h-6 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M7 17l9.2-9.2M17 17V7H7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-sm leading-tight">
                    Increase in customer
                    <br />
                    satisfaction
                  </p>
                </div>

                {/* Divider Line */}
                <div className="my-6 mx-4"></div>

                {/* Operational Efficiency Stat */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-4xl font-bold text-gray-900">
                      {currentCompany.stats.operationalEfficiency}%
                    </span>
                    <svg
                      className="w-6 h-6 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M7 17l9.2-9.2M17 17V7H7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-sm leading-tight">
                    Increase in operational
                    <br />
                    efficiency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
