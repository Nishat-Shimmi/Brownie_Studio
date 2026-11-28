import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';
import { FULL_INGREDIENTS } from '../data/storeData';
import { PageId } from '../types';

interface IngredientsPageProps {
  onNavigate: (page: PageId) => void;
}

export const IngredientsPage: React.FC<IngredientsPageProps> = ({ onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(true);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#98734C]/25 pb-8">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
            Sourcing &amp; Pantry Ledger
          </p>
          <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Our Ingredients
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
            We replace refined white and brown cane sugar with whole Medjool and Khalas dates,
            paired with high-cocoa dark chocolate and cultured butter. Every ingredient has a
            clear origin and a kitchen purpose.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] self-start lg:self-auto whitespace-nowrap"
        >
          Shop All Brownies
        </button>
      </div>

      {/* Expandable Ingredient & Allergen Drawer */}
      <section className="rounded-lg bg-[#E8D6B9]/75 dark:bg-[#241A17] border border-[#98734C]/35 overflow-hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
          className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#E8D6B9] dark:hover:bg-[#2F211C] transition-colors"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 text-[#4A2922] dark:text-[#C99D6B]" aria-hidden="true" />
            <span className="font-serif text-lg sm:text-xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Ingredient &amp; Allergen Drawer
            </span>
          </div>
          {drawerOpen ? (
            <ChevronUp className="h-5 w-5 shrink-0 text-[#4A2922] dark:text-[#E8D6B9]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#4A2922] dark:text-[#E8D6B9]" aria-hidden="true" />
          )}
        </button>

        {drawerOpen && (
          <div className="border-t border-[#98734C]/25 px-6 py-6 grid grid-cols-1 gap-6 md:grid-cols-3 text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            <div className="space-y-1.5">
              <h2 className="font-serif text-base font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                Tree Nuts &amp; Cross-Contact
              </h2>
              <p>
                Roasted Walnut contains Kashmiri walnuts. Classic Fudgy, Midnight 85%, and Salted
                Caramel Khalas contain no nuts in the recipe, though all brownies share ovens and
                cutting boards with tree nuts.
              </p>
            </div>
            <div className="space-y-1.5">
              <h2 className="font-serif text-base font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                Dairy, Eggs &amp; Gluten
              </h2>
              <p>
                Standard trays contain cultured dairy butter, farm eggs, and unbleached wheat flour
                (may contain gluten). Plant-based coconut-oil &amp; flax batches can be pre-ordered
                24 hours ahead.
              </p>
            </div>
            <div className="space-y-1.5">
              <h2 className="font-serif text-base font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                Natural Fruit Sugars Notice
              </h2>
              <p>
                Whole Medjool and Khalas dates contain naturally occurring fruit sugars alongside
                dietary fibre. We never add refined cane sugar, corn syrup, or artificial
                sweeteners.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Full Ingredients Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FULL_INGREDIENTS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                  {item.name}
                </h2>
                <span className="text-xs font-medium text-[#98734C] dark:text-[#C99D6B]">
                  {item.origin}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#4A2922]/85 dark:text-[#E8D6B9]/85">
                Purpose: {item.purpose}
              </p>
              <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80 pt-1">
                {item.notes}
              </p>
            </div>

            {item.allergenFlag && (
              <p className="text-xs font-medium text-[#4A2922] dark:text-[#E8D6B9] border-t border-[#98734C]/20 pt-3">
                Allergen: {item.allergenFlag}
              </p>
            )}
          </article>
        ))}
      </section>
    </div>
  );
};
