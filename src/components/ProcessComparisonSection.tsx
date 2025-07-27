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
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    title: '4-8 WEEKS',
    description: 'Sequential manual processes causing bottlenecks',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  {
    id: 2,
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
    title: '5-10 FTEs',
    description: 'Teams drowning in documentation tasks',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    id: 3,
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: '$50K-$200K',
    description: 'Hidden costs from rework and delays',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  {
    id: 4,
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    title: '12-24% ERRORS',
    description: 'Manual audit preparation taking weeks',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: 5,
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
    title: 'COMPLETE RE-VALIDATION',
    description: 'Linear scaling and knowledge loss',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
  },
];

const newProcess: ProcessStep[] = [
  {
    id: 1,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: '2-8 HOURS',
    description: 'Parallel AI execution across all test cases',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 2,
    icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    title: '1 PERSON',
    description: '95% reduction in manual effort',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    id: 3,
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    title: '90%+ SAVINGS',
    description: 'ROI in less than 3 months',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
  },
  {
    id: 4,
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    title: '99.8% ACCURACY',
    description: 'Zero audit findings reported by clients',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
  },
  {
    id: 5,
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    title: 'SMART RE-VALIDATION',
    description: 'Unlimited scalability with cloud architecture',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
  },
];

// Mobile Process Step Component
function MobileProcessStep({
  step,
  index,
  isNew = false,
}: {
  step: ProcessStep;
  index: number;
  isNew?: boolean;
}) {
  return (
    <div className="flex items-start space-x-4 p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
      {/* Step Number */}
      <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
        <span className="text-sm font-semibold text-gray-600">{index + 1}</span>
      </div>

      {/* Icon */}
      <div
        className={`flex-shrink-0 w-12 h-12 ${step.bgColor} rounded-lg flex items-center justify-center`}
      >
        <svg
          className={`w-6 h-6 ${step.color}`}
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

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3
          className={`font-bold text-sm mb-1 ${isNew ? 'text-green-800' : 'text-red-800'}`}
        >
          {step.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
}

// Desktop Process Step Component (existing)
function ProcessStep({ step }: { step: ProcessStep }) {
  return (
    <div className="flex flex-col items-center mb-4 sm:mb-8">
      {/* Icon Circle - Responsive sizing */}
      <div
        className={`relative w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 ${step.bgColor} rounded-full flex items-center justify-center mb-2 sm:mb-4 transition-all duration-300 hover:scale-110 hover:shadow-lg group cursor-pointer border-2 sm:border-4 border-white shadow-md`}
      >
        <svg
          className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 ${step.color} transition-all duration-300 group-hover:scale-110`}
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

      {/* Title - Responsive font sizing */}
      <h3 className="text-gray-900 font-bold text-xs sm:text-sm mb-1 sm:mb-2 text-center leading-tight">
        {step.title}
      </h3>

      {/* Description - Better mobile readability */}
      <p className="text-gray-600 text-xs text-center leading-relaxed max-w-[100px] sm:max-w-[120px]">
        {step.description}
      </p>
    </div>
  );
}

export function ProcessComparisonSection() {
  const parallaxRef = useSectionParallax('process');
  const [showNewProcess, setShowNewProcess] = useState(false);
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
      className="bg-gradient-to-br from-purple-50 via-white to-purple-100 py-16 sm:py-20 relative overflow-hidden"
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
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight px-4 sm:px-0">
            Before & After cIV
            <span className="block text-purple-600 mt-2">Transformation</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
            See how cIV transforms traditional validation bottlenecks into
            lightning-fast, AI-powered processes that deliver{' '}
            <strong>83% average time savings</strong>
          </p>
        </div>

        {/* Mobile View - Toggle Cards */}
        <div className="block md:hidden">
          {/* Toggle Buttons */}
          <div className="flex bg-white/80 backdrop-blur-sm rounded-2xl p-1 mb-8 shadow-sm border border-gray-200">
            <button
              onClick={() => setShowNewProcess(false)}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 ${
                !showNewProcess
                  ? 'bg-red-500 text-white shadow-md transform scale-[1.02]'
                  : 'text-red-600 hover:bg-red-50'
              }`}
              aria-pressed={!showNewProcess}
              aria-label="Show traditional process"
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Traditional Process
              </span>
            </button>
            <button
              onClick={() => setShowNewProcess(true)}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 ${
                showNewProcess
                  ? 'bg-green-500 text-white shadow-md transform scale-[1.02]'
                  : 'text-green-600 hover:bg-green-50'
              }`}
              aria-pressed={showNewProcess}
              aria-label="Show cIV AI process"
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                cIV AI Process
              </span>
            </button>
          </div>

          {/* Process Cards */}
          <div
            className="relative min-h-[700px] mb-4"
            role="tabpanel"
            aria-label={
              showNewProcess
                ? 'cIV AI Process steps'
                : 'Traditional process steps'
            }
          >
            {/* Traditional Process */}
            <div
              className={`absolute inset-0 transition-all duration-500 transform ${
                !showNewProcess
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-4 pointer-events-none'
              }`}
            >
              <div className="space-y-4 pb-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-red-800 mb-2">
                    Traditional Validation Process
                  </h3>
                  <p className="text-red-600 text-sm">
                    Slow, manual, and error-prone
                  </p>
                </div>
                {oldProcess.map((step, index) => (
                  <MobileProcessStep
                    key={step.id}
                    step={step}
                    index={index}
                    isNew={false}
                  />
                ))}
              </div>
            </div>

            {/* cIV AI Process */}
            <div
              className={`absolute inset-0 transition-all duration-500 transform ${
                showNewProcess
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-4 pointer-events-none'
              }`}
            >
              <div className="space-y-4 pb-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-green-800 mb-2">
                    cIV AI-Powered Process
                  </h3>
                  <p className="text-green-600 text-sm">
                    Fast, automated, and highly accurate
                  </p>
                </div>
                {newProcess.map((step, index) => (
                  <MobileProcessStep
                    key={step.id}
                    step={step}
                    index={index}
                    isNew={true}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Stats */}
          <div className="mt-12 text-center space-y-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg
                  className="w-5 h-5 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <span className="text-purple-600 font-bold text-lg">
                  Bottom Line
                </span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                <strong>83% average time savings</strong> translates to faster
                drug manufacturing and more lives saved
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-1">
                <svg
                  className="w-4 h-4 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-green-600 font-semibold text-sm">
                  Client Satisfaction
                </span>
              </div>
              <p className="text-green-700 text-sm">
                <strong>100% of cIV clients</strong> continue using the platform
                year after year
              </p>
            </div>
          </div>
        </div>

        {/* Desktop View - Existing Slider */}
        <div className="hidden md:block">
          {/* Process Comparison Slider */}
          <div
            ref={sliderRef}
            className="comparison-slider relative h-80 sm:h-96 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg bg-white/80 backdrop-blur-sm cursor-col-resize select-none mx-auto"
            style={{ width: 'min(95vw, 900px)' }}
            onMouseDown={sliderMouseDown}
            onMouseUp={sliderMouseUp}
            onMouseLeave={sliderMouseLeave}
            onTouchStart={sliderMouseDown}
            onTouchEnd={sliderMouseUp}
          >
            {/* Before (Old Process) - Base Layer */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50">
              <div className="h-full flex items-center justify-center px-2 sm:px-4 lg:px-8">
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4 lg:gap-6 pointer-events-none select-none w-full max-w-4xl">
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
                className="absolute top-0 right-0 h-full flex items-center justify-center px-2 sm:px-4 lg:px-8"
                style={{
                  width: 'min(95vw, 900px)', // Same width as parent slider
                }}
              >
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4 lg:gap-6 pointer-events-none select-none w-full max-w-4xl">
                  {newProcess.map(step => (
                    <ProcessStep key={step.id} step={step} />
                  ))}
                </div>
              </div>
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 bg-red-600/80 text-white px-3 py-1 rounded-full text-sm font-semibold z-30 opacity-0 hover:opacity-100 transition-opacity duration-250 pointer-events-none select-none label-before">
              Traditional Process
            </span>
            <span className="absolute top-4 right-4 bg-green-600/80 text-white px-3 py-1 rounded-full text-sm font-semibold z-30 opacity-0 hover:opacity-100 transition-opacity duration-250 pointer-events-none select-none label-after">
              cIV AI Process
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

          {/* Desktop Instructions */}
          <div className="text-center mt-6 sm:mt-8 px-4 sm:px-0">
            <p className="text-gray-500 text-sm">
              ← Drag to see the validation transformation →
            </p>
            <div className="mt-4 text-center space-y-3 sm:space-y-2">
              <p className="text-purple-600 font-semibold text-base sm:text-lg flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <span className="text-center">
                  Bottom Line:{' '}
                  <span className="text-gray-700">
                    83% average time savings translates to faster drug
                    manufacturing and more lives saved
                  </span>
                </span>
              </p>
              <p className="text-green-600 font-medium text-sm mt-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  <strong>100% of cIV clients</strong> continue using the
                  platform year after year
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
