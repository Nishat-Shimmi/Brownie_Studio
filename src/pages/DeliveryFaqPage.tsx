import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { BRAND_CONTACT, DELIVERY_ZONES, FAQS } from '../data/storeData';
import { PageId } from '../types';

interface DeliveryFaqPageProps {
  onNavigate: (page: PageId) => void;
}

export const DeliveryFaqPage: React.FC<DeliveryFaqPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-14">
      <div className="space-y-3 border-b border-[#98734C]/25 pb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
          Dhaka Dispatch · Freshness · Payments
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Delivery &amp; FAQ
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
          Same-day afternoon delivery across central Dhaka for orders placed before{' '}
          <span className="font-semibold">2:00 PM</span>. Free delivery on all orders over{' '}
          <span className="font-semibold tabular-nums">৳1,500</span>.
        </p>
      </div>

      {/* Zones & Fees */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Dhaka Delivery Zones &amp; Cut-Off
        </h2>
        <div className="overflow-x-auto rounded-lg border border-[#98734C]/25 bg-[#E8D6B9]/35 dark:bg-[#241A17]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#98734C]/25 bg-[#E8D6B9]/75 dark:bg-[#2F211C] text-[#4A2922] dark:text-[#E8D6B9]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Dhaka Area</th>
                <th className="px-5 py-3.5 font-semibold">Delivery Fee</th>
                <th className="px-5 py-3.5 font-semibold">Same-Day Window (Order by 2 PM)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#98734C]/20 text-[#241A17]/85 dark:text-[#F3ECE1]/85">
              {DELIVERY_ZONES.map((row) => (
                <tr key={row.area}>
                  <td className="px-5 py-3.5 font-medium text-[#4A2922] dark:text-[#F3ECE1]">
                    {row.area}
                  </td>
                  <td className="px-5 py-3.5 tabular-nums">{row.fee}</td>
                  <td className="px-5 py-3.5">{row.window}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Storage & Payment Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-2.5">
          <h3 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#E8D6B9]">
            Freshness &amp; Storage
          </h3>
          <ul className="space-y-1.5 text-sm text-[#241A17]/85 dark:text-[#F3ECE1]/80">
            <li>· Cool AC room (airtight): up to 3 days</li>
            <li>· Refrigerated: up to 7 days</li>
            <li>· Freezer (wrapped individually): 30 days</li>
            <li>· Tip: warm 10 seconds before serving for molten fudge centres.</li>
          </ul>
        </div>

        <div className="rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-2.5">
          <h3 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#E8D6B9]">
            Payment Methods
          </h3>
          <ul className="space-y-1.5 text-sm text-[#241A17]/85 dark:text-[#F3ECE1]/80">
            <li>· bKash ({BRAND_CONTACT.bkashMerchant})</li>
            <li>· Nagad ({BRAND_CONTACT.nagadMerchant})</li>
            <li>· Cash on Delivery (COD) across Dhaka</li>
            <li>· Orders of 5+ gift boxes require a 50% booking deposit.</li>
          </ul>
        </div>

        <div className="rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-2.5">
          <h3 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#E8D6B9]">
            Allergens &amp; Dates
          </h3>
          <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80">
            Contains dairy, eggs, wheat (gluten), and walnuts (in nut batches; shared kitchen).
            Whole dates contain natural fruit sugars—no refined sugar is added.
          </p>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#98734C]/25 rounded-lg border border-[#98734C]/25 bg-[#E8D6B9]/35 dark:bg-[#241A17]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#4A2922] dark:text-[#F3ECE1] hover:bg-[#E8D6B9]/40 dark:hover:bg-[#2E201C]"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/80">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E]"
          >
            Order Fresh Brownies
          </button>
        </div>
      </section>
    </div>
  );
};
