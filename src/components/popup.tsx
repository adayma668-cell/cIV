'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock } from 'lucide-react';
import Image from 'next/image';

/**
 * Popup Modal Component
 *
 * Displays an announcement modal showcasing xLM's LinkedIn Live Event.
 * Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Countdown timer to event
 * - Responsive design with Tailwind CSS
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

function useCountdown(targetDate: number) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft(prev => ({ ...prev, isLive: true }));
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isLive: false });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

export function PopupModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  autoShow = true,
  delay = 2000,
}: PopupModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [hasBeenShown, setHasBeenShown] = useState(false);

  // Event Date: Dec 11, 2025 14:00:00 (Assuming EST based on design)
  // Note: "EST" implies UTC-5. 14:00 EST is 19:00 UTC.
  const eventDate = new Date('2025-12-11T14:00:00-05:00').getTime();
  const timeLeft = useCountdown(eventDate);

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
          {/* Custom Styles for specific animations */}
          <style jsx global>{`
            @keyframes evt-pulse-red {
              0% {
                box-shadow: 0 0 0 0px rgba(255, 255, 255, 0.7);
              }
              100% {
                box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
              }
            }
            .evt-badge-dot-anim {
              animation: evt-pulse-red 2s infinite;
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
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="relative w-full max-w-[850px] bg-white rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl border border-black/5 my-auto"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 z-30 p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white md:text-gray-500 md:bg-transparent md:hover:bg-gray-100 transition-all duration-200"
                  aria-label="Close popup"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                {/* Left Side (Visual) */}
                <div
                  className="flex-none md:flex-[0_0_40%] bg-cover bg-center p-6 md:p-10 flex flex-col justify-between relative min-h-[220px] md:min-h-[380px] text-white"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0) 100%), url('https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/6930106dd9aa30f02adbea8a_cTM_LI_Live.png')`,
                  }}
                >
                  {/* Badge */}
                  <div className="bg-[#FF3B30]/95 backdrop-blur-sm border border-white/20 text-white px-3.5 py-2 rounded-full font-bold text-[10px] tracking-widest uppercase self-start flex items-center gap-1.5 shadow-lg mb-auto">
                    <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] evt-badge-dot-anim"></div>
                    Incoming Live
                  </div>

                  {/* Visual Bottom Group */}
                  <div className="relative z-10 mt-5 md:mt-0">
                    <div className="text-4xl md:text-[38px] font-extrabold leading-none mb-1.5 text-white drop-shadow-md">
                      Dec 11
                    </div>
                    <div className="text-sm font-semibold text-white/95 flex items-center mb-5 leading-snug drop-shadow-sm">
                      <Clock className="w-3.5 h-3.5 mr-1.5 opacity-90 flex-shrink-0" />
                      Thursday, 2:00 PM - 2:30 PM EST
                    </div>

                    {/* Timer */}
                    {timeLeft.isLive ? (
                      <div className="text-white font-bold text-lg bg-white/20 backdrop-blur-sm p-3 rounded-lg text-center border border-white/30">
                        Live Now!
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        {[
                          { label: 'Days', val: timeLeft.days },
                          { label: 'Hrs', val: timeLeft.hours },
                          { label: 'Min', val: timeLeft.minutes },
                          { label: 'Sec', val: timeLeft.seconds },
                        ].map((item, i) => (
                          <div
                            key={i}
                            className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-lg p-1.5 md:p-2 text-center min-w-[48px] flex flex-col items-center"
                          >
                            <span className="font-extrabold text-base leading-none text-white">
                              {item.val < 10 ? `0${item.val}` : item.val}
                            </span>
                            <span className="text-[8px] uppercase opacity-90 tracking-wider mt-0.5 text-white">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side (Content) */}
                <div className="flex-1 p-6 md:p-10 flex flex-col justify-center text-left bg-white">
                  {/* Eyebrow */}
                  <div className="text-xs font-bold text-[#0a66c2] uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    LINKEDIN LIVE EVENT
                  </div>

                  {/* Title */}
                  <h2 className="text-xl md:text-[22px] text-[#1a1a1a] font-extrabold leading-tight mb-3 tracking-tight line-clamp-2 md:line-clamp-none">
                    Bringing AI, IIoT into Environmental Monitoring/Mapping—High
                    ROI
                  </h2>

                  {/* Description */}
                  <div className="hidden md:block text-sm text-[#555] leading-relaxed mb-6 line-clamp-2">
                    <p>
                    Discover how cTM’s AI-driven, IIoT-enabled platform automates validation, delivers real-time insights, and transforms GxP compliance from a manual burden into a proactive, scalable, and intelligent process.
                    </p>
                  </div>

                  {/* Speakers */}
                  <div className="flex flex-col items-start gap-3 mb-6 pt-4 border-t border-[#f0f0f0] w-full">
                    <div className="flex pl-3">
                      {[
                        {
                          src: 'https://cdn.prod.website-files.com/6772727ca500299a8b9f0feb/67dc21894dd9e6eeeb1c627d_Nagesh%20Nama.jpg',
                          alt: 'Nagesh Nama',
                        },
                        {
                          src: 'https://cdn.prod.website-files.com/6772727ca500299a8b9f1021/6800dd48d3e4073d717f77fa_Kashyap%20Joshi.png',
                          alt: 'Kashyap Joshi',
                        },
                        {
                          src: 'https://cdn.prod.website-files.com/6772727ca500299a8b9f1021/68491fcad851cf4fd94229f0_Pranshu%20Padia%2C%20Software%20Programmer.JPG',
                          alt: 'Pranshu Padia',
                        },
                      ].map((speaker, idx) => (
                        <div
                          key={idx}
                          className="w-11 h-11 rounded-full border-[3px] border-white shadow-sm -ml-3 relative overflow-hidden bg-gray-200"
                        >
                          <Image
                            src={speaker.src}
                            alt={speaker.alt}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="text-[13px] flex flex-col leading-snug text-left">
                      <span className="font-bold text-[#1a1a1a]">
                        Nagesh Nama, Kashyap Joshi & Pranshu Padia
                      </span>
                      <span className="text-[#666] text-xs mt-0.5">
                        CEO, Program Manager & AI/ML Engineer @ xLM
                      </span>
                    </div>
                  </div>

                  {/* Button */}
                  <a
                    href="https://www.linkedin.com/events/revolutionizinggxpcompliancewit7389686964033257472/theater/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center bg-[#1a1a1a] text-white px-10 py-3.5 min-w-[200px] rounded-full font-bold text-[15px] transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl shadow-md mx-auto md:mx-0 w-full md:w-auto"
                  >
                    Reserve My Spot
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
