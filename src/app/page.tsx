'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { splashScreenQuery } from '@/lib/queries';
import type {
  SplashScreen as SplashScreenType,
  LandingPage,
} from '@/types/sanity';
import { client } from '@/lib/sanity';
import { landingPageQuery } from '@/lib/queries';
import SplashScreen from '@/components/SplashScreen';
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

async function getLandingPageData(): Promise<LandingPage | null> {
  try {
    const landingPage = await client.fetch(landingPageQuery);
    if (!landingPage) return null;
    return landingPage;
  } catch (error) {
    console.error('Error fetching landing page:', error);
    return null;
  }
}

// Main Landing Page Component
function LandingPageContent({ data }: { data: LandingPage }) {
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

  // TODO: Integrate with Sanity CMS data later
  console.log('Landing page data:', data);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      <AnnouncementBar isScrolled={isScrolled} />
      <Header announcementBarHeight={announcementBarHeight} />
      <HeroSection />
      <ServicesSection />
      <ProcessComparisonSection />
      <HowToGetStartedSection />
      <TestimonialSection />
      <FeaturedBlogSection />
      <FAQSection />
      <Footer />
      {/* Additional sections will be added here later */}
    </div>
  );
}

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashData, setSplashData] = useState<SplashScreenType | null>(null);
  const [landingData, setLandingData] = useState<LandingPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [splash, landing] = await Promise.all([
          client.fetch(splashScreenQuery),
          getLandingPageData(),
        ]);

        setSplashData(splash);
        setLandingData(landing);

        // If splash screen is disabled in CMS, skip it entirely
        if (!splash || !splash.isActive) {
          setShowSplash(false);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback - skip splash screen if there's an error
        setShowSplash(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Show loading spinner while fetching data
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <div className="flex space-x-1">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-3 h-3 bg-white rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Show landing page content if no splash or splash disabled
  if (!showSplash) {
    if (!landingData) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Content Loading...</h1>
            <p className="text-gray-600">
              Please check back later or contact support if this persists.
            </p>
          </div>
        </div>
      );
    }

    return <LandingPageContent data={landingData} />;
  }

  return (
    <>
      {/* Splash Screen */}
      {showSplash && splashData && (
        <SplashScreen data={splashData} onComplete={handleSplashComplete} />
      )}

      {/* Landing content */}
      {!showSplash && landingData && <LandingPageContent data={landingData} />}
    </>
  );
}
