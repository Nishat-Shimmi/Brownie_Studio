import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onAddToBag: (product: Product) => void;
  showPhotoBrief?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToBag,
  showPhotoBrief = false,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToBag(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col justify-between rounded-lg bg-[#E8D6B9]/65 dark:bg-[#241A17] border border-[#98734C]/25 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="overflow-hidden bg-[#E8D6B9] dark:bg-[#1D1512]">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            aspectClass="aspect-[4/3]"
            className="transition-transform duration-300 group-hover:scale-[1.02]"
            caption={product.photoBrief}
          />
        </div>

        <div className="p-5 space-y-3.5">
          {/* Dietary tags — pill shapes strictly for dietary tags */}
          <div className="flex flex-wrap gap-1.5">
            {product.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-[#98734C]/40 bg-[#F8F3E9] dark:bg-[#17110E] px-2.5 py-0.5 text-[11px] font-medium text-[#4A2922] dark:text-[#E8D6B9]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[#98734C] dark:text-[#C99D6B]">
              {product.weight} · {product.sweetener}
            </p>
            <h3 className="font-serif text-xl font-semibold leading-snug text-[#4A2922] dark:text-[#F3ECE1]">
              {product.name}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80">
            {product.shortDescription}
          </p>

          {/* Cocoa-intensity bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/75">
              <span>Cocoa intensity</span>
              <span className="font-semibold tabular-nums">{product.cocoaPercent}%</span>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-sm bg-[#241A17]/12 dark:bg-[#F3ECE1]/15"
              role="progressbar"
              aria-valuenow={product.cocoaPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${product.cocoaPercent}% cocoa intensity`}
            >
              <div
                className="h-full bg-[#4A2922] dark:bg-[#C99D6B]"
                style={{ width: `${product.cocoaPercent}%` }}
              />
            </div>
          </div>

          {showPhotoBrief && (
            <p className="text-[11px] leading-relaxed text-[#241A17]/65 dark:text-[#F3ECE1]/60 border-t border-[#98734C]/20 pt-2">
              [PHOTO BRIEF]: {product.photoBrief}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-[#98734C]/20 px-5 py-4 bg-[#F8F3E9]/50 dark:bg-[#1D1512]/60">
        <div>
          <p className="text-[11px] text-[#241A17]/65 dark:text-[#F3ECE1]/65">Per square</p>
          <p className="text-lg font-bold tabular-nums text-[#4A2922] dark:text-[#E8D6B9]">
            ৳{product.price}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
            justAdded
              ? 'bg-[#98734C] text-[#F8F3E9] dark:bg-[#E8D6B9] dark:text-[#17110E]'
              : 'bg-[#4A2922] text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add to Bag</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
