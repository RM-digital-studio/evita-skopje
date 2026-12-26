import { BOUTIQUE_INFO } from '../data/dresses';
import type { AppView } from './Header';

interface FooterProps {
  onNavigateView: (view: AppView, anchorId?: string) => void;
}

export function Footer({ onNavigateView }: FooterProps) {
  return (
    <footer className="bg-light-surface-container border-t border-light-outline-variant py-8">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateView('home', 'top');
            }}
            className="font-display text-xl font-semibold tracking-tight text-light-primary self-start"
          >
            {BOUTIQUE_INFO.name}
          </a>
          <p className="font-body text-sm text-light-on-surface-variant">
            {BOUTIQUE_INFO.address} ·{' '}
            <a
              href={BOUTIQUE_INFO.phoneHref}
              className="hover:text-light-primary underline underline-offset-2"
            >
              {BOUTIQUE_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigateView('home', 'top')}
            className="font-label text-[13px] font-semibold tracking-wide text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Boutique
          </button>
          <button
            type="button"
            onClick={() => onNavigateView('catalog')}
            className="font-label text-[13px] font-semibold tracking-wide text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => onNavigateView('home', 'contact')}
            className="font-label text-[13px] font-semibold tracking-wide text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
          <a
            href={BOUTIQUE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="font-label text-[13px] font-semibold tracking-wide text-light-primary hover:text-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Instagram ({BOUTIQUE_INFO.handle})
          </a>
        </nav>
      </div>
    </footer>
  );
}
