'use client';

import { useEffect, useState } from 'react';
import { ParticleTextEffect } from '@/components/ui/particle-text-effect';

interface SplashScreenProps {
  data: {
    brandName?: string;
    tagline?: string;
    backgroundColor?: string;
    textColor?: string;
    animationSettings?: {
      duration?: number;
    };
    skipButton?: {
      show?: boolean;
      text?: string;
      position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    };
    isActive?: boolean;
  };
  onComplete: () => void;
}

export default function SplashScreen({ data, onComplete }: SplashScreenProps) {
  const [showSkip, setShowSkip] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Animation timing based on settings
  const duration = data?.animationSettings?.duration || 12; // Extended timing for particle effect

  // Custom words for cIV branding
  const civWords = ['cIV', 'CONTINUOUS', 'INTELLIGENT', 'VALIDATION'];

  useEffect(() => {
    // Show skip button after 2 seconds
    const skipTimer = setTimeout(() => setShowSkip(true), 2000);

    // Start exit animation before completion
    const exitTimer = setTimeout(
      () => {
        setIsExiting(true);
      },
      (duration - 1) * 1000
    );

    // Auto-complete splash screen after duration
    const completeTimer = setTimeout(() => {
      onComplete();
    }, duration * 1000);

    return () => {
      clearTimeout(skipTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(onComplete, 500);
  };

  return (
    <>
      <style jsx>{`
        @keyframes fadeOut {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(1.05);
          }
        }

        .splash-exit {
          animation: fadeOut 1s ease-out;
        }
      `}</style>

      <div
        className={`fixed inset-0 z-50 ${isExiting ? 'splash-exit' : ''}`}
        style={{
          backgroundColor: data?.backgroundColor || '#000000',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
        }}
      >
        {/* Skip Button */}
        {showSkip && data?.skipButton?.show && (
          <button
            onClick={handleSkip}
            className={`absolute z-10 text-sm px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 text-white font-medium ${
              data.skipButton.position === 'top-left'
                ? 'top-6 left-6'
                : data.skipButton.position === 'top-right'
                  ? 'top-6 right-6'
                  : data.skipButton.position === 'bottom-left'
                    ? 'bottom-6 left-6'
                    : data.skipButton.position === 'bottom-right'
                      ? 'bottom-6 right-6'
                      : 'top-6 right-6' // default
            }`}
          >
            {data.skipButton.text || 'Skip'} →
          </button>
        )}

        {/* Particle Text Effect */}
        <div className="relative w-full h-full">
          <ParticleTextEffect words={civWords} />
        </div>
      </div>
    </>
  );
}
