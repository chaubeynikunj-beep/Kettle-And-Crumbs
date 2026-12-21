import { useState, useEffect, useMemo } from 'react';
import { X, Search } from 'lucide-react';
import {
  FULL_MENU,
  MENU_CATEGORIES,
  MenuCategoryId,
  formatINR,
} from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface MenuModalProps {
  isOpen: boolean;
  initialCategory?: MenuCategoryId | 'all';
  onClose: () => void;
  onReserveClick: () => void;
}

export function MenuModal({
  isOpen,
  initialCategory = 'all',
  onClose,
  onReserveClick,
}: MenuModalProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>(initialCategory);
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_MENU.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (vegOnly && !item.isVegetarian) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, vegOnly, query]);

  if (!isOpen) return null;

  const groupedSections =
    activeCategory === 'all'
      ? MENU_CATEGORIES.map((cat) => ({
          ...cat,
          items: filteredItems.filter((item) => item.category === cat.id),
        })).filter((g) => g.items.length > 0)
      : MENU_CATEGORIES.filter((cat) => cat.id === activeCategory).map((cat) => ({
          ...cat,
          items: filteredItems,
        }));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-surface/70 backdrop-blur-[2px] backdrop-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-menu-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-light-outline-variant flex items-start justify-between gap-4 bg-light-surface-container-low">
          <div>
            <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
              Illustrative Launch Menu
            </span>
            <h2
              id="full-menu-modal-title"
              className="font-headline text-headline-md text-light-on-surface mt-1"
            >
              Kettle &amp; Crumbs Full Menu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full menu"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-bright text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 sm:px-8 py-4 border-b border-light-outline-variant flex flex-col gap-3 bg-light-surface">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coffees, matcha, sourdough..."
                className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-low pl-9 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((prev) => !prev)}
              aria-pressed={vegOnly}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full font-label text-label-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold ${
                vegOnly
                  ? 'bg-sage-deep text-warm-ivory border-sage-deep'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-sage-deep'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[3px] border ${
                  vegOnly ? 'border-warm-ivory' : 'border-sage-deep'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    vegOnly ? 'bg-warm-ivory' : 'bg-sage-deep'
                  }`}
                />
              </span>
              Vegetarian Only
            </button>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors ${
                activeCategory === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu List */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-headline text-headline-sm text-light-on-surface">
                No matching menu items found
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                Try clearing your search or switching menu categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setVegOnly(false);
                  setActiveCategory('all');
                }}
                className="mt-4 px-5 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-surface-container-high transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            groupedSections.map((section) => (
              <div key={section.id}>
                <div className="flex items-baseline justify-between pb-3 border-b border-light-outline-variant">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {section.label}
                  </h3>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    {section.items.length} items
                  </span>
                </div>
                <div className="divide-y divide-light-outline-variant/60">
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      className="py-4 flex items-center justify-between gap-4 sm:gap-6"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.alt}
                            width={72}
                            height={72}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                            fallbackLabel={item.name}
                          />
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[3px] border shrink-0 ${
                                item.isVegetarian ? 'border-sage-deep' : 'border-muted-sage-green'
                              }`}
                              title={item.isVegetarian ? 'Vegetarian' : 'Contains Poultry'}
                              aria-label={item.isVegetarian ? 'Vegetarian' : 'Contains Poultry'}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  item.isVegetarian ? 'bg-sage-deep' : 'bg-muted-sage-green'
                                }`}
                              />
                            </span>
                            <h4 className="font-title text-title-md text-light-on-surface">
                              {item.name}
                            </h4>
                            {item.note && (
                              <span className="font-label text-label-md text-gold-deep">
                                · {item.note}
                              </span>
                            )}
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xl">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                        {formatINR(item.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Prices in INR. Oat &amp; almond milk available across espresso and matcha pours.
          </p>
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
        </div>
      </div>
    </div>
  );
}
