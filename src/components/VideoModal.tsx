'use client';

import { useEffect, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  startTime?: number;
}

export function VideoModal({ isOpen, onClose, videoId, startTime }: VideoModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Handle ESC key press to close modal
  const handleEscKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscKey);

      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscKey);
      };
    }
  }, [isOpen, handleEscKey]);

  if (!isOpen || !mounted) return null;

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${
    startTime ? `&start=${startTime}` : ''
  }`;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div className="relative w-full max-w-6xl mx-4 sm:mx-6 lg:mx-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 sm:-right-12 text-white hover:text-gray-300 transition-colors duration-200 p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label="Close video"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Video container with 16:9 aspect ratio */}
        <div
          className="relative w-full bg-black rounded-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
          style={{ paddingBottom: '56.25%' }}
          onClick={e => e.stopPropagation()}
        >
          <iframe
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
    </div>,
    document.body
  );
}

