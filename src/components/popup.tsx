'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';

/**
 * Fast Company Feature Popup Modal Component
 *
 * Displays the Fast Company article announcement modal.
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
    const popupShown = sessionStorage.getItem('fastcompany-popup-shown');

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
      sessionStorage.setItem('fastcompany-popup-shown', 'true');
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
            @keyframes fc-gradient-shift {
              0% {
                background-position: 0% 50%;
              }
              50% {
                background-position: 100% 50%;
              }
              100% {
                background-position: 0% 50%;
              }
            }

            @keyframes fc-trace-anim {
              0% {
                stroke-dashoffset: 1200;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }

            @keyframes fc-float {
              0%,
              100% {
                transform: translateY(0);
              }
              50% {
                transform: translateY(-10px);
              }
            }

            .fc-gradient-bg {
              background: linear-gradient(
                -45deg,
                #f3e8ff,
                #e0e7ff,
                #ffffff,
                #ede9fe
              );
              background-size: 400% 400%;
              animation: fc-gradient-shift 15s ease infinite;
            }

            .fc-trace {
              fill: none;
              stroke: #8b5cf6;
              stroke-width: 1;
              stroke-dasharray: 600;
              stroke-dashoffset: 600;
              animation: fc-trace-anim 10s linear infinite;
            }

            .fc-float {
              animation: fc-float 6s infinite ease-in-out;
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
            aria-labelledby="fc-popup-modal-title"
          >
            {/* Modal Container */}
            <div
              className="min-h-full flex items-center justify-center p-4 sm:p-6"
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
                className="fc-gradient-bg relative w-full max-w-[900px] rounded-[40px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(139,92,246,0.15)] border border-white/80"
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

                {/* Border Tracing Pills - Background Canvas */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Pill 1 */}
                  <svg
                    className="absolute w-[400px] -top-[50px] -left-[100px] rotate-[-35deg] opacity-50"
                    viewBox="0 0 400 60"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="398"
                      height="58"
                      rx="29"
                      className="fc-trace"
                    />
                  </svg>

                  {/* Pill 2 */}
                  <svg
                    className="absolute w-[300px] -bottom-[20px] left-[10%] rotate-[-35deg] opacity-50"
                    viewBox="0 0 300 80"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="298"
                      height="78"
                      rx="39"
                      className="fc-trace"
                    />
                  </svg>

                  {/* Pill 3 */}
                  <svg
                    className="absolute w-[200px] top-[15%] right-[10%] rotate-[-35deg] opacity-50"
                    viewBox="0 0 200 40"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="198"
                      height="38"
                      rx="19"
                      className="fc-trace"
                    />
                  </svg>

                  {/* Pill 4 */}
                  <svg
                    className="absolute w-[450px] bottom-[20%] -right-[150px] rotate-[-35deg] opacity-50"
                    viewBox="0 0 450 100"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="448"
                      height="98"
                      rx="49"
                      className="fc-trace"
                    />
                  </svg>

                  {/* Pill 5 */}
                  <svg
                    className="absolute w-[250px] top-[45%] -left-[60px] rotate-[-35deg] opacity-50"
                    viewBox="0 0 250 50"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="248"
                      height="48"
                      rx="24"
                      className="fc-trace"
                    />
                  </svg>

                  {/* Pill 6 */}
                  <svg
                    className="absolute w-[350px] -top-[20px] right-[20%] rotate-[-35deg] opacity-30"
                    viewBox="0 0 350 70"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="348"
                      height="68"
                      rx="34"
                      className="fc-trace"
                    />
                  </svg>
                </div>

                {/* Content Layout */}
                <div className="relative z-10 flex flex-col md:flex-row items-center p-6 sm:p-8 md:p-10 gap-6 md:gap-8">
                  {/* Left Section - Content */}
                  <div className="flex-[1.3] text-center md:text-left order-2 md:order-1">
                    {/* Chip/Tag */}
                    <div className="inline-block px-4 py-2 bg-violet-500/[0.08] text-violet-600 rounded-full text-[11px] font-extrabold tracking-[0.08em] uppercase mb-5">
                      Featured in Fast Company
                    </div>

                    {/* Title */}
                    <h2
                      id="fc-popup-modal-title"
                      className="text-gray-900 text-2xl sm:text-3xl md:text-4xl font-extrabold leading-[1.1] mb-4 tracking-[-0.02em]"
                    >
                      🎉 Our CEO Featured in Fast Company
                    </h2>

                    {/* Description */}
                    <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed mb-6">
                      Nagesh Nama shares how AI agents are transforming
                      pharmaceutical compliance—cutting validation timelines
                      from weeks to hours while reducing costs by 90%.
                    </p>

                    {/* CTA Button */}
                    <a
                      href="https://www.fastcompany.com/91475687/how-pharma-can-transform-compliance"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-violet-600 text-white px-7 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(124,58,237,0.25)] hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-[0_15px_35px_rgba(124,58,237,0.4)] group"
                    >
                      <span>Read the Article</span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </a>
                  </div>

                  {/* Right Section - Visual */}
                  <div className="flex-[0.7] flex justify-center order-1 md:order-2">
                    <div className="fc-float w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-gray-200 flex-shrink-0">
                      <Image
                        src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/697c48c36e5fe570c52768a4_popimg.png"
                        alt="AI Validation"
                        width={200}
                        height={200}
                        className="w-full h-full object-cover"
                        priority
                      />
                    </div>
                  </div>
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
export function useFastCompanyPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return {
    isOpen,
    openPopup,
    closePopup,
  };
}

// Aliases for backwards compatibility
export const useLinkedInEventPopup = useFastCompanyPopup;
export const useCigaPopupModal = useFastCompanyPopup;