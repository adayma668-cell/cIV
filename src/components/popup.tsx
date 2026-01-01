'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Lock, CheckCircle, Key, ArrowRight } from 'lucide-react';
import Image from 'next/image';

/**
 * Trust Center Popup Modal Component
 *
 * Displays the Trust Center announcement with floating security icons.
 * Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Responsive design with elegant styling
 * - Animated floating security icons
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
          {/* Custom Styles for floating icon animations */}
          <style jsx global>{`
            @keyframes trust-popup-float-1 {
              0%,
              100% {
                transform: translateY(0px) rotate(-3deg);
              }
              50% {
                transform: translateY(-15px) rotate(3deg);
              }
            }

            @keyframes trust-popup-float-2 {
              0%,
              100% {
                transform: translateY(0px) rotate(2deg);
              }
              50% {
                transform: translateY(-12px) rotate(-2deg);
              }
            }

            @keyframes trust-popup-float-3 {
              0%,
              100% {
                transform: translateY(0px) rotate(-1deg);
              }
              50% {
                transform: translateY(-10px) rotate(1deg);
              }
            }

            @keyframes trust-popup-float-4 {
              0%,
              100% {
                transform: translateY(0px) rotate(1deg);
              }
              50% {
                transform: translateY(-8px) rotate(-1deg);
              }
            }

            .trust-popup-floating-icon {
              position: absolute;
              z-index: 20;
              transition: transform 0.3s ease;
            }

            .trust-popup-floating-icon:hover {
              transform: scale(1.1) !important;
            }

            .trust-popup-icon-shield {
              animation: trust-popup-float-1 6s ease-in-out infinite;
            }

            .trust-popup-icon-lock {
              animation: trust-popup-float-2 5s ease-in-out infinite;
              animation-delay: 1s;
            }

            .trust-popup-icon-badge {
              animation: trust-popup-float-3 7s ease-in-out infinite;
              animation-delay: 2s;
            }

            .trust-popup-icon-key {
              animation: trust-popup-float-4 6.5s ease-in-out infinite;
              animation-delay: 0.5s;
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
                className="relative w-full max-w-[700px] rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/60 my-auto shadow-[0_25px_50px_-12px_rgba(13,28,18,0.25)]"
                style={{
                  background: `radial-gradient(ellipse at center, #ffffff 0%, #f0fdf4 40%, #dbeafe 70%, #eff6ff 100%)`,
                }}
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 z-30 p-2 rounded-full hover:bg-white/80 text-gray-600 hover:text-gray-900 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Left Side (Character + Floating Icons) */}
                <div className="relative w-full md:w-[40%] min-h-[200px] md:min-h-[533px] flex items-center justify-center overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
                  {/* Floating Shield Icon */}
                  <div className="trust-popup-floating-icon trust-popup-icon-shield top-[15px] md:top-[35px] left-[15px] md:left-[25px]">
                    <div className="w-9 h-9 md:w-[58px] md:h-[58px] bg-[#0d1c12] rounded-xl md:rounded-[18px] flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(13,28,18,0.15)] border-3 md:border-4 border-white rotate-[-6deg]">
                      <Shield className="w-5 h-5 md:w-7 md:h-7 text-[#0df259]" />
                    </div>
                  </div>

                  {/* Floating Lock Icon */}
                  <div className="trust-popup-floating-icon trust-popup-icon-lock top-[15px] md:top-[65px] right-[15px] md:right-[25px]">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-white rounded-[10px] md:rounded-xl flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(13,28,18,0.15)] border border-[#dcfce7] rotate-[12deg]">
                      <div className="p-1.5 md:p-[7px] bg-[#f0fdf4] rounded-md md:rounded-lg">
                        <Lock className="w-4 h-4 md:w-[21px] md:h-[21px] text-[#0bc94a]" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Badge Icon */}
                  <div className="trust-popup-floating-icon trust-popup-icon-badge bottom-[15px] md:bottom-[85px] left-[15px] md:left-[22px]">
                    <div className="w-[30px] h-[30px] md:w-[42px] md:h-[42px] bg-white rounded-xl flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] border border-gray-100">
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#0bc94a]" />
                    </div>
                  </div>

                  {/* Floating Key Icon */}
                  <div className="trust-popup-floating-icon trust-popup-icon-key bottom-[15px] md:bottom-[105px] right-[15px] md:right-[22px]">
                    <div className="w-7 h-7 md:w-9 md:h-9 bg-[#0d1c12] rounded-lg md:rounded-[10px] flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] border-2 border-white/50 rotate-[-12deg]">
                      <Key className="w-3.5 h-3.5 md:w-[18px] md:h-[18px] text-white" />
                    </div>
                  </div>

                  {/* Character Image */}
                  <div className="relative z-10 w-[95%] h-[95%] flex items-center justify-center pointer-events-none">
                    <Image
                      src="https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/6954f93ed8f8b5ed61e35bb6_lock.png"
                      alt="Friendly professional character introducing trust center"
                      width={300}
                      height={480}
                      className="w-auto h-[160px] md:h-[480px] object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)]"
                      priority
                    />
                  </div>
                </div>

                {/* Right Side (Content) */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative z-20">
                  {/* Badge */}
                  <div className="flex justify-center md:justify-start mb-3 md:mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f0fdf4] border border-[#22c55e]/60 shadow-sm text-[9px] md:text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#0d1c12] hover:bg-[#dcfce7] transition-colors cursor-default">
                      <Shield className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#0bc94a]" />
                      New Trust Center
                    </span>
                  </div>

                  {/* Heading */}
                  <h2 className="text-[20px] md:text-[32px] font-extrabold text-[#0d1c12] leading-[1.1] mb-3 md:mb-4 text-center md:text-left tracking-tight">
                    Safety First.{' '}
                    <span
                      className="bg-gradient-to-r from-[#0bc94a] to-[#4ade80] bg-clip-text text-transparent"
                      style={{
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Creativity Always.
                    </span>
                  </h2>

                  {/* Description */}
                  <p className="text-[13px] md:text-sm text-gray-600 leading-[1.6] mb-5 md:mb-6 text-center md:text-left font-medium">
                    We believe your best work happens when you feel secure.
                    Explore our centralized hub for privacy, security, and
                    compliance designed to support enterprise and regulatory
                    requirements.
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-2 md:gap-2.5 mb-5 md:mb-6">
                    {[
                      'GDPR Compliant',
                      'ISO 27001',
                      'SOC 2 Type II',
                      'Encrypted Data',
                    ].map(feature => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100 hover:border-[#bbf7d0] hover:bg-[#f0fdf4]/30 transition-all"
                      >
                        <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-md bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                          <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#0bc94a]" />
                        </div>
                        <span className="text-[11px] md:text-xs font-bold text-[#0d1c12]">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="flex justify-center md:justify-start">
                    <a
                      href="https://www.continuousintelligence.ai/trust-center"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0df259] hover:bg-[#0bc94a] text-[#0d1c12] text-[13px] md:text-sm font-bold rounded-lg transition-all duration-300 shadow-[0_10px_15px_-3px_rgba(187,247,208,1)] hover:shadow-[0_10px_15px_-3px_rgba(134,239,172,1)] hover:-translate-y-0.5 w-full md:w-auto"
                    >
                      Explore Trust Center
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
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
