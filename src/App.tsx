/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { FREE_DELIVERY_THRESHOLD, PAGE_META } from './data/storeData';
import { BusinessPlanPage } from './pages/BusinessPlanPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { DeliveryFaqPage } from './pages/DeliveryFaqPage';
import { GiftBoxPage } from './pages/GiftBoxPage';
import { HomePage } from './pages/HomePage';
import { IngredientsPage } from './pages/IngredientsPage';
import { ShopPage } from './pages/ShopPage';
import { StoryPage } from './pages/StoryPage';
import { CartItem, PageId, Product } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'shop',
  'gift-box',
  'ingredients',
  'story',
  'delivery',
  'checkout',
  'contact',
  'business-plan',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('khurma-cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [cart, setCart] = useState<CartItem[]>(getInitialCart);
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );
  const [toast, setToast] = useState<string | null>(null);

  // Sync URL hash changes (Back/Forward buttons)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title & description per page
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('khurma-cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('khurma-theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const showAddedToast = (label: string) => {
    setToast(`${label} added to your bag.`);
    window.setTimeout(() => {
      setToast((curr) => (curr === `${label} added to your bag.` ? null : curr));
    }, 2600);
  };

  const handleAddProduct = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id && !i.isGiftBox);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === existing.cartItemId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId: `prod-${product.id}`,
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          image: product.image,
          alt: product.alt,
          subtitle: product.weight,
        },
      ];
    });
    showAddedToast(product.name);
  };

  const handleAddCustomBox = (boxItem: CartItem) => {
    setCart((prev) => [...prev, boxItem]);
    showAddedToast(boxItem.name);
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => setCart([]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const bagSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E9] text-[#241A17] dark:bg-[#17110E] dark:text-[#F3ECE1] transition-colors duration-150">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        bagCount={bagCount}
        bagSubtotal={bagSubtotal}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigate} onAddToBag={handleAddProduct} />
        )}
        {currentPage === 'shop' && (
          <ShopPage onAddToBag={handleAddProduct} onNavigate={navigate} />
        )}
        {currentPage === 'gift-box' && (
          <GiftBoxPage onAddCustomBox={handleAddCustomBox} onNavigate={navigate} />
        )}
        {currentPage === 'ingredients' && <IngredientsPage onNavigate={navigate} />}
        {currentPage === 'story' && <StoryPage onNavigate={navigate} />}
        {currentPage === 'delivery' && <DeliveryFaqPage onNavigate={navigate} />}
        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'business-plan' && <BusinessPlanPage />}
      </main>

      <Footer onNavigate={navigate} isDark={isDark} onToggleTheme={toggleTheme} />

      {/* Subtle Add-to-Bag Toast */}
      {toast && currentPage !== 'checkout' && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3 rounded-md bg-[#4A2922] dark:bg-[#C99D6B] px-4 py-3 text-xs sm:text-sm font-medium text-[#F8F3E9] dark:text-[#17110E] border border-[#98734C]/40"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="underline underline-offset-2 font-semibold whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Compact Sticky Bag Bar on Mobile */}
      {bagCount > 0 && currentPage !== 'checkout' && (
        <div className="lg:hidden sticky bottom-0 z-30 border-t border-[#98734C]/30 bg-[#F8F3E9]/95 dark:bg-[#17110E]/95 backdrop-blur-sm px-4 py-2">
          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="flex h-12 w-full items-center justify-between rounded-md bg-[#4A2922] px-4 text-sm font-semibold text-[#F8F3E9] dark:bg-[#C99D6B] dark:text-[#17110E]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>
                View Bag (<span className="tabular-nums">{bagCount}</span>)
              </span>
            </span>
            <span className="tabular-nums">
              ৳{bagSubtotal.toLocaleString('en-US')}
              {bagSubtotal >= FREE_DELIVERY_THRESHOLD ? ' · Free Delivery' : ''}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
