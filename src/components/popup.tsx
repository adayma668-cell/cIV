'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

/**
 * Popup Modal Component
 *
 * Displays a featured Forbes article announcement modal.
 * Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Responsive design with elegant styling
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
    // Check if popup has been shown before (sessionStorage for once per visit)
    const popupShown = sessionStorage.getItem('popup-shown');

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

  const handleClose = () => {
    // Mark popup as shown in sessionStorage (once per visit)
    sessionStorage.setItem('popup-shown', 'true');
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
          {/* Custom Styles for pattern background and animations */}
          <style jsx global>{`
            .pr-visual-pattern::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: linear-gradient(
                  45deg,
                  rgba(255, 255, 255, 0.03) 25%,
                  transparent 25%,
                  transparent 75%,
                  rgba(255, 255, 255, 0.03) 75%,
                  rgba(255, 255, 255, 0.03)
                ),
                linear-gradient(
                  45deg,
                  rgba(255, 255, 255, 0.03) 25%,
                  transparent 25%,
                  transparent 75%,
                  rgba(255, 255, 255, 0.03) 75%,
                  rgba(255, 255, 255, 0.03)
                );
              background-size: 20px 20px;
              background-position: 0 0, 10px 10px;
              opacity: 0.5;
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
                className="relative w-full max-w-[800px] bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row border border-black/5 my-auto transition-transform duration-400 hover:-translate-y-1"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 z-30 p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-all duration-200"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Left Side (Visual) */}
                <div className="flex-none md:flex-[0_0_35%] bg-[#111] relative overflow-hidden flex flex-col justify-between p-6 md:p-8 text-white min-h-[160px] md:min-h-auto pr-visual-pattern">
                  {/* Gold Accent Line */}
                  <div className="absolute top-0 left-0 md:bottom-0 w-full md:w-1 h-1 md:h-full bg-[#d4af37] z-10" />

                  {/* Badge */}
                  <div className="bg-white text-[#111] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[1px] inline-block rounded self-start relative z-20 shadow-[0_4px_10px_rgba(0,0,0,0.2)]">
                    Featured In
                  </div>

                  {/* Visual Bottom Content */}
                  <div className="relative z-20 mt-auto">
                    <div className="text-[28px] font-bold leading-none mb-1 tracking-tight font-serif">
                      Forbes
                    </div>
                    <div className="text-xs opacity-70 uppercase tracking-[1px]">
                      Tech Council
                    </div>
                  </div>
                </div>

                {/* Right Side (Content) */}
                <div className="flex-1 p-6 md:p-10 flex flex-col justify-center text-left bg-gradient-to-br from-white to-[#fafafa]">
                  {/* Eyebrow */}
                  <div className="text-[11px] font-bold text-[#d4af37] uppercase tracking-[1.5px] mb-3">
                    Industry Insight
                  </div>

                  {/* Headline */}
                  <h2 className="text-[20px] md:text-[22px] font-extrabold text-[#1a1a1a] leading-[1.3] mb-4">
                    Annex 22: Why AI Regulation In Pharma Manufacturing Matters
                    More Than Ever
                  </h2>

                  {/* Quote Box */}
                  <div className="relative pl-4 border-l-3 border-l-[#eee] mb-6">
                    <p className="text-sm text-[#444] leading-[1.6] italic">
                      &ldquo;Annex 22 marks a paradigm shift in pharmaceutical
                      manufacturing... because its scope fundamentally changes
                      how organizations must recruit, train and operate teams to
                      succeed in a GMP AI-enabled era.&rdquo;
                    </p>
                  </div>

                  {/* Author Block */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
                      <Image
                        src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/67dc21894dd9e6eeeb1c627d_Nagesh%20Nama.jpg"
                        alt="Nagesh Nama"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-black">
                        Nagesh Nama
                      </span>
                      <span className="text-xs text-[#666]">
                        CEO, xLM Continuous Intelligence
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <a
                    href="https://www.forbes.com/councils/forbestechcouncil/2025/12/02/annex-22-why-ai-regulation-in-pharma-manufacturing-matters-more-than-ever/?utm_campaign=Social%20Member%20Articles&utm_content=360324967&utm_medium=social&utm_source=linkedin&hss_channel=lcp-11075183"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 self-start px-7 py-3 bg-[#111] text-white text-sm font-semibold rounded-full transition-all duration-300 hover:bg-white hover:text-[#111] hover:border-[#111] border border-transparent hover:translate-x-1 w-full md:w-auto justify-center md:justify-start"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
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
export function usePopupModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return {
    isOpen,
    openPopup,
    closePopup,
  };
}
