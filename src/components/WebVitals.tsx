'use client';

import { useEffect } from 'react';
import { onCLS, onFCP, onLCP, onTTFB, type Metric } from 'web-vitals';

interface GTag {
  (
    command: string,
    eventName: string,
    eventParameters: Record<string, unknown>
  ): void;
}

function sendToAnalytics(metric: Metric) {
  // Send to analytics service (Google Analytics, etc.)
  if (typeof window !== 'undefined' && 'gtag' in window) {
    const gtag = (window as unknown as { gtag: GTag }).gtag;
    gtag('event', metric.name, {
      event_category: 'Web Vitals',
      event_label: metric.id,
      value: Math.round(
        metric.name === 'CLS' ? metric.value * 1000 : metric.value
      ),
      non_interaction: true,
    });
  }

  // Also log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`${metric.name}: ${metric.value}`, metric);
  }
}

export default function WebVitals() {
  useEffect(() => {
    // Track Core Web Vitals (FID is deprecated, replaced by INP)
    onCLS(sendToAnalytics);
    onFCP(sendToAnalytics);
    onLCP(sendToAnalytics);
    onTTFB(sendToAnalytics);
  }, []);

  return null; // This component doesn't render anything
}

// Performance monitoring utility functions
export function reportWebVitals(metric: Metric) {
  sendToAnalytics(metric);
}

// Preload critical resources
export function preloadCriticalResources() {
  if (typeof window !== 'undefined') {
    // Preload hero image
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/section images/hero_image.png';
    document.head.appendChild(link);

    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.as = 'font';
    fontLink.type = 'font/woff2';
    fontLink.crossOrigin = 'anonymous';
    fontLink.href = '/fonts/geist-sans.woff2'; // Adjust path as needed
    document.head.appendChild(fontLink);
  }
}

// Image optimization helper
export function getOptimizedImageUrl(
  src: string,
  width: number,
  quality: number = 75
): string {
  // For local images, return as-is (Next.js Image component will optimize)
  if (src.startsWith('/')) {
    return src;
  }

  // For external images, add optimization parameters
  const url = new URL(src);
  url.searchParams.set('w', width.toString());
  url.searchParams.set('q', quality.toString());
  return url.toString();
}
