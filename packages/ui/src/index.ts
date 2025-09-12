// UI Components Export
export { Button, buttonVariants } from './components/button';
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from './components/card';
export { CustomCursor } from './components/custom-cursor';
// export { ParticleTextEffect } from './components/particle-text-effect';

// Layout Components
export { AnnouncementBar } from './components/AnnouncementBar';
// export { default as SplashScreen } from './components/SplashScreen';

// Feature Components
export { HeroSection } from './components/HeroSection';
export { default as TestimonialSection } from './components/TestimonialSection';
export { ServicesSection } from './components/ServicesSection';
export { ProcessComparisonSection } from './components/ProcessComparisonSection';
export { HowToGetStartedSection } from './components/HowToGetStartedSection';
export { default as FAQSection } from './components/FAQSection';
export { default as FeaturedBlogSection } from './components/FeaturedBlogSection';
export { default as Footer } from './components/Footer';
export { Header } from './components/Header';

// Types
export type { ButtonProps } from './components/button';
export type { CardProps } from './components/card';

// Utilities (re-exported for convenience)
export { cn } from './utils/cn';

// Hooks (re-exported for convenience)
export { useGSAPHeader } from './hooks/useGSAPHeader';
export { useParallax, useSectionParallax } from './hooks/useParallax';

// Hook Types
export type { HeaderState } from './hooks/useGSAPHeader';
export type { ParallaxOptions } from './hooks/useParallax';
