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
        <div className="flex flex-col sm:flex-row items-center justify-center py-2.5 sm:py-3 gap-1.5 sm:gap-3">
          {/* Announcement Content */}
          <span className="text-xs sm:text-sm font-medium text-white leading-tight text-center">
            🚀 Our CEO, Nagesh Nama, is featured in Forbes with his article &quot;The
            Frontier QA Organization: Governing The Army Of Agents In Pharma.&quot;
          </span>

          {/* Register Button */}
          <a
            href="https://www.forbes.com/councils/forbestechcouncil/2026/02/06/the-frontier-qa-organization-governing-the-army-of-agents-in-pharma/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-4 py-1.5 sm:py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-200 ease-out whitespace-nowrap"
          >
            <span>Read the Article!</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
