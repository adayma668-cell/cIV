'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

/**
 * LinkedIn Event Popup Modal Component
 *
 * Displays the LinkedIn event announcement modal.
 * Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Responsive design with animated decorative elements
 * - Hover effects and smooth animations
 */
interface PopupModalProps {
  /** Controlled state for opening/closing the modal */
  isOpen?: boolean;
  /** Callback function when modal is closed */
  onClose?: () => void;
  /** Whether to automatically show the popup after delay */
  autoShow?: boolean;
  /** Delay in milliseconds before auto-showing (default: 2000ms) */
  delay?: number;
}

export function PopupModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  autoShow = true,
  delay = 2000,
}: PopupModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [hasBeenShown, setHasBeenShown] = useState(false);

  // Use controlled state if provided, otherwise use internal state
  const isOpen =
    controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const onClose = controlledOnClose || (() => setInternalIsOpen(false));

  useEffect(() => {
    // SSR safety check
    if (typeof window === 'undefined') return;

    // Check if popup has been shown before (sessionStorage for once per visit)
    const popupShown = sessionStorage.getItem('linkedin-event-popup-shown');

    if (
      !popupShown &&
      autoShow &&
      !hasBeenShown &&
      controlledIsOpen === undefined
    ) {
      const timer = setTimeout(() => {
        setInternalIsOpen(true);
        setHasBeenShown(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [autoShow, delay, hasBeenShown, controlledIsOpen]);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    // Mark popup as shown in sessionStorage (once per visit)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('linkedin-event-popup-shown', 'true');
    }
    onClose();
  };

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Custom Styles for animations */}
          <style jsx global>{`
            @keyframes linkedin-event-grid-move {
              0% {
                background-position:
                  0 0,
                  0 0;
              }
              100% {
                background-position:
                  60px 60px,
                  60px 60px;
              }
            }

            @keyframes linkedin-event-float {
              0%,
              100% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-20px);
              }
            }

            @keyframes linkedin-event-pulse {
              0%,
              100% {
                opacity: 0.5;
                transform: scale(1);
              }
              50% {
                opacity: 1;
                transform: scale(1.15);
              }
            }

            @keyframes linkedin-event-rotate {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }

            @keyframes linkedin-event-morph {
              0%,
              100% {
                border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
                transform: rotate(0deg) scale(1);
              }
              25% {
                border-radius: 40% 60% 70% 30% / 50% 60% 30% 60%;
              }
              50% {
                border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
                transform: rotate(45deg) scale(1.05);
              }
              75% {
                border-radius: 50% 40% 50% 60% / 35% 50% 70% 50%;
              }
            }

            @keyframes linkedin-event-spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }

            @keyframes linkedin-event-spin-translate {
              0% {
                transform: translateY(-50%) rotate(0deg);
              }
              100% {
                transform: translateY(-50%) rotate(360deg);
              }
            }

            .linkedin-event-overlay {
              animation: linkedin-event-grid-move 15s linear infinite;
            }

            .linkedin-event-float {
              animation: linkedin-event-float 6s ease-in-out infinite;
            }

            .linkedin-event-float-reverse {
              animation: linkedin-event-float 5s ease-in-out infinite reverse;
            }

            .linkedin-event-float-slow {
              animation: linkedin-event-float 7s ease-in-out infinite;
            }

            .linkedin-event-pulse {
              animation: linkedin-event-pulse 4s ease-in-out infinite;
            }

            .linkedin-event-pulse-reverse {
              animation: linkedin-event-pulse 5s ease-in-out infinite reverse;
            }

            .linkedin-event-rotate-1 {
              animation: linkedin-event-rotate 8s linear infinite;
            }

            .linkedin-event-rotate-2 {
              animation: linkedin-event-rotate 10s linear infinite reverse;
            }

            .linkedin-event-rotate-3 {
              animation: linkedin-event-rotate 12s linear infinite;
            }

            .linkedin-event-rotate-4 {
              animation: linkedin-event-rotate 9s linear infinite reverse;
            }

            .linkedin-event-morph-1 {
              animation: linkedin-event-morph 8s ease-in-out infinite;
            }

            .linkedin-event-morph-2 {
              animation: linkedin-event-morph 10s ease-in-out infinite reverse;
            }

            .linkedin-event-morph-3 {
              animation: linkedin-event-morph 9s ease-in-out infinite;
            }

            .linkedin-event-spin-1 {
              animation: linkedin-event-spin-translate 20s linear infinite;
            }

            .linkedin-event-spin-2 {
              animation: linkedin-event-spin 25s linear infinite reverse;
            }
          `}</style>

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="linkedin-event-modal-title"
          >
            {/* Modal Container */}
            <div
              className="min-h-full flex items-center justify-center p-2 sm:p-4 md:p-6"
              onClick={handleBackdropClick}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{
                  duration: 0.4,
                  ease: [0.25, 0.8, 0.25, 1],
                }}
                className="relative w-full max-w-[900px] max-h-[95vh] min-h-[500px] rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)]"
                style={{
                  background:
                    'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 30%, #ddd6fe 60%, #e9d5ff 100%)',
                }}
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/10 hover:bg-black/20 text-gray-700 transition-all duration-200 backdrop-blur-sm"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Animated Grid Overlay */}
                <div
                  className="absolute inset-0 z-0 pointer-events-none linkedin-event-overlay"
                  style={{
                    background: `
                      repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255, 255, 255, 0.04) 60px, rgba(255, 255, 255, 0.04) 61px),
                      repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255, 255, 255, 0.04) 60px, rgba(255, 255, 255, 0.04) 61px)
                    `,
                  }}
                />

                {/* Decorative Circle 1 */}
                <div className="absolute w-[60px] h-[60px] sm:w-[100px] sm:h-[100px] md:w-[150px] md:h-[150px] border-2 sm:border-4 border-indigo-500/25 rounded-full top-[5%] left-[3%] linkedin-event-float z-[1]" />

                {/* Decorative Circle 2 */}
                <div className="absolute w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] md:w-[100px] md:h-[100px] bg-violet-500/[0.12] rounded-full bottom-[8%] left-[25%] linkedin-event-float-reverse z-[1] hidden sm:block" />

                {/* Decorative Circle 3 */}
                <div className="absolute w-[50px] h-[50px] sm:w-[80px] sm:h-[80px] md:w-[120px] md:h-[120px] border-2 sm:border-[3px] border-violet-400/20 rounded-full top-[10%] right-[8%] linkedin-event-float-slow z-[1]" />

                {/* Blob 1 */}
                <div
                  className="absolute w-[80px] h-[80px] sm:w-[130px] sm:h-[130px] md:w-[200px] md:h-[200px] bg-indigo-500/[0.08] -top-[5%] right-[20%] linkedin-event-morph-1 z-[1]"
                  style={{
                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                  }}
                />

                {/* Blob 2 */}
                <div
                  className="absolute w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] md:w-[180px] md:h-[180px] bg-violet-500/10 -bottom-[8%] right-[5%] linkedin-event-morph-2 z-[1] hidden sm:block"
                  style={{
                    borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
                  }}
                />

                {/* Blob 3 */}
                <div
                  className="absolute w-[60px] h-[60px] sm:w-[100px] sm:h-[100px] md:w-[160px] md:h-[160px] bg-violet-400/[0.08] bottom-[20%] -left-[3%] linkedin-event-morph-3 z-[1] hidden sm:block"
                  style={{
                    borderRadius: '50% 60% 40% 70% / 50% 40% 70% 60%',
                  }}
                />

                {/* Ring 1 */}
                <div className="absolute w-[100px] h-[100px] sm:w-[170px] sm:h-[170px] md:w-[250px] md:h-[250px] border border-indigo-500/10 sm:border-2 rounded-full top-1/2 -left-[8%] linkedin-event-spin-1 z-[1] hidden sm:block" />

                {/* Ring 2 */}
                <div className="absolute w-[120px] h-[120px] sm:w-[200px] sm:h-[200px] md:w-[300px] md:h-[300px] border border-dashed sm:border-2 border-violet-500/[0.08] rounded-full -bottom-[15%] -right-[10%] linkedin-event-spin-2 z-[1] hidden sm:block" />

                {/* Dots Pattern 1 */}
                <div
                  className="absolute w-[40px] h-[40px] sm:w-[60px] sm:h-[60px] md:w-[80px] md:h-[80px] bottom-[12%] right-[12%] linkedin-event-pulse z-[1] hidden sm:block"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(99, 102, 241, 0.1) 3px, transparent 3px)',
                    backgroundSize: '12px 12px',
                  }}
                />

                {/* Dots Pattern 2 */}
                <div
                  className="absolute w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[60px] md:h-[60px] top-[8%] left-[38%] linkedin-event-pulse-reverse z-[1]"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(139, 92, 246, 0.35) 3px, transparent 3px)',
                    backgroundSize: '10px 10px',
                  }}
                />

                {/* Plus Signs */}
                <span className="absolute top-[5%] left-[22%] text-xl sm:text-3xl text-indigo-500/20 font-light select-none linkedin-event-rotate-1 z-[1]">
                  +
                </span>
                <span className="absolute bottom-[10%] right-[30%] text-lg sm:text-2xl text-violet-500/20 font-light select-none linkedin-event-rotate-2 z-[1] hidden sm:block">
                  +
                </span>
                <span className="absolute top-[45%] left-[1%] text-xl text-violet-400/25 font-light select-none linkedin-event-rotate-3 z-[1] hidden md:block">
                  +
                </span>
                <span className="absolute bottom-[30%] right-[3%] text-xl text-indigo-500/[0.18] font-light select-none linkedin-event-rotate-4 z-[1] hidden md:block">
                  +
                </span>

                {/* Left Section - Speaker Image */}
                <div className="w-full md:w-[40%] min-h-[180px] h-[30vh] md:h-auto md:min-h-full relative md:translate-y-[25px] overflow-hidden z-[2] rounded-t-3xl md:rounded-none flex-shrink-0">
                  <div className="absolute inset-0">
                    <Image
                      src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/696e1ebfd57a23d3459169d8_speaker.png"
                      alt="Event Speaker"
                      fill
                      className="object-contain md:object-cover object-center"
                      priority
                    />
                  </div>
                </div>

                {/* Right Section - Content */}
                <div className="flex-1 px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-6 lg:px-12 flex flex-col justify-center items-center md:items-start text-center md:text-left relative z-[2] overflow-y-auto">
                  {/* Tag */}
                  <div className="inline-flex px-3 py-1.5 sm:px-3.5 sm:py-2 bg-[#06c286] rounded-full mb-2 sm:mb-4">
                    <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] text-white uppercase">
                      Live Event • GxP & AI Insights
                    </span>
                  </div>

                  {/* Title */}
                  <h1
                    id="linkedin-event-modal-title"
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight mb-2 sm:mb-4 text-gray-900"
                  >
                    GxP in the Age of AI:{' '}
                    <span className="text-[#06c286]">
                      Real-World Perspectives
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="max-w-[500px] text-xs sm:text-sm md:text-base leading-relaxed text-gray-500 mb-2 sm:mb-3">
                    Join industry leaders to explore how AI is transforming GxP
                    environments with{' '}
                    <strong className="text-gray-700">Bob Buhlmann</strong>{' '}
                    (AstraZeneca) and{' '}
                    <strong className="text-gray-700">Nagesh Nama</strong>{' '}
                    (xLM-Continuous Intelligence).
                  </p>

                  {/* Event Details */}
                  <div className="flex items-start justify-center md:justify-start gap-3 sm:gap-4 md:gap-6 py-2 sm:py-3 border-t border-b border-gray-300 mb-3 sm:mb-6 w-full max-w-[400px]">
                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.1em]">
                        Date
                      </span>
                      <span className="text-[11px] sm:text-xs md:text-sm font-semibold text-gray-800">
                        JAN 29, 2026
                      </span>
                    </div>

                    <div className="w-px h-6 sm:h-8 bg-gray-200" />

                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.1em]">
                        Time
                      </span>
                      <span className="text-[11px] sm:text-xs md:text-sm font-semibold text-gray-800">
                        12 PM EST
                      </span>
                    </div>

                    <div className="w-px h-6 sm:h-8 bg-gray-200" />

                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.1em]">
                        Location
                      </span>
                      <span className="text-[11px] sm:text-xs md:text-sm font-semibold text-gray-800">
                        VIRTUAL
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <a
                    href="https://www.linkedin.com/events/gxpintheageofai-real-worldpersp7417942548612194304/theater/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 sm:h-12 min-w-[160px] sm:min-w-[200px] px-5 sm:px-8 rounded-full text-sm sm:text-base font-bold text-white bg-[#06c286] shadow-[0_12px_24px_-8px_rgba(99,102,241,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(139,92,246,0.6)] inline-flex items-center justify-center w-full md:w-auto max-w-[280px]"
                  >
                    Secure Your Spot Now!
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Hook for manual popup control
export function useLinkedInEventPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return {
    isOpen,
    openPopup,
    closePopup,
  };
}

// Alias for backwards compatibility
export const useCigaPopupModal = useLinkedInEventPopup;
