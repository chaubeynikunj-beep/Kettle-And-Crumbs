import { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';

interface SeoOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ON_PAGE_ITEMS = [
  {
    number: '01',
    title: 'Title Tag',
    detail: 'Kettle & Crumbs — Specialty Coffee, Matcha & Indian Café (56 characters, branded).',
  },
  {
    number: '02',
    title: 'Meta Description & Meta Text',
    detail: '153-character summary, keywords, author, robots index directives, and theme-color meta tags.',
  },
  {
    number: '03',
    title: 'Semantic Headings (H1–H3)',
    detail: 'Single H1 hero headline, structured H2 section landmarks, and H3 card & blog titles.',
  },
  {
    number: '04',
    title: 'Descriptive Anchor Links',
    detail: 'Internal jump links to #collections, #signature, #fusion-kitchen, #art-of-coffee, #journal, #faq, and #visit.',
  },
  {
    number: '05',
    title: 'Image Alt Text & Dimensions',
    detail: 'Every menu, signature, gallery, and blog photograph carries descriptive alt text and explicit aspect ratios.',
  },
  {
    number: '06',
    title: 'Canonical URL',
    detail: 'Dynamic canonical link tag synced to the active origin and pathname to prevent duplicate indexing.',
  },
  {
    number: '07',
    title: 'Short SEO Blogs & FAQ Schema',
    detail: 'Three on-page journal articles and an FAQ accordion paired with Schema.org BlogPosting and FAQPage JSON-LD.',
  },
];

const TECHNICAL_ITEMS = [
  {
    title: 'robots.txt',
    detail: 'Allows search crawler indexing of public routes and declares sitemap location.',
    href: '/robots.txt',
    linkLabel: 'View /robots.txt',
  },
  {
    title: 'sitemap.xml',
    detail: 'Generated with the active deployment origin and only canonical page URLs (no hash fragments).',
    href: '/sitemap.xml',
    linkLabel: 'View /sitemap.xml',
  },
  {
    title: 'Mobile-Friendly Responsive Layout',
    detail: 'Fluid grid breakpoints, accessible touch targets, mobile drawer navigation, and zero horizontal overflow.',
  },
  {
    title: 'Fast-Loading Performance',
    detail: 'Font preconnect/dns-prefetch, eager LCP hero priority, lazy below-the-fold images, and async decoding.',
  },
];

const OFF_PAGE_ITEMS = [
  {
    title: 'OpenGraph & Twitter Social Cards',
    detail: 'Rich preview titles, descriptions, and featured photography for WhatsApp, X, LinkedIn, and Slack.',
  },
  {
    title: 'One-Click Social Sharing',
    detail: 'Share buttons (Copy link, WhatsApp, X, LinkedIn) built into every Kettle Journal article.',
  },
  {
    title: 'Local Citations & Google Business Links',
    detail: 'SameAs links in JSON-LD plus direct Google Maps directions, review link, Instagram, and WhatsApp links.',
  },
  {
    title: 'Shareable Blog Anchors',
    detail: 'Unique section slugs (#blog-single-origin-arabica-pour-over-guide) ready for backlinks and press mentions.',
  },
];

export function SeoOverviewModal({ isOpen, onClose }: SeoOverviewModalProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-surface/70 backdrop-blur-[2px] backdrop-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="seo-overview-title"
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b border-light-outline-variant flex items-start justify-between gap-4 bg-light-surface-container-low">
          <div>
            <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
              Search &amp; Accessibility Directory
            </span>
            <h2
              id="seo-overview-title"
              className="font-headline text-headline-md text-light-on-surface mt-1"
            >
              SEO &amp; Sitemap Overview
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SEO overview"
            className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-bright text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
          {/* 7 On-Page SEO Elements */}
          <section aria-labelledby="on-page-heading">
            <h3
              id="on-page-heading"
              className="font-headline text-headline-sm text-light-on-surface pb-3 border-b border-light-outline-variant"
            >
              7 On-Page SEO Elements
            </h3>
            <div className="divide-y divide-light-outline-variant/60">
              {ON_PAGE_ITEMS.map((item) => (
                <div key={item.number} className="py-3.5 flex items-start gap-4">
                  <span className="font-mono text-label-md text-gold-deep tabular-nums pt-0.5 shrink-0">
                    {item.number}.
                  </span>
                  <div>
                    <h4 className="font-title text-title-md text-light-on-surface">{item.title}</h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical SEO */}
          <section aria-labelledby="technical-seo-heading">
            <h3
              id="technical-seo-heading"
              className="font-headline text-headline-sm text-light-on-surface pb-3 border-b border-light-outline-variant"
            >
              Technical SEO Elements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {TECHNICAL_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-sage-deep shrink-0"
                        aria-hidden="true"
                      />
                      <h4 className="font-title text-title-md text-light-on-surface">
                        {item.title}
                      </h4>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">
                      {item.detail}
                    </p>
                  </div>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 hover:text-gold-deep w-fit mt-1"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Off-Page SEO */}
          <section aria-labelledby="off-page-seo-heading">
            <h3
              id="off-page-seo-heading"
              className="font-headline text-headline-sm text-light-on-surface pb-3 border-b border-light-outline-variant"
            >
              Off-Page SEO Elements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {OFF_PAGE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-sage-deep shrink-0"
                      aria-hidden="true"
                    />
                    <h4 className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </h4>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
