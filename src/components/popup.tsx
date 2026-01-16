'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

/**
 * cIGA Popup Modal Component
 *
 * Displays the cIGA product announcement modal.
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
    const popupShown = sessionStorage.getItem('ciga-popup-shown');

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
      sessionStorage.setItem('ciga-popup-shown', 'true');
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
            @keyframes ciga-gradientMove {
              0% {
                background-position: 0% 0%;
              }
              50% {
                background-position: 100% 100%;
              }
              100% {
                background-position: 0% 0%;
              }
            }

            @keyframes ciga-shimmer {
              0% {
                left: -100%;
              }
              50% {
                left: 100%;
              }
              100% {
                left: 100%;
              }
            }

            @keyframes ciga-pulseShape {
              0%,
              100% {
                opacity: 0.9;
                transform: rotate(-12deg) scale(1);
              }
              50% {
                opacity: 0.85;
                transform: rotate(-12deg) scale(1.02);
              }
            }

            @keyframes ciga-bounceCircle {
              0%,
              100% {
                transform: scale(1);
              }
              25% {
                transform: scale(1.03);
              }
              50% {
                transform: scale(0.98);
              }
              75% {
                transform: scale(1.02);
              }
            }

            @keyframes ciga-bounceGreen {
              0%,
              100% {
                transform: rotate(45deg) scale(1) translateY(0px);
                opacity: 0.4;
              }
              50% {
                transform: rotate(45deg) scale(1.08) translateY(-10px);
                opacity: 0.35;
              }
            }

            @keyframes ciga-floatPlus1 {
              0%,
              100% {
                transform: translateY(0px) rotate(0deg);
              }
              50% {
                transform: translateY(-10px) rotate(5deg);
              }
            }

            @keyframes ciga-floatPlus2 {
              0%,
              100% {
                transform: translateY(0px) rotate(0deg);
              }
              50% {
                transform: translateY(-15px) rotate(-5deg);
              }
            }

            @keyframes ciga-floatLayers {
              0%,
              100% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-8px);
              }
            }

            @keyframes ciga-floatLines {
              0%,
              100% {
                transform: translateY(0px) rotate(0deg);
              }
              50% {
                transform: translateY(-5px) rotate(2deg);
              }
            }

            @keyframes ciga-floatTag {
              0%,
              100% {
                transform: rotate(-6deg) translateY(0px);
              }
              50% {
                transform: rotate(-6deg) translateY(-6px);
              }
            }

            @keyframes ciga-floatDots {
              0%,
              100% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(-4px);
              }
            }

            .ciga-shimmer-gradient::after {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(
                90deg,
                transparent,
                rgba(255, 255, 255, 0.1),
                transparent
              );
              animation: ciga-shimmer 4s ease-in-out infinite;
            }

            .ciga-animate-pulse-shape {
              animation: ciga-pulseShape 6s ease-in-out infinite;
            }

            .ciga-animate-bounce-green {
              animation: ciga-bounceGreen 6s ease-in-out infinite;
            }

            .ciga-animate-bounce-circle {
              animation: ciga-bounceCircle 5s ease-in-out infinite;
            }

            .ciga-animate-float-plus1 {
              animation: ciga-floatPlus1 3s ease-in-out infinite;
            }

            .ciga-animate-float-plus2 {
              animation: ciga-floatPlus2 4s ease-in-out infinite;
            }

            .ciga-animate-float-layers {
              animation: ciga-floatLayers 5s ease-in-out infinite;
            }

            .ciga-animate-float-lines {
              animation: ciga-floatLines 4s ease-in-out infinite;
            }

            .ciga-animate-float-tag {
              animation: ciga-floatTag 3.5s ease-in-out infinite;
            }

            .ciga-animate-float-dots {
              animation: ciga-floatDots 4s ease-in-out infinite;
            }

            .ciga-animate-gradient {
              animation: ciga-gradientMove 8s ease-in-out infinite;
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
            aria-labelledby="ciga-modal-title"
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
                className="relative w-full max-w-[1200px] min-h-[450px] bg-[#003296] overflow-hidden rounded-3xl flex flex-col my-auto transition-transform duration-400 hover:-translate-y-1"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 backdrop-blur-sm"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Background Decorative Elements */}
                {/* Primary Shape */}
                <div
                  className="absolute -top-[10%] -left-[25%] w-1/2 h-[120%] bg-[rgba(6,194,134,0.6)] z-0 overflow-hidden ciga-animate-pulse-shape ciga-shimmer-gradient"
                  style={{
                    borderRadius: '43% 57% 68% 32% / 37% 51% 49% 63%',
                  }}
                />

                {/* Secondary Shape */}
                <div
                  className="absolute -bottom-[15%] -right-[10%] w-[40%] h-1/2 bg-[rgba(6,194,134,0.4)] z-0 ciga-animate-bounce-green"
                  style={{
                    borderRadius: '43% 57% 68% 32% / 37% 51% 49% 63%',
                    transform: 'rotate(45deg)',
                  }}
                />

                {/* Circle Outline */}
                <div className="absolute top-1/4 right-1/4 w-24 h-24 border-[15px] border-white/5 rounded-full z-0 ciga-animate-bounce-circle" />

                {/* Pattern Dots */}
                <div
                  className="absolute inset-0 z-0 opacity-30"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* Animated Gradient Overlay */}
                <div
                  className="absolute inset-0 z-0 ciga-animate-gradient"
                  style={{
                    background:
                      'repeating-linear-gradient(45deg, rgba(255,255,255,0.03), rgba(255,255,255,0.03) 2px, transparent 2px, transparent 10px)',
                    backgroundSize: '200% 200%',
                  }}
                />

                {/* Decorative Plus Signs */}
                <span className="absolute top-12 right-[30%] text-white/20 text-3xl select-none ciga-animate-float-plus1">
                  +
                </span>
                <span className="absolute bottom-12 left-[30%] text-white/20 text-3xl select-none ciga-animate-float-plus2">
                  +
                </span>

                {/* Diagonal Lines Decoration */}
                <div className="absolute bottom-6 left-6 w-14 h-14 overflow-hidden opacity-10 ciga-animate-float-lines hidden md:block">
                  <div
                    className="w-full h-full"
                    style={{
                      background:
                        'repeating-linear-gradient(45deg, white, white 2px, transparent 2px, transparent 10px)',
                    }}
                  />
                </div>

                {/* Layers Icon Decoration */}
                <div className="absolute bottom-0 right-0 p-5 z-0 opacity-10 ciga-animate-float-layers">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-[60px] h-[60px] md:w-[100px] md:h-[100px]"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="white"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Header with Logo */}
                <div className="relative z-20 flex justify-between items-center p-4 md:p-5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="#003296"
                        className="w-[18px] h-[18px]"
                      >
                        <path d="M12 2.5c-3.9 3.9-5.5 8.1-5.5 12 0 1.3.2 2.5.5 3.5l2-1v3.5c.8.3 1.9.5 3 .5s2.2-.2 3-.5V17l2 1c.3-1 .5-2.2.5-3.5 0-3.9-1.6-8.1-5.5-12zm0 11.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM7 22l-2-2 1.5-1.5L8 20v2H7zm10 0l2-2-1.5-1.5L16 20v2h1z" />
                      </svg>
                    </div>
                    <span className="text-white font-extrabold text-base tracking-tight">
                      cIGA
                    </span>
                  </div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 flex flex-col md:flex-row flex-1 pb-6">
                  {/* Left Side - Icon Circle */}
                  <div className="w-full md:w-[40%] flex items-center justify-center p-4 min-h-[160px]">
                    <div className="relative">
                      <div className="w-28 h-28 md:w-48 md:h-48 border-[2px] md:border-[3px] border-white/20 rounded-full flex items-center justify-center relative ciga-animate-bounce-circle">
                        <div
                          className="absolute inset-[6px] md:inset-[10px] bg-[#06c286] flex items-center justify-center text-white overflow-hidden ciga-shimmer-gradient"
                          style={{
                            borderRadius: '43% 57% 68% 32% / 37% 51% 49% 63%',
                            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.25)',
                          }}
                        >
                          <Image
                            src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/6964f24c977a413c855507c8_xLM%27s%20Applications%20Logo%20Final%20Version%20%20(2).png"
                            alt="cIGA Logo"
                            width={144}
                            height={144}
                            className="w-[72px] h-[72px] md:w-36 md:h-36 object-contain"
                          />
                        </div>

                        {/* Enterprise Tag */}
                        <div className="absolute -top-1 -right-2 md:-top-1 md:-right-3 bg-white/10 backdrop-blur-xl px-2 py-1 md:px-3 md:py-1.5 rounded-md border border-white/20 ciga-animate-float-tag">
                          <span className="text-white font-bold text-[8px] md:text-[10px] uppercase tracking-tight">
                            Enterprise Ready
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Text Content */}
                  <div className="w-full md:w-[60%] flex flex-col justify-center p-4 md:p-5 md:pl-2 md:pr-8 gap-4 text-center md:text-left">
                    {/* Title Section */}
                    <div className="flex flex-col gap-2">
                      <h2
                        id="ciga-modal-title"
                        className="text-white text-xl md:text-[2.5rem] font-extrabold leading-tight tracking-tight"
                      >
                        INTRODUCING{' '}
                        <span className="text-[#06c286]">cIGA</span>
                      </h2>
                      <h3 className="text-[#06c286] text-xs md:text-[1.4rem] font-bold tracking-[0.1em] md:tracking-[0.15em] uppercase">
                        The Future of GxP AUDITING
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-white/80 text-sm md:text-[1.2rem] max-w-full leading-relaxed">
                      Revolutionize your vendor Audits with our dynamic
                      AI-driven platform. Scale faster, audit smarter, and
                      maintain ironclad GxP standards effortlessly with AI
                      automation.
                    </p>

                    {/* Button Section */}
                    <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 pt-2">
                      <a
                        href="https://www.continuousintelligence.ai/service/continuous-intelligent-gxp-audits-ciga"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#06c286] text-white px-6 py-3 md:px-7 md:py-3 rounded-full font-extrabold text-xs md:text-sm tracking-wider transition-all duration-300 hover:bg-[#10b981] hover:scale-105 shadow-[0_10px_15px_-3px_rgba(6,194,134,0.2)]"
                      >
                        Explore cIGA
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Progress Dots */}
                    <div className="flex items-center justify-center md:justify-start gap-2 opacity-40 ciga-animate-float-dots">
                      <div className="w-8 md:w-10 h-1 bg-[#06c286] rounded-full" />
                      <div className="w-2 md:w-2.5 h-1 bg-white/30 rounded-full" />
                      <div className="w-2 md:w-2.5 h-1 bg-white/30 rounded-full" />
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
export function useCigaPopupModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return {
    isOpen,
    openPopup,
    closePopup,
  };
}
