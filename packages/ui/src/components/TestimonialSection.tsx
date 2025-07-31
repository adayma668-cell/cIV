'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useSectionParallax } from '../hooks/useParallax';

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
    achievements: string[];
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
      logo: '/client logos/meshMD.webp',
      testimonial:
        "We have had the pleasure of working with XLM's continuous validation which has significantly enhanced our company's operational efficiency and validation compliance. The platform's automated validation processes and real-time compliance monitoring has been instrumental in streamlining our workflows and ensuring stringent adherence to industry standards. XLM's profound GxP knowledge and IT expertise have been pivotal in bolstering our technology's data integrity and compliance, providing us with the confidence that our systems are both robust and reliable. The team's professionalism and ease of collaboration have made our journey towards GxP compliance not only successful but also highly rewarding. To other companies seeking to navigate the complex landscape of continuous validation and GxP compliance, partnering with XLM offers not just a solution but a transformative experience, ensuring that compliance is seamlessly integrated into the fabric of your operations.",
      author: {
        name: 'Gabriel Tick',
        title: 'CEO, meshMD',
        image: '/testimonial authors/Gabriel Tick,CEO, meshMD.png',
      },
      stats: {
        achievements: [
          'Completed AWS migration and validation within a 4-week deadline',
          'Successfully transitioned GxP-regulated assets to AWS while maintaining compliance',
          'Serves over 20 of the largest pharmaceutical companies in Canada',
          'Achieved full GxP, HIPAA, and privacy compliance',
        ],
      },
    },
    {
      id: 2,
      name: 'Omniscient',
      logo: '/client logos/omniscient-logo.jpg',
      testimonial:
        "Omniscient was developing its first software medical device to be submitted to the U.S. Food and Drug Administration. The Quicktome device is a brain mapping platform that backs clinical decisions with detailed, patient-specific knowledge of the brain's neural networks. We needed a partner who understood the qualification requirements of an AWS infrastructure and validation of a SaMD (Software As a Medical Device). XLM helped by augmenting our testing resources to qualify the cloud and to help with validation of our SaMD, delivering the project on-time and on-budget, which allowed us to seek clearance from the FDA and start commercializing the product.",
      author: {
        name: 'Arie Henkin',
        title: 'VP of Quality and Regulatory, Omniscient',
        image:
          '/testimonial authors/ARIE HENKIN, VP of Quality and Regulatory, Omniscient.png',
      },
      stats: {
        achievements: [
          'Successfully achieved FDA 510(k) clearance for their Quicktome brain mapping device',
          'Got their first 510(k) approval in record time for a complex application',
          "AWS Infrastructure was qualified using xLM's Continuous Qualification for Cloud Services",
          'Quicktome SaMD validated on time',
        ],
      },
    },
    {
      id: 3,
      name: 'SCA Pharmaceuticals',
      logo: '/client logos/sca pharma.webp',
      testimonial:
        "XLM teams' depth of expertise in IT xP Compliance and their unique toolsets that automates and accelerates manually labor intensive GxP Validation procedures have proved to be extremely valuable for SCA's GxP Compliance needs. Glad to have a partner in xLM for our GxP Systems support and validation requirements.",
      author: {
        name: 'Thena Alagappan',
        title: 'Head of IT, SCA Pharmaceuticals',
        image:
          '/testimonial authors/Thena Alagappan, Head of IT, SCA Pharmaceuticals.png',
      },
      stats: {
        achievements: [
          'Validated 79 ERP modules with 100% coverage',
          'Operates across multiple facilities (Windsor, CT, and Little Rock, AR)',
          'Achieved full cGMP compliance with inspection-ready documentation',
          'End-to-end traceability established for ongoing validation',
        ],
      },
    },
    {
      id: 4,
      name: 'OrganaBio',
      logo: '/client logos/Organabio.webp',
      testimonial:
        "Mansi Joshi, Project Manager - Solution Delivery, worked in the validation of IQVIA SmartSolve Document, Training, Change, Deviation, and CAPA modules. The time frame of this work was from June 2022 through May 2023. Mansi's work was extraordinary and greatly exceeds expectations. During the validation runs, she worked tireless hours as OrganaBio is located in Miami Florida and Mansi is in India. There was no delay from xLM at any time. All deliverables were completed in time, as committed to do so. The technology and methodology to run validation is efficient and fast. I personally thanks Mansi for her dedication and commitment to this project. I strongly recommend xLM for all type of validation projects.",
      author: {
        name: 'Oscar Robles',
        title: 'Director, Quality Systems',
        image:
          '/testimonial authors/Oscar Robles, Director, Quality Systems.png',
      },
      stats: {
        achievements: [
          '75% reduction in validation timelines',
          '50% reduction in validation costs compared to traditional manual validation',
          '100% regression testing for ongoing releases',
          '5% overall validation effort (for Veloxis Pharmaceuticals)',
        ],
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
      className="py-16 sm:py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Section Header - Improved mobile responsiveness */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-4 sm:px-0">
            Endorsed by industry leaders
          </h2>
          <p className="text-lg sm:text-lg text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
            Industry leaders trust our commitment to excellence, validating our
            innovative solutions and fostering partnerships.
          </p>
        </div>

        {/* Navigation Dots - Responsive and touch-friendly */}
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 px-4 sm:px-0">
          <div className="flex justify-center items-center gap-3 sm:gap-4">
            {companies.map((company, index) => (
              <button
                key={company.id}
                onClick={() => handleCompanyClick(index)}
                className={`transition-all duration-300 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 ${
                  index === activeCompany
                    ? 'scale-110'
                    : 'scale-100 hover:scale-105 active:scale-95'
                }`}
                aria-label={`View ${company.name} testimonial`}
                aria-pressed={index === activeCompany}
              >
                <div
                  className={`rounded-full transition-all duration-300 ${
                    index === activeCompany
                      ? 'w-4 h-4 sm:w-5 sm:h-5 bg-purple-600 shadow-lg'
                      : 'w-3 h-3 sm:w-4 sm:h-4 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Company Name Indicator */}
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 transition-all duration-300">
              {currentCompany.name}
            </h3>
          </div>
        </div>

        {/* Main Content - Improved mobile layout with smooth transitions */}
        <div className="max-w-5xl mx-auto px-4 sm:px-0">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-purple-100/50 transition-all duration-500 ease-in-out">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 h-full">
              {/* Left Side - Testimonial Card */}
              <div
                className="col-span-1 lg:col-span-3 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 lg:p-8 relative flex flex-col justify-between h-[500px] sm:h-[550px] lg:h-[600px] overflow-hidden"
                style={{
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                  transform: 'translate3d(0, 0, 0)',
                }}
              >
                {/* 5 Stars */}
                <div
                  key={`${currentCompany.id}-stars`}
                  className="flex gap-1 mb-6"
                  style={{
                    transform: 'translate3d(0, 0, 0)',
                    transition:
                      'opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    willChange: 'opacity',
                  }}
                >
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

                {/* Testimonial Text - Increased height with scroll */}
                <div
                  key={`${currentCompany.id}-content`}
                  className="flex-1"
                  style={{
                    transform: 'translate3d(0, 0, 0)',
                    transition:
                      'opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    willChange: 'opacity, transform',
                  }}
                >
                  <div className="h-[320px] sm:h-[340px] lg:h-[360px] overflow-y-auto pr-2 scroll-smooth">
                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                      {currentCompany.testimonial}
                    </p>
                  </div>
                </div>

                {/* Author Info - Increased margin for better spacing */}
                <div
                  key={`${currentCompany.id}-author`}
                  className="flex items-center gap-4 mt-8"
                  style={{
                    transform: 'translate3d(0, 0, 0)',
                    transition:
                      'opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    willChange: 'opacity, transform',
                  }}
                >
                  <Image
                    src={currentCompany.author.image}
                    alt={currentCompany.author.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                    style={{
                      transform: 'translate3d(0, 0, 0)',
                      backfaceVisibility: 'hidden',
                    }}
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
                <div className="absolute bottom-6 right-6 opacity-5">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M7.325 14.02L9.34 11.02c.485-.698 1.03-1.353 1.696-1.971C12.736 7.406 14.18 6.87 16 6.87c.344 0 .686.033 1.021.085 2.134.284 3.811 1.352 4.805 2.852.993 1.5 1.28 3.25.814 4.955-.481 1.75-1.524 3.174-2.9 4.102-1.357.916-2.893 1.289-4.427 1.076-1.535-.213-2.908-.904-3.938-2.108-1.03-1.205-1.59-2.75-1.59-4.365 0-.662.097-1.313.291-1.93L7.325 14.02zm14 0L23.34 11.02c.485-.698 1.03-1.353 1.696-1.971C26.736 7.406 28.18 6.87 30 6.87c.344 0 .686.033 1.021.085 2.134.284 3.811 1.352 4.805 2.852.993 1.5 1.28 3.25.814 4.955-.481 1.75-1.524 3.174-2.9 4.102-1.357.916-2.893 1.289-4.427 1.076-1.535-.213-2.908-.904-3.938-2.108-1.03-1.205-1.59-2.75-1.59-4.365 0-.662.097-1.313.291-1.93L21.325 14.02z" />
                  </svg>
                </div>
              </div>

              {/* Right Side - Achievements Card */}
              <div
                className="col-span-1 lg:col-span-2 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 flex flex-col justify-center h-[500px] sm:h-[550px] lg:h-[600px] mt-4 lg:mt-0 overflow-hidden"
                style={{
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                  transform: 'translate3d(0, 0, 0)',
                }}
              >
                <div
                  key={`${currentCompany.id}-achievements`}
                  className="space-y-3 sm:space-y-4"
                  style={{
                    transform: 'translate3d(0, 0, 0)',
                    transition:
                      'opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    willChange: 'opacity, transform',
                  }}
                >
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 text-center">
                    Key Achievements
                  </h3>
                  <div className="space-y-3 sm:space-y-4 max-h-[350px] sm:max-h-[400px] lg:max-h-[430px] overflow-y-auto pr-2 scroll-smooth">
                    {currentCompany.stats.achievements.map(
                      (achievement, index) => (
                        <div
                          key={`${currentCompany.id}-achievement-${index}`}
                          className="flex items-start gap-3"
                          style={{
                            transform: 'translate3d(0, 0, 0)',
                            transition: `opacity 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 100}ms, transform 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 100}ms`,
                            willChange: 'opacity, transform',
                          }}
                        >
                          <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                      )
                    )}
                  </div>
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
