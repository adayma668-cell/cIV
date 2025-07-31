'use client';

import React, { useState } from 'react';
import { useSectionParallax } from '../hooks/useParallax';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const parallaxRef = useSectionParallax('faq');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [clickedItem, setClickedItem] = useState<number | null>(null);

  const handleFAQClick = (id: number) => {
    setClickedItem(clickedItem === id ? null : id);
  };

  const isExpanded = (id: number) => {
    return hoveredItem === id || clickedItem === id;
  };

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: 'What is Continuous Validation?',
      answer:
        'The definition: "Continuous validation is providing documented evidence to certify that an app not only met the pre-established acceptance criteria, but "continuous" to meet thus mitigating the risk of unknown changes." Continuous validation is not just a "point in time" validation. It is a type of validation which connects various points in time (initial, patch, upgrade validation) with continuous smoke and regression testing. This feature provides the documented evidence that the an app worked well not just at discrete points in time in the past, but continues to function as expected in the present. This also mitigates the risk of any change in either the IaaS/PaaS layer (for cloud apps) or the underlying IT infrastructure (for on-prem apps) that can potentially alter its behavior.',
    },
    {
      id: 2,
      question: 'Does xLM have a robust Quality Management System (QMS)?',
      answer:
        "xLM's QMS is based on industry standards as well as applicable GxPs. xLM's QMS is a robust framework based on ISO 9001:2015, GAMP 5 and ASTM E2500 as well as FDA 21 CFR Part 11, EudraLex Annex 11. xLM's QMS enables us to deliver our managed services that not only meets, but exceeds the expectations of regulatory agencies in the USA, Europe and Japan.",
    },
    {
      id: 3,
      question: "Is there a mapping of xLM's QMS to FDA's QSRs?",
      answer: "xLM QMS's elements are mapped to 21 CFR 820 QSR.",
    },
    {
      id: 4,
      question:
        'What is cIV and how does it bring value to your software validation efforts?',
      answer:
        'cIV is an AI-powered continuous validation platform that aims to revolutionize software validation by introducing autonomous agents that can generate an URS, develop test cases and execute them with very minimal human input. It employs advanced AI algorithms to enhance test coverage, reduce false positives and negatives while adapting to application changes. The platform automates the entire Software Development Life Cycle (SDLC), from generating User Requirements Specifications (URS) to executing tests, thereby minimizing manual effort and increasing reliability. cIV is organized into three (3) distinct modules: URS Generation, Test Case Generation, and Test Automation - all accessible via the browser.',
    },
    {
      id: 5,
      question: 'How does cIV use AI to automate software validation?',
      answer:
        "cIV leverages advanced language models to automate the creation of User Requirements Specifications (URS), generate detailed test cases, and produce Test Plan Execution (TPE) reports. cIV is built on xLM's Continuous Intelligence platform. The input can be as simple as an user manual. Our agents can navigate the System Under Test (SUT) leveraging its auto exploration capabilities. The accuracy of the output can be further increased by simply walking thru test case scenarios using the built-in recorder function. The above inputs are catalogued into a knowledge graph which forms the basis for the agents to build the artifacts. The process follows these steps: Step 1: Autogeneration of the knowledgebase by cIV agents; Step 2: cIV Agent-1 generates the URS in minutes; Step 3: cIV Agent-2 takes the approved URS and generates detailed test cases; Step 4: cIV Agent-3 Executes the test cases and delivers a GxP compliant TPE in PDF format.",
    },
    {
      id: 6,
      question: 'How does cIV ensure high-quality URS generation?',
      answer:
        'Leveraging advanced language models and Retrieval-Augmented Generation (RAG) technology, cIV delivers exceptional User Requirement Specification (URS) documentation. The system combines sophisticated AI capabilities with vector databases to accomplish two critical objectives: retrieving pertinent information and transforming it into meticulously structured, GxP-compliant specifications. This innovative automation not only ensures consistency across documents but also significantly reduces human error while capturing all user requirements with precision and thoroughness.',
    },
    {
      id: 7,
      question: 'How does cIV generate test cases from the URS?',
      answer:
        'After URS validation, cIV streamlines the requirements management process through sophisticated AI-driven tools that effectively categorize and consolidate specifications. The system then transforms these consolidated requirements into comprehensive test cases, structured in both BDD and web-action formats. Leveraging its robust knowledge repository and specialized information extractors, the platform systematically generates step by step test cases to fulfill the corresponding requirements. This methodical approach ensures thorough test coverage while maintaining precise alignment with user expectations and requirements.',
    },
    {
      id: 8,
      question: 'How does the test automation process work in cIV?',
      answer:
        'The cIV Test Automation Module streamlines test execution through sophisticated parsing of uploaded test cases and seamless interaction with the System Under Test (SUT). Leveraging advanced cross-browser testing tools, it meticulously validates application behavior while generating comprehensive, GxP-compliant Test Plan Execution (TPE) reports. Through its agentic framework, the module ensures exceptional precision and operational efficiency throughout the entire testing lifecycle.',
    },
    {
      id: 9,
      question: 'Can cIV adapt to changes in software applications?',
      answer:
        'cIV demonstrates exceptional future-readiness through its sophisticated AI-driven architecture. The platform dynamically adapts to evolving application environments, consistently maintaining precision in User Requirement Specifications (URS), test cases, and automation scripts. This inherent adaptability establishes cIV as a powerful and sustainable solution for long-term software validation needs. During the execution step, the test automation code is dynamically generated based on the current SUT and does not rely upon any pre-generated code.',
    },
    {
      id: 10,
      question: 'How can I learn more about ContinuousIV?',
      answer:
        'Contact us to discover how cIV can transform your compliance and validation strategy, or visit the xLM blog and podcast for updates on AI in GxP and FDA expectations.',
    },
  ];

  return (
    <section
      ref={parallaxRef}
      className="relative py-16 sm:py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100"
    >
      {/* Decorative Elements */}
      {/* Turquoise/Cyan decorative element - Left */}
      <div className="absolute left-0 top-1/4 w-16 h-16 sm:w-20 sm:h-20 opacity-20">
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
      <div className="absolute right-0 top-1/6 w-24 h-24 sm:w-32 sm:h-32 opacity-30">
        <svg viewBox="0 0 100 100" className="w-full h-full text-orange-400">
          <path d="M20,80 Q50,20 80,80 Q50,60 20,80" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* FAQ Section - Left Side - Improved mobile responsiveness */}
          <div className="lg:col-span-2">
            <div className="mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 px-4 sm:px-0">
                Frequently
              </h2>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 px-4 sm:px-0">
                asked questions
              </h2>
            </div>

            <div className="space-y-3 sm:space-y-4 px-4 sm:px-0">
              {faqData.map(faq => (
                <div
                  key={faq.id}
                  className="faq-item bg-white rounded-lg border border-gray-200 transition-all duration-300 ease-in-out hover:shadow-lg cursor-pointer"
                  onMouseEnter={() => setHoveredItem(faq.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => handleFAQClick(faq.id)}
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center justify-between min-h-[48px]">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 pr-4 leading-tight">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0 w-8 h-8 sm:w-6 sm:h-6 flex items-center justify-center">
                        <div
                          className={`transition-transform duration-300 ${
                            isExpanded(faq.id) ? 'rotate-45' : ''
                          }`}
                        >
                          <svg
                            className="w-5 h-5 sm:w-4 sm:h-4 text-gray-600"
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

                    {/* Expandable Answer - Fixed overflow with dynamic height */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isExpanded(faq.id)
                          ? 'max-h-[1000px] opacity-100 mt-3 sm:mt-4'
                          : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="pb-1">
                        <p className="text-gray-600 text-sm sm:text-sm leading-relaxed break-words">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section - Right Side - Improved mobile layout */}
          <div className="lg:col-span-1 px-4 sm:px-0 lg:mt-36">
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg">
              {/* Chat Icon */}
              <div className="mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                Need Help with Validation?
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4 sm:mb-6">
                Discover how cIV can transform your GxP compliance and
                validation strategy with AI-powered automation. Get expert
                guidance on implementing continuous validation.
              </p>
              <a
                href="https://www.continuousintelligence.ai/contact"
                target="_blank"
              >
                <button className="w-full bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white font-semibold py-3 sm:py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg min-h-[48px] flex items-center justify-center">
                  Contact Our Experts
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
