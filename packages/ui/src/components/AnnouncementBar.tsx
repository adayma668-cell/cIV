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
      className="fixed z-50 bg-[#06C285] text-white"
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
        <div className="flex flex-col sm:flex-row items-center justify-center py-2.5 sm:py-3 gap-2 sm:gap-3">
          {/* Announcement Content */}
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 text-center">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-white leading-tight">
              ⚡ Ready to Scale Smart Manufacturing? Start Your DataOps Journey
              Today
            </span>
          </div>
          {/* Learn More Button */}
          <a
            href="https://www.forbes.com/councils/forbestechcouncil/2025/09/10/industrialdataops-for-manufacturing-a-practitioners-overview/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-xs sm:text-sm font-semibold hover:text-yellow-300 transition-colors duration-200 ease-out flex-shrink-0 text-white"
          >
            <span>Discover how</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
