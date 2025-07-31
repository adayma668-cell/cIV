'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export interface ParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  parallaxElements?: string[];
  stagger?: number;
  ease?: string;
  duration?: number;
}

export const useParallax = (options: ParallaxOptions = {}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    speed = 0.2,
    direction = 'up',
    trigger,
    start = 'top 85%',
    end = 'bottom 15%',
    scrub = 0.8,
    parallaxElements = [],
    stagger = 0.06,
    ease = 'power1.out',
    duration = 0.8,
  } = options;

  useEffect(() => {
    if (!containerRef.current) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const triggerElement = trigger
      ? document.querySelector(trigger)
      : container;

    if (!triggerElement) return;

    // Register ScrollTrigger plugin
    if (typeof window !== 'undefined') {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        // Subtle movement values for professional look
        const translateValue = 20;
        const scaleValue = 0.99;

        // Main container entrance animation with optimized settings
        const containerAnimation = gsap.fromTo(
          container,
          {
            y:
              direction === 'up'
                ? translateValue
                : direction === 'down'
                  ? -translateValue
                  : 0,
            x:
              direction === 'left'
                ? translateValue
                : direction === 'right'
                  ? -translateValue
                  : 0,
            opacity: 0,
            scale: scaleValue,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration,
            ease,
            scrollTrigger: {
              trigger: triggerElement,
              start,
              end,
              scrub: false,
              once: true, // Only play once for better performance
              invalidateOnRefresh: true,
              toggleActions: 'play none none none',
              fastScrollEnd: true, // Optimizes for fast scrolling
            },
          }
        );

        // Additional parallax elements with refined settings
        if (parallaxElements.length > 0) {
          parallaxElements.forEach((selector, index) => {
            const elements = container.querySelectorAll(selector);
            if (elements.length > 0) {
              gsap.fromTo(
                elements,
                {
                  y: direction === 'up' ? 15 : direction === 'down' ? -15 : 0,
                  x:
                    direction === 'left' ? 15 : direction === 'right' ? -15 : 0,
                  opacity: 0,
                  scale: 0.98,
                },
                {
                  y: 0,
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: duration * 0.9,
                  ease,
                  stagger,
                  delay: 0.08 + index * 0.04,
                  scrollTrigger: {
                    trigger: triggerElement,
                    start,
                    end,
                    scrub: false,
                    once: true,
                    invalidateOnRefresh: true,
                    toggleActions: 'play none none none',
                    fastScrollEnd: true,
                  },
                }
              );
            }
          });
        }

        // Subtle background parallax with reduced intensity
        const backgroundElements =
          container.querySelectorAll('[data-parallax-bg]');
        backgroundElements.forEach(element => {
          const bgSpeed = parseFloat(
            (element as HTMLElement).dataset.parallaxSpeed || '0.1'
          );
          gsap.to(element, {
            y: `${-30 * bgSpeed}%`, // Reduced intensity for smoothness
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2, // Smoother scrubbing
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          });
        });

        // Gentle floating elements with minimal movement
        const floatingElements = container.querySelectorAll('[data-floating]');
        floatingElements.forEach((element, index) => {
          gsap.to(element, {
            y: '6px', // Reduced movement
            rotation: index % 2 === 0 ? 1 : -1, // Minimal rotation
            duration: 5 + index * 0.4, // Slower, more elegant
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: index * 0.15,
          });
        });

        return () => {
          containerAnimation.kill();
          ScrollTrigger.getAll().forEach(st => st.kill());
        };
      });
    }
  }, [
    speed,
    direction,
    trigger,
    start,
    end,
    scrub,
    parallaxElements,
    stagger,
    ease,
    duration,
  ]);

  return containerRef;
};

