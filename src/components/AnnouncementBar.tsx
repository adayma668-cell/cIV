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
          🏆 Featured in Forbes: CEO Nagesh Nama breaks down the seismic shift of &quot;Annex 22&quot; in Pharma AI.
          </span>
          
          {/* Reserve Spot Button */}
          <a
            href="https://www.forbes.com/councils/forbestechcouncil/2025/12/02/annex-22-why-ai-regulation-in-pharma-manufacturing-matters-more-than-ever/?utm_campaign=Social%20Member%20Articles&utm_content=360324967&utm_medium=social&utm_source=linkedin&hss_channel=lcp-11075183"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-xs sm:text-sm font-semibold hover:text-yellow-300 transition-colors duration-200 ease-out flex-shrink-0 text-white whitespace-nowrap"
          >
            <span>Read Now</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
