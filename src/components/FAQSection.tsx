'use client';

import React, { useState } from 'react';
import { useSectionParallax } from '@/hooks/useParallax';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const parallaxRef = useSectionParallax('faq');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: 'The expense windows adapted sir. Wrong widen drawn.',
      answer:
        'Offending belonging promotion provision an be oh consulted ourselves it. Blessing welcomed ladyship she met humoured sir breeding her.',
    },
    {
      id: 2,
      question: 'Six curiosity day assurance bed necessary?',
      answer:
        'End-to-end payments and financial management in a single solution. Meet the right platform to help realize your business potential.',
    },
    {
      id: 3,
      question: 'Produce say the ten moments parties?',
      answer:
        'Our comprehensive platform provides all the tools you need to manage your finances effectively and grow your business.',
    },
    {
      id: 4,
      question: 'Simple innate summer fat appear basket his desire joy?',
      answer:
        'With advanced analytics and reporting features, you can track your progress and make informed decisions for your business.',
    },
    {
      id: 5,
      question: 'Outward clothes promise at gravity do excited?',
      answer:
        'Our dedicated support team is available 24/7 to help you with any questions or issues you may encounter.',
    },
  ];

  return (
    <section
      ref={parallaxRef}
      className="relative py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-hidden"
    >
      {/* Decorative Elements */}
      {/* Turquoise/Cyan decorative element - Left */}
      <div className="absolute left-0 top-1/4 w-20 h-20 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="25"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="50" cy="50" r="10" fill="currentColor" />
        </svg>
      </div>

      {/* Orange decorative element - Right */}
      <div className="absolute right-0 top-1/6 w-32 h-32 opacity-30">
        <svg viewBox="0 0 100 100" className="w-full h-full text-orange-400">
          <path d="M20,80 Q50,20 80,80 Q50,60 20,80" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* FAQ Section - Left Side */}
          <div className="lg:col-span-2">
            <div className="mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                Frequently
              </h2>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                asked questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqData.map(faq => (
                <div
                  key={faq.id}
                  className="faq-item bg-white rounded-lg border border-gray-200 transition-all duration-300 ease-in-out hover:shadow-lg"
                  onMouseEnter={() => setHoveredItem(faq.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        <div
                          className={`w-6 h-6 flex items-center justify-center transition-transform duration-300 ${
                            hoveredItem === faq.id ? 'rotate-45' : ''
                          }`}
                        >
                          <svg
                            className="w-4 h-4 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Answer */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        hoveredItem === faq.id
                          ? 'max-h-40 opacity-100 mt-4'
                          : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section - Right Side */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              {/* Chat Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you have more questions?
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                End-to-end payments and financial management in a single
                solution. Meet the right platform to help realize.
              </p>

              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                Shoot a Direct Mail
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
