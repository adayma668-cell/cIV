'use client';

import React from 'react';
import Image from 'next/image';
import { useSectionParallax } from '@/hooks/useParallax';

interface BlogPost {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  image: string;
  slug: string;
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
      title: 'How to collaborate with non-designers in Abstract',
      description:
        "Feedback is key to making better products, when it's given in the right place, at the right time.",
      category: 'GUIDES',
      date: '28 Dec, 2024',
      image:
        'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=240&fit=crop',
      slug: 'collaborate-with-non-designers',
      author: {
        name: 'John Doe',
        image:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
        title: 'Design Lead',
      },
    },
    {
      id: 2,
      title: '10 Essential Co-working Space Management Tips',
      description:
        'Discover proven strategies to optimize your co-working space operations and enhance member satisfaction.',
      category: 'TIPS',
      date: '25 Dec, 2024',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=240&fit=crop',
      slug: 'coworking-management-tips',
      author: {
        name: 'Sarah Wilson',
        image:
          'https://images.unsplash.com/photo-1494790108755-2616b9fcff8a?w=80&h=80&fit=crop&crop=face',
        title: 'Operations Manager',
      },
    },
    {
      id: 3,
      title: 'The Future of Hybrid Work Environments',
      description:
        'Explore how co-working spaces are adapting to meet the evolving needs of remote and hybrid workers.',
      category: 'TRENDS',
      date: '22 Dec, 2024',
      image:
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=240&fit=crop',
      slug: 'future-hybrid-work',
      author: {
        name: 'Mike Johnson',
        image:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
        title: 'Workspace Consultant',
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
            Featured Blogs
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            dignissim orci venenatis lectus convallis tempor blandit.
            Praesentaccumsan porttitor justo.
          </p>

          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
              Read all blogs
            </button>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <article
              key={post.id}
              className="blog-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 group cursor-pointer"
            >
              {/* Card Image */}
              <div className="relative overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-pink-100 to-pink-200 relative">
                  {/* Abstract Illustration Overlay */}
                  <div className="absolute inset-0 opacity-60">
                    <svg viewBox="0 0 400 240" className="w-full h-full">
                      {/* Tech/Abstract Design Elements */}
                      <rect
                        x="60"
                        y="80"
                        width="80"
                        height="50"
                        rx="8"
                        fill="#3B82F6"
                        opacity="0.8"
                      />
                      <circle
                        cx="200"
                        cy="120"
                        r="30"
                        stroke="#EC4899"
                        strokeWidth="3"
                        fill="none"
                      />
                      <rect
                        x="280"
                        y="60"
                        width="60"
                        height="80"
                        rx="8"
                        fill="#F3F4F6"
                        stroke="#6B7280"
                        strokeWidth="2"
                      />
                      <path
                        d="M80 160 Q120 140 160 160 T240 160"
                        stroke="#10B981"
                        strokeWidth="3"
                        fill="none"
                      />
                      <circle cx="320" cy="180" r="8" fill="#EF4444" />
                      <circle
                        cx="340"
                        cy="170"
                        r="6"
                        fill="#EF4444"
                        opacity="0.6"
                      />
                      <circle
                        cx="350"
                        cy="190"
                        r="5"
                        fill="#EF4444"
                        opacity="0.4"
                      />
                      {/* Connection Lines */}
                      <line
                        x1="140"
                        y1="105"
                        x2="170"
                        y2="120"
                        stroke="#6B7280"
                        strokeWidth="2"
                      />
                      <line
                        x1="230"
                        y1="120"
                        x2="280"
                        y2="100"
                        stroke="#6B7280"
                        strokeWidth="2"
                      />
                      {/* Small UI Elements */}
                      <rect
                        x="70"
                        y="90"
                        width="12"
                        height="8"
                        rx="2"
                        fill="white"
                      />
                      <rect
                        x="85"
                        y="90"
                        width="12"
                        height="8"
                        rx="2"
                        fill="white"
                      />
                      <rect
                        x="100"
                        y="90"
                        width="12"
                        height="8"
                        rx="2"
                        fill="white"
                      />
                    </svg>
                  </div>

                  {/* Optional: Real image overlay */}
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover mix-blend-overlay opacity-30"
                  />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {post.description}
                </p>

                {/* Author Section and Category Tag - Same Line */}
                <div className="flex items-center justify-between mb-4">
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
                  <div>
                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Dotted Line Separator */}
                <div className="mb-4"></div>

                {/* Read Article Link */}
                <div className="flex items-center justify-between">
                  <button className="text-gray-900 font-medium text-sm hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group">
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
                  </button>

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
