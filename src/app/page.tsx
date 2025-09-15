'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
// import SplashScreen from '@/components/SplashScreen';
import CustomCursor from '@/components/ui/custom-cursor';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ProcessComparisonSection } from '@/components/ProcessComparisonSection';
import { HowToGetStartedSection } from '@/components/HowToGetStartedSection';
import TestimonialSection from '@/components/TestimonialSection';
import FeaturedBlogSection from '@/components/FeaturedBlogSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { PopupModal } from '@/components/popup';

// Static splash screen data
// const staticSplashData = {
//   brandName: 'cIV',
//   tagline: 'Continuous Intelligence Validation',
//   backgroundColor: '#000000',
//   textColor: '#ffffff',
//   animationSettings: {
//     duration: 12,
//   },
//   skipButton: {
//     show: false, // Disabled to prevent interference with particle animation
//     text: 'Skip',
//     position: 'top-right' as const,
//   },
//   isActive: true,
// };

// Main Landing Page Component
function LandingPageContent() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementBarHeight, setAnnouncementBarHeight] = useState(48); // Default height
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // Smooth scroll handler with throttling
  const handleScroll = useCallback(() => {
    const shouldBeScrolled = window.scrollY > 50;
    if (shouldBeScrolled !== isScrolled) {
      setIsScrolled(shouldBeScrolled);
    }
  }, [isScrolled]);

  const updateAnnouncementBarHeight = useCallback(() => {
    const announcementEl = document.querySelector(
      '[data-announcement-bar]'
    ) as HTMLElement;
    if (announcementEl) {
      const rect = announcementEl.getBoundingClientRect();
      const height = Math.max(rect.height, 48); // Ensure minimum height
      if (height !== announcementBarHeight) {
        setAnnouncementBarHeight(height);
      }
    }
  }, [announcementBarHeight]);

  useEffect(() => {
    // Initial setup
    updateAnnouncementBarHeight();
    handleScroll();

    // Use ResizeObserver for better performance when observing element size changes
    const announcementEl = document.querySelector('[data-announcement-bar]');
    if (announcementEl && 'ResizeObserver' in window) {
      resizeObserverRef.current = new ResizeObserver(entries => {
        for (const entry of entries) {
          const height = Math.max(entry.contentRect.height, 48);
          if (height !== announcementBarHeight) {
            setAnnouncementBarHeight(height);
          }
        }
      });
      resizeObserverRef.current.observe(announcementEl);
    }

    // Throttled scroll handler for better performance
    let ticking = false;
    const throttledScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Add event listeners
    window.addEventListener('scroll', throttledScrollHandler, {
      passive: true,
    });
    window.addEventListener('resize', updateAnnouncementBarHeight, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', throttledScrollHandler);
      window.removeEventListener('resize', updateAnnouncementBarHeight);

      // Cleanup ResizeObserver
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
    };
  }, [handleScroll, updateAnnouncementBarHeight, announcementBarHeight]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      <CustomCursor />

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#06C285] text-white px-4 py-2 rounded z-50"
      >
        Skip to main content
      </a>

      <AnnouncementBar isScrolled={isScrolled} />

      <Header announcementBarHeight={announcementBarHeight} />

      <main id="main-content" role="main">
        <HeroSection />
        <PopupModal />

        <section aria-label="Our Services">
          <ServicesSection />
        </section>

        <section aria-label="Process Comparison">
          <ProcessComparisonSection />
        </section>

        <section aria-label="How To Get Started">
          <HowToGetStartedSection />
        </section>

        <section aria-label="Customer Testimonials">
          <TestimonialSection />
        </section>

        <section aria-label="Featured Blog Posts">
          <FeaturedBlogSection />
        </section>

        <section aria-label="Frequently Asked Questions">
          <FAQSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function HomePage() {
  // const [showSplash, setShowSplash] = useState(true);

  // useEffect(() => {
  //   // If splash screen is disabled, skip it entirely
  //   if (!staticSplashData.isActive) {
  //     setShowSplash(false);
  //   }
  // }, []);

  // const handleSplashComplete = () => {
  //   setShowSplash(false);
  // };

  // Show landing page content directly (splash screen disabled)
  return <LandingPageContent />;

  // return (
  //   <>
  //     {/* Splash Screen */}
  //     {showSplash && staticSplashData.isActive && (
  //       <SplashScreen
  //         data={staticSplashData}
  //         onComplete={handleSplashComplete}
  //       />
  //     )}

  //     {/* Landing content */}
  //     {!showSplash && <LandingPageContent />}
  //   </>
  // );
}
