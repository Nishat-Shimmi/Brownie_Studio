import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus, Sparkles } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  GIFT_BOX_IMAGE,
  GIFT_BOX_SIZES,
  PRODUCTS,
} from '../data/storeData';
import { CartItem, PageId } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface GiftBoxPageProps {
  onAddCustomBox: (item: CartItem) => void;
  onNavigate: (page: PageId) => void;
}

export const GiftBoxPage: React.FC<GiftBoxPageProps> = ({ onAddCustomBox, onNavigate }) => {
  const [boxSize, setBoxSize] = useState<4 | 6 | 12>(6);
  const [counts, setCounts] = useState<Record<string, number>>({
    'classic-fudgy': 2,
    'roasted-walnut': 2,
    'midnight-85': 1,
    'salted-caramel-khalas': 1,
  });
  const [cardMessage, setCardMessage] = useState('');
  const [boxAdded, setBoxAdded] = useState(false);

  const totalSelected = useMemo(
    () => Object.values(counts).reduce((sum, n) => sum + n, 0),
    [counts]
  );

  const activeTier = GIFT_BOX_SIZES.find((t) => t.size === boxSize) ?? GIFT_BOX_SIZES[1];

  // Dynamic price: base tier discount on sum of selected pieces, or proportional tier price
  const boxPrice = useMemo(() => {
    if (totalSelected === 0) return activeTier.basePrice;
    const rawSum = PRODUCTS.reduce(
      (sum, p) => sum + (counts[p.id] || 0) * p.price,
      0
    );
    // Keep a gentle ~5% gift-box bundle savings when full, minimum ৳380 * size
    const discounted = Math.round((rawSum * 0.95) / 10) * 10;
    return totalSelected === boxSize ? discounted : activeTier.basePrice;
  }, [counts, totalSelected, boxSize, activeTier.basePrice]);

  const handleSizeChange = (newSize: 4 | 6 | 12) => {
    setBoxSize(newSize);
    if (newSize === 4) {
      setCounts({
        'classic-fudgy': 1,
        'roasted-walnut': 1,
        'midnight-85': 1,
        'salted-caramel-khalas': 1,
      });
    } else if (newSize === 6) {
      setCounts({
        'classic-fudgy': 2,
        'roasted-walnut': 2,
        'midnight-85': 1,
        'salted-caramel-khalas': 1,
      });
    } else {
      setCounts({
        'classic-fudgy': 3,
        'roasted-walnut': 3,
        'midnight-85': 3,
        'salted-caramel-khalas': 3,
      });
    }
  };

  const adjustFlavor = (id: string, delta: number) => {
    setCounts((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next < 0) return prev;
      if (delta > 0 && totalSelected >= boxSize) return prev;
      return { ...prev, [id]: next };
    });
  };

  const fillEvenly = () => {
    const per = Math.floor(boxSize / PRODUCTS.length);
    const rem = boxSize % PRODUCTS.length;
    const next: Record<string, number> = {};
    PRODUCTS.forEach((p, idx) => {
      next[p.id] = per + (idx < rem ? 1 : 0);
    });
    setCounts(next);
  };

  const isComplete = totalSelected === boxSize;

  const handleAddBox = () => {
    if (!isComplete) return;
    const summary = PRODUCTS.filter((p) => (counts[p.id] || 0) > 0)
      .map((p) => `${counts[p.id]}x ${p.name}`)
      .join(', ');

    onAddCustomBox({
      cartItemId: `giftbox-${boxSize}-${Date.now()}`,
      name: `${boxSize}-Piece Custom Gift Box`,
      unitPrice: boxPrice,
      quantity: 1,
      image: GIFT_BOX_IMAGE,
      alt: `${boxSize}-piece craft gift box of Khurma & Co. date brownies`,
      subtitle: summary,
      isGiftBox: true,
      giftMessage: cardMessage.trim() || undefined,
    });

    setBoxAdded(true);
    window.setTimeout(() => setBoxAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3 border-b border-[#98734C]/25 pb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
          Eid · Birthdays · Dhaka Gifting
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Gift Box Builder
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
          Every box is packed in unbleached kraft board with parchment dividers, tied with cotton
          twine, and accompanied by a hand-lettered note card.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        {/* Left 7 Cols: Builder Steps */}
        <div className="lg:col-span-7 space-y-10">
          {/* Step 1: Size */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
              01. Choose box size
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {GIFT_BOX_SIZES.map((tier) => {
                const selected = boxSize === tier.size;
                return (
                  <button
                    key={tier.size}
                    type="button"
                    onClick={() => handleSizeChange(tier.size)}
                    aria-pressed={selected}
                    className={`flex flex-col items-start justify-between rounded-lg border p-4 text-left transition-colors min-h-28 ${
                      selected
                        ? 'border-[#4A2922] bg-[#E8D6B9] dark:border-[#C99D6B] dark:bg-[#2F211C]'
                        : 'border-[#98734C]/30 bg-[#E8D6B9]/40 hover:bg-[#E8D6B9]/70 dark:bg-[#241A17] dark:hover:bg-[#2C201C]'
                    }`}
                  >
                    <span className="font-serif text-lg font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                      {tier.size} Pieces
                    </span>
                    <span className="text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/75 mt-1">
                      {tier.note}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#4A2922] dark:text-[#C99D6B] mt-3">
                      From ৳{tier.basePrice.toLocaleString('en-US')}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Flavors */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
                  02. Pick your flavours
                </h2>
                <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75 mt-1">
                  Selected{' '}
                  <span className="font-bold tabular-nums text-[#4A2922] dark:text-[#E8D6B9]">
                    {totalSelected} / {boxSize}
                  </span>{' '}
                  squares
                </p>
              </div>
              <button
                type="button"
                onClick={fillEvenly}
                className="inline-flex min-h-12 items-center gap-1.5 rounded-md border border-[#98734C]/45 px-3.5 py-2 text-xs font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#E8D6B9]/55 dark:hover:bg-[#241A17]"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Balanced Mix</span>
              </button>
            </div>

            <div className="space-y-3">
              {PRODUCTS.map((product) => {
                const qty = counts[product.id] || 0;
                return (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded bg-[#E8D6B9] dark:bg-[#17110E]">
                        <ResilientImage
                          src={product.image}
                          alt={product.alt}
                          aspectClass="h-full w-full"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="font-serif text-base font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75">
                          {product.cocoaPercent}% cocoa ·{' '}
                          <span className="font-semibold tabular-nums">৳{product.price}</span>/pc
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => adjustFlavor(product.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove one ${product.name}`}
                        className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] text-[#4A2922] dark:text-[#E8D6B9] disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold tabular-nums text-[#4A2922] dark:text-[#F3ECE1]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustFlavor(product.id, 1)}
                        disabled={totalSelected >= boxSize}
                        aria-label={`Add one ${product.name}`}
                        className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] text-[#4A2922] dark:text-[#E8D6B9] disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step 3: Gift Card Message */}
          <section className="space-y-3">
            <label
              htmlFor="gift-card-message"
              className="block font-serif text-2xl font-semibold text-[#4A2922] dark:text-[#F3ECE1]"
            >
              03. Add a card message (optional)
            </label>
            <textarea
              id="gift-card-message"
              rows={3}
              maxLength={180}
              value={cardMessage}
              onChange={(e) => setCardMessage(e.target.value)}
              placeholder="Eid Mubarak from Banani! Warm these for 10 seconds before serving."
              className="w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#1D1512] px-4 py-3 text-sm text-[#241A17] dark:text-[#F3ECE1] placeholder:text-[#241A17]/45 dark:placeholder:text-[#F3ECE1]/40"
            />
            <p className="text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/70 tabular-nums">
              {cardMessage.length}/180 characters · Written by hand on heavy cotton card
            </p>
          </section>
        </div>

        {/* Right 5 Cols: Summary Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-lg bg-[#E8D6B9]/70 dark:bg-[#241A17] border border-[#98734C]/30 p-6 space-y-6">
          <div className="overflow-hidden rounded-md bg-[#E8D6B9] dark:bg-[#17110E]">
            <ResilientImage
              src={GIFT_BOX_IMAGE}
              alt="Kraft paper gift box holding assorted Khurma & Co. brownies"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                {boxSize}-Piece Kraft Box
              </h3>
              <span className="text-xl font-bold tabular-nums text-[#4A2922] dark:text-[#E8D6B9]">
                ৳{boxPrice.toLocaleString('en-US')}
              </span>
            </div>

            <div className="space-y-1.5 border-y border-[#98734C]/25 py-3 text-sm">
              {PRODUCTS.filter((p) => (counts[p.id] || 0) > 0).map((p) => (
                <div key={p.id} className="flex justify-between text-[#241A17]/85 dark:text-[#F3ECE1]/85">
                  <span>{p.name}</span>
                  <span className="font-semibold tabular-nums">&times; {counts[p.id]}</span>
                </div>
              ))}
              {totalSelected === 0 && (
                <p className="text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/70">
                  Select {boxSize} squares from the left list.
                </p>
              )}
            </div>

            {cardMessage.trim() && (
              <div className="rounded bg-[#F8F3E9]/80 dark:bg-[#17110E] p-3 text-xs italic text-[#241A17]/85 dark:text-[#F3ECE1]/85">
                &ldquo;{cardMessage.trim()}&rdquo;
              </div>
            )}

            <p className="text-xs text-[#4A2922] dark:text-[#C99D6B] font-medium">
              {boxPrice >= FREE_DELIVERY_THRESHOLD
                ? 'Qualifies for free Dhaka delivery.'
                : `Add ৳${(FREE_DELIVERY_THRESHOLD - boxPrice).toLocaleString('en-US')} more for free Dhaka delivery.`}
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={!isComplete}
              onClick={handleAddBox}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] disabled:opacity-45 dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285] transition-colors"
            >
              {boxAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Gift Box Added to Bag</span>
                </>
              ) : isComplete ? (
                <span>Add Box to Bag — ৳{boxPrice.toLocaleString('en-US')}</span>
              ) : (
                <span>Select {boxSize - totalSelected} more piece(s)</span>
              )}
            </button>

            {boxAdded && (
              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="flex min-h-12 w-full items-center justify-center rounded-md border border-[#4A2922]/45 dark:border-[#C99D6B]/50 px-5 py-2.5 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9] hover:bg-[#4A2922]/8"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
