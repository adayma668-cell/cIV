'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Demo requested for:', email);
    // Handle demo request logic here
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Increased top padding to account for floating header + announcement bar */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 sm:pt-52 lg:pt-56 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Smart Solutions for Modern
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Co-Working Spaces
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            Run Your Space Like Clockwork with the Software That Understands the Needs of 
            Simplify Daily Operations, Delight Your Members Co-Working Operators.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-4">
            <form onSubmit={handleEmailSubmit} className="relative">
              <input
                type="email"
                placeholder="Enter your E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 pr-32 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
              <Button 
                type="submit"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 text-sm rounded-full whitespace-nowrap"
              >
                Request a demo
              </Button>
            </form>
          </div>

          {/* Small text */}
          <p className="text-sm text-gray-500 mb-12">
            Book a demo to see how we can help you run your space like clockwork.
          </p>

          {/* Dashboard Mockup Placeholder */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 md:p-8">
              {/* Mock Dashboard */}
              <div className="bg-gray-50 rounded-xl p-6 min-h-[400px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mx-auto flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700">Dashboard Preview</h3>
                  <p className="text-gray-500">Interactive workspace management interface coming soon...</p>
                  
                  {/* Mock interface elements */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-purple-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-blue-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="h-2 bg-green-200 rounded mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded mb-1"></div>
                      <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 