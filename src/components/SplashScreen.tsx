'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { SplashScreen as SplashScreenType } from '@/types/sanity';

interface SplashScreenProps {
  data: SplashScreenType;
  onComplete: () => void;
}

export default function SplashScreen({ data, onComplete }: SplashScreenProps) {
  const [showSkip, setShowSkip] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Animation timing based on Sanity settings
  const duration = data?.animationSettings?.duration || 3;

  useEffect(() => {
    // Show skip button after 1 second
    const skipTimer = setTimeout(() => setShowSkip(true), 1000);

    // Start exit animation before completion
    const exitTimer = setTimeout(
      () => {
        setIsExiting(true);
      },
      (duration - 0.5) * 1000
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
    setTimeout(onComplete, 300);
  };

  return (
    <>
      {/* CSS Keyframes */}
      <style jsx>{`
        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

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

        @keyframes logoGlow {
          0%,
          100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.1);
          }
        }

        @keyframes textSlideIn {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .splash-enter {
          animation: fadeInScale 1.2s ease-out;
        }

        .splash-exit {
          animation: fadeOut 0.5s ease-out;
        }

        .logo-animate {
          animation: logoGlow 3s ease-in-out infinite;
        }

        .text-animate {
          animation: textSlideIn 0.8s ease-out 0.6s both;
        }

        .tagline-animate {
          animation: textSlideIn 0.8s ease-out 1s both;
        }
      `}</style>

      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
          isExiting ? 'splash-exit' : 'splash-enter'
        }`}
        style={{
          backgroundColor: data?.backgroundColor || '#000000',
          color: data?.textColor || '#ffffff',
        }}
      >
        {/* Skip Button */}
        {showSkip && data?.skipButton?.show && (
          <button
            onClick={handleSkip}
            className={`absolute text-sm px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 ${
              data.skipButton.position === 'top-left'
                ? 'top-4 left-4'
                : data.skipButton.position === 'top-right'
                  ? 'top-4 right-4'
                  : data.skipButton.position === 'bottom-left'
                    ? 'bottom-4 left-4'
                    : data.skipButton.position === 'bottom-right'
                      ? 'bottom-4 right-4'
                      : 'top-4 right-4' // default
            }`}
          >
            {data.skipButton.text || 'Skip'}
          </button>
        )}

        {/* Main Content */}
        <div className="flex flex-col items-center space-y-8 max-w-md text-center px-4">
          {/* Logo */}
          <div className="logo-animate">
            <div className="w-64 h-64 flex items-center justify-center">
              <Image
                src="/cIV logo.svg"
                alt="cIV Logo"
                width={280}
                height={168}
                priority
                className="w-full h-auto max-w-[400px]"
              />
            </div>
          </div>

          {/* Brand Name */}
          {data?.brandName && (
            <h1 className="text-4xl md:text-6xl font-bold text-animate">
              {data.brandName}
            </h1>
          )}

          {/* Tagline */}
          {data?.tagline && (
            <p className="text-lg md:text-xl text-opacity-80 tagline-animate">
              {data.tagline}
            </p>
          )}
        </div>

        {/* Loading Indicator */}
        <div className="absolute bottom-8 flex space-x-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-current opacity-50 animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
