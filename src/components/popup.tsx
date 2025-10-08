'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Shield, CheckCircle2, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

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
            <Card className="relative max-w-md w-full mx-auto bg-gradient-to-br from-[#F5F5F0] to-white dark:from-gray-900 dark:to-gray-800 border-0 overflow-hidden rounded-3xl shadow-lg">
              {/* Decorative background shapes - similar to the image */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-100/30 to-orange-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-100/20 to-blue-100/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

              {/* Special Offer Badge */}
              <div className="absolute top-6 left-6 z-10">
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, type: "spring" }}
                  className="px-3 py-1.5 bg-gradient-to-r from-orange-200 to-orange-100 dark:from-orange-800 dark:to-orange-700 rounded-lg shadow-sm"
                >
                  <span className="text-xs font-semibold text-gray-800 dark:text-white">
                    Compliance Solution
                  </span>
                </motion.div>
              </div>

              {/* Close Button - Simple and Clean */}
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 z-20 p-1.5 rounded-lg hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                aria-label="Close popup"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>

              <CardContent className="relative p-8 z-10">
                {/* Main Heading */}
                <div className="mt-8 mb-3">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                    Continuous Data Integrity<br />Posture Management (cDIPM)
                  </h2>
                </div>

                {/* Subheading */}
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  Turn compliance into competitive advantage with AI-powered validation.
                </p>

                {/* How it works section */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Key Features:
                  </h3>
                  
                  <div className="space-y-3">
                    {/* Feature 1 */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <Shield className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Achieve <span className="font-semibold text-gray-900 dark:text-white">ALCOA+ validation at scale</span> with automated compliance
                      </p>
                    </motion.div>

                    {/* Feature 2 */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <Zap className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Powered by <span className="font-semibold text-gray-900 dark:text-white">AI-driven monitoring</span> for real-time insights
                      </p>
                    </motion.div>

                    {/* Feature 3 */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Reduce audit time with <span className="font-semibold text-gray-900 dark:text-white">automated documentation</span>
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* CTA Section - Similar to "Your invite link" */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Learn more about cDIPM:
                  </h3>
                  
                  <motion.button
                    onClick={handleCTA}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold text-sm rounded-xl transition-all duration-300 shadow-md hover:shadow-lg group"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Footer text */}
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 text-center">
                  Transform your compliance strategy with enterprise-grade data integrity
                </p>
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
