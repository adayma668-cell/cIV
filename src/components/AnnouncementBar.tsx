'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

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
        <div className="flex items-center justify-center py-2.5 sm:py-3 gap-3">
          {/* Announcement Content */}
          <span className="text-xs sm:text-sm font-medium text-white leading-tight text-center flex-1 sm:flex-none">
            🔴 Upcoming Live Event: Bringing AI & IIoT into Environmental Monitoring. Dec 11 @ 2:00 PM EST.
          </span>
          
          {/* Reserve Spot Button */}
          <a
            href="https://www.linkedin.com/events/revolutionizinggxpcompliancewit7389686964033257472/theater/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-xs sm:text-sm font-semibold hover:text-yellow-300 transition-colors duration-200 ease-out flex-shrink-0 text-white whitespace-nowrap"
          >
            <span>Reserve Spot</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
