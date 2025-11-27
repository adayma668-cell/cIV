'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Popup Modal Component
 *
 * Displays an announcement modal showcasing xLM's AI Application Development Center
 * in Nashik, Maharashtra. Features:
 * - Auto-shows after a delay (default 2 seconds)
 * - Session-based display (once per visit)
 * - Clickable image that links to company information
 * - Smooth animations with Framer Motion
 * - Responsive design with hover effects
 *
 * Current Announcement: "xLM launches AI Application Development Center" in Nashik, Maharashtra
 * with the tagline "Innovate with us"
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
  /** URL of the image to display (default: '/popup_image.png') */
  imageUrl?: string;
  /** URL to navigate to when image is clicked (default: company about page) */
  linkUrl?: string;
}

export function PopupModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  autoShow = true,
  delay = 2000,
  imageUrl = '/popup_image.png',
  linkUrl = 'https://www.continuousintelligence.ai/about',
}: PopupModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [hasBeenShown, setHasBeenShown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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

  const handleImageClick = () => {
    // Open link in new tab
    window.open(linkUrl, '_blank', 'noopener,noreferrer');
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleBackdropClick}
          />

          {/* Modal Container */}
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
            onClick={handleBackdropClick}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-[90vw] sm:max-w-[85vw] md:max-w-[75vw] lg:max-w-[65vw] xl:max-w-[55vw] 2xl:max-w-[50vw]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button - Floating Above Image */}
              <button
                onClick={handleClose}
                className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 z-20 p-2 sm:p-2.5 rounded-full bg-white/95 hover:bg-white dark:bg-gray-900/95 dark:hover:bg-gray-900 shadow-lg hover:shadow-xl transition-all duration-200 group"
                aria-label="Close popup"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 dark:text-gray-300 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {/* Image Card */}
              <div className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl">
                {/* Clickable Image Container */}
                <button
                  onClick={handleImageClick}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="relative block w-full cursor-pointer transition-all duration-300 ease-out"
                  style={{
                    transform: isHovered ? 'scale(1.01)' : 'scale(1)',
                  }}
                >
                  {/* Image */}
                  <div className="relative w-full h-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageUrl}
                      alt="xLM launches AI Application Development Center in Nashik, Maharashtra - Innovate with us"
                      className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
                      style={{
                        display: 'block',
                        maxHeight: '70vh',
                        opacity: isHovered ? 0.95 : 1,
                        transition: 'opacity 0.3s ease',
                      }}
                    />
                  </div>

                  {/* Hover Overlay - Subtle */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl sm:rounded-2xl pointer-events-none"
                    />
                  )}
                </button>
              </div>
            </motion.div>
          </div>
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
