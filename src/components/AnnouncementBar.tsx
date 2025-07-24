'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
  isScrolled: boolean;
}

export function AnnouncementBar({ isScrolled }: AnnouncementBarProps) {
  const [isVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div
      data-announcement-bar
      className="fixed z-50 bg-gradient-to-r from-purple-600 to-blue-600 text-white"
      style={{
        // Remove conflicting positioning - let GSAP handle it completely
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div
        className={`transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'max-w-7xl mx-auto px-3 sm:px-4 lg:px-8'
            : 'max-w-none px-4 sm:px-6 lg:px-8 xl:px-10'
        }`}
      >
        <div className="flex items-center justify-center py-2.5 sm:py-3">
          {/* Announcement Content */}
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 min-w-0">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium truncate text-white">
              🎉 <strong>New Feature Alert!</strong> Try our AI-powered
              workspace optimization
              <span className="hidden sm:inline">
                {' '}
                - Get 30% off for early adopters
              </span>
            </span>
            <button className="hidden sm:flex items-center space-x-1 text-xs sm:text-sm font-semibold hover:text-yellow-300 transition-colors duration-200 ease-out flex-shrink-0 text-white">
              <span>Learn More</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