// Enhanced parallax hook for section-specific animations with optimized settings
export const useSectionParallax = (
  sectionType:
    | 'hero'
    | 'services'
    | 'testimonials'
    | 'process'
    | 'blog'
    | 'faq'
    | 'footer'
    | 'started'
) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;

    if (typeof window !== 'undefined') {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        // Section-specific animations with optimized, professional settings
        const animations: Record<string, () => void> = {
          hero: () => {
            // Hero section with refined entrance
            const heroContent = container.querySelector('.hero-content');
            if (heroContent) {
              gsap.fromTo(
                heroContent,
                { y: 40, opacity: 0, scale: 0.98 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 1.2,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 85%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }

            // Subtle logo carousel parallax
            const logoCarousel = container.querySelector('.logo-carousel');
            if (logoCarousel) {
              gsap.to(logoCarousel, {
                x: '-5%', // Reduced movement
                ease: 'none',
                scrollTrigger: {
                  trigger: container,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1,
                  invalidateOnRefresh: true,
                  fastScrollEnd: true,
                },
              });
            }
          },

          services: () => {
            // Services cards with smooth staggered animation
            const cards = container.querySelectorAll('.service-card');
            if (cards.length > 0) {
              gsap.fromTo(
                cards,
                { y: 30, opacity: 0, scale: 0.98 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.8,
                  ease: 'power1.out',
                  stagger: 0.1,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 75%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }
          },

          process: () => {
            // Process comparison slider with smooth animation
            const slider = container.querySelector('.comparison-slider');
            if (slider) {
              gsap.fromTo(
                slider,
                { scale: 0.95, opacity: 0, y: 20 },
                {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  duration: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 70%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }
          },

          testimonials: () => {
            // Testimonials with smooth logo animation
            const logos = container.querySelectorAll('.company-logo');
            if (logos.length > 0) {
              gsap.fromTo(
                logos,
                { scale: 0.9, opacity: 0, y: 15 },
                {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  ease: 'back.out(1.2)', // Less aggressive back ease
                  stagger: 0.08,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 75%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }
          },

          blog: () => {
            // Blog cards with elegant cascade effect
            const blogCards = container.querySelectorAll('.blog-card');
            if (blogCards.length > 0) {
              gsap.fromTo(
                blogCards,
                { y: 35, opacity: 0, scale: 0.98 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.8,
                  ease: 'power1.out',
                  stagger: 0.12,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 70%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }
          },

          faq: () => {
            // FAQ items with subtle alternating animation
            const faqItems = container.querySelectorAll('.faq-item');
            faqItems.forEach((item, index) => {
              gsap.fromTo(
                item,
                { x: index % 2 === 0 ? -20 : 20, opacity: 0, y: 10 },
                {
                  x: 0,
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: 'power1.out',
                  delay: index * 0.08,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 75%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            });
          },

          started: () => {
            // How to get started steps with smooth reveals
            const steps = container.querySelectorAll('.step-item');
            if (steps.length > 0) {
              gsap.fromTo(
                steps,
                { y: 25, opacity: 0, scale: 0.98 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.7,
                  ease: 'power1.out',
                  stagger: 0.1,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 70%',
                    once: true,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,
                  },
                }
              );
            }
          },

          footer: () => {
            // Footer with gentle slide up animation
            gsap.fromTo(
              container,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: 'power1.out',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 85%',
                  once: true,
                  invalidateOnRefresh: true,
                  fastScrollEnd: true,
                },
              }
            );
          },
        };

        // Execute section-specific animation
        if (animations[sectionType]) {
          animations[sectionType]();
        }

        // Refined background elements parallax for all sections
        const backgroundElements =
          container.querySelectorAll('[data-parallax-bg]');
        backgroundElements.forEach(element => {
          const speed = parseFloat(
            (element as HTMLElement).dataset.parallaxSpeed || '0.08'
          );
          gsap.to(element, {
            y: `${-25 * speed}%`, // Reduced for subtle effect
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5, // Smoother scrubbing
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          });
        });

        return () => {
          ScrollTrigger.getAll().forEach(st => st.kill());
        };
      });
    }
  }, [sectionType]);

  return containerRef;
};
