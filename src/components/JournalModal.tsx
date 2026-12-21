import { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';
import { ShareButtons } from './ShareButtons';

interface JournalModalProps {
  isOpen: boolean;
  initialArticleId?: string;
  onClose: () => void;
  onNavigate?: (href: string) => void;
}

export function JournalModal({
  isOpen,
  initialArticleId,
  onClose,
  onNavigate,
}: JournalModalProps) {
  const [selectedId, setSelectedId] = useState(
    initialArticleId ?? JOURNAL_ARTICLES[0].id
  );

  useEffect(() => {
    if (initialArticleId) {
      setSelectedId(initialArticleId);
    }
  }, [initialArticleId, isOpen]);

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

  if (!isOpen) return null;

  const activeArticle =
    JOURNAL_ARTICLES.find((a) => a.id === selectedId) ?? JOURNAL_ARTICLES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-surface/70 backdrop-blur-[2px] backdrop-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="journal-modal-title"
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-xl bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b border-light-outline-variant flex items-start justify-between gap-4 bg-light-surface-container-low">
          <div>
            <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
              The Kettle Journal
            </span>
            <h2
              id="journal-modal-title"
              className="font-headline text-headline-md text-light-on-surface mt-1"
            >
              Notes from the Bar &amp; Kitchen
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-bright text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Article Selector */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-light-outline-variant bg-light-surface-container-low/60 divide-y divide-light-outline-variant">
            {JOURNAL_ARTICLES.map((article) => {
              const isSelected = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedId(article.id)}
                  className={`w-full text-left p-5 sm:p-6 transition-colors ${
                    isSelected
                      ? 'bg-light-surface-bright text-light-on-surface'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <div className="flex items-center gap-2 font-label text-label-md text-gold-deep">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface mt-1.5 leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-2 line-clamp-2">
                    {article.excerpt}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Essay */}
          <article className="lg:col-span-8 p-6 sm:p-8 flex flex-col gap-6">
            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <ResilientImage
                src={activeArticle.coverImage}
                alt={activeArticle.coverAlt}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                fallbackLabel={activeArticle.title}
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 font-label text-label-md text-gold-deep">
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">
                {activeArticle.title}
              </h3>
            </div>

            <div className="space-y-4 font-body text-body-lg text-light-on-surface-variant max-w-prose">
              {activeArticle.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-light-outline-variant flex flex-col gap-4">
              <div className="font-body text-body-sm text-light-on-surface-variant">
                Topics: {activeArticle.keywords.join(' · ')}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <ShareButtons
                  title={activeArticle.title}
                  anchor={`#blog-${activeArticle.slug}`}
                />

                <a
                  href={activeArticle.relatedAnchor.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate?.(activeArticle.relatedAnchor.href);
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-gold-deep transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{activeArticle.relatedAnchor.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
