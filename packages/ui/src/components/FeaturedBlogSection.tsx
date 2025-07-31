'use client';

import React from 'react';
import Image from 'next/image';
import { useSectionParallax } from '../hooks/useParallax';

interface BlogPost {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  image: string;
  slug: string;
  url: string;
  author: {
    name: string;
    image: string;
    title: string;
  };
}

const FeaturedBlogSection: React.FC = () => {
  const parallaxRef = useSectionParallax('blog');
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Transform Validation with Continuous Intelligent Validation',
      description:
        'Transform GxP software validation with Continuous Intelligent Validation by xLM—automate documentation, testing, traceability, and ensure audit readiness.',
      category: 'AI & AUTOMATION',
      date: '15 Jan, 2025',
      image:
        '/blog images/ Transform Validation with Continuous Intelligent Validation.png',
      slug: 'transform-validation-with-continuous-intelligent-validation',
      url: 'https://www.continuousintelligence.ai/blog-post/transform-validation-with-continuous-intelligent-validation',
      author: {
        name: 'Nagesh Nama',
        image: '/blog authors/Nagesh Nama.jpg',
        title: 'Chief Executive Officer',
      },
    },
    {
      id: 2,
      title: 'Continuous Intelligent Validation (cIV) for Software Testing',
      description:
        'Discover how Continuous Intelligent Validation (cIV) uses AI to automate software testing, improve efficiency, and guarantee GxP-compliant validation results.',
      category: 'TESTING & QA',
      date: '12 Jan, 2025',
      image:
        '/blog images/Continuous Intelligent Validation (cIV) for Software Testing.png',
      slug: 'continuous-intelligent-validation-civ-software-testing',
      url: 'https://www.continuousintelligence.ai/blog-post/continuous-intelligent-validation-civ-software-testing',
      author: {
        name: 'Nagesh Nama',
        image: '/blog authors/Nagesh Nama.jpg',
        title: 'Chief Executive Officer',
      },
    },
    {
      id: 3,
      title: 'Project Manava: AI-Driven GxP Validation & Test Automation',
      description:
        'Discover how Project Manava leverages AI to transform GxP test automation, providing AI-driven solutions with minimal human intervention for software validation.',
      category: 'INNOVATION',
      date: '08 Jan, 2025',
      image: '/blog images/project manava.png',
      slug: 'project-manava-ai-driven-gxp-validation-test-automation',
      url: 'https://www.continuousintelligence.ai/blog-post/project-manava-ai-driven-gxp-validation-test-automation',
      author: {
        name: 'Shyam Patadia',
        image: '/blog authors/shayam patadia.jpg',
        title: 'Technical Lead',
      },
    },
  ];

  return (
    <section
      ref={parallaxRef}
      className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI-Driven Insights
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Discover how Continuous Intelligent Validation and AI-powered
            automation are transforming GxP compliance, software testing, and
            validation processes in life sciences.
          </p>

          <div className="flex justify-center">
            <a
              href="https://www.continuousintelligence.ai/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#06C285] hover:bg-[#05A670] text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              Read all blogs
            </a>
          </div>
        </div>

        {/* Blog Cards Grid - Improved mobile layout */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map(post => (
            <article
              key={post.id}
              className="blog-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 sm:hover:-translate-y-2 group cursor-pointer active:transform active:scale-[0.98]"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-pink-100 to-pink-200 relative">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Card Content - Improved mobile spacing */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {post.description}
                </p>

                {/* Author Section and Category Tag - Better mobile layout */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4">
                  {/* Author Section */}
                  <div className="flex items-center gap-3">
                    <Image
                      src={post.author.image}
                      alt={post.author.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {post.author.name}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {post.author.title}
                      </p>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="self-start sm:self-auto">
                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Dotted Line Separator */}
                <div className="mb-4"></div>

                {/* Read Article Link */}
                <div className="flex items-center justify-between">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 font-medium text-sm hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    READ ARTICLE
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>

                  <span className="text-gray-500 text-xs">{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBlogSection;
