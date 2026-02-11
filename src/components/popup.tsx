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
            .gen-popup-card {
              --gen-popup-width: 100%;
              --gen-popup-max-width: 896px;
              --gen-popup-scale: 1;
            }
            /* ============================================== */

            .gen-popup-card * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }

            /* Main Card Container */
            .gen-popup-card {
              position: relative;
              width: var(--gen-popup-width);
              max-width: var(--gen-popup-max-width);
              transform: scale(var(--gen-popup-scale));
              transform-origin: center center;
              background: #ffffff;
              border-radius: 20px;
              overflow: hidden;
              box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
              font-family: 'Inter', sans-serif;
              border: 1px solid rgba(255, 255, 255, 0.2);
              display: flex;
              flex-direction: row;
            }

            /* Left Column - Portrait */
            .gen-popup-portrait {
              width: 40%;
              position: relative;
              min-height: 320px;
              overflow: hidden;
              flex-shrink: 0;
            }

            .gen-popup-portrait-overlay {
              position: absolute;
              inset: 0;
              background: rgba(43, 140, 238, 0.1);
              mix-blend-mode: multiply;
              z-index: 10;
            }

            .gen-popup-portrait-img {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center;
              filter: grayscale(20%);
            }

            .gen-popup-portrait-label {
              position: absolute;
              bottom: 24px;
              left: 24px;
              z-index: 20;
              color: #ffffff;
            }

            .gen-popup-portrait-dots {
              display: flex;
              gap: 4px;
              margin-bottom: 8px;
              opacity: 0.6;
            }

            .gen-popup-portrait-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #ffffff;
            }

            .gen-popup-portrait-text {
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              opacity: 0.8;
            }

            /* Right Column - Content */
            .gen-popup-content {
              width: 60%;
              padding: 36px 40px;
              position: relative;
              display: flex;
              flex-direction: column;
              justify-content: center;
              background: linear-gradient(
                135deg,
                #e0f2f1 0%,
                #e0f7fa 50%,
                #e3f2fd 100%
              );
              overflow: hidden;
            }

            /* Animated Blobs */
            .gen-popup-blob {
              position: absolute;
              filter: blur(60px);
              z-index: 0;
              opacity: 0.6;
              border-radius: 50%;
              animation: gen-popup-blob-float 8s ease-in-out infinite;
            }

            .gen-popup-blob-1 {
              width: 300px;
              height: 300px;
              background: #b2f2bb;
              top: -50px;
              left: -50px;
              animation-delay: 0s;
            }

            .gen-popup-blob-2 {
              width: 400px;
              height: 400px;
              background: #81d4fa;
              bottom: -100px;
              right: -50px;
              animation-delay: 2s;
            }

            .gen-popup-blob-3 {
              width: 250px;
              height: 250px;
              background: #80cbc4;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              animation-delay: 4s;
            }

            @keyframes gen-popup-blob-float {
              0%,
              100% {
                transform: translate(0, 0) scale(1);
              }
              33% {
                transform: translate(10px, -10px) scale(1.05);
              }
              66% {
                transform: translate(-5px, 5px) scale(0.95);
              }
            }

            .gen-popup-blob-3 {
              animation-name: gen-popup-blob-float-center;
            }

            @keyframes gen-popup-blob-float-center {
              0%,
              100% {
                transform: translate(-50%, -50%) scale(1);
              }
              33% {
                transform: translate(-45%, -55%) scale(1.05);
              }
              66% {
                transform: translate(-55%, -45%) scale(0.95);
              }
            }

            /* Quote Decoration */
            .gen-popup-quote-decor {
              position: absolute;
              top: 24px;
              right: 24px;
              font-size: 100px;
              line-height: 1;
              font-family: Georgia, serif;
              color: rgba(0, 77, 77, 0.05);
              pointer-events: none;
              user-select: none;
            }

            /* Content Inner */
            .gen-popup-inner {
              position: relative;
              z-index: 10;
              text-align: left;
            }

            /* Forbes Branding */
            .gen-popup-brand {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 16px;
            }

            .gen-popup-brand-name {
              color: #004d4d;
              font-weight: 900;
              letter-spacing: -0.05em;
              font-size: 22px;
            }

            .gen-popup-brand-divider {
              height: 14px;
              width: 1px;
              background: rgba(0, 77, 77, 0.2);
            }

            .gen-popup-brand-tag {
              font-size: 10px;
              font-weight: 700;
              color: rgba(0, 77, 77, 0.6);
              text-transform: uppercase;
              letter-spacing: 0.2em;
            }

            /* Title */
            .gen-popup-title {
              color: #004d4d;
              font-size: 28px;
              font-weight: 700;
              line-height: 1.2;
              margin-bottom: 12px;
              letter-spacing: -0.02em;
            }

            /* Subtitle */
            .gen-popup-subtitle {
              color: rgba(0, 77, 77, 0.8);
              font-size: 16px;
              font-weight: 600;
              margin-bottom: 16px;
            }

            /* Body Text */
            .gen-popup-body {
              margin-bottom: 24px;
            }

            .gen-popup-text {
              color: rgba(0, 77, 77, 0.7);
              font-size: 14px;
              line-height: 1.6;
              margin-bottom: 12px;
            }

            .gen-popup-text:last-child {
              margin-bottom: 0;
            }

            /* CTA Button */
            .gen-popup-cta-wrapper {
              display: flex;
              justify-content: center;
              width: 100%;
            }

            .gen-popup-cta {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              background: #10b981;
              color: #ffffff;
              padding: 14px 28px;
              border-radius: 9999px;
              text-decoration: none;
              font-weight: 700;
              font-size: 15px;
              letter-spacing: 0.025em;
              transition: all 0.3s ease;
              box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
              border: none;
              cursor: pointer;
            }

            .gen-popup-cta:hover {
              background: #059669;
              transform: translateY(-2px);
              box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
            }

            .gen-popup-cta:active {
              transform: scale(0.95);
            }

            /* Decorative Dots */
            .gen-popup-dots {
              position: absolute;
              bottom: -16px;
              right: -16px;
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 8px;
              opacity: 0.1;
            }

            .gen-popup-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #004d4d;
            }

            /* ========== RESPONSIVE - MOBILE ONLY (phones) ========== */
            @media (max-width: 600px) {
              .gen-popup-card {
                flex-direction: column;
                --gen-popup-scale: 1;
              }

              /* Portrait - smaller height */
              .gen-popup-portrait {
                width: 100%;
                min-height: auto;
                aspect-ratio: 1 / 1;
              }

              .gen-popup-portrait-img {
                object-position: center 30%;
              }

              .gen-popup-portrait-label {
                bottom: 10px;
                left: 10px;
              }

              .gen-popup-portrait-dot {
                width: 4px;
                height: 4px;
              }

              .gen-popup-portrait-text {
                font-size: 8px;
              }

              /* Content - center aligned, compact */
              .gen-popup-content {
                width: 100%;
                padding: 16px 14px;
              }

              .gen-popup-inner {
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
              }

              .gen-popup-brand {
                justify-content: center;
                margin-bottom: 10px;
              }

              .gen-popup-brand-name {
                font-size: 18px;
              }

              .gen-popup-brand-divider {
                height: 12px;
              }

              .gen-popup-brand-tag {
                font-size: 8px;
              }

              .gen-popup-title {
                font-size: 20px;
                margin-bottom: 6px;
              }

              .gen-popup-subtitle {
                font-size: 13px;
                margin-bottom: 10px;
              }

              .gen-popup-body {
                max-width: 100%;
                margin-bottom: 14px;
              }

              .gen-popup-text {
                font-size: 11px;
                line-height: 1.5;
              }

              .gen-popup-cta-wrapper {
                width: 100%;
                display: flex;
                justify-content: center;
              }

              .gen-popup-cta {
                padding: 10px 20px;
                font-size: 13px;
              }

              .gen-popup-quote-decor {
                font-size: 40px;
                top: 6px;
                right: 12px;
              }

              .gen-popup-blob-1 {
                width: 120px;
                height: 120px;
              }

              .gen-popup-blob-2 {
                width: 150px;
                height: 150px;
              }

              .gen-popup-blob-3 {
                width: 100px;
                height: 100px;
              }

              .gen-popup-dots {
                display: none;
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
                <div className="gen-popup-card">
                  {/* Left Column: Portrait */}
                  <div className="gen-popup-portrait">
                    <div className="gen-popup-portrait-overlay" />
                    <img
                      src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/698c21028a177f544e02ac02_CEOimg.png"
                      alt="CEO Portrait"
                      className="gen-popup-portrait-img"
                    />
                    <div className="gen-popup-portrait-label">
                      <div className="gen-popup-portrait-dots">
                        <div className="gen-popup-portrait-dot" />
                        <div className="gen-popup-portrait-dot" />
                        <div className="gen-popup-portrait-dot" />
                      </div>
                      <p className="gen-popup-portrait-text">
                        Leadership Feature
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Content */}
                  <div className="gen-popup-content">
                    {/* Animated Blobs */}
                    <div className="gen-popup-blob gen-popup-blob-1" />
                    <div className="gen-popup-blob gen-popup-blob-2" />
                    <div className="gen-popup-blob gen-popup-blob-3" />

                    {/* Quote Decoration */}
                    <div className="gen-popup-quote-decor">&ldquo;</div>

                    {/* Content Inner */}
                    <div className="gen-popup-inner">
                      {/* Forbes Branding */}
                      <div className="gen-popup-brand">
                        <span className="gen-popup-brand-name">Forbes</span>
                        <div className="gen-popup-brand-divider" />
                        <span className="gen-popup-brand-tag">Exclusive</span>
                      </div>

                      {/* Title */}
                      <h2
                        id="forbes-popup-modal-title"
                        className="gen-popup-title"
                      >
                        Our CEO Featured on Forbes
                      </h2>

                      {/* Subtitle */}
                      <p className="gen-popup-subtitle">
                        The Frontier QA Organization: Governing The Army Of
                        Agents In Pharma
                      </p>

                      {/* Body */}
                      <div className="gen-popup-body">
                        <p className="gen-popup-text">
                          In this Forbes Technology Council article, our CEO
                          outlines a human‑led, AI‑operated pharma QA model
                          where organizers govern specialized agents using Annex
                          22–aligned controls and continuous validation to boost
                          speed, quality and inspection‑ready audit trails.
                        </p>
                      </div>

                      {/* CTA Button */}
                      <div className="gen-popup-cta-wrapper">
                        <a
                          href="https://www.forbes.com/councils/forbestechcouncil/2026/02/06/the-frontier-qa-organization-governing-the-army-of-agents-in-pharma/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gen-popup-cta"
                        >
                          Read the Article
                        </a>
                      </div>

                      {/* Decorative Dots */}
                      <div className="gen-popup-dots">
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                        <div className="gen-popup-dot" />
                      </div>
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
