import { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  Coffee,
  Leaf,
  Droplets,
  Croissant,
  ChevronDown,
} from 'lucide-react';
import {
  HERO_IMAGE,
  FUSION_IMAGES,
  POUROVER_IMAGE,
  INGREDIENTS_FLATLAY_IMAGE,
  COLLECTIONS,
  SIGNATURE_ITEMS,
  FUSION_HIGHLIGHTS,
  COFFEE_CRAFT_PILLARS,
  INGREDIENT_PILLARS,
  STORY_PILLARS,
  GALLERY_PHOTOS,
  JOURNAL_ARTICLES,
  FAQ_ITEMS,
  MenuCategoryId,
  SignatureItem,
  formatINR,
} from './data/cafeData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { MenuModal } from './components/MenuModal';
import { ItemDetailModal } from './components/ItemDetailModal';
import { JournalModal } from './components/JournalModal';
import { LightboxModal } from './components/LightboxModal';
import { ReservationSection } from './components/ReservationSection';
import { ShareButtons } from './components/ShareButtons';
import { SeoOverviewModal } from './components/SeoOverviewModal';

const SECTION_IDS = ['top', 'collections', 'story', 'ingredients', 'gallery', 'journal', 'visit'];

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId | 'all'>('all');
  const [selectedSignature, setSelectedSignature] = useState<SignatureItem | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string>(JOURNAL_ARTICLES[0].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeCraftId, setActiveCraftId] = useState<string>(COFFEE_CRAFT_PILLARS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [seoModalOpen, setSeoModalOpen] = useState(false);

  // Sync canonical and og:url dynamically to current origin (Technical & Off-Page SEO)
  useEffect(() => {
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = currentUrl;
    }
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const id = href.replace('#', '');
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('top');
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const openMenuForCategory = useCallback((category: MenuCategoryId | 'all') => {
    setMenuCategory(category);
    setMenuOpen(true);
  }, []);

  const openJournalArticle = useCallback((articleId: string) => {
    setSelectedArticleId(articleId);
    setJournalOpen(true);
  }, []);

  const activeCraft =
    COFFEE_CRAFT_PILLARS.find((p) => p.id === activeCraftId) ?? COFFEE_CRAFT_PILLARS[0];

  const renderIngredientIcon = (
    icon: (typeof INGREDIENT_PILLARS)[number]['icon'],
    colorClass: string
  ) => {
    const props = {
      className: `w-5 h-5 ${colorClass}`,
      strokeWidth: 1.75,
      'aria-hidden': true as const,
    };
    switch (icon) {
      case 'coffee':
        return <Coffee {...props} />;
      case 'eco':
        return <Leaf {...props} />;
      case 'water_drop':
        return <Droplets {...props} />;
      case 'bakery_dining':
        return <Croissant {...props} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="top" className="flex-1">
        {/* A. Hero Section */}
        <section className="max-w-7xl mx-auto px-gutter-lg pt-gutter-lg pb-section-sm md:pb-section">
          <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-espresso-brown">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px] items-stretch">
              <div className="lg:col-span-6 p-gutter-xl md:p-section-sm flex flex-col justify-center gap-gutter-lg bg-espresso-brown text-warm-ivory z-10 fade-enter">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-label text-label-md text-soft-gold uppercase tracking-widest">
                    Specialty Café &amp; Indian Fusion Kitchen
                  </span>
                  <h1 className="font-display text-display-lg text-warm-ivory text-balance">
                    A Little More Than Just a Café.
                  </h1>
                  <p className="font-body text-body-lg text-champagne-beige max-w-prose text-pretty">
                    Where exceptional brews meet extraordinary bites. Discover single-origin
                    Arabica coffee, ceremonial matcha, and contemporary Indian fusion plates.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="#signature"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('#signature');
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-warm-ivory text-espresso-brown font-label text-label-lg whitespace-nowrap transition-colors duration-[180ms] hover:bg-champagne-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                  >
                    Explore Our Menu
                  </a>
                  <a
                    href="#story"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('#story');
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-champagne-beige text-warm-ivory bg-transparent font-label text-label-lg whitespace-nowrap transition-colors duration-[180ms] hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                  >
                    Discover Our Story
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Kettle & Crumbs specialty latte art, layered iced matcha, and tandoori paneer sourdough spread"
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  fallbackLabel="Kettle & Crumbs Signature Spread"
                />
              </div>
            </div>
          </div>
        </section>

        {/* B. Signature Collections */}
        <section
          id="collections"
          className="max-w-7xl mx-auto px-gutter-lg py-section-sm md:py-section border-t border-light-outline-variant scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                Curated Pourings
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Signature Collections
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Four distinct beverage crafts—from{' '}
              <a
                href="#art-of-coffee"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('#art-of-coffee');
                }}
                className="text-light-primary underline underline-offset-4 hover:text-gold-deep"
              >
                single-origin espresso
              </a>{' '}
              and ceremonial matcha to traditional Indian infusions and thick gourmet shakes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => openMenuForCategory(col.id)}
                className="group text-left h-full flex flex-col rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden transition-colors duration-[180ms] hover:border-soft-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={col.image}
                    alt={col.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-105"
                    fallbackLabel={col.title}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1 w-full">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {col.title}
                    </h3>
                    <ArrowRight
                      className="w-4 h-4 text-light-on-surface-variant shrink-0 transition-transform duration-[180ms] group-hover:translate-x-1 group-hover:text-light-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {col.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* C. The Kettle Signature Collection */}
        <section
          id="signature"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-section-sm md:py-section scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                  House Originals
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  The Kettle Signature Collection
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
                Five exclusive creations crafted in-house that define our culinary and beverage
                identity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-gutter-lg items-stretch">
              {SIGNATURE_ITEMS.map((item) => {
                const isWide = item.featuredLayout === 'wide';

                if (isWide) {
                  return (
                    <article
                      key={item.id}
                      onClick={() => setSelectedSignature(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSignature(item);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className="md:col-span-3 h-full flex flex-col sm:flex-row rounded-lg bg-light-surface-bright border border-light-outline-variant overflow-hidden cursor-pointer group transition-colors duration-[180ms] hover:border-soft-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                    >
                      <div className="sm:w-52 aspect-square shrink-0 bg-light-surface-container overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-105"
                          fallbackLabel={item.name}
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                        <div className="flex flex-col gap-gutter-sm">
                          <div className="flex items-center justify-between gap-gutter-sm">
                            <span className="font-label text-label-md text-gold-deep uppercase tracking-wider">
                              {item.badge}
                            </span>
                            <span
                              aria-label="Vegetarian"
                              title="Vegetarian"
                              className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border border-sage-deep shrink-0"
                            >
                              <span className="w-2 h-2 rounded-full bg-sage-deep" />
                            </span>
                          </div>
                          <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.name}
                          </h3>
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-3 pt-gutter-sm border-t border-light-outline-variant">
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                            {formatINR(item.price)}
                          </span>
                          <span className="font-label text-label-md text-light-on-surface-variant text-right">
                            {item.servingNote}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={item.id}
                    onClick={() => setSelectedSignature(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSignature(item);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="md:col-span-2 h-full flex flex-col rounded-lg bg-light-surface-bright border border-light-outline-variant overflow-hidden cursor-pointer group transition-colors duration-[180ms] hover:border-soft-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                  >
                    <div className="aspect-square w-full bg-light-surface-container overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-105"
                        fallbackLabel={item.name}
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex items-baseline justify-between gap-gutter-sm">
                          <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                            {formatINR(item.price)}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                        <span className="font-label text-label-md text-sage-deep">Vegetarian</span>
                        <span className="font-label text-label-md text-light-on-surface-variant">
                          {item.categoryLabel}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* D. Indian Fusion Kitchen */}
        <section
          id="fusion-kitchen"
          className="max-w-7xl mx-auto px-gutter-lg py-section-sm md:py-section scroll-mt-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                  Culinary Speciality
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                  The Indian Fusion Kitchen
                </h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Bold regional spices meet contemporary café craft. From slow-fermented sourdough
                melts to velvety makhani pastas, every plate is built for unhurried conversation.
              </p>

              <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {FUSION_HIGHLIGHTS.map((dish) => (
                  <div
                    key={dish.name}
                    className="py-gutter-md flex items-baseline justify-between gap-gutter-md"
                  >
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {dish.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {dish.description}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      {formatINR(dish.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => openMenuForCategory('fusion')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-light-primary text-light-primary bg-transparent font-label text-label-lg whitespace-nowrap transition-colors duration-[180ms] hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                >
                  <span>View Full Fusion Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container aspect-[4/3]">
                <ResilientImage
                  src={FUSION_IMAGES.pasta}
                  alt="Indian fusion Desi Pesto Pasta with coriander-basil pesto, roasted pine nuts, and blistered cherry tomatoes"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  fallbackLabel="Desi Pesto Pasta"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container aspect-[4/3]">
                <ResilientImage
                  src={FUSION_IMAGES.sliders}
                  alt="Butter Chicken-inspired brioche sliders with spiced tomato makhani sauce on stoneware platter"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  fallbackLabel="Butter Chicken-inspired Sliders"
                />
              </div>
            </div>
          </div>
        </section>

        {/* E. The Art of Coffee */}
        <section
          id="art-of-coffee"
          className="bg-espresso-brown text-warm-ivory py-section-sm md:py-section scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 rounded-lg overflow-hidden border border-dark-outline-variant aspect-[4/3] bg-dark-surface-container">
              <ResilientImage
                src={POUROVER_IMAGE}
                alt="V60 glass pour-over coffee brewing on a brushed brass stand at Kettle & Crumbs"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                fallbackLabel="V60 Pour-Over Craft"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-soft-gold uppercase tracking-widest">
                  Roast &amp; Extraction
                </span>
                <h2 className="font-headline text-headline-lg text-warm-ivory">
                  The Art of Coffee
                </h2>
              </div>
              <p className="font-body text-body-lg text-champagne-beige text-pretty">
                Every cup begins with carefully selected Arabica beans—roasted in light, medium, and
                dark profiles to match your preferred extraction, from bright pour-overs to velvety
                espresso.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {COFFEE_CRAFT_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activeCraftId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveCraftId(pillar.id)}
                      aria-pressed={isActive}
                      className={`text-left p-gutter-md rounded-md border flex flex-col gap-gutter-xs transition-colors duration-[180ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold ${
                        isActive
                          ? 'bg-dark-surface-container-high border-soft-gold'
                          : 'bg-dark-surface-container border-dark-outline-variant hover:border-champagne-beige/60'
                      }`}
                    >
                      <span className="font-title text-title-md text-warm-ivory">
                        {pillar.title}
                      </span>
                      <p className="font-body text-body-sm text-champagne-beige">
                        {pillar.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-dark-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-md text-soft-gold uppercase tracking-wider">
                  Barista Notes — {activeCraft.title}
                </span>
                <ul className="space-y-1 font-body text-body-sm text-champagne-beige">
                  {activeCraft.details.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="text-soft-gold" aria-hidden="true">
                        —
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* F. Premium Ingredients */}
        <section
          id="ingredients"
          className="max-w-7xl mx-auto px-gutter-lg py-section-sm md:py-section scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                Honest Provenance
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Premium Ingredients
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Thoughtfully chosen staples—from Japanese-style matcha and loose-leaf teas to roasted
              pistachios, Belgian chocolate, and house-infused syrups.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-light-outline-variant mb-gutter-xl aspect-[16/7] bg-light-surface-container">
            <ResilientImage
              src={INGREDIENTS_FLATLAY_IMAGE}
              alt="Overhead flatlay of roasted coffee beans, ceremonial matcha powder, loose-leaf tea, saffron threads, roasted pistachios, and dark chocolate"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
              fallbackLabel="Roasted Beans, Matcha, Saffron & Pistachios"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {INGREDIENT_PILLARS.map((item) => (
              <div
                key={item.id}
                className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
              >
                <div className="mb-1">
                  {renderIngredientIcon(item.icon, item.iconColorClass)}
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* G. Brand Story */}
        <section
          id="story"
          className="bg-light-surface-container border-y border-light-outline-variant py-section-sm md:py-section scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                Our Philosophy
              </span>
              <h2 className="font-display text-display-md text-light-on-surface text-balance">
                Brewed with Character. Served with Soul.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Kettle &amp; Crumbs is a destination where global beverage culture meets
                contemporary Indian flavours—crafted for unhurried mornings, creative workdays, and
                warm evening gatherings.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {STORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-gutter-lg rounded-lg bg-light-surface-bright border border-light-outline-variant flex flex-col gap-gutter-xs"
                >
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H. Gallery */}
        <section
          id="gallery"
          className="max-w-7xl mx-auto px-gutter-lg py-section-sm md:py-section scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                Atmosphere &amp; Craft
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Inside Kettle &amp; Crumbs
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Walnut counters, brushed brass accents, and sunlight across quiet corners built to
              work, meet, or linger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`View photo: ${GALLERY_PHOTOS[0].caption}`}
              className="md:col-span-8 rounded-lg overflow-hidden border border-light-outline-variant aspect-[16/9] bg-light-surface-container group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
            >
              <ResilientImage
                src={GALLERY_PHOTOS[0].image}
                alt={GALLERY_PHOTOS[0].alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-[1.03]"
                fallbackLabel={GALLERY_PHOTOS[0].location}
              />
            </button>

            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-gutter-lg">
              {GALLERY_PHOTOS.slice(1).map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  aria-label={`View photo: ${photo.caption}`}
                  className="rounded-lg overflow-hidden border border-light-outline-variant aspect-[4/3] md:aspect-[16/9] bg-light-surface-container group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                >
                  <ResilientImage
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-[1.04]"
                    fallbackLabel={photo.location}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* I. Short SEO Blogs Section (The Kettle Journal) */}
        <section
          id="journal"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-section-sm md:py-section scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
                  The Kettle Journal
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                  Short Guides on Specialty Coffee, Matcha &amp; Indian Fusion
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openJournalArticle(JOURNAL_ARTICLES[0].id)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full border border-light-primary text-light-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-high transition-colors duration-[180ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
              >
                <span>Open Full Journal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {JOURNAL_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  id={`blog-${article.slug}`}
                  className="h-full flex flex-col rounded-lg bg-light-surface-bright border border-light-outline-variant overflow-hidden transition-colors duration-[180ms] hover:border-soft-gold scroll-mt-24"
                >
                  <button
                    type="button"
                    onClick={() => openJournalArticle(article.id)}
                    className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <ResilientImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-[500ms] ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:scale-105"
                      fallbackLabel={article.category}
                    />
                  </button>

                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-2 font-label text-label-md text-gold-deep">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-headline text-headline-sm text-light-on-surface leading-snug">
                        <a
                          href={`#blog-${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openJournalArticle(article.id);
                          }}
                          className="hover:text-light-primary transition-colors"
                        >
                          {article.title}
                        </a>
                      </h3>

                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openJournalArticle(article.id)}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-gold-deep transition-colors"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={article.relatedAnchor.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(article.relatedAnchor.href);
                        }}
                        className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary underline underline-offset-4 transition-colors truncate"
                      >
                        {article.relatedAnchor.label.replace('Explore ', '').replace('See ', '')}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-gutter-xl pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Enjoyed these café notes? Share The Kettle Journal with a fellow coffee or matcha lover.
              </p>
              <ShareButtons title="The Kettle Journal — Coffee, Matcha & Indian Fusion Guides" anchor="#journal" />
            </div>
          </div>
        </section>

        {/* J. Frequently Asked Questions (On-Page SEO & FAQPage Schema) */}
        <section
          id="faq"
          className="max-w-4xl mx-auto px-gutter-lg py-section-sm md:py-section scroll-mt-20"
        >
          <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
            <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
              Guest Guide
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold rounded"
                  >
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-deep shrink-0 transition-transform duration-[180ms] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pt-3 pr-8 space-y-2">
                      <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                        {faq.answer}
                      </p>
                      {faq.anchorLink && (
                        <a
                          href={faq.anchorLink.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(faq.anchorLink!.href);
                          }}
                          className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 hover:text-gold-deep transition-colors"
                        >
                          <span>{faq.anchorLink.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* K. Visit Us & Table Reservation Request */}
        <ReservationSection />
      </main>

      {/* Footer */}
      <footer className="bg-espresso-brown text-warm-ivory border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-sm text-warm-ivory">
              Kettle &amp; Crumbs
            </span>
            <p className="font-body text-body-sm text-champagne-beige">
              Brewed with Character. Served with Soul. · All prices in INR (illustrative launch
              menu).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#collections');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Menu
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#story');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Our Story
            </a>
            <a
              href="#ingredients"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#ingredients');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Ingredients
            </a>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#gallery');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Gallery
            </a>
            <a
              href="#journal"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#journal');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Blog
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#faq');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              FAQ
            </a>
            <a
              href="#visit"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#visit');
              }}
              className="font-label text-label-md text-champagne-beige hover:text-warm-ivory transition-colors"
            >
              Reservations
            </a>
            <button
              type="button"
              onClick={() => setSeoModalOpen(true)}
              className="font-label text-label-md text-soft-gold hover:text-warm-ivory underline underline-offset-4 transition-colors"
            >
              SEO &amp; Sitemap
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <MenuModal
        isOpen={menuOpen}
        initialCategory={menuCategory}
        onClose={() => setMenuOpen(false)}
        onReserveClick={() => handleNavigate('#visit')}
      />

      <ItemDetailModal
        item={selectedSignature}
        onClose={() => setSelectedSignature(null)}
        onReserveClick={() => handleNavigate('#visit')}
        onOpenMenu={openMenuForCategory}
      />

      <JournalModal
        isOpen={journalOpen}
        initialArticleId={selectedArticleId}
        onClose={() => setJournalOpen(false)}
        onNavigate={handleNavigate}
      />

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />

      <SeoOverviewModal
        isOpen={seoModalOpen}
        onClose={() => setSeoModalOpen(false)}
      />
    </div>
  );
}
