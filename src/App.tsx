import { useEffect, useState } from 'react';
import type { DressItem } from './data/dresses';
import { Header, type AppView } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { QuickViewModal } from './components/QuickViewModal';

const WISHLIST_STORAGE_KEY = 'evita_chic_wishlist_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [quickViewDress, setQuickViewDress] = useState<DressItem | null>(null);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [wishlistIds]);

  const scrollToElement = (anchorId?: string) => {
    if (!anchorId || anchorId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleNavigateView = (view: AppView, anchorId?: string) => {
    setCurrentView(view);
    setTimeout(() => {
      scrollToElement(anchorId);
    }, 30);
  };

  const handleToggleWishlist = (dressId: string) => {
    setWishlistIds((prev) =>
      prev.includes(dressId) ? prev.filter((id) => id !== dressId) : [...prev, dressId],
    );
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header currentView={currentView} onNavigateView={handleNavigateView} />

      <main className="flex-1">
        {currentView === 'home' ? (
          <HomeView
            onOpenQuickView={setQuickViewDress}
            onNavigateView={handleNavigateView}
          />
        ) : (
          <CatalogView
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenQuickView={setQuickViewDress}
          />
        )}
      </main>

      <Footer onNavigateView={handleNavigateView} />

      <QuickViewModal
        dress={quickViewDress}
        isSaved={quickViewDress ? wishlistIds.includes(quickViewDress.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setQuickViewDress(null)}
      />
    </div>
  );
}
