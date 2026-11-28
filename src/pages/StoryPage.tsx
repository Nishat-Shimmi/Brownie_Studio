import React from 'react';
import { HERO_IMAGE, STORY_PHOTO_BRIEFS } from '../data/storeData';
import { PageId } from '../types';
import { PhotoBriefCard, ResilientImage } from '../components/ResilientImage';

interface StoryPageProps {
  onNavigate: (page: PageId) => void;
}

const BAKING_STEPS = [
  {
    step: '01',
    title: 'Hand-pitted & soaked warm',
    body: 'Every morning starts by pitting whole Medjool and Khalas dates by hand and steeping them in warm water until soft enough to purée into a glossy, caramel-dark paste.',
  },
  {
    step: '02',
    title: 'Browned butter & dark cocoa',
    body: 'We melt 70%–85% dark couverture chocolate into lightly browned cultured butter, then whisk the warm mixture directly into the date purée for sheen and depth.',
  },
  {
    step: '03',
    title: 'Low-temperature fudgy bake',
    body: 'Minimal unbleached flour is folded gently by hand. Trays come out of the oven while the centre still trembles slightly—setting into a dense truffle crumb as they cool.',
  },
  {
    step: '04',
    title: 'Cut thick, wrapped in kraft',
    body: 'Chilled slabs are sliced into generous 95g–105g squares, dusted or glazed to order, and packed in unbleached parchment for Dhaka evening riders.',
  },
];

export const StoryPage: React.FC<StoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-16">
      {/* Founder Story */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
            Our Story · Dhaka Kitchen
          </p>
          <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Built for people in Dhaka who love real chocolate, without the sugar crash.
          </h1>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            <p>
              Khurma &amp; Co. began in a home kitchen in Dhaka after too many desserts forced a
              tired choice: heavy white-sugar frosting on one side, or dry, chalky &ldquo;diet&rdquo;
              bars on the other.
            </p>
            <p>
              We spent months testing how whole Medjool and Khalas dates behave inside serious
              dark chocolate batter—discovering that when soaked warm and whisked properly, dates
              deliver a paper-thin crackled top and a deep, fudgy centre with zero refined sugar.
            </p>
            <p className="rounded-md bg-[#E8D6B9]/55 dark:bg-[#241A17] border border-dashed border-[#98734C]/50 p-4 text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/80">
              [FOUNDER NOTE PLACEHOLDER]: Add your founder&apos;s name, background, and personal
              Dhaka kitchen memory here before launch.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-lg border border-[#98734C]/25 bg-[#E8D6B9] dark:bg-[#241A17]">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Small-batch date brownies stacked on kraft paper beside whole Medjool dates"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
      </section>

      {/* Baking Process */}
      <section className="border-t border-[#98734C]/25 pt-14 space-y-8">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
            Craft &amp; Method
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            How every tray is made
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BAKING_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/20 p-6 space-y-3"
            >
              <span className="text-xs font-bold tabular-nums text-[#98734C] dark:text-[#C99D6B]">
                {item.step}.
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Kitchen Photo Placeholders */}
      <section className="border-t border-[#98734C]/25 pt-14 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
              Kitchen Photography Slots
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Behind the parchment [PHOTO]
            </h2>
          </div>
          <p className="text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/70">
            Shoot these 3 process frames in your Dhaka kitchen before launch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STORY_PHOTO_BRIEFS.map((brief) => (
            <PhotoBriefCard key={brief.id} item={brief} />
          ))}
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E]"
          >
            Taste Today&apos;s Batch
          </button>
        </div>
      </section>
    </div>
  );
};
