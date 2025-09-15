'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

interface PopupModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  autoShow?: boolean;
  delay?: number;
}

export function PopupModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  autoShow = true,
  delay = 10000,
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

  const handleCTA = () => {
    // Close popup and open Forbes article
    handleClose();
    window.open(
      'https://www.forbes.com/councils/forbestechcouncil/2025/09/10/industrialdataops-for-manufacturing-a-practitioners-overview/',
      '_blank'
    );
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={e => e.stopPropagation()}
          >
            <Card className="relative max-w-lg w-full mx-auto bg-white dark:bg-gray-900 shadow-2xl border-2 border-primary/20 overflow-hidden">
              {/* Gradient Background */}

              {/* Animated background gradients */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-pulse"></div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100/80 dark:bg-gray-800/80 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 backdrop-blur-sm"
                aria-label="Close popup"
              >
                <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>

              <CardContent className="relative p-0 z-10">
                {/* Header with Image */}
                <div className="relative h-64 overflow-hidden flex items-center justify-center bg-gray-50 dark:bg-gray-800">
                  {/* Plain Image - No wrapper */}
                  <Image
                    src="/popup_img.png"
                    alt="CEO Featured in Forbes"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Our CEO: Nagesh Nama got Featured in Forbes
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      Read how Industrial DataOps transforms manufacturing
                      efficiency
                    </p>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <Button
                      onClick={handleCTA}
                      size="lg"
                      className="w-full px-8 py-4 text-base font-semibold bg-[#06C285] hover:bg-primary/90 transition-all duration-300 hover:scale-105 rounded-full"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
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
