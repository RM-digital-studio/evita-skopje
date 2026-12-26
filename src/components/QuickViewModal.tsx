import { useEffect, useState } from 'react';
import { ExternalLink, Heart, Instagram, X } from 'lucide-react';
import { BOUTIQUE_INFO, type DressItem } from '../data/dresses';
import { DressVisual } from './DressVisual';

interface QuickViewModalProps {
  dress: DressItem | null;
  isSaved: boolean;
  onToggleWishlist: (dressId: string) => void;
  onClose: () => void;
}

export function QuickViewModal({
  dress,
  isSaved,
  onToggleWishlist,
  onClose,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (dress) {
      setSelectedSize(dress.sizes[Math.min(1, dress.sizes.length - 1)] ?? dress.sizes[0] ?? '');
    }
  }, [dress]);

  useEffect(() => {
    if (!dress) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dress, onClose]);

  if (!dress) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-sm max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 bg-light-surface-container aspect-[3/4]">
          <DressVisual dress={dress} hoverZoom={false} />
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
                  {dress.fabric}
                </span>
                <h2
                  id="qv-title"
                  className="font-headline text-2xl font-medium text-light-on-surface"
                >
                  {dress.name}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close quick view"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 bg-light-surface border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4 text-light-on-surface" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-light-primary tabular-nums">
                In Boutique · DM for Price
              </span>
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                Instagram · {dress.postedDate}
              </span>
            </div>

            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant text-pretty">
              {dress.description}
            </p>

            <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant">
              <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                Available Sizes in Skopje ({BOUTIQUE_INFO.shortAddress})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dress.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[2.5rem] px-2.5 py-1.5 rounded-sm border font-mono text-xs tabular-nums transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      EU {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={BOUTIQUE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm border border-light-primary font-label text-xs font-semibold tracking-wide transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Contact {BOUTIQUE_INFO.handle} on Instagram</span>
              </a>

              <button
                type="button"
                aria-pressed={isSaved}
                onClick={() => onToggleWishlist(dress.id)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-sm border font-label text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSaved
                    ? 'bg-light-surface-variant text-light-primary border-light-primary'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <a
              href={dress.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-xs font-semibold tracking-wide text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-150"
            >
              <span>View Original Post on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
