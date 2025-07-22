import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeaderState {
  isFloating: boolean;
  isTransitioning: boolean;
  isSticky: boolean;
  progress: number;
}

export function useGSAPHeader(announcementBarHeight: number) {
  const [headerState, setHeaderState] = useState<HeaderState>({
    isFloating: true,
    isTransitioning: false,
    isSticky: false,
    progress: 0
  });
  
  const headerRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!headerRef.current || typeof window === 'undefined') return;

    const header = headerRef.current;
    const announcementBar = document.querySelector('[data-announcement-bar]') as HTMLElement;

    // Get responsive margins based on screen size
    const getResponsiveMargins = () => {
      const isMobile = window.innerWidth <= 768;
      return isMobile ? '1rem' : '2rem';
    };

    // Calculate total floating offset (announcement bar top spacing + announcement bar height)
    const getFloatingOffset = () => {
      const margins = getResponsiveMargins();
      const marginValue = parseFloat(margins);
      // Position header to overlap slightly with announcement bar bottom for seamless connection
      return marginValue + (announcementBarHeight / 20); // Subtract 2px (0.125rem) for overlap
    };

    // Set initial positions immediately
    const margins = getResponsiveMargins();
    const floatingOffset = getFloatingOffset();
    
    // Initial positioning for announcement bar
    if (announcementBar) {
      gsap.set(announcementBar, {
        top: margins,
        left: margins,
        right: margins,
        borderRadius: '1.25rem 1.25rem 0 0'
      });
    }
    
    // Initial positioning for header - position directly below announcement bar
    gsap.set(header, {
      top: `${floatingOffset}rem`, // This should be: margins + (announcementBarHeight/16)
      left: margins,
      right: margins,
      borderRadius: '0 0 1.25rem 1.25rem'
    });

    // Create ScrollTrigger for smooth header transitions
    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: '300px top', // Increased for smoother transition
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Define transition phases - more gradual like reference
        const transitionStart = 0.05;
        const transitionEnd = 0.85;
        
        if (progress < transitionStart) {
          // Fully floating
          setHeaderState({
            isFloating: true,
            isTransitioning: false,
            isSticky: false,
            progress
          });
          
          const margins = getResponsiveMargins();
          const floatingOffset = getFloatingOffset();
          
          // Position announcement bar with top spacing for floating effect
          if (announcementBar) {
            gsap.set(announcementBar, {
              top: margins, // Top spacing for floating
              left: margins,
              right: margins,
              borderRadius: '1.25rem 1.25rem 0 0' // Rounded top, flat bottom
            });
          }
          
          // Position header below announcement bar
          gsap.set(header, {
            top: `${floatingOffset}rem`,
            left: margins,
            right: margins,
            borderRadius: '0 0 1.25rem 1.25rem' // Flat top to merge with announcement bar
          });
          
        } else if (progress >= transitionStart && progress <= transitionEnd) {
          // Transitioning - this is the key smooth interpolation phase
          setHeaderState({
            isFloating: false,
            isTransitioning: true,
            isSticky: false,
            progress
          });
          
          // Smooth interpolation during transition
          const transitionProgress = (progress - transitionStart) / (transitionEnd - transitionStart);
          const clampedProgress = Math.min(Math.max(transitionProgress, 0), 1);
          
          // Get current responsive margin value
          const margins = getResponsiveMargins();
          const marginValue = parseFloat(margins);
          const floatingOffset = getFloatingOffset();
          
          // Interpolate position values smoothly
          const announcementTopValue = marginValue * (1 - clampedProgress);
          const headerTopValue = floatingOffset * (1 - clampedProgress);
          const sideMarginValue = marginValue * (1 - clampedProgress);
          const borderRadius = 20 * (1 - clampedProgress); // 20px to 0px
          
          // Announcement bar transitions to top
          if (announcementBar) {
            gsap.set(announcementBar, {
              top: `${announcementTopValue}rem`,
              left: `${sideMarginValue}rem`,
              right: `${sideMarginValue}rem`,
              borderRadius: `${borderRadius}px ${borderRadius}px 0 0`
            });
          }
          
          // Header follows announcement bar
          gsap.set(header, {
            top: `${headerTopValue}rem`,
            left: `${sideMarginValue}rem`,
            right: `${sideMarginValue}rem`,
            borderRadius: `0 0 ${borderRadius}px ${borderRadius}px`
          });
          
        } else {
          // Fully sticky
          setHeaderState({
            isFloating: false,
            isTransitioning: false,
            isSticky: true,
            progress
          });
          
          // Announcement bar sticks to top
          if (announcementBar) {
            gsap.set(announcementBar, {
              top: '0px',
              left: '0px',
              right: '0px',
              borderRadius: '0px'
            });
          }
          
          // Header sticks below announcement bar
          gsap.set(header, {
            top: `${announcementBarHeight}px`,
            left: '0px',
            right: '0px',
            borderRadius: '0px'
          });
        }
      },
      onRefresh: () => {
        // Handle window resize - recalculate margins
        if (headerState.isFloating) {
          const margins = getResponsiveMargins();
          const floatingOffset = getFloatingOffset();
          
          if (announcementBar) {
            gsap.set(announcementBar, {
              top: margins,
              left: margins,
              right: margins,
            });
          }
          
          gsap.set(header, {
            top: `${floatingOffset}rem`,
            left: margins,
            right: margins,
          });
        }
      }
    });

    // Handle window resize for responsive behavior
    const handleResize = () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.refresh();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [announcementBarHeight, headerState.isFloating]);

  return { headerState, headerRef };
} 