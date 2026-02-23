'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Forbes Feature Popup Modal Component
 *
 * Displays the Forbes article announcement modal.
 * Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Responsive design with animated decorative blobs
 * - Hover effects and smooth animations
 * - Left portrait + right content layout (stacks on mobile)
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
    const popupShown = sessionStorage.getItem('forbes-popup-shown');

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
      sessionStorage.setItem('forbes-popup-shown', 'true');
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
          {/* Popup Styles */}
          <style jsx global>{`
            /* ========== SIZE CONTROL PARAMETERS ========== */
            .vid-popup-wrapper {
              --vid-popup-width: 100%;
              --vid-popup-max-width: 896px;
              --vid-popup-scale: 1;
            }
            /* ============================================== */

            .vid-popup-wrapper * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }

            /* Outer Wrapper */
            .vid-popup-wrapper {
              width: var(--vid-popup-width);
              max-width: var(--vid-popup-max-width);
              transform: scale(var(--vid-popup-scale));
              transform-origin: center center;
              overflow: hidden;
            }

            /* Card - desktop uses 16/9 */
            .vid-popup-card {
              border-radius: 16px;
              box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
              overflow: hidden;
              position: relative;
              display: flex;
              flex-direction: column;
              width: 100%;
              aspect-ratio: 16 / 9;
            }

            /* Video BG */
            .vid-popup-video-bg {
              position: absolute;
              inset: 0;
              overflow: hidden;
              z-index: 0;
              width: 100%;
              height: 100%;
            }

            .vid-popup-video-bg iframe {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              border: none;
            }

            /* Gradient Overlay */
            .vid-popup-gradient {
              position: absolute;
              inset: 0;
              background: linear-gradient(
                to top,
                rgba(6, 194, 133, 0.65) 0%,
                rgba(6, 194, 133, 0.45) 30%,
                rgba(14, 165, 233, 0.25) 60%,
                transparent 90%
              );
              z-index: 1;
            }

            /* Content Layer */
            .vid-popup-content {
              position: relative;
              z-index: 10;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              width: 100%;
              height: 100%;
              padding: 16px 20px 20px;
            }

            /* Animated Text Block BG */
            .vid-popup-text-block {
              display: inline-block;
              padding: 8px 12px;
              border-radius: 8px;
              text-align: left;
              animation: vid-popup-bgFade 9s forwards;
            }

            /* Title */
            .vid-popup-title {
              font-size: 1.5rem;
              font-weight: 800;
              margin-bottom: 4px;
              line-height: 1.25;
              animation: vid-popup-textFade 9s forwards;
            }

            /* Description */
            .vid-popup-desc {
              font-size: 0.75rem;
              font-weight: 500;
              white-space: nowrap;
              animation: vid-popup-textFade 9s forwards;
            }

            /* CTA Wrapper - desktop */
            .vid-popup-cta-wrapper {
              display: flex;
              justify-content: center;
            }

            /* CTA Button */
            .vid-popup-cta {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              padding: 8px 24px;
              background: #ffffff;
              color: #059669;
              font-weight: 700;
              font-size: 0.875rem;
              border-radius: 9999px;
              text-decoration: none;
              transition:
                background 0.3s ease,
                color 0.3s ease;
            }

            .vid-popup-cta:hover {
              background: #003296;
              color: #ffffff;
            }

            /* ===== 4 SECOND HOLD + SMOOTH FADE ANIMATIONS (desktop only) ===== */
            @keyframes vid-popup-textFade {
              0% {
                color: white;
              }
              80% {
                color: white;
              }
              100% {
                color: black;
              }
            }

            @keyframes vid-popup-bgFade {
              0% {
                background: rgba(0, 0, 0, 0.25);
                backdrop-filter: blur(6px);
              }
              80% {
                background: rgba(0, 0, 0, 0.25);
                backdrop-filter: blur(6px);
              }
              100% {
                background: rgba(0, 0, 0, 0);
                backdrop-filter: blur(0px);
              }
            }

            /* ========== RESPONSIVE - MOBILE & TABLET ========== */
            @media (max-width: 768px) {
              .vid-popup-wrapper {
                --vid-popup-scale: 1;
                overflow: visible;
              }

              .vid-popup-card {
                aspect-ratio: unset;
                height: auto;
                min-height: 130vw;
                border-radius: 12px;
              }

              /* Content fills full card, text top, CTA absolutely at bottom */
              .vid-popup-content {
                position: absolute;
                inset: 0;
                justify-content: flex-start;
                padding: 20px 16px 0;
              }

              .vid-popup-text-block {
                padding: 12px 16px;
                margin: 0;
                border-radius: 10px;
              }

              .vid-popup-title {
                font-size: 1.05rem;
                margin-bottom: 8px;
                line-height: 1.3;
                animation: none;
                color: #ffffff;
              }

              .vid-popup-desc {
                font-size: 0.9rem;
                white-space: normal;
                line-height: 1.55;
                animation: none;
                color: #ffffff;
              }

              /* CTA absolutely pinned to bottom center */
              .vid-popup-cta-wrapper {
                position: absolute;
                bottom: 24px;
                left: 0;
                right: 0;
                display: flex;
                justify-content: center;
              }

              .vid-popup-cta {
                padding: 12px 32px;
                font-size: 0.95rem;
              }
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
            aria-labelledby="forbes-popup-modal-title"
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
                className="relative w-full max-w-[896px]"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 p-2 rounded-full bg-black/10 hover:bg-black/20 text-gray-700 transition-all duration-200 backdrop-blur-sm"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Popup Card Content */}
                <div className="vid-popup-wrapper">
                  <article className="vid-popup-card">
                    {/* Video Background */}
                    <div className="vid-popup-video-bg">
                      <iframe
                        src="https://www.youtube.com/embed/27CmBBOGUnM?autoplay=1&mute=1&loop=1&playlist=27CmBBOGUnM&controls=0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      />
                    </div>

                    {/* Gradient Overlay */}
                    <div className="vid-popup-gradient" />

                    {/* Content */}
                    <div className="vid-popup-content">
                      {/* Title + Description */}
                      <div className="vid-popup-text-block">
                        <h1
                          id="forbes-popup-modal-title"
                          className="vid-popup-title"
                        >
                          AI Agents in Life Sciences
                        </h1>
                        <p className="vid-popup-desc hidden md:block">
                          Our CEO, Nagesh Nama discusses AI innovation and
                          emerging trends on Microsoft Reactor&apos;s AI Agents
                          Podcast.
                        </p>
                        <p className="vid-popup-desc block md:hidden">
                          Our CEO, Nagesh Nama, discusses AI innovation on
                          Microsoft Reactor&apos;s AI Agents Podcast.
                        </p>
                      </div>

                      {/* CTA */}
                      <div className="vid-popup-cta-wrapper">
                        <a
                          className="vid-popup-cta"
                          href="https://www.youtube.com/watch?v=27CmBBOGUnM"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Watch Full Video &rarr;
                        </a>
                      </div>
                    </div>
                  </article>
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
export function useForbesPopup() {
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
export const useFastCompanyPopup = useForbesPopup;
export const useLinkedInEventPopup = useForbesPopup;
export const useCigaPopupModal = useForbesPopup;
