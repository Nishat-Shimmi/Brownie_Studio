import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  GIFT_BOX_IMAGE,
  HERO_IMAGE,
  INSTAGRAM_BRIEFS,
  PLACEHOLDER_REVIEWS,
  PRODUCTS,
  SHORT_INGREDIENTS_LIST,
} from '../data/storeData';
import { PageId, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { PhotoBriefCard, ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToBag: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAddToBag }) => {
  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg bg-[#E8D6B9]/75 dark:bg-[#241A17] border border-[#98734C]/25 p-7 sm:p-10">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
                Baked Fresh in Dhaka · Gulshan · Banani · Dhanmondi · Uttara
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-[1.1] text-[#4A2922] dark:text-[#F3ECE1]">
                Naturally sweet. Deeply chocolatey.
              </h1>
              <p className="text-base leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85 max-w-md">
                Homemade fudgy brownies sweetened exclusively with whole Medjool and Khalas dates
                instead of refined sugar. Rich cocoa crumb, honest ingredients, baked to order in
                small Dhaka batches.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285] transition-colors whitespace-nowrap"
              >
                <span>Shop Brownies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gift-box')}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#4A2922]/45 dark:border-[#C99D6B]/50 px-6 py-3 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#4A2922]/8 dark:hover:bg-[#C99D6B]/10 transition-colors whitespace-nowrap"
              >
                Order a Gift Box
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-lg border border-[#98734C]/25 bg-[#E8D6B9] dark:bg-[#241A17]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Stacked fudgy chocolate date brownies on craft paper beside whole glossy Medjool dates and sea salt"
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
              eager
            />
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17]/80 border border-[#98734C]/20 p-5">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              100% Date-Sweetened
            </p>
            <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75">
              Zero refined cane sugar or artificial syrups—whole Medjool &amp; Khalas dates only.
            </p>
          </div>
          <div className="space-y-0.5 sm:border-x sm:border-[#98734C]/20 sm:px-5">
            <p className="text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              Baked Fresh Daily
            </p>
            <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75">
              Small afternoon trays cut and wrapped in unbleached parchment before dispatch.
            </p>
          </div>
          <div className="space-y-0.5 sm:pl-2">
            <p className="text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
              Same-Day Dhaka Delivery
            </p>
            <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75">
              Order by 2:00 PM · Free delivery on orders over <span className="font-semibold tabular-nums">৳1,500</span>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Short List of Real Ingredients */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start border-t border-[#98734C]/25 pt-14">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
              Pantry Transparency
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              A short list of real ingredients.
            </h2>
            <p className="text-sm leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
              Everything inside a Khurma &amp; Co. tray belongs in a home pantry—nothing
              synthetic, no glucose syrups, and nothing you cannot pronounce.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('ingredients')}
              className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] underline underline-offset-4 hover:text-[#98734C]"
            >
              <span>Inspect origins &amp; allergens</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#98734C]/25 rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/20">
            {SHORT_INGREDIENTS_LIST.map((item, idx) => (
              <div
                key={item.name}
                className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="sm:col-span-1 text-xs font-semibold tabular-nums text-[#98734C] dark:text-[#C99D6B]">
                  0{idx + 1}.
                </span>
                <h3 className="sm:col-span-4 font-serif text-base font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
                  {item.name}
                </h3>
                <p className="sm:col-span-7 text-sm text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-t border-[#98734C]/25 pt-14 mb-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
              Today&apos;s Bake
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Four signature squares
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] underline underline-offset-4 hover:text-[#98734C] self-start sm:self-auto"
          >
            <span>Filter &amp; view all flavours</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
          ))}
        </div>
      </section>

      {/* 4. Gift Box Teaser */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch rounded-lg bg-[#E8D6B9]/70 dark:bg-[#241A17] border border-[#98734C]/25 overflow-hidden">
          <div className="lg:col-span-6 overflow-hidden">
            <ResilientImage
              src={GIFT_BOX_IMAGE}
              alt="Open kraft gift box tied with cotton twine holding six date brownies and whole Medjool dates"
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center p-7 sm:p-12 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
              Eid · Birthdays · Dhaka Offices
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Curate a craft-paper Gift Box
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80">
              Choose 4, 6, or 12 squares, mix your favourite cocoa intensities, and add a
              handwritten note card. Packed in unbleached kraft board tied with cotton twine—ready
              to carry straight to a dinner table in Gulshan or Dhanmondi.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('gift-box')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285] transition-colors"
              >
                <span>Build Your Gift Box</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#4A2922]/40 dark:border-[#C99D6B]/45 px-5 py-3 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#4A2922]/8 transition-colors"
              >
                Corporate &amp; Bulk Orders
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Dates Explainer */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 border-t border-[#98734C]/25 pt-14">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
              Why Whole Dates
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Fruit-deep richness, without refined white sugar.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2 rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/20 p-6">
              <h3 className="font-serif text-lg font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
                Natural Fudge Moisture
              </h3>
              <p className="text-sm leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                Pitted Medjool dates hold a jammy caramel body that keeps cocoa brownies tender
                without flooding the pan with extra butter or syrup.
              </p>
            </div>
            <div className="space-y-2 rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/20 p-6">
              <h3 className="font-serif text-lg font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
                Honest Nutritional Note
              </h3>
              <p className="text-sm leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                Whole dates bring natural fruit sugars alongside dietary fibre and trace potassium.
                They are unrefined—not sugar-free in the clinical sense, and never pitched as a
                medical food.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Placeholder Reviews */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="border-t border-[#98734C]/25 pt-14 space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
                Early Tasting Notes (Placeholders)
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                Words from Dhaka tables
              </h2>
            </div>
            <p className="text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/70">
              Replace bracketed placeholders only with verified customer quotes before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLACEHOLDER_REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-dashed border-[#98734C]/45 p-6 space-y-4"
              >
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#98734C] dark:text-[#C99D6B]">
                    {rev.tag}
                  </span>
                  <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85 italic">
                    {rev.quote}
                  </p>
                </div>
                <footer className="text-xs font-medium text-[#4A2922] dark:text-[#E8D6B9]">
                  {rev.attribution}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Instagram Photo Brief Strip */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="border-t border-[#98734C]/25 pt-14 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
                From the Kitchen Table
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                Instagram Gallery Briefs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] underline underline-offset-4 self-start sm:self-auto"
            >
              <span>See our kitchen process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INSTAGRAM_BRIEFS.map((brief) => (
              <PhotoBriefCard key={brief.id} item={brief} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Order CTA */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="rounded-lg bg-[#4A2922] dark:bg-[#2A1A15] text-[#F8F3E9] p-8 sm:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl font-bold text-[#F8F3E9]">
              Ready for today&apos;s afternoon batch?
            </h2>
            <p className="text-sm sm:text-base text-[#E8D6B9]">
              Order before 2:00 PM for same-day delivery across Gulshan, Banani, Dhanmondi, and
              Uttara. Free Dhaka delivery above <span className="font-semibold tabular-nums">৳1,500</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#E8D6B9] px-6 py-3 text-sm font-semibold text-[#241A17] hover:bg-[#F8F3E9] transition-colors"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#E8D6B9]/55 px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-white/10 transition-colors"
            >
              Open Bag &amp; Checkout
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
