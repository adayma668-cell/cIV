'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useSectionParallax } from '@/hooks/useParallax';

interface ProcessStep {
  id: number;
  icon: string;
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

const oldProcess: ProcessStep[] = [
  {
    id: 1,
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    title: 'MANUAL BOOKING',
    description: 'Paper forms and phone calls',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  {
    id: 2,
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'CASH PAYMENTS',
    description: 'Manual invoices and receipts',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    id: 3,
    icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z',
    title: 'PHYSICAL KEYS',
    description: 'Lost keys and security risks',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  {
    id: 4,
    icon: 'M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m4 0h2a2 2 0 002-2V7a2 2 0 00-2-2h-2m-4 0V3a2 2 0 012-2h2a2 2 0 012 2v2m-4 0h4',
    title: 'SPREADSHEETS',
    description: 'Manual data entry errors',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: 5,
    icon: 'M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'REACTIVE SUPPORT',
    description: 'Problems after they occur',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
  },
];

const newProcess: ProcessStep[] = [
  {
    id: 1,
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    title: 'SMART BOOKING',
    description: 'AI-powered instant reservations',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 2,
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
    title: 'AUTO BILLING',
    description: 'Seamless digital transactions',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    id: 3,
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    title: 'KEYLESS ACCESS',
    description: 'Mobile-based secure entry',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
  },
  {
    id: 4,
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'REAL-TIME ANALYTICS',
    description: 'Data-driven insights',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
  },
  {
    id: 5,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'PROACTIVE AI',
    description: 'Prevents issues before they happen',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
  },
];

function ProcessStep({ step }: { step: ProcessStep }) {
  return (
    <div className="flex flex-col items-center mb-8">
      {/* Icon Circle */}
      <div
        className={`relative w-20 h-20 ${step.bgColor} rounded-full flex items-center justify-center mb-4 transition-all duration-300 hover:scale-110 hover:shadow-lg group cursor-pointer border-4 border-white shadow-md`}
      >
        <svg
          className={`w-8 h-8 ${step.color} transition-all duration-300 group-hover:scale-110`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={step.icon}
          />
        </svg>
      </div>

      {/* Title */}
      <h3 className="text-gray-900 font-bold text-sm mb-2 text-center">
        {step.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-xs text-center leading-relaxed max-w-[120px]">
        {step.description}
      </p>
    </div>
  );
}

export function ProcessComparisonSection() {
  const parallaxRef = useSectionParallax('process');
  const [isSliderLocked, setIsSliderLocked] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  const sliderMouseMove = useCallback(
    (event: MouseEvent | React.MouseEvent | TouchEvent) => {
      if (
        isSliderLocked ||
        !sliderRef.current ||
        !imageWrapperRef.current ||
        !handleRef.current
      )
        return;

      const slider = sliderRef.current;
      const imageWrapper = imageWrapperRef.current;
      const handle = handleRef.current;

      // Get mouse position relative to slider
      const sliderRect = slider.getBoundingClientRect();
      const sliderWidth = slider.clientWidth;

      // Handle both mouse and touch events
      let clientX: number;
      if ('touches' in event && event.touches.length > 0) {
        clientX = event.touches[0].clientX;
      } else if ('clientX' in event) {
        clientX = event.clientX;
      } else {
        return;
      }

      let mouseX = clientX - sliderRect.left;

      // Clamp mouseX within slider bounds
      mouseX = Math.max(0, Math.min(mouseX, sliderWidth));

      // Adjust image wrapper width (controls how much "after" content is visible)
      // When mouseX is 0 (far left), show 100% "after" content
      // When mouseX is sliderWidth (far right), show 0% "after" content
      const afterWidth = ((sliderWidth - mouseX) / sliderWidth) * 100;
      imageWrapper.style.width = `${afterWidth.toFixed(4)}%`;

      // Adjust handle position - center it on the mouseX position
      const handleWidth = handle.clientWidth;
      handle.style.left = `${mouseX - handleWidth / 2}px`;
    },
    [isSliderLocked]
  );

  const sliderMouseDown = (event: React.MouseEvent | React.TouchEvent) => {
    setIsSliderLocked(false);
    sliderMouseMove(event.nativeEvent);
  };

  const sliderMouseUp = () => {
    setIsSliderLocked(true);
  };

  const sliderMouseLeave = () => {
    setIsSliderLocked(false);
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const handleMouseMove = (e: MouseEvent) => sliderMouseMove(e);
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      sliderMouseMove(e);
    };

    slider.addEventListener('mousemove', handleMouseMove);
    slider.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      slider.removeEventListener('mousemove', handleMouseMove);
      slider.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isSliderLocked, sliderMouseMove]);

  return (
    <section
      ref={parallaxRef}
      className="bg-gradient-to-br from-purple-50 via-white to-purple-100 py-20 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
      </div>

      {/* Process Gradient Effect */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full opacity-30"
          style={{
            background: `
              radial-gradient(ellipse at center, 
                hsla(161, 66%, 62%, 0.6) 0%, 
                hsla(161, 66%, 62%, 0.4) 15%, 
                hsla(220, 97%, 30%, 0.3) 35%, 
                hsla(220, 97%, 30%, 0.2) 50%, 
                hsla(161, 66%, 62%, 0.1) 65%, 
                hsla(220, 97%, 30%, 0.05) 75%, 
                transparent 85%
              )
            `,
            filter: 'blur(0.5px)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Transform Your Workflow
            <span className="block text-purple-600 mt-2">
              From Chaos to Clarity
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            See the dramatic difference between traditional co-working
            management and our streamlined solution. Drag to compare before and
            after.
          </p>
        </div>

        {/* Process Comparison Slider */}
        <div
          ref={sliderRef}
          className="comparison-slider relative h-96 rounded-2xl overflow-hidden shadow-lg bg-white/80 backdrop-blur-sm cursor-col-resize select-none mx-auto"
          style={{ width: 'min(90vw, 900px)' }}
          onMouseDown={sliderMouseDown}
          onMouseUp={sliderMouseUp}
          onMouseLeave={sliderMouseLeave}
          onTouchStart={sliderMouseDown}
          onTouchEnd={sliderMouseUp}
        >
          {/* Before (Old Process) - Base Layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50">
            <div className="h-full flex items-center justify-center px-4 sm:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 pointer-events-none select-none w-full max-w-4xl">
                {oldProcess.map(step => (
                  <ProcessStep key={step.id} step={step} />
                ))}
              </div>
            </div>
          </div>

          {/* After (New Process) - Overlay Wrapper */}
          <div
            ref={imageWrapperRef}
            className="absolute top-0 right-0 h-full bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden z-10"
            style={{
              width: '50%',
              transform: 'translateZ(0px)', // Firefox bug fix
            }}
          >
            {/* Content positioned to match the base layer exactly */}
            <div
              className="absolute top-0 right-0 h-full flex items-center justify-center px-4 sm:px-8"
              style={{
                width: 'min(90vw, 900px)', // Same width as parent slider
              }}
            >
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 pointer-events-none select-none w-full max-w-4xl">
                {newProcess.map(step => (
                  <ProcessStep key={step.id} step={step} />
                ))}
              </div>
            </div>
          </div>

          {/* Labels */}
          <span className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold z-30 opacity-0 hover:opacity-100 transition-opacity duration-250 pointer-events-none select-none label-before">
            Before
          </span>
          <span className="absolute top-4 right-4 bg-green-600/80 text-white px-3 py-1 rounded-full text-sm font-semibold z-30 opacity-0 hover:opacity-100 transition-opacity duration-250 pointer-events-none select-none label-after">
            After
          </span>

          {/* Slider Handle */}
          <div
            ref={handleRef}
            className="absolute top-0 h-full flex flex-col justify-center items-center pointer-events-none select-none z-20"
            style={{
              width: '50px',
              left: 'calc(50% - 25px)', // Initial center position
            }}
          >
            {/* Top Line */}
            <div className="w-0.5 flex-grow bg-white shadow-sm"></div>

            {/* Handle Circle */}
            <div className="w-12 h-12 border-2 border-white bg-white rounded-full flex items-center justify-center shadow-lg">
              <div className="flex items-center justify-evenly w-6">
                {/* Left Arrow */}
                <svg
                  className="w-3 h-3 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                {/* Right Arrow */}
                <svg
                  className="w-3 h-3 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Line */}
            <div className="w-0.5 flex-grow bg-white shadow-sm"></div>
          </div>

          {/* Hover Effect for Labels */}
          <style jsx>{`
            .cursor-col-resize:hover .label-before,
            .cursor-col-resize:hover .label-after {
              opacity: 1;
            }
          `}</style>
        </div>

        {/* Bottom Instructions */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            ← Drag to compare before and after →
          </p>
        </div>
      </div>
    </section>
  );
}
