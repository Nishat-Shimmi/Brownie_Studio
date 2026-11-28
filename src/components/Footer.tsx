import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { BRAND_CONTACT } from '../data/storeData';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, isDark, onToggleTheme }) => {
  return (
    <footer className="border-t border-[#98734C]/25 bg-[#E8D6B9]/45 dark:bg-[#1D1512]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <p className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#E8D6B9]">
              Khurma &amp; Co.
            </p>
            <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80 max-w-sm">
              Naturally sweet. Deeply chocolatey. Homemade fudgy brownies sweetened exclusively with
              whole Medjool and Khalas dates in Dhaka, Bangladesh.
            </p>
            <p className="text-xs leading-relaxed text-[#241A17]/75 dark:text-[#F3ECE1]/70">
              Allergen notice: Contains dairy and eggs (except pre-ordered vegan batches) and wheat
              gluten. Baked in a kitchen handling tree nuts. Whole dates contain natural sugars.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              Store &amp; Craft
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'home' as PageId, label: 'Home' },
                { id: 'shop' as PageId, label: 'Shop Brownies' },
                { id: 'gift-box' as PageId, label: 'Gift Box Builder' },
                { id: 'ingredients' as PageId, label: 'Our Ingredients' },
                { id: 'story' as PageId, label: 'Our Story' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="py-1 text-left text-[#241A17]/85 hover:text-[#4A2922] dark:text-[#F3ECE1]/80 dark:hover:text-[#E8D6B9] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              Orders &amp; Strategy
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { id: 'delivery' as PageId, label: 'Delivery & FAQ' },
                { id: 'checkout' as PageId, label: 'Bag & Checkout' },
                { id: 'contact' as PageId, label: 'Contact & Corporate' },
                { id: 'business-plan' as PageId, label: 'Business Plan & Launch Guide' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="py-1 text-left text-[#241A17]/85 hover:text-[#4A2922] dark:text-[#F3ECE1]/80 dark:hover:text-[#E8D6B9] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h2 className="font-sans text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              Dhaka Kitchen
            </h2>
            <div className="space-y-1.5 text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/75">
              <p>{BRAND_CONTACT.kitchenArea}</p>
              <p>{BRAND_CONTACT.whatsappNumberDisplay}</p>
              <p>{BRAND_CONTACT.licenseNo}</p>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light cream mode' : 'Switch to dark cocoa mode'}
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#241A17] px-4 py-2 text-xs font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#E8D6B9]/60 dark:hover:bg-[#32241F] transition-colors whitespace-nowrap"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>Cream Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>Dark Cocoa</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#98734C]/25 pt-6 text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Khurma &amp; Co. Dhaka, Bangladesh.</p>
          <p>Baked fresh daily · No refined sugar · Whole Medjool &amp; Khalas dates</p>
        </div>
      </div>
    </footer>
  );
};
