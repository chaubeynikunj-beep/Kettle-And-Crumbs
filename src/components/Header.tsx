import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'collections', label: 'Our Menu', href: '#collections' },
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'ingredients', label: 'Ingredients', href: '#ingredients' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'journal', label: 'Journal', href: '#journal' },
  { id: 'visit', label: 'Contact', href: '#visit' },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold rounded shrink-0"
        >
          <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-display text-title-md shrink-0">
            K
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-tight whitespace-nowrap">
              Kettle &amp; Crumbs
            </span>
            <span className="font-label text-label-md text-gold-deep hidden sm:inline whitespace-nowrap">
              Brewed with Character
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 pb-1 transition-colors duration-[180ms] ${
                  isActive
                    ? 'text-light-primary border-b-2 border-soft-gold'
                    : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#visit"
            onClick={(e) => handleLinkClick(e, '#visit')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-[180ms] hover:bg-espresso-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface transition-colors duration-[180ms] hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-md"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-label text-label-lg py-2 border-b border-light-outline-variant/40 last:border-b-0 ${
                    isActive ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                  }`}
                >
                  {link.id === 'visit' ? 'Contact & Reservations' : link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
