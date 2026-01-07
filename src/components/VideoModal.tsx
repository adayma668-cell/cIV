'use client';

import { useEffect, useCallback, useState, useRef, memo } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  startTime?: number;
}

// Memoized modal content for performance optimization
const ModalContent = memo(
  ({
    onClose,
    embedUrl,
    videoId,
    closeButtonRef,
  }: {
    onClose: () => void;
    embedUrl: string;
    videoId: string;
    closeButtonRef: React.RefObject<HTMLButtonElement | null>;
  }) => (
    <div className="relative w-full max-w-6xl mx-4 sm:mx-6 lg:mx-8">
      {/* Close button */}
      <button
        ref={closeButtonRef}
        onClick={onClose}
        className="absolute -top-12 right-0 sm:-right-12 text-white hover:text-gray-300 transition-colors duration-200 p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Close video"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Video container with 16:9 aspect ratio - using aspect-video for CSP compliance */}
      <div
        className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
        onClick={e => e.stopPropagation()}
      >
        <iframe
          key={videoId} // Force re-mount on video change
          className="absolute inset-0 w-full h-full"
          src={embedUrl}
          title="cIV - AI-Powered GxP Validation Platform Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Video title for accessibility */}
      <h2 id="video-modal-title" className="sr-only">
        cIV Platform Demo Video
      </h2>
    </div>
  )
);

ModalContent.displayName = 'ModalContent';

export function VideoModal({ isOpen, onClose, videoId, startTime }: VideoModalProps) {
  const [mounted, setMounted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Security: Validate YouTube video ID format (11 characters, alphanumeric, dash, underscore)
  const isValidYouTubeId = useCallback((id: string): boolean => {
    return /^[a-zA-Z0-9_-]{11}$/.test(id);
  }, []);

  // Security: Validate startTime is a positive integer
  const isValidStartTime = useCallback((time?: number): boolean => {
    return time === undefined || (Number.isInteger(time) && time >= 0);
  }, []);

  // Accessibility: Focus trap implementation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Tab') {
        const modalElement = modalRef.current;
        if (!modalElement) return;

        const focusableElements = modalElement.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    },
    []
  );

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Accessibility: Focus management
  useEffect(() => {
    if (isOpen && mounted) {
      // Store the currently focused element
      previousFocusRef.current = document.activeElement as HTMLElement;

      // Focus the close button after animation completes
      const focusTimeout = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 100);

      return () => {
        clearTimeout(focusTimeout);
        // Restore focus when closing
        previousFocusRef.current?.focus();
      };
    }
  }, [isOpen, mounted]);

  // Body scroll lock with proper cleanup to prevent memory leaks
  useEffect(() => {
    if (isOpen) {
      // Store previous overflow value to restore it properly
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleEscKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };

      document.addEventListener('keydown', handleEscKey);

      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleEscKey);
      };
    } else {
      // Ensure body scroll is restored when modal closes
      document.body.style.overflow = '';
    }

    // Always return a cleanup function to prevent memory leaks
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  // Security: Validate inputs before rendering to prevent XSS
  if (!isValidYouTubeId(videoId)) {
    console.error('Invalid YouTube video ID:', videoId);
    return null;
  }

  if (!isValidStartTime(startTime)) {
    console.error('Invalid start time:', startTime);
    return null;
  }

  // Safe to construct URL with validated inputs
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${
    startTime ? `&start=${startTime}` : ''
  }`;

  return createPortal(
    <div
      ref={modalRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <ModalContent
        onClose={onClose}
        embedUrl={embedUrl}
        videoId={videoId}
        closeButtonRef={closeButtonRef}
      />
    </div>,
    document.body
  );
}
