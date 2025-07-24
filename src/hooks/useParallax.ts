'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface ParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  parallaxElements?: string[];
  stagger?: number;
}

export const useParallax = (options: ParallaxOptions = {}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    speed = 0.5,
    direction = 'up',
    trigger,
    start = 'top bottom',
    end = 'bottom top',
    scrub = true,
    parallaxElements = [],
    stagger = 0.1,
  } = options;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const triggerElement = trigger
      ? document.querySelector(trigger)
      : container;

    if (!triggerElement) return;

    // Register ScrollTrigger plugin
    if (typeof window !== 'undefined') {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        // Main parallax animation
        const parallaxAnimation = gsap.fromTo(
          container,
          {
            y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
            x: direction === 'left' ? 50 : direction === 'right' ? -50 : 0,
            opacity: 0,
            scale: 0.95,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: triggerElement,
              start,
              end,
              scrub: false,
              once: false,
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Additional parallax elements
        if (parallaxElements.length > 0) {
          parallaxElements.forEach((selector, index) => {
            const elements = container.querySelectorAll(selector);
            if (elements.length > 0) {
              gsap.fromTo(
                elements,
                {
                  y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
                  x:
                    direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
                  opacity: 0,
                  scale: 0.9,
                },
                {
                  y: 0,
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.8,
                  ease: 'power2.out',
                  stagger: stagger,
                  delay: 0.2 + index * 0.1,
                  scrollTrigger: {
                    trigger: triggerElement,
                    start,
                    end,
                    scrub: false,
                    once: false,
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            }
          });
        }

        // Background parallax effect
        const backgroundElements =
          container.querySelectorAll('[data-parallax-bg]');
        backgroundElements.forEach(element => {
          const speed = parseFloat(
            (element as HTMLElement).dataset.parallaxSpeed || '0.3'
          );
          gsap.to(element, {
            y: `${-100 * speed}%`,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });

        // Floating elements animation
        const floatingElements = container.querySelectorAll('[data-floating]');
        floatingElements.forEach((element, index) => {
          gsap.to(element, {
            y: '20px',
            rotation: index % 2 === 0 ? 5 : -5,
            duration: 3 + index * 0.5,
            ease: 'power2.inOut',
            yoyo: true,
            repeat: -1,
            delay: index * 0.3,
          });
        });

        return () => {
          parallaxAnimation.kill();
          ScrollTrigger.getAll().forEach(st => st.kill());
        };
      });
    }
  }, [speed, direction, trigger, start, end, scrub, parallaxElements, stagger]);

  return containerRef;
};

// Enhanced parallax hook for section-specific animations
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

    const container = containerRef.current;

    if (typeof window !== 'undefined') {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);

        // Section-specific animations
        const animations: Record<string, () => void> = {
          hero: () => {
            // Hero section with dramatic entrance
            gsap.fromTo(
              container.querySelector('.hero-content'),
              { y: 100, opacity: 0, scale: 0.9 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 80%',
                  once: true,
                },
              }
            );

            // Logo carousel parallax
            gsap.to(container.querySelector('.logo-carousel'), {
              x: '-10%',
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            });
          },

          services: () => {
            // Services cards staggered animation
            const cards = container.querySelectorAll('.service-card');
            gsap.fromTo(
              cards,
              { y: 60, opacity: 0, rotationY: 15 },
              {
                y: 0,
                opacity: 1,
                rotationY: 0,
                duration: 0.8,
                ease: 'back.out(1.7)',
                stagger: 0.15,
                scrollTrigger: {
                  trigger: container,
                  start: 'top 70%',
                  once: true,
                },
              }
            );
          },

          process: () => {
            // Process comparison slider animation
            gsap.fromTo(
              container.querySelector('.comparison-slider'),
              { scale: 0.8, opacity: 0, rotationX: 20 },
              {
                scale: 1,
                opacity: 1,
                rotationX: 0,
                duration: 1.2,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 60%',
                  once: true,
                },
              }
            );
          },

          testimonials: () => {
            // Testimonials with company logos
            const logos = container.querySelectorAll('.company-logo');
            gsap.fromTo(
              logos,
              { scale: 0, rotation: 180, opacity: 0 },
              {
                scale: 1,
                rotation: 0,
                opacity: 1,
                duration: 0.6,
                ease: 'back.out(2)',
                stagger: 0.1,
                scrollTrigger: {
                  trigger: container,
                  start: 'top 75%',
                  once: true,
                },
              }
            );
          },

          blog: () => {
            // Blog cards cascade effect
            const blogCards = container.querySelectorAll('.blog-card');
            gsap.fromTo(
              blogCards,
              { y: 80, opacity: 0, scale: 0.9 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.9,
                ease: 'power2.out',
                stagger: 0.2,
                scrollTrigger: {
                  trigger: container,
                  start: 'top 65%',
                  once: true,
                },
              }
            );
          },

          faq: () => {
            // FAQ items slide in from alternating sides
            const faqItems = container.querySelectorAll('.faq-item');
            faqItems.forEach((item, index) => {
              gsap.fromTo(
                item,
                { x: index % 2 === 0 ? -60 : 60, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.8,
                  ease: 'power2.out',
                  delay: index * 0.1,
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 70%',
                    once: true,
                  },
                }
              );
            });
          },

          started: () => {
            // How to get started steps
            const steps = container.querySelectorAll('.step-item');
            gsap.fromTo(
              steps,
              { y: 50, opacity: 0, scale: 0.9 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.7,
                ease: 'power2.out',
                stagger: 0.2,
                scrollTrigger: {
                  trigger: container,
                  start: 'top 60%',
                  once: true,
                },
              }
            );
          },

          footer: () => {
            // Footer slide up animation
            gsap.fromTo(
              container,
              { y: 80, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 80%',
                  once: true,
                },
              }
            );
          },
        };

        // Execute section-specific animation
        if (animations[sectionType]) {
          animations[sectionType]();
        }

        // Common background elements parallax for all sections
        const backgroundElements =
          container.querySelectorAll('[data-parallax-bg]');
        backgroundElements.forEach(element => {
          const speed = parseFloat(
            (element as HTMLElement).dataset.parallaxSpeed || '0.2'
          );
          gsap.to(element, {
            y: `${-50 * speed}%`,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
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
