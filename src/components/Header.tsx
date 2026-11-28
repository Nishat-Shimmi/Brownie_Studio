import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  bagCount: number;
  bagSubtotal: number;
}

const TOP_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'shop', label: 'Shop' },
  { id: 'gift-box', label: 'Gift Box' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'story', label: 'Story' },
  { id: 'business-plan', label: 'Business Plan' },
];

const ALL_MOBILE_NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop Brownies' },
  { id: 'gift-box', label: 'Gift Box Builder' },
  { id: 'ingredients', label: 'Our Ingredients' },
  { id: 'story', label: 'Our Story' },
  { id: 'delivery', label: 'Delivery & FAQ' },
  { id: 'contact', label: 'Contact & Corporate' },
  { id: 'business-plan', label: 'Business Plan' },
  { id: 'checkout', label: 'Bag & Checkout' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  bagCount,
}) => {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {showBanner && (
        <div className="bg-[#4A2922] text-[#F8F3E9] dark:bg-[#2C1A15] dark:text-[#F3ECE1] border-b border-[#98734C]/25">
          <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-between px-4 sm:px-6 text-xs">
            <p className="truncate pr-3">
              Same-day Dhaka delivery (order by 2 PM) · Free over{' '}
              <span className="font-semibold tabular-nums">৳1,500</span> ·{' '}
              <button
                type="button"
                onClick={() => handleNav('delivery')}
                className="underline underline-offset-2 hover:text-[#E8D6B9] focus-visible:outline-white whitespace-nowrap"
              >
                Delivery &amp; FAQ
              </button>
            </p>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss delivery announcement"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded hover:bg-white/10 transition-colors"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="bg-[#F8F3E9]/95 dark:bg-[#17110E]/95 backdrop-blur-sm border-b border-[#98734C]/25">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#4A2922] dark:text-[#E8D6B9] whitespace-nowrap shrink-0"
          >
            Khurma &amp; Co.
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {TOP_NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'border-[#4A2922] text-[#4A2922] dark:border-[#E8D6B9] dark:text-[#E8D6B9]'
                      : 'border-transparent text-[#241A17]/80 hover:text-[#4A2922] hover:border-[#98734C]/60 dark:text-[#F3ECE1]/80 dark:hover:text-[#E8D6B9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('checkout')}
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#4A2922] px-4 py-2 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Bag (<span className="tabular-nums">{bagCount}</span>)
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden min-h-12 min-w-12 items-center justify-center rounded-md border border-[#98734C]/40 text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#E8D6B9]/50 dark:hover:bg-[#241A17]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#98734C]/20 bg-[#F8F3E9] dark:bg-[#17110E] px-4 py-4"
          >
            <div className="grid grid-cols-1 gap-1">
              {ALL_MOBILE_NAV.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex min-h-12 w-full items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#E8D6B9] text-[#4A2922] dark:bg-[#2B1E1A] dark:text-[#E8D6B9]'
                        : 'text-[#241A17] hover:bg-[#E8D6B9]/50 dark:text-[#F3ECE1] dark:hover:bg-[#241A17]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
