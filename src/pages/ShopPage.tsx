import React, { useState } from 'react';
import { PRODUCTS } from '../data/storeData';
import { PageId, Product, ProductFilter } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  onAddToBag: (product: Product) => void;
  onNavigate: (page: PageId) => void;
}

const FILTERS: { id: ProductFilter; label: string }[] = [
  { id: 'all', label: 'All Brownies' },
  { id: 'nut-free', label: 'Nut-Free Recipe' },
  { id: 'with-nuts', label: 'With Walnuts' },
  { id: 'extra-dark', label: '85% Extra Dark' },
  { id: 'caramel', label: 'Date Caramel' },
];

export const ShopPage: React.FC<ShopPageProps> = ({ onAddToBag, onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.filterTags.includes(activeFilter));

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#98734C]/25 pb-8">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
            Small-Batch Dhaka Bakery
          </p>
          <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Shop Date-Sweetened Brownies
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
            Every square is cut thick (95g–105g), baked fresh without refined white sugar, and
            packed in unbleached parchment. Free Dhaka delivery on orders over{' '}
            <span className="font-semibold tabular-nums">৳1,500</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('gift-box')}
          className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#4A2922]/40 dark:border-[#C99D6B]/50 px-5 py-2.5 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#E8D6B9]/55 dark:hover:bg-[#241A17] transition-colors self-start lg:self-auto whitespace-nowrap"
        >
          Looking for 4, 6 or 12-piece Gift Boxes?
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter brownies">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={isActive}
              className={`min-h-12 rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#4A2922] text-[#F8F3E9] dark:bg-[#C99D6B] dark:text-[#17110E]'
                  : 'bg-[#E8D6B9]/65 text-[#4A2922] hover:bg-[#E8D6B9] dark:bg-[#241A17] dark:text-[#E8D6B9] dark:hover:bg-[#33241F]'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToBag={onAddToBag}
            showPhotoBrief
          />
        ))}
      </div>

      {/* Allergen & Natural Sugar Transparency */}
      <div className="rounded-lg bg-[#E8D6B9]/50 dark:bg-[#241A17] border border-[#98734C]/25 p-6 text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80 space-y-2">
        <p className="font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
          Ingredient &amp; Allergen Note
        </p>
        <p>
          Our brownies are sweetened exclusively with whole Medjool and Khalas dates (which
          naturally contain fruit sugars) and zero refined cane sugar. Standard batches contain
          dairy butter, farm eggs, and wheat flour. Our kitchen handles walnuts daily; vegan
          coconut-oil batches are baked to pre-order with 24 hours notice.
        </p>
      </div>
    </div>
  );
};
