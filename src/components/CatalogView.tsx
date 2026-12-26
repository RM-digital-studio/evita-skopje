import { useMemo, useState } from 'react';
import { Heart, Search, Shirt } from 'lucide-react';
import {
  BOUTIQUE_INFO,
  CATEGORY_OPTIONS,
  DRESSES,
  SIZE_GROUP_OPTIONS,
  type CategoryKey,
  type DressItem,
  type SizeGroupKey,
} from '../data/dresses';
import { DressVisual } from './DressVisual';

type SortOption = 'newest' | 'category';

interface CatalogViewProps {
  wishlistIds: string[];
  onToggleWishlist: (dressId: string) => void;
  onOpenQuickView: (dress: DressItem) => void;
}

export function CatalogView({
  wishlistIds,
  onToggleWishlist,
  onOpenQuickView,
}: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CategoryKey[]>([]);
  const [activeSizeGroup, setActiveSizeGroup] = useState<SizeGroupKey>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const toggleCategory = (category: CategoryKey) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category],
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setActiveSizeGroup('all');
    setSavedOnly(false);
    setSortBy('newest');
  };

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = DRESSES.filter((dress) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(dress.category);
      const matchesSizeGroup =
        activeSizeGroup === 'all' || dress.sizeGroups.includes(activeSizeGroup);
      const matchesSaved = !savedOnly || wishlistIds.includes(dress.id);
      const searchable = `${dress.name} ${dress.fabric} ${dress.categoryLabel} ${dress.description} ${dress.sizes.join(' ')}`.toLowerCase();
      const matchesSearch = !q || searchable.includes(q);
      return matchesCategory && matchesSizeGroup && matchesSaved && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'category') {
        const cmp = a.category.localeCompare(b.category);
        return cmp !== 0 ? cmp : a.order - b.order;
      }
      return a.order - b.order;
    });
  }, [searchQuery, selectedCategories, activeSizeGroup, savedOnly, wishlistIds, sortBy]);

  return (
    <>
      {/* Catalog Header Banner */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
              {BOUTIQUE_INFO.name} · {BOUTIQUE_INFO.shortAddress}
            </span>
            <h1 className="font-display text-[28px] md:text-[40px] leading-[1.15] tracking-[-0.01em] font-medium text-light-on-surface text-balance">
              Instagram Lookbook &amp; Gallery
            </h1>
            <p className="font-body text-base text-light-on-surface-variant max-w-prose text-pretty">
              Dresses, tailored suits, and coats curated from{' '}
              <a
                href={BOUTIQUE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-light-primary font-semibold underline underline-offset-2"
              >
                {BOUTIQUE_INFO.handle}
              </a>
              . Select any piece to view sizes or reserve a fitting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              Showing {filteredAndSorted.length} of {DRESSES.length} pieces
            </span>
            <label className="flex items-center gap-2">
              <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                Sort
              </span>
              <select
                aria-label="Sort gallery items"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-3.5 py-2 font-body text-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="newest">Newest from Instagram</option>
                <option value="category">By Category</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Shop Grid & Sidebar Filters */}
      <section className="py-12 bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar (3 columns) */}
          <aside
            aria-label="Gallery filters"
            className="lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
              <h2 className="font-title text-base font-semibold text-light-on-surface">
                Refine Gallery
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="font-label text-xs font-semibold tracking-wide text-light-primary hover:text-light-primary-container transition-colors duration-150 cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Search Input */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                Search
              </span>
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Burgundy, lace, 48, suit..."
                  className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm pl-10 pr-3.5 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>

            {/* Category Filter */}
            <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
              <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                Category
              </span>
              <div className="flex flex-col gap-2">
                {CATEGORY_OPTIONS.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(opt.value)}
                      onChange={() => toggleCategory(opt.value)}
                      className="w-4 h-4 rounded-sm border-light-outline-variant text-light-primary accent-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-sm text-light-on-surface">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Size Range Filter */}
            <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
              <span className="font-label text-xs font-semibold tracking-wide text-light-on-surface-variant">
                Size Range
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SIZE_GROUP_OPTIONS.map((item) => {
                  const isSelected = activeSizeGroup === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveSizeGroup(item.value)}
                      className={`px-3 py-1.5 rounded-sm border font-label text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Saved Wishlist Toggle */}
            <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
              <button
                type="button"
                aria-pressed={savedOnly}
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-sm border font-label text-xs font-semibold tracking-wide transition-colors duration-150 cursor-pointer ${
                  savedOnly
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Heart
                    className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Saved Wishlist</span>
                </span>
                <span className="font-mono tabular-nums">{wishlistIds.length}</span>
              </button>
            </div>

            {/* Boutique Contact Note */}
            <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold tracking-wider text-light-primary">
                Price &amp; Orders
              </span>
              <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                Visit us at {BOUTIQUE_INFO.address} or call{' '}
                <a href={BOUTIQUE_INFO.phoneHref} className="text-light-primary underline">
                  {BOUTIQUE_INFO.phoneDisplay}
                </a>{' '}
                for pricing and sizing checks.
              </p>
            </div>
          </aside>

          {/* Right Gallery Grid (9 columns) */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {filteredAndSorted.length === 0 ? (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-10 text-center flex flex-col items-center gap-4">
                <Shirt
                  className="w-10 h-10 text-light-on-surface-variant"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="font-headline text-2xl font-medium text-light-on-surface">
                  No pieces match those filters
                </h2>
                <p className="font-body text-sm text-light-on-surface-variant max-w-md">
                  Clear your category or size filter to browse all {DRESSES.length} items from{' '}
                  {BOUTIQUE_INFO.handle}.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-2.5 rounded-sm border border-light-primary font-label text-xs font-semibold tracking-wide hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
                >
                  Show All Pieces
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredAndSorted.map((dress) => {
                  const isSaved = wishlistIds.includes(dress.id);
                  return (
                    <article
                      key={dress.id}
                      className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-light-primary"
                    >
                      <div>
                        <div className="relative aspect-[3/4] w-full bg-light-surface-container overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onOpenQuickView(dress)}
                            className="block w-full h-full text-left cursor-pointer"
                            aria-label={`Quick view ${dress.name}`}
                          >
                            <DressVisual dress={dress} />
                          </button>
                          <button
                            type="button"
                            aria-label={
                              isSaved
                                ? `Remove ${dress.name} from wishlist`
                                : `Save ${dress.name} to wishlist`
                            }
                            aria-pressed={isSaved}
                            onClick={() => onToggleWishlist(dress.id)}
                            className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center w-9 h-9 bg-light-surface border rounded-sm transition-colors duration-150 cursor-pointer ${
                              isSaved
                                ? 'text-light-primary border-light-primary'
                                : 'text-light-on-surface border-light-outline-variant hover:border-light-primary'
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <div className="p-6 flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-label text-[11px] font-semibold tracking-wider text-light-primary">
                              {dress.categoryLabel}
                            </span>
                            <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                              {dress.postedDate}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenQuickView(dress)}
                            className="font-title text-base font-semibold text-light-on-surface hover:text-light-primary text-left transition-colors duration-150 cursor-pointer"
                          >
                            {dress.name}
                          </button>
                          <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                            {dress.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-5 pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                          {dress.sizeRangeLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenQuickView(dress)}
                          className="font-label text-xs font-semibold tracking-wide text-light-primary hover:text-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Quick View
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
