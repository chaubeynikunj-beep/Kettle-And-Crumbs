import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryPhoto } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const current = photos[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-dark-surface/90 backdrop-blur-sm backdrop-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery photo viewer"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container text-warm-ivory flex items-center justify-center hover:bg-dark-surface-container-high transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container/90 text-warm-ivory flex items-center justify-center hover:bg-dark-surface-container-high transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container/90 text-warm-ivory flex items-center justify-center hover:bg-dark-surface-container-high transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}

      <div
        className="max-w-5xl w-full flex flex-col gap-4 modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/10] w-full rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
          <ResilientImage
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-cover"
            loading="eager"
            fallbackLabel={current.caption}
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-warm-ivory px-1">
          <p className="font-body text-body-md text-champagne-beige">{current.caption}</p>
          <div className="font-label text-label-md text-soft-gold whitespace-nowrap tabular-nums">
            {current.location} · {activeIndex + 1} / {photos.length}
          </div>
        </div>
      </div>
    </div>
  );
}
