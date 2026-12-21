import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { SignatureItem, formatINR } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface ItemDetailModalProps {
  item: SignatureItem | null;
  onClose: () => void;
  onReserveClick: () => void;
  onOpenMenu: (category: SignatureItem['category']) => void;
}

export function ItemDetailModal({
  item,
  onClose,
  onReserveClick,
  onOpenMenu,
}: ItemDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-surface/70 backdrop-blur-[2px] backdrop-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface border border-light-outline-variant shadow-2xl modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-light-surface-container">
            <ResilientImage
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover"
              loading="eager"
              fallbackLabel={item.name}
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                    {item.categoryLabel} · {item.isVegetarian ? 'Vegetarian' : 'House Special'}
                  </span>
                  <h2
                    id="item-detail-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    {item.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close item details"
                  className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-baseline justify-between pb-4 border-b border-light-outline-variant">
                <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                  {formatINR(item.price)}
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {item.servingNote}
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                {item.description}
              </p>

              <div className="flex flex-col gap-2">
                <h3 className="font-label text-label-md text-gold-deep uppercase tracking-wider">
                  Tasting Notes
                </h3>
                <p className="font-body text-body-md text-light-on-surface">
                  {item.tastingNotes.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-label text-label-md text-gold-deep uppercase tracking-wider">
                  Crafted With
                </h3>
                <ul className="space-y-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {item.ingredients.map((ing) => (
                    <li key={ing} className="flex items-start gap-2">
                      <span className="text-soft-gold mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant/60">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Available preferences: {item.customizationOptions.join(' · ')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReserveClick();
                }}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap hover:bg-espresso-muted transition-colors"
              >
                Reserve a Table
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMenu(item.category);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container-high transition-colors"
              >
                See Category Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
