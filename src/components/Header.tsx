import { useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { BOUTIQUE_INFO, DRESSES } from '../data/dresses';

export type AppView = 'home' | 'catalog';

interface HeaderProps {
  currentView: AppView;
  onNavigateView: (view: AppView, anchorId?: string) => void;
}

export function Header({ currentView, onNavigateView }: HeaderProps) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: AppView, anchorId?: string) => {
    setMobileMenuOpen(false);
    onNavigateView(view, anchorId);
  };

  return (
    <>
      {!bannerDismissed && (
        <div className="bg-light-primary text-light-on-primary py-2 px-4 sm:px-6 flex items-center justify-center relative">
          <p className="font-label text-xs tracking-wider text-center pr-6">
            {BOUTIQUE_INFO.address} ·{' '}
            <a
              href={BOUTIQUE_INFO.phoneHref}
              className="underline underline-offset-2 hover:text-light-secondary-container"
            >
              {BOUTIQUE_INFO.phoneDisplay}
            </a>{' '}
            ·{' '}
            <a
              href={BOUTIQUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-light-secondary-container"
            >
              {BOUTIQUE_INFO.handle}
            </a>
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-light-on-primary/80 hover:text-light-on-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'top');
            }}
            className="font-display text-2xl font-semibold tracking-tight text-light-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            {BOUTIQUE_INFO.name}
          </a>

          {/* Zone 2: Primary Navigation Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'top');
              }}
              aria-current={currentView === 'home' ? 'page' : undefined}
              className={`font-label text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'home'
                  ? 'text-light-primary border-light-primary'
                  : 'text-light-on-surface border-transparent hover:text-light-primary hover:border-light-outline-variant'
              }`}
            >
              Boutique
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('catalog');
              }}
              aria-current={currentView === 'catalog' ? 'page' : undefined}
              className={`font-label text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'catalog'
                  ? 'text-light-primary border-light-primary'
                  : 'text-light-on-surface border-transparent hover:text-light-primary hover:border-light-outline-variant'
              }`}
            >
              Gallery ({DRESSES.length})
            </a>
            <a
              href="#occasions"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'occasions');
              }}
              className="font-label text-[13px] font-semibold tracking-wide text-light-on-surface whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-light-primary hover:border-light-outline-variant transition-colors duration-150"
            >
              Collections
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'contact');
              }}
              className="font-label text-[13px] font-semibold tracking-wide text-light-on-surface whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-light-primary hover:border-light-outline-variant transition-colors duration-150"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BOUTIQUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-4 sm:px-5 py-2 rounded-sm border border-light-primary font-label text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Instagram</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors duration-150 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home', 'top')}
              className="text-left font-label text-sm font-semibold py-2 text-light-on-surface hover:text-light-primary"
            >
              Boutique Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('catalog')}
              className="text-left font-label text-sm font-semibold py-2 text-light-on-surface hover:text-light-primary"
            >
              Full Instagram Gallery ({DRESSES.length})
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'occasions')}
              className="text-left font-label text-sm font-semibold py-2 text-light-on-surface hover:text-light-primary"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'contact')}
              className="text-left font-label text-sm font-semibold py-2 text-light-on-surface hover:text-light-primary"
            >
              Contact &amp; Skopje Salon
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
