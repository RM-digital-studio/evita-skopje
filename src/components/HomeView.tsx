import { useState } from 'react';
import { ArrowRight, ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import {
  BOUTIQUE_INFO,
  CATEGORY_OPTIONS,
  DRESSES,
  SALON_IMAGE_URL,
  type CategoryKey,
  type DressItem,
} from '../data/dresses';
import { DressVisual } from './DressVisual';
import type { AppView } from './Header';

interface HomeViewProps {
  onOpenQuickView: (dress: DressItem) => void;
  onNavigateView: (view: AppView, anchorId?: string) => void;
}

export function HomeView({ onOpenQuickView, onNavigateView }: HomeViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryKey>('all');
  const [salonImgFailed, setSalonImgFailed] = useState(false);

  const heroDress = DRESSES.find((d) => d.id === 'df44j8nou20') ?? DRESSES[0];
  const filteredHomeDresses =
    activeCategory === 'all'
      ? DRESSES.filter((d) => d.featuredOnHome)
      : DRESSES.filter((d) => d.category === activeCategory).slice(0, 8);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Magazine Cover Hero Section */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
                Sheshi Skenderbe · Skopje Boutique
              </span>
              <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[56px] leading-[1.1] tracking-[-0.015em] font-semibold text-light-on-surface text-balance">
                Dressed for Every Milestone in Skopje
              </h1>
              <p className="font-body text-base leading-[1.65] text-light-on-surface-variant max-w-prose text-pretty">
                Evening dresses, tailored skirt &amp; trouser suits, and winter coats curated from{' '}
                <a
                  href={BOUTIQUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-light-primary font-semibold underline underline-offset-2"
                >
                  {BOUTIQUE_INFO.handle}
                </a>{' '}
                — ready to try in our Old Bazaar boutique.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateView('catalog')}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-7 py-3.5 rounded-sm border border-light-primary font-label text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                Browse Full Gallery ({DRESSES.length})
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center bg-light-surface text-light-on-surface px-7 py-3.5 rounded-sm border border-light-on-surface font-label text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                Contact Us
              </button>
            </div>

            <div className="pt-4 border-t border-light-outline-variant grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-light-on-surface tabular-nums">
                  EU 36–54
                </span>
                <span className="font-body text-xs sm:text-sm text-light-on-surface-variant">
                  Standard &amp; curvy sizes
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-light-on-surface tabular-nums">
                  Old Bazaar
                </span>
                <span className="font-body text-xs sm:text-sm text-light-on-surface-variant">
                  Sheshi Skenderbe, Skopje
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-light-on-surface tabular-nums">
                  DM / Call
                </span>
                <span className="font-body text-xs sm:text-sm text-light-on-surface-variant">
                  {BOUTIQUE_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure
              onClick={() => onOpenQuickView(heroDress)}
              className="group cursor-pointer bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-150 hover:border-light-primary"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-light-surface-container">
                <DressVisual dress={heroDress} />
              </div>
              <figcaption className="px-6 py-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="font-title text-base font-semibold text-light-on-surface group-hover:text-light-primary transition-colors duration-150">
                    {heroDress.name}
                  </span>
                  <span className="font-body text-sm text-light-on-surface-variant">
                    {heroDress.fabric} · {heroDress.sizeRangeLabel}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-light-primary tabular-nums shrink-0">
                  DM for Price
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Collection Index & Featured Instagram Gallery */}
      <section id="collection" className="py-14 bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col gap-8">
          <div
            id="occasions"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-light-outline-variant pb-6"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
                From {BOUTIQUE_INFO.handle}
              </span>
              <div className="flex flex-wrap items-baseline gap-4">
                <h2 className="font-headline text-2xl md:text-[32px] leading-[1.2] font-medium text-light-on-surface">
                  Instagram Gallery &amp; New Arrivals
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigateView('catalog')}
                  className="inline-flex items-center gap-1.5 font-label text-xs font-semibold tracking-wide text-light-primary hover:text-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View All {DRESSES.length} Pieces</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter items by category"
            >
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`inline-flex items-center justify-center px-4 py-2 rounded-sm border font-label text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                Featured
              </button>
              {CATEGORY_OPTIONS.map((opt) => {
                const isSelected = activeCategory === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(opt.value)}
                    className={`inline-flex items-center justify-center px-4 py-2 rounded-sm border font-label text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Item Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredHomeDresses.map((dress) => (
              <article
                key={dress.id}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-light-primary"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenQuickView(dress)}
                    className="block w-full aspect-[3/4] bg-light-surface-container overflow-hidden text-left cursor-pointer"
                    aria-label={`Quick view ${dress.name}`}
                  >
                    <DressVisual dress={dress} />
                  </button>
                  <div className="p-6 flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-semibold tracking-wider text-light-primary">
                      {dress.categoryLabel}
                    </span>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenQuickView(dress)}
                        className="font-title text-base font-semibold text-light-on-surface hover:text-light-primary text-left transition-colors duration-150 cursor-pointer"
                      >
                        {dress.name}
                      </button>
                    </div>
                    <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                      {dress.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                    {dress.sizeRangeLabel}
                  </span>
                  <a
                    href={dress.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-label text-xs font-semibold tracking-wide text-light-primary hover:text-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Inquire on IG
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => onNavigateView('catalog')}
              className="inline-flex items-center gap-2 bg-light-surface text-light-on-surface px-7 py-3 rounded-sm border border-light-outline-variant font-label text-xs font-semibold tracking-wide hover:border-light-primary hover:text-light-primary transition-colors duration-150 cursor-pointer"
            >
              <span>Explore Full Gallery ({DRESSES.length} Items)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact & Skopje Boutique Section */}
      <section
        id="contact"
        className="bg-light-surface-container-low border-y border-light-outline-variant py-14"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="border border-light-outline-variant rounded-sm overflow-hidden bg-light-surface aspect-square max-h-[520px] w-full">
              {salonImgFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-light-surface-container">
                  <span className="font-display text-2xl text-light-primary mb-2">
                    Evita Chic · Skopje
                  </span>
                  <span className="font-body text-sm text-light-on-surface-variant">
                    {BOUTIQUE_INFO.address} · {BOUTIQUE_INFO.phoneDisplay}
                  </span>
                </div>
              ) : (
                <img
                  src={SALON_IMAGE_URL}
                  alt="Evita Chic neon storefront sign and dress display in Skopje"
                  referrerPolicy="no-referrer"
                  onError={() => setSalonImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
                Contact &amp; Orders
              </span>
              <h2 className="font-headline text-2xl md:text-[32px] leading-[1.2] font-medium text-light-on-surface text-balance">
                Contact Evita Chic in Skopje
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
                Interested in a dress, suit, or coat? Message us directly on Instagram for prices,
                available sizes, and orders, or visit our boutique at Skanderbeg Square in the Old
                Bazaar.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-4">
                <a
                  href={BOUTIQUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start gap-3">
                    <Instagram className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                        Instagram Direct Message
                      </span>
                      <span className="font-title text-base font-semibold text-light-primary group-hover:underline">
                        {BOUTIQUE_INFO.handle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </a>

                <div className="border-t border-light-outline-variant pt-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                      Boutique Location
                    </span>
                    <span className="font-body text-sm text-light-on-surface">
                      {BOUTIQUE_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="border-t border-light-outline-variant pt-4 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                      Telephone
                    </span>
                    <a
                      href={BOUTIQUE_INFO.phoneHref}
                      className="font-mono text-sm text-light-on-surface hover:text-light-primary underline underline-offset-2"
                    >
                      {BOUTIQUE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={BOUTIQUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm border border-light-primary font-label text-[13px] font-semibold tracking-wide transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Contact on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BOUTIQUE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-light-surface text-light-on-surface px-6 py-3.5 rounded-sm border border-light-outline-variant font-label text-[13px] font-semibold tracking-wide transition-colors duration-150 hover:border-light-primary hover:text-light-primary"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
