'use client';

import Image from 'next/image';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import {
  AlertCircle,
  Clock,
  FileCheck,
  Shield,
  CheckCircle2,
  BarChart3,
  FileText,
  Settings,
  Layers,
  BookOpen,
  Monitor,
  Play,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mic2,
  Users,
  Calendar,
  ExternalLink,
  Download,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from 'lucide-react';
import { EbookDownloadForm } from '@/components/EbookDownloadForm';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { useState, useEffect, useRef } from 'react';

// Dummy feature images from web (Unsplash) - replace with final assets later
const FEATURE_IMAGES = {
  automation:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=600&fit=crop',
  compliance:
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=600&fit=crop',
  analytics:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop',
};

const SHORTS = [
  { videoId: 'NM7nNikYTJo', title: 'URS Generation' },
  { videoId: 'ORdoUe5XdA0', title: 'Test Plan Generation' },
  { videoId: 'y-owT2CbTI0', title: 'Test Script Execution' },
];

export default function UsecasePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementBarHeight, setAnnouncementBarHeight] = useState(48);
  const [activeStep, setActiveStep] = useState(0);
  const [activeInterface, setActiveInterface] = useState(0);
  const [activeShort, setActiveShort] = useState(0);
  const [isEbookModalOpen, setIsEbookModalOpen] = useState(false);
  const [ebookInterfaceName, setEbookInterfaceName] = useState<string>('');
  const stepRefs = useRef<(HTMLDivElement | null)[]>(Array(4).fill(null));
  const activeStepRef = useRef(0);
  const shortsContainerRef = useRef<HTMLDivElement>(null);
  const [isShortInView, setIsShortInView] = useState(false);
  const [isShortMuted, setIsShortMuted] = useState(true);
  const [isShortExpanded, setIsShortExpanded] = useState(false);

  // Sync ref with state
  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    const handleScroll = () => {
      const shouldBeScrolled = window.scrollY > 50;
      if (shouldBeScrolled !== isScrolled) {
        setIsScrolled(shouldBeScrolled);
      }
    };

    const updateAnnouncementBarHeight = () => {
      const announcementEl = document.querySelector(
        '[data-announcement-bar]'
      ) as HTMLElement;
      if (announcementEl) {
        const rect = announcementEl.getBoundingClientRect();
        const height = Math.max(rect.height, 48);
        if (height !== announcementBarHeight) {
          setAnnouncementBarHeight(height);
        }
      }
    };

    updateAnnouncementBarHeight();
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateAnnouncementBarHeight, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateAnnouncementBarHeight);
    };
  }, [isScrolled, announcementBarHeight]);

  // Scroll-based step highlighting with RAF throttling for smooth transitions
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveStep = () => {
      const refs = stepRefs.current;
      if (!refs || refs.length < 4 || refs.some(r => r === null)) return;

      const anchorY = window.innerHeight * 0.35;
      let closest = 0;
      let closestDist = Infinity;

      for (let i = 0; i < refs.length; i++) {
        const el = refs[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      }

      if (closest !== activeStepRef.current) {
        activeStepRef.current = closest;
        setActiveStep(closest);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        updateActiveStep();
        rafId = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const initTimeout = setTimeout(updateActiveStep, 300);

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(initTimeout);
    };
  }, []);

  // Intersection Observer: play short when in view
  useEffect(() => {
    const el = shortsContainerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsShortInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset mute when switching shorts
  useEffect(() => {
    setIsShortMuted(true);
  }, [activeShort]);

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar isScrolled={isScrolled} />
      <Header announcementBarHeight={announcementBarHeight} />

      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
            <div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"
              style={{ animationDelay: '2s' }}
            ></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Column - Content */}
              <div className="text-left space-y-6 md:space-y-8">
                {/* Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Transform Your
                  <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    Quality Operations
                  </span>
                </h1>

                {/* Description */}
                <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed max-w-xl">
                  Discover how our AI-powered solutions can revolutionize your
                  business operations. From pharmaceutical quality assurance to
                  enterprise compliance, explore real-world use cases that
                  deliver measurable results.
                </p>

                {/* CTA Button */}
                <div className="pt-4">
                  <a
                    href="https://www.continuousintelligence.ai/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl min-h-[56px]"
                  >
                    Explore Use Cases →
                  </a>
                </div>
              </div>

              {/* Right Column - Image */}
              <div className="relative">
                <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl w-full aspect-[4/3]">
                  <Image
                    src="/section images/heroimg.png"
                    alt="Transform your quality operations - Use cases"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Challenges Section - The Pain of Manual Validation */}
        <section className="bg-gradient-to-br from-blue-50/80 via-white to-purple-50/60 relative overflow-hidden py-16 md:py-20 lg:py-24">
          {/* Background decoration - subtle blurs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
            <div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
              style={{ animationDelay: '2s' }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Title and Description - matches other sections (Tag + Heading + Description) */}
            <div className="text-center mb-12 md:mb-16">
              {/* Tag - same pill style as Features, Process, Results, Benefits */}
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Challenges
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                The Pain of{' '}
                <span className="text-purple-600">Manual Validation</span>
              </h2>

              {/* Description - same as other sections */}
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Traditional validation processes are{' '}
                <span className="font-semibold text-gray-900">slow</span>,{' '}
                <span className="font-semibold text-gray-900">error-prone</span>
                , and{' '}
                <span className="font-semibold text-gray-900">costly</span> —
                holding your organization back from operational excellence.
              </p>
            </div>

            {/* Diamond / Cross Layout - 4 Cards */}
            <div className="flex flex-col items-center max-w-5xl mx-auto gap-6 md:gap-8">
              {/* Row 1 - Top Center Card: Time-Consuming */}
              <div className="w-full max-w-xs sm:max-w-sm md:max-w-md">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer lg:-rotate-1 lg:hover:rotate-0">
                  <div className="h-1.5 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-400" />
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors duration-300">
                      Time-Consuming Processes
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">
                      Manual validation cycles stretch across weeks and months,
                      creating bottlenecks that delay product launches and
                      critical milestones.
                    </p>
                    <div className="flex justify-end">
                      <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors duration-300">
                        <Clock className="w-6 h-6 text-purple-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2 - Left and Right Cards */}
              <div className="flex flex-col sm:flex-row w-full justify-between items-center sm:items-stretch gap-6 sm:gap-8">
                {/* Left Card: High Error Rates */}
                <div className="w-full max-w-xs sm:max-w-none sm:w-[46%]">
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer lg:-rotate-2 lg:hover:rotate-0 h-full">
                    <div className="h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-400" />
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors duration-300">
                        High Error Rates
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4">
                        Human-driven documentation introduces inconsistencies,
                        leading to frequent mistakes that compromise data
                        integrity and quality.
                      </p>
                      <div className="flex justify-end">
                        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                          <FileCheck className="w-6 h-6 text-blue-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Card: Compliance Risks */}
                <div className="w-full max-w-xs sm:max-w-none sm:w-[46%]">
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer lg:rotate-2 lg:hover:rotate-0 h-full">
                    <div className="h-1.5 bg-gradient-to-r from-purple-400 via-blue-500 to-purple-500" />
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors duration-300">
                        Compliance Risks
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4">
                        Navigating evolving regulatory frameworks with outdated
                        processes exposes organizations to audit failures and
                        costly penalties.
                      </p>
                      <div className="flex justify-end">
                        <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors duration-300">
                          <Shield className="w-6 h-6 text-purple-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3 - Bottom Center Card: Costly Rework */}
              <div className="w-full max-w-xs sm:max-w-sm md:max-w-md">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer lg:rotate-1 lg:hover:rotate-0">
                  <div className="h-1.5 bg-gradient-to-r from-blue-400 via-purple-500 to-blue-500" />
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors duration-300">
                      Costly Rework
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">
                      Late-stage errors cascade into expensive correction
                      cycles, significantly inflating project budgets and
                      extending timelines.
                    </p>
                    <div className="flex justify-end">
                      <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                        <AlertCircle className="w-6 h-6 text-blue-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
              style={{ animationDelay: '2s' }}
            ></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Section - Tag, Heading, CTA & Description */}
            <div className="mb-16 md:mb-20">
              {/* Tag */}
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Our Solutions
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Powerful Features for{' '}
                <span className="text-purple-600">Modern Validation</span>
              </h2>

              {/* CTA and Description Row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                {/* CTA Button */}
                <a
                  href="https://www.continuousintelligence.ai/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white font-bold py-3 px-6 rounded-full text-base transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl whitespace-nowrap"
                >
                  Get Started →
                </a>

                {/* Description */}
                <p className="text-lg text-gray-600 max-w-2xl">
                  Discover how our AI-powered platform transforms validation
                  workflows and accelerates your time-to-market while ensuring
                  full compliance.
                </p>
              </div>
            </div>

            {/* Features - Staggered Layout */}
            <div className="space-y-16 md:space-y-24">
              {/* Feature 1 - Text Left, Image Right */}
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center group">
                {/* Text Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                    Automated Validation Workflows
                  </h3>
                  <div className="space-y-3 text-gray-600 text-lg">
                    <p>
                      Streamline your validation processes with intelligent
                      automation that reduces manual effort by up to 90%.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-base">
                      <li>Pre-configured validation templates</li>
                      <li>Automated test execution and reporting</li>
                      <li>Real-time progress tracking</li>
                      <li>Comprehensive audit trail generation</li>
                    </ul>
                  </div>
                </div>

                {/* Dummy Image - Automation (dashboard/workflow) */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 group-hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={'/section images/featsecimg1.png'}
                    alt="Automated validation workflows"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Feature 2 - Image Left, Text Right */}
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center group">
                {/* Dummy Image - Compliance (documents/security) */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 group-hover:shadow-2xl transition-all duration-300 order-2 md:order-1">
                  <Image
                    src={'/section images/featsecimg2.png'}
                    alt="Compliance and security"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Text Content */}
                <div className="space-y-4 order-1 md:order-2">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                    Built-in Compliance & Security
                  </h3>
                  <div className="space-y-3 text-gray-600 text-lg">
                    <p>
                      Ensure regulatory compliance with built-in controls for
                      FDA 21 CFR Part 11, EU Annex 11, and GAMP 5 standards.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-base">
                      <li>Pre-configured compliance frameworks</li>
                      <li>Automated risk assessment</li>
                      <li>Secure data handling and encryption</li>
                      <li>Inspection-ready documentation</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Feature 3 - Text Left, Image Right */}
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center group">
                {/* Text Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                    Intelligent Analytics & Reporting
                  </h3>
                  <div className="space-y-3 text-gray-600 text-lg">
                    <p>
                      Gain actionable insights with AI-powered analytics that
                      help you make data-driven decisions and optimize your
                      validation processes.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-base">
                      <li>Real-time dashboards and metrics</li>
                      <li>Predictive analytics for risk assessment</li>
                      <li>Customizable report generation</li>
                      <li>Trend analysis and forecasting</li>
                    </ul>
                  </div>
                </div>

                {/* Dummy Image - Analytics (charts/data) */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-xl border border-gray-200/50 group-hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={'/section images/featsecimg3.png'}
                    alt="Analytics and reporting"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Procedure Section - How cIV Works */}
        <section className="bg-white relative overflow-visible py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Section - Tag, Title, Description (Centered) */}
            <div className="text-center mb-16 md:mb-20">
              {/* Tag */}
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Process
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                How <span className="text-purple-600">cIV Works?</span>
              </h2>

              {/* Description */}
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Our streamlined process transforms complex validation workflows
                into simple, automated steps that save time and ensure
                compliance.
              </p>
            </div>

            {/* Two-Column Layout: Sticky Image Left, Steps Right */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start relative">
              {/* Left Column - Sticky Image */}
              <div
                className="lg:sticky self-start"
                style={{
                  alignSelf: 'flex-start',
                  top: '30vh',
                  maxHeight: 'calc(100vh - 120px)',
                }}
              >
                <div className="relative">
                  {/* Dynamic Illustration Container - service-relevant visuals for each step */}
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-xl border border-gray-200 p-4 relative min-h-[500px] overflow-hidden">
                    {/* Step 1: Initial Assessment & Setup - System topology / node discovery */}
                    <div
                      className={`absolute inset-4 transition-all duration-500 ease-out ${
                        activeStep === 0
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                      aria-hidden={activeStep !== 0}
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        <svg
                          viewBox="0 0 320 300"
                          className="w-full"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Connection lines between nodes */}
                          <line
                            x1="160"
                            y1="60"
                            x2="70"
                            y2="150"
                            stroke="#c4b5fd"
                            strokeWidth="2"
                            strokeDasharray="6 3"
                          />
                          <line
                            x1="160"
                            y1="60"
                            x2="250"
                            y2="150"
                            stroke="#93c5fd"
                            strokeWidth="2"
                            strokeDasharray="6 3"
                          />
                          <line
                            x1="70"
                            y1="150"
                            x2="120"
                            y2="245"
                            stroke="#c4b5fd"
                            strokeWidth="2"
                            strokeDasharray="6 3"
                          />
                          <line
                            x1="250"
                            y1="150"
                            x2="200"
                            y2="245"
                            stroke="#93c5fd"
                            strokeWidth="2"
                            strokeDasharray="6 3"
                          />
                          <line
                            x1="120"
                            y1="245"
                            x2="200"
                            y2="245"
                            stroke="#a5b4fc"
                            strokeWidth="2"
                            strokeDasharray="6 3"
                          />
                          <line
                            x1="70"
                            y1="150"
                            x2="250"
                            y2="150"
                            stroke="#ddd6fe"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />

                          {/* Central node - cIV Platform */}
                          <circle cx="160" cy="60" r="32" fill="url(#grad1)" />
                          <text
                            x="160"
                            y="56"
                            textAnchor="middle"
                            fill="white"
                            fontSize="11"
                            fontWeight="bold"
                          >
                            cIV
                          </text>
                          <text
                            x="160"
                            y="70"
                            textAnchor="middle"
                            fill="white"
                            fontSize="8"
                          >
                            Platform
                          </text>

                          {/* Left node - ERP System */}
                          <rect
                            x="38"
                            y="125"
                            rx="10"
                            ry="10"
                            width="64"
                            height="50"
                            fill="#f3e8ff"
                            stroke="#a78bfa"
                            strokeWidth="1.5"
                          />
                          <text
                            x="70"
                            y="147"
                            textAnchor="middle"
                            fill="#7c3aed"
                            fontSize="9"
                            fontWeight="600"
                          >
                            ERP
                          </text>
                          <text
                            x="70"
                            y="159"
                            textAnchor="middle"
                            fill="#7c3aed"
                            fontSize="7"
                          >
                            System
                          </text>

                          {/* Right node - LIMS */}
                          <rect
                            x="218"
                            y="125"
                            rx="10"
                            ry="10"
                            width="64"
                            height="50"
                            fill="#dbeafe"
                            stroke="#60a5fa"
                            strokeWidth="1.5"
                          />
                          <text
                            x="250"
                            y="147"
                            textAnchor="middle"
                            fill="#2563eb"
                            fontSize="9"
                            fontWeight="600"
                          >
                            LIMS
                          </text>
                          <text
                            x="250"
                            y="159"
                            textAnchor="middle"
                            fill="#2563eb"
                            fontSize="7"
                          >
                            Lab Data
                          </text>

                          {/* Bottom-left node - QMS */}
                          <rect
                            x="88"
                            y="220"
                            rx="10"
                            ry="10"
                            width="64"
                            height="50"
                            fill="#f3e8ff"
                            stroke="#a78bfa"
                            strokeWidth="1.5"
                          />
                          <text
                            x="120"
                            y="242"
                            textAnchor="middle"
                            fill="#7c3aed"
                            fontSize="9"
                            fontWeight="600"
                          >
                            QMS
                          </text>
                          <text
                            x="120"
                            y="254"
                            textAnchor="middle"
                            fill="#7c3aed"
                            fontSize="7"
                          >
                            Quality
                          </text>

                          {/* Bottom-right node - DMS */}
                          <rect
                            x="168"
                            y="220"
                            rx="10"
                            ry="10"
                            width="64"
                            height="50"
                            fill="#dbeafe"
                            stroke="#60a5fa"
                            strokeWidth="1.5"
                          />
                          <text
                            x="200"
                            y="242"
                            textAnchor="middle"
                            fill="#2563eb"
                            fontSize="9"
                            fontWeight="600"
                          >
                            DMS
                          </text>
                          <text
                            x="200"
                            y="254"
                            textAnchor="middle"
                            fill="#2563eb"
                            fontSize="7"
                          >
                            Documents
                          </text>

                          {/* Scanning pulse rings around central node */}
                          <circle
                            cx="160"
                            cy="60"
                            r="40"
                            fill="none"
                            stroke="#a78bfa"
                            strokeWidth="1"
                            opacity="0.4"
                          >
                            <animate
                              attributeName="r"
                              values="36;52;36"
                              dur="3s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.5;0;0.5"
                              dur="3s"
                              repeatCount="indefinite"
                            />
                          </circle>

                          {/* Assessment checkmarks on nodes */}
                          <circle cx="95" cy="130" r="8" fill="#06C285" />
                          <path
                            d="M91 130 L94 133 L100 127"
                            stroke="white"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <circle cx="275" cy="130" r="8" fill="#06C285" />
                          <path
                            d="M271 130 L274 133 L280 127"
                            stroke="white"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                          />

                          {/* Gradient definitions */}
                          <defs>
                            <linearGradient
                              id="grad1"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#7c3aed" />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <p className="text-xs text-gray-400 mt-3 text-center font-medium tracking-wide">
                          Discovering & connecting your systems
                        </p>
                      </div>
                    </div>

                    {/* Step 2: Automated Validation Execution - AI agents running tests */}
                    <div
                      className={`absolute inset-4 transition-all duration-500 ease-out ${
                        activeStep === 1
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                      aria-hidden={activeStep !== 1}
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center gap-5">
                        {/* AI Agent hub */}
                        <div className="relative">
                          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                            <Settings className="w-10 h-10 text-white animate-[spin_8s_linear_infinite]" />
                          </div>
                          <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                          </div>
                        </div>

                        {/* Parallel test lanes */}
                        <div className="w-full space-y-3 mt-2">
                          {[
                            {
                              label: 'IQ - Installation Qualification',
                              progress: 100,
                              color: 'bg-green-500',
                            },
                            {
                              label: 'OQ - Operational Qualification',
                              progress: 82,
                              color: 'bg-purple-500',
                            },
                            {
                              label: 'PQ - Performance Qualification',
                              progress: 45,
                              color: 'bg-blue-500',
                            },
                          ].map((test, i) => (
                            <div
                              key={i}
                              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-gray-700">
                                  {test.label}
                                </span>
                                <span
                                  className="text-sm font-bold"
                                  style={{
                                    color:
                                      test.progress === 100
                                        ? '#06C285'
                                        : '#7c3aed',
                                  }}
                                >
                                  {test.progress === 100
                                    ? 'PASSED'
                                    : `${test.progress}%`}
                                </span>
                              </div>
                              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${test.color} transition-all duration-1000`}
                                  style={{ width: `${test.progress}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Test summary */}
                        <div className="flex items-center gap-6 mt-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <span className="text-sm text-gray-600 font-medium">
                              32 Passed
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
                            <span className="text-sm text-gray-600 font-medium">
                              13 Running
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Step 3: Real-Time Monitoring & Compliance - Live dashboard */}
                    <div
                      className={`absolute inset-4 transition-all duration-500 ease-out ${
                        activeStep === 2
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                      aria-hidden={activeStep !== 2}
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        {/* Live badge */}
                        <div className="flex items-center gap-2 mb-5">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-sm font-bold text-green-600 tracking-wider uppercase">
                            Live Monitoring
                          </span>
                        </div>

                        {/* Compliance gauge cards */}
                        <div className="w-full grid grid-cols-3 gap-3 mb-5">
                          {[
                            {
                              standard: 'FDA 21 CFR',
                              score: '100%',
                              icon: Shield,
                              color: 'text-purple-600',
                              bg: 'bg-purple-50',
                            },
                            {
                              standard: 'EU Annex 11',
                              score: '100%',
                              icon: Shield,
                              color: 'text-blue-600',
                              bg: 'bg-blue-50',
                            },
                            {
                              standard: 'GAMP 5',
                              score: '100%',
                              icon: Shield,
                              color: 'text-green-600',
                              bg: 'bg-green-50',
                            },
                          ].map((item, i) => (
                            <div
                              key={i}
                              className={`${item.bg} rounded-xl p-4 text-center border border-gray-100`}
                            >
                              <item.icon
                                className={`w-8 h-8 ${item.color} mx-auto mb-1.5`}
                              />
                              <div
                                className={`text-xl font-bold ${item.color}`}
                              >
                                {item.score}
                              </div>
                              <div className="text-xs text-gray-500 font-medium leading-tight mt-1">
                                {item.standard}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Audit trail feed */}
                        <div className="w-full bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <FileText className="w-5 h-5 text-gray-400" />
                            <span className="text-sm font-semibold text-gray-700">
                              Audit Trail
                            </span>
                          </div>
                          <div className="space-y-2.5">
                            {[
                              {
                                time: '14:32:01',
                                event: 'System validation check completed',
                                status: 'pass',
                              },
                              {
                                time: '14:31:45',
                                event: 'Data integrity verification passed',
                                status: 'pass',
                              },
                              {
                                time: '14:31:12',
                                event: 'Access control audit logged',
                                status: 'pass',
                              },
                            ].map((log, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-3 text-xs"
                              >
                                <span className="text-gray-400 font-mono w-16 shrink-0">
                                  {log.time}
                                </span>
                                <span className="text-gray-600 flex-1 truncate">
                                  {log.event}
                                </span>
                                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Step 4: Reporting & Continuous Improvement - Reports + trend */}
                    <div
                      className={`absolute inset-4 transition-all duration-500 ease-out ${
                        activeStep === 3
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                      aria-hidden={activeStep !== 3}
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center gap-5">
                        {/* Report document stack */}
                        <div className="relative w-full">
                          <div className="absolute top-2.5 left-3 right-3 h-full bg-purple-100 rounded-xl border border-purple-200" />
                          <div className="absolute top-1 left-1.5 right-1.5 h-full bg-purple-50 rounded-xl border border-purple-100" />
                          <div className="relative bg-white rounded-xl border border-gray-200 shadow-md p-5">
                            <div className="flex items-center gap-2 mb-4">
                              <FileText className="w-6 h-6 text-purple-600" />
                              <span className="text-base font-bold text-gray-800">
                                Validation Report
                              </span>
                              <span className="ml-auto text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-semibold">
                                Generated
                              </span>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">
                                  Tests Executed
                                </span>
                                <span className="font-bold text-gray-800">
                                  45 / 45
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Pass Rate</span>
                                <span className="font-bold text-green-600">
                                  100%
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-500">
                                  Compliance Score
                                </span>
                                <span className="font-bold text-purple-600">
                                  A+
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Improvement trend chart */}
                        <div className="w-full bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-semibold text-gray-700">
                              Efficiency Trend
                            </span>
                            <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                              <svg
                                className="w-3.5 h-3.5"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M6 9V3M6 3L3 6M6 3L9 6"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              +34%
                            </span>
                          </div>
                          <svg
                            viewBox="0 0 240 60"
                            className="w-full"
                            fill="none"
                          >
                            <path
                              d="M0 50 Q30 48 60 40 Q90 32 120 25 Q150 18 180 12 Q210 8 240 5"
                              stroke="url(#trendGrad)"
                              strokeWidth="2.5"
                              fill="none"
                              strokeLinecap="round"
                            />
                            <path
                              d="M0 50 Q30 48 60 40 Q90 32 120 25 Q150 18 180 12 Q210 8 240 5 L240 60 L0 60Z"
                              fill="url(#trendFill)"
                              opacity="0.15"
                            />
                            <defs>
                              <linearGradient
                                id="trendGrad"
                                x1="0"
                                y1="0"
                                x2="240"
                                y2="0"
                              >
                                <stop offset="0%" stopColor="#7c3aed" />
                                <stop offset="100%" stopColor="#06C285" />
                              </linearGradient>
                              <linearGradient
                                id="trendFill"
                                x1="0"
                                y1="0"
                                x2="240"
                                y2="0"
                              >
                                <stop offset="0%" stopColor="#7c3aed" />
                                <stop offset="100%" stopColor="#06C285" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <div className="flex justify-between mt-2 text-[10px] text-gray-400">
                            <span>Cycle 1</span>
                            <span>Cycle 2</span>
                            <span>Cycle 3</span>
                            <span>Cycle 4</span>
                            <span>Cycle 5</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Steps with Blue Line */}
              <div className="relative">
                {/* Purple Vertical Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200">
                  {/* Active Step Indicator */}
                  <div
                    className="absolute left-0 top-0 w-0.5 bg-purple-600 transition-all duration-500 ease-out"
                    style={{
                      height: `${((activeStep + 1) / 4) * 100}%`,
                    }}
                  />
                </div>

                {/* Steps */}
                <div className="space-y-12 md:space-y-16 pl-12 md:pl-16 pb-32 md:pb-40">
                  {/* Step 1 */}
                  <div
                    ref={el => {
                      stepRefs.current[0] = el;
                    }}
                    className="relative"
                  >
                    {/* Numbered Indicator */}
                    <div
                      className={`absolute -left-12 md:-left-16 top-0 w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        activeStep === 0
                          ? 'bg-purple-600 border-purple-600 shadow-lg scale-110'
                          : 'bg-white border-purple-300'
                      }`}
                    >
                      <span
                        className={`font-bold text-lg md:text-xl transition-colors duration-300 ${
                          activeStep === 0 ? 'text-white' : 'text-purple-600'
                        }`}
                      >
                        01
                      </span>
                    </div>

                    {/* Step Content */}
                    <div
                      className={`transition-all duration-300 ml-4 md:ml-6 ${
                        activeStep === 0
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-70 translate-x-2'
                      }`}
                    >
                      <h3
                        className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300 ${
                          activeStep === 0 ? 'text-gray-900' : 'text-gray-600'
                        }`}
                      >
                        Initial Assessment & Setup
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                        Our team conducts a comprehensive assessment of your
                        current validation processes and systems. We identify
                        key requirements, configure the platform to match your
                        specific needs, and set up automated workflows tailored
                        to your organization.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div
                    ref={el => {
                      stepRefs.current[1] = el;
                    }}
                    className="relative"
                  >
                    {/* Numbered Indicator */}
                    <div
                      className={`absolute -left-12 md:-left-16 top-0 w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        activeStep === 1
                          ? 'bg-purple-600 border-purple-600 shadow-lg scale-110'
                          : 'bg-white border-purple-300'
                      }`}
                    >
                      <span
                        className={`font-bold text-lg md:text-xl transition-colors duration-300 ${
                          activeStep === 1 ? 'text-white' : 'text-purple-600'
                        }`}
                      >
                        02
                      </span>
                    </div>

                    {/* Step Content */}
                    <div
                      className={`transition-all duration-300 ml-4 md:ml-6 ${
                        activeStep === 1
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-70 translate-x-2'
                      }`}
                    >
                      <h3
                        className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300 ${
                          activeStep === 1 ? 'text-gray-900' : 'text-gray-600'
                        }`}
                      >
                        Automated Validation Execution
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                        Once configured, cIV automatically executes validation
                        tests, monitors system performance, and generates
                        comprehensive reports. Our AI-powered agents work
                        continuously to ensure all validation requirements are
                        met without manual intervention.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div
                    ref={el => {
                      stepRefs.current[2] = el;
                    }}
                    className="relative"
                  >
                    {/* Numbered Indicator */}
                    <div
                      className={`absolute -left-12 md:-left-16 top-0 w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        activeStep === 2
                          ? 'bg-purple-600 border-purple-600 shadow-lg scale-110'
                          : 'bg-white border-purple-300'
                      }`}
                    >
                      <span
                        className={`font-bold text-lg md:text-xl transition-colors duration-300 ${
                          activeStep === 2 ? 'text-white' : 'text-purple-600'
                        }`}
                      >
                        03
                      </span>
                    </div>

                    {/* Step Content */}
                    <div
                      className={`transition-all duration-300 ml-4 md:ml-6 ${
                        activeStep === 2
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-70 translate-x-2'
                      }`}
                    >
                      <h3
                        className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300 ${
                          activeStep === 2 ? 'text-gray-900' : 'text-gray-600'
                        }`}
                      >
                        Real-Time Monitoring & Compliance
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                        The platform continuously monitors your systems, tracks
                        compliance metrics, and alerts you to any potential
                        issues. All activities are logged with complete audit
                        trails, ensuring you're always inspection-ready.
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div
                    ref={el => {
                      stepRefs.current[3] = el;
                    }}
                    className="relative"
                  >
                    {/* Numbered Indicator */}
                    <div
                      className={`absolute -left-12 md:-left-16 top-0 w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        activeStep === 3
                          ? 'bg-purple-600 border-purple-600 shadow-lg scale-110'
                          : 'bg-white border-purple-300'
                      }`}
                    >
                      <span
                        className={`font-bold text-lg md:text-xl transition-colors duration-300 ${
                          activeStep === 3 ? 'text-white' : 'text-purple-600'
                        }`}
                      >
                        04
                      </span>
                    </div>

                    {/* Step Content */}
                    <div
                      className={`transition-all duration-300 ml-4 md:ml-6 ${
                        activeStep === 3
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-70 translate-x-2'
                      }`}
                    >
                      <h3
                        className={`text-xl md:text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300 ${
                          activeStep === 3 ? 'text-gray-900' : 'text-gray-600'
                        }`}
                      >
                        Reporting & Continuous Improvement
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                        Generate detailed validation reports, compliance
                        documentation, and analytics dashboards. Our platform
                        learns from each validation cycle, continuously
                        improving accuracy and efficiency for future processes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Applicable Interfaces Section */}
        <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
            <div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
              style={{ animationDelay: '2s' }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-10 md:mb-14">
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Applicable Interfaces
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Seamless{' '}
                <span className="text-purple-600">System Integration</span>
              </h2>

              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Our platform integrates effortlessly with the enterprise systems
                you already rely on — watch how cIV validates each interface in
                action.
              </p>
            </div>

            {/* Capsule Buttons Row */}
            <div className="flex justify-center mb-12 md:mb-16">
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {[
                  { name: 'JIRA', idx: 0 },
                  { name: 'ITSM', idx: 1 },
                  { name: 'AVEVA', idx: 2 },
                  { name: 'DevOps', idx: 3 },
                  { name: 'Litmos', idx: 4 },
                  { name: 'POKA', idx: 5 },
                  { name: 'Hyland', idx: 6 },
                ].map(item => (
                  <button
                    key={item.idx}
                    onClick={() => setActiveInterface(item.idx)}
                    className={`relative px-6 py-2.5 md:px-8 md:py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-400 focus:outline-none ${
                      activeInterface === item.idx
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] scale-105'
                        : 'bg-white border border-gray-200 text-gray-700 hover:border-purple-300 hover:shadow-[0_0_16px_rgba(124,58,237,0.2)] hover:text-purple-700'
                    }`}
                  >
                    {activeInterface === item.idx && (
                      <span className="absolute inset-0 rounded-full animate-pulse bg-gradient-to-r from-purple-600/20 to-blue-600/20" />
                    )}
                    <span className="relative">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Video Demo + Details Area */}
            <div className="relative">
              {/* Interface 0 - JIRA */}
              <div
                className={`transition-all duration-500 ${activeInterface === 0 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        JIRA Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                        <Settings className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        JIRA
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate JIRA project management and issue tracking
                      systems with automated test protocols covering workflow
                      validation, integration testing, and compliance
                      documentation for regulated environments.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Workflow & custom field validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          API integration & data integrity verification
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Complete audit trail & compliance documentation
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        Atlassian
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Jira Cloud
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        Jira Server
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('JIRA Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download JIRA E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 1 - ITSM */}
              <div
                className={`transition-all duration-500 ${activeInterface === 1 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-blue-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        ITSM Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                        <BarChart3 className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        ITSM
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate IT Service Management platforms with automated
                      test protocols covering incident management, change
                      control, asset tracking, and service catalog workflows for
                      regulatory compliance.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Incident & change management validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Workflow automation & approval chain testing
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Asset lifecycle & CMDB integrity verification
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        ServiceNow
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        BMC
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Ivanti
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('ITSM Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download ITSM E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 2 - AVEVA */}
              <div
                className={`transition-all duration-500 ${activeInterface === 2 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        AVEVA Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        AVEVA
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate AVEVA industrial software platforms including
                      SCADA, DCS, and process control systems with automated
                      test protocols for real-time monitoring, data integrity,
                      and GxP compliance.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Process control & HMI validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Historian data integrity & alarm management
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          21 CFR Part 11 & ISA-95 compliance
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        System Platform
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Historian
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        InTouch
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('AVEVA Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download AVEVA E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 3 - DevOps */}
              <div
                className={`transition-all duration-500 ${activeInterface === 3 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-blue-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        DevOps Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        DevOps
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate DevOps pipelines and CI/CD toolchains with
                      automated test protocols covering build automation,
                      deployment workflows, and infrastructure-as-code for
                      regulated software delivery.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          CI/CD pipeline & deployment validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Infrastructure & configuration testing
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Release management & audit trail verification
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Jenkins
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        Azure DevOps
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        GitLab
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('DevOps Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download DevOps E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 4 - Litmos */}
              <div
                className={`transition-all duration-500 ${activeInterface === 4 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        Litmos Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                        <Layers className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Litmos
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate Litmos Learning Management System with automated
                      test protocols covering course delivery, compliance
                      training tracking, certification management, and
                      regulatory training documentation.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Course delivery & completion tracking validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Compliance training & certification verification
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Audit trail & GxP training documentation
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        SAP Litmos
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        LMS
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        eLearning
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('Litmos Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download Litmos E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 5 - POKA */}
              <div
                className={`transition-all duration-500 ${activeInterface === 5 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-blue-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        POKA Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        POKA
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate POKA connected worker platform with automated
                      test protocols covering manufacturing training, standard
                      operating procedures, and shop-floor execution for GxP
                      compliance.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          SOP & work instruction validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Training completion & competency tracking
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Manufacturing execution & audit trail verification
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Connected Worker
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        Manufacturing
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Training
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('POKA Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download POKA E-book
                    </button>
                  </div>
                </div>
              </div>

              {/* Interface 6 - Hyland */}
              <div
                className={`transition-all duration-500 ${activeInterface === 6 ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-br from-gray-900 to-gray-800 group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 md:w-8 md:h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        Hyland Validation Demo
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40" />
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-6 left-6 w-32 h-2 bg-white/50 rounded" />
                      <div className="absolute top-12 left-6 w-48 h-2 bg-white/30 rounded" />
                      <div className="absolute top-24 left-6 right-6 bottom-6 border border-white/20 rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
                        <Monitor className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Hyland
                      </h3>
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      Validate Hyland content services and enterprise content
                      management platforms with automated workflows for document
                      management, electronic signatures, and regulatory
                      compliance.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Electronic signature & 21 CFR Part 11 compliance
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Version control & document lifecycle validation
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">
                          Content services & ECM workflow testing
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        OnBase
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        Content Suite
                      </span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        Alfresco
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEbookInterfaceName('Hyland Validation');
                        setIsEbookModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download Hyland E-book
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ebook Download Modal */}
        <EbookDownloadForm
          isOpen={isEbookModalOpen}
          onClose={() => {
            setIsEbookModalOpen(false);
            setEbookInterfaceName('');
          }}
          defaultUseCase={ebookInterfaceName}
        />

        {/* Results / KPI Section */}
        <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Section - Tag, Title, Description (Centered) */}
            <div className="text-center mb-12 md:mb-16">
              {/* Tag */}
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Results
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Results / <span className="text-purple-600">KPI Section</span>
              </h2>

              {/* Description */}
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                See the measurable impact of our AI-powered validation platform
                on your business operations and compliance outcomes.
              </p>
            </div>

            {/* KPI Cards - Three Cards Side by Side */}
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {/* KPI Card 1 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:bg-white/90 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="text-center">
                  {/* Metric */}
                  <div className="mb-4">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:to-blue-700 transition-all duration-300">
                      90%
                    </span>
                  </div>
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                    Faster Validation
                  </h3>
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    Reduce validation timelines from weeks to hours with
                    automated workflows and AI-powered execution.
                  </p>
                </div>
              </div>

              {/* KPI Card 2 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:bg-white/90 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="text-center">
                  {/* Metric */}
                  <div className="mb-4">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-green-700 transition-all duration-300">
                      100%
                    </span>
                  </div>
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                    Compliance Rate
                  </h3>
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    Achieve perfect compliance with built-in frameworks for FDA
                    21 CFR Part 11, EU Annex 11, and GAMP 5 standards.
                  </p>
                </div>
              </div>

              {/* KPI Card 3 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:bg-white/90 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="text-center">
                  {/* Metric */}
                  <div className="mb-4">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent group-hover:from-green-700 group-hover:to-purple-700 transition-all duration-300">
                      75%
                    </span>
                  </div>
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                    Cost Reduction
                  </h3>
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    Significantly lower validation costs through automation,
                    reducing manual effort and eliminating rework.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-white relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Section - Tag, Title, Description (Centered) */}
            <div className="text-center mb-12 md:mb-16">
              {/* Tag */}
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Advantages
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Benefits of <span className="text-purple-600">cIV</span>
              </h2>

              {/* Description */}
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the key advantages that make cIV the leading choice for
                pharmaceutical and life sciences companies seeking intelligent
                validation solutions.
              </p>
            </div>

            {/* Benefits Cards - 2x2 Grid */}
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {/* Benefit Card 1 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 group transform hover:scale-[1.02] origin-center">
                {/* Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  Reduced Time-to-Market
                </h3>
                {/* Description */}
                <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                  Accelerate your validation processes from weeks to hours with
                  automated workflows and AI-powered execution, getting your
                  products to market faster.
                </p>
                {/* Full-Width Image Container */}
                <div className="w-full rounded-xl bg-gradient-to-br from-purple-50 via-purple-100/50 to-blue-50 p-6 md:p-8">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center gap-3 group-hover:shadow-lg transition-shadow duration-300">
                      <svg
                        className="w-8 h-8 text-purple-600"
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
                      <span className="font-semibold text-gray-900">
                        90% Faster
                      </span>
                    </div>
                    {/* Animated connector line between 90% Faster and Time Saved */}
                    <div className="flex-1 h-1 min-w-[24px] rounded-full bg-gray-200 overflow-hidden">
                      <div className="benefit-connector-flow w-full h-full rounded-full" />
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center gap-3 group-hover:shadow-lg transition-shadow duration-300">
                      <svg
                        className="w-8 h-8 text-blue-600"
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
                      <span className="font-semibold text-gray-900">
                        Time Saved
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefit Card 3 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 group transform hover:scale-[1.02] origin-center">
                {/* Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  Cost Efficiency
                </h3>
                {/* Description */}
                <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                  Significantly reduce validation costs through automation,
                  eliminating manual effort and rework while maximizing your
                  return on investment.
                </p>
                {/* Full-Width Image Container */}
                <div className="w-full rounded-xl bg-gradient-to-br from-green-50 via-green-100/50 to-purple-50 p-6 md:p-8">
                  <div className="bg-white rounded-lg p-6 shadow-md">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-600">
                        Cost Reduction
                      </span>
                      <span className="cost-meter-percent text-2xl font-bold text-green-600">
                        75%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="cost-meter-fill h-full rounded-full"
                        style={{ width: '75%' }}
                      >
                        <div className="cost-meter-fill-inner" />
                        <span className="cost-meter-shine" aria-hidden />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-gray-600">
                          Manual Effort Saved
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900">85%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefit Card 2 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 group transform hover:scale-[1.02] origin-center">
                {/* Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  Enhanced Accuracy
                </h3>
                {/* Description */}
                <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                  Eliminate human errors with AI-powered validation that ensures
                  100% accuracy in compliance checks and reduces the risk of
                  costly mistakes.
                </p>
                {/* Full-Width Image Container */}
                <div className="w-full rounded-xl bg-gradient-to-br from-blue-50 via-blue-100/50 to-green-50 p-6 md:p-8">
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center justify-between transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <span className="font-medium text-gray-900">
                          Validation Tests
                        </span>
                      </div>
                      <span className="font-bold text-green-600">
                        100% Pass
                      </span>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center justify-between transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full" />
                        <span className="font-medium text-gray-900">
                          Compliance Checks
                        </span>
                      </div>
                      <span className="font-bold text-blue-600">
                        100% Accurate
                      </span>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center justify-between transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-purple-500 rounded-full" />
                        <span className="font-medium text-gray-900">
                          Error Rate
                        </span>
                      </div>
                      <span className="font-bold text-purple-600">0%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefit Card 4 */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 group transform hover:scale-[1.02] origin-center">
                {/* Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  Regulatory Compliance
                </h3>
                {/* Description */}
                <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                  Built-in compliance frameworks for FDA 21 CFR Part 11, EU
                  Annex 11, and GAMP 5 standards ensure you're always
                  inspection-ready.
                </p>
                {/* Full-Width Image Container */}
                <div className="w-full rounded-xl bg-gradient-to-br from-purple-50 via-purple-100/50 to-blue-50 p-6 md:p-8">
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center gap-3 transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <Shield className="w-6 h-6 text-purple-600" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">
                          FDA 21 CFR Part 11
                        </div>
                        <div className="text-sm text-gray-600">Compliant</div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center gap-3 transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <Shield className="w-6 h-6 text-blue-600" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">
                          EU Annex 11
                        </div>
                        <div className="text-sm text-gray-600">Compliant</div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md flex items-center gap-3 transition-transform duration-200 hover:scale-[1.03] origin-center cursor-default">
                      <Shield className="w-6 h-6 text-green-600" />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">
                          GAMP 5
                        </div>
                        <div className="text-sm text-gray-600">Compliant</div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LinkedIn Live Events Section */}
        <section className="bg-white relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  LinkedIn Live
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Industry Insights &{' '}
                <span className="text-purple-600">Expert Sessions</span>
              </h2>

              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Join our live sessions on LinkedIn where industry experts
                discuss validation best practices, compliance trends, and how
                cIV is transforming quality operations across pharma and life
                sciences.
              </p>
            </div>

            {/* Events + Speakers Layout */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
              {/* Left: Event Cards */}
              <div className="flex-1 space-y-6">
                {/* Event Card 1 - Featured */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="grid md:grid-cols-[280px_1fr]">
                    <div className="relative aspect-video md:aspect-square bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-7 h-7 text-white ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="px-2 py-1 bg-black/50 text-white text-[10px] font-medium rounded">
                          Recorded
                        </span>
                      </div>
                    </div>
                    <div className="p-5 md:p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-sm text-purple-600 font-medium mb-2">
                        <Calendar className="w-4 h-4" />
                        <span>Nov 15, 2024</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">
                        The Future of Computerized Validation
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
                        A deep dive into AI-powered validation, regulatory
                        updates, and practical implementation strategies for 21
                        CFR Part 11 compliance.
                      </p>
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700 transition-colors"
                      >
                        Watch Replay
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Event Cards 2 & 3 - Compact */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative aspect-video bg-gradient-to-br from-purple-800 to-blue-800 flex items-center justify-center">
                      <Play className="w-10 h-10 text-white/80 ml-1 group-hover:scale-110 transition-transform" />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded">
                        45 min
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-purple-600 font-medium mb-1">
                        Oct 22, 2024
                      </p>
                      <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-purple-700 transition-colors line-clamp-2">
                        GAMP 5 & Risk-Based Validation
                      </h4>
                      <a
                        href="#"
                        className="text-purple-600 text-xs font-semibold hover:underline"
                      >
                        Watch Replay →
                      </a>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative aspect-video bg-gradient-to-br from-blue-800 to-purple-800 flex items-center justify-center">
                      <Play className="w-10 h-10 text-white/80 ml-1 group-hover:scale-110 transition-transform" />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded">
                        52 min
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-purple-600 font-medium mb-1">
                        Sep 18, 2024
                      </p>
                      <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-purple-700 transition-colors line-clamp-2">
                        EU Annex 11: Practical Implementation
                      </h4>
                      <a
                        href="#"
                        className="text-purple-600 text-xs font-semibold hover:underline"
                      >
                        Watch Replay →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Speakers Section */}
              <div className="lg:w-72 shrink-0">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 md:p-6 sticky top-24">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-purple-600" />
                    <h3 className="font-bold text-gray-900">
                      Featured Speakers
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-5">
                    Industry experts who have hosted our LinkedIn Live sessions.
                  </p>
                  <div className="space-y-4">
                    {[
                      {
                        name: 'Sarah Mitchell',
                        role: 'VP Quality, Pharma Corp',
                        initials: 'SM',
                      },
                      {
                        name: 'James Chen',
                        role: 'Regulatory Affairs Lead',
                        initials: 'JC',
                      },
                      {
                        name: 'Emily Rodriguez',
                        role: 'Validation Consultant',
                        initials: 'ER',
                      },
                    ].map((speaker, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {speaker.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-gray-900 text-sm truncate">
                            {speaker.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {speaker.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm hover:text-purple-700 transition-colors"
                    >
                      <Mic2 className="w-4 h-4" />
                      Follow for upcoming events
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video & Shorts Section */}
        <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden py-16 md:py-24 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
            <div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
              style={{ animationDelay: '2s' }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <div className="mb-4 flex justify-center">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
                  Watch & Learn
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                See cIV in <span className="text-purple-600">Action</span>
              </h2>

              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Watch detailed walkthroughs and quick tips to understand how cIV
                transforms your validation workflows — from full demos to
                bite-sized insights.
              </p>
            </div>

            {/* Video + Shorts Layout - both sections match height */}
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">
              {/* Main Video - 75-80% width on desktop */}
              <div className="w-full lg:w-[78%]">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                  <iframe
                    src="https://www.youtube.com/embed/_gLFBXtVV_E?si=3RcmoamT39sYOYUs"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              </div>

              {/* Shorts Column - single card with autoplay on view, full height to match video */}
              <div
                className="w-full lg:w-[22%] flex flex-col min-h-0"
                ref={shortsContainerRef}
              >
                {/* Shorts Header */}
                <div className="flex items-center justify-between mb-4 shrink-0 w-full gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 rounded flex items-center justify-center">
                      <Play className="w-3 h-3 text-white ml-0.5" />
                    </div>
                    <span className="font-bold text-gray-900 text-sm">
                      Shorts
                    </span>
                  </div>
                  <a
                    href="https://www.youtube.com/@xLMContinuousTV/shorts"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#06C285] hover:bg-[#05A670] active:bg-[#048E5F] text-white font-semibold py-2 px-4 rounded-full text-xs transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg whitespace-nowrap"
                  >
                    Show more
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Single Short Card - fills full height to align with main video */}
                <div className="flex-1 flex flex-col gap-3 min-h-0">
                  <div className="relative rounded-xl overflow-hidden shadow-lg border border-gray-200 flex-1 min-h-0 bg-black">
                    {isShortInView ? (
                      <>
                        <iframe
                          key={`${activeShort}-${isShortMuted ? 'm' : 'u'}`}
                          src={`https://www.youtube.com/embed/${SHORTS[activeShort].videoId}?autoplay=1&mute=${isShortMuted ? 1 : 0}&playsinline=1`}
                          title={SHORTS[activeShort].title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                        />
                        {/* Unmute / Mute button overlay */}
                        <button
                          onClick={() => setIsShortMuted(m => !m)}
                          className="absolute bottom-3 left-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors"
                          aria-label={isShortMuted ? 'Unmute' : 'Mute'}
                        >
                          {isShortMuted ? (
                            <VolumeX className="w-5 h-5" />
                          ) : (
                            <Volume2 className="w-5 h-5" />
                          )}
                        </button>
                        {/* Expand button overlay */}
                        <button
                          onClick={() => setIsShortExpanded(true)}
                          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors"
                          aria-label="Expand short"
                        >
                          <Maximize2 className="w-5 h-5" />
                        </button>
                      </>
                    ) : (
                      <a
                        href={`https://youtube.com/shorts/${SHORTS[activeShort].videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative w-full h-full"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${SHORTS[activeShort].videoId}/hqdefault.jpg`}
                          alt={SHORTS[activeShort].title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                            <Play className="w-7 h-7 text-gray-900 ml-1" />
                          </div>
                        </div>
                      </a>
                    )}
                  </div>

                  {/* Title & Prev/Next Buttons */}
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <button
                      onClick={() =>
                        setActiveShort(prev =>
                          prev > 0 ? prev - 1 : SHORTS.length - 1
                        )
                      }
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-full text-xs transition-colors"
                      aria-label="Previous short"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <p
                      className="font-semibold text-gray-900 text-sm truncate flex-1 min-w-0 text-center px-1"
                      title={SHORTS[activeShort].title}
                    >
                      {SHORTS[activeShort].title}
                    </p>
                    <button
                      onClick={() =>
                        setActiveShort(prev =>
                          prev < SHORTS.length - 1 ? prev + 1 : 0
                        )
                      }
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full text-xs transition-colors"
                      aria-label="Next short"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Short Expand Popup - mobile-sized, closes on Esc/click outside/X */}
            <Dialog open={isShortExpanded} onOpenChange={setIsShortExpanded}>
              <DialogContent
                className="max-w-[360px] w-[95vw] max-h-[85vh] p-0 overflow-hidden bg-black border-0 shadow-2xl"
                showCloseButton={false}
              >
                <DialogTitle className="sr-only">
                  {SHORTS[activeShort].title} - YouTube Short
                </DialogTitle>
                {/* Custom X close button - positioned over video */}
                <DialogClose
                  className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </DialogClose>
                <div className="relative aspect-[9/16] w-full max-h-[min(640px,calc(85vh-60px))] mx-auto">
                  <iframe
                    key={`popup-${activeShort}`}
                    src={`https://www.youtube.com/embed/${SHORTS[activeShort].videoId}?autoplay=1&mute=0&playsinline=1`}
                    title={SHORTS[activeShort].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <div className="p-3 bg-black border-t border-white/10">
                  <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-0.5">
                    Now Playing
                  </p>
                  <p className="text-white font-semibold text-sm">
                    {SHORTS[activeShort].title}
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
