import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import {
  BRAND_CONTACT,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from '../data/storeData';
import { CartItem, OrderFormState, PageId, PaymentMethod } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CheckoutPageProps {
  cart: CartItem[];
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
}

const getTodayISO = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigate,
}) => {
  const [form, setForm] = useState<OrderFormState>({
    name: '',
    phone: '',
    address: '',
    area: DELIVERY_ZONES[0].area,
    deliveryDate: getTodayISO(),
    note: '',
    paymentMethod: 'Cash on Delivery',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormState, string>>>({});
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderRef: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    customer: OrderFormState;
    whatsappUrl: string;
  } | null>(null);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const deliveryFee =
    cart.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const amountRemainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeProgressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof OrderFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please share your full name so our rider knows who to ask for.';
    }
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid Bangladesh mobile number (e.g. 01712-345678).';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      nextErrors.address = 'Include your house, road, and flat/floor number in Dhaka.';
    }
    if (!form.deliveryDate) {
      nextErrors.deliveryDate = 'Please pick a preferred delivery date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppLink = (
    orderRef: string,
    items: CartItem[],
    sub: number,
    deliv: number,
    tot: number,
    customer: OrderFormState
  ) => {
    const lines = [
      `Assalamu Alaikum Khurma & Co.! New Order (${orderRef}):`,
      '',
      ...items.map(
        (i) =>
          `• ${i.quantity}x ${i.name} (৳${(i.unitPrice * i.quantity).toLocaleString('en-US')})${
            i.subtitle ? ` [${i.subtitle}]` : ''
          }${i.giftMessage ? ` — Card: "${i.giftMessage}"` : ''}`
      ),
      '',
      `Subtotal: ৳${sub.toLocaleString('en-US')}`,
      `Delivery (${customer.area}): ${deliv === 0 ? 'FREE' : `৳${deliv}`}`,
      `Total Payable: ৳${tot.toLocaleString('en-US')}`,
      `Payment Method: ${customer.paymentMethod}`,
      '',
      `Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Address: ${customer.address}, ${customer.area}`,
      `Delivery Date: ${customer.deliveryDate}`,
      customer.note.trim() ? `Note: ${customer.note.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    const orderRef = `KH-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshotItems = [...cart];
    const whatsappUrl = buildWhatsAppLink(
      orderRef,
      snapshotItems,
      subtotal,
      deliveryFee,
      total,
      form
    );

    setSubmittedOrder({
      orderRef,
      items: snapshotItems,
      subtotal,
      deliveryFee,
      total,
      customer: { ...form },
      whatsappUrl,
    });
    onClearCart();
  };

  if (submittedOrder) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12">
        <div className="mx-auto max-w-2xl rounded-lg bg-[#E8D6B9]/65 dark:bg-[#241A17] border border-[#98734C]/35 p-7 sm:p-10 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-7 w-7 shrink-0 text-[#4A2922] dark:text-[#C99D6B]" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#98734C] dark:text-[#C99D6B]">
                Order Summary Prepared · Ref {submittedOrder.orderRef}
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                Thank you, {submittedOrder.customer.name}
              </h1>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            Tap the WhatsApp button below to send your pre-filled order straight to our Dhaka
            kitchen team so we can confirm oven slot and rider dispatch.
          </p>

          <div className="rounded-md bg-[#F8F3E9] dark:bg-[#17110E] border border-[#98734C]/25 p-5 space-y-3 text-sm">
            <div className="space-y-2 border-b border-[#98734C]/20 pb-3">
              {submittedOrder.items.map((item) => (
                <div key={item.cartItemId} className="flex justify-between gap-4">
                  <div>
                    <p className="font-medium text-[#4A2922] dark:text-[#F3ECE1]">
                      {item.quantity}&times; {item.name}
                    </p>
                    {item.subtitle && (
                      <p className="text-xs text-[#241A17]/70 dark:text-[#F3ECE1]/70">
                        {item.subtitle}
                      </p>
                    )}
                    {item.giftMessage && (
                      <p className="text-xs italic text-[#98734C] dark:text-[#C99D6B]">
                        Card: &ldquo;{item.giftMessage}&rdquo;
                      </p>
                    )}
                  </div>
                  <span className="font-semibold tabular-nums">
                    ৳{(item.unitPrice * item.quantity).toLocaleString('en-US')}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/80">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">৳{submittedOrder.subtotal.toLocaleString('en-US')}</span>
              </div>
              <div className="flex justify-between">
                <span>Dhaka Delivery ({submittedOrder.customer.area})</span>
                <span className="tabular-nums">
                  {submittedOrder.deliveryFee === 0 ? 'Free' : `৳${submittedOrder.deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#98734C]/20 text-base font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                <span>Total ({submittedOrder.customer.paymentMethod})</span>
                <span className="tabular-nums">৳{submittedOrder.total.toLocaleString('en-US')}</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75 space-y-0.5">
              <p>
                Deliver to: {submittedOrder.customer.address}, {submittedOrder.customer.area}
              </p>
              <p>
                Phone: {submittedOrder.customer.phone} · Date: {submittedOrder.customer.deliveryDate}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={submittedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Order via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedOrder(null);
                onNavigate('shop');
              }}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#4A2922]/40 dark:border-[#C99D6B]/50 px-5 py-3 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]"
            >
              Order More Brownies
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3 border-b border-[#98734C]/25 pb-6">
        <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
          Dhaka Order &amp; WhatsApp Checkout
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Your Bag &amp; Checkout
        </h1>
      </div>

      {/* Free Delivery Progress Hint */}
      <div className="rounded-lg bg-[#E8D6B9]/65 dark:bg-[#241A17] border border-[#98734C]/25 p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium text-[#4A2922] dark:text-[#E8D6B9]">
            {amountRemainingForFree === 0 && cart.length > 0
              ? 'Free Dhaka delivery unlocked!'
              : `Add ৳${amountRemainingForFree.toLocaleString('en-US')} more for free Dhaka delivery (orders over ৳1,500)`}
          </span>
          <span className="text-xs font-semibold tabular-nums text-[#98734C] dark:text-[#C99D6B]">
            ৳{subtotal.toLocaleString('en-US')} / ৳{FREE_DELIVERY_THRESHOLD.toLocaleString('en-US')}
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-sm bg-[#241A17]/12 dark:bg-[#F3ECE1]/15"
          role="progressbar"
          aria-valuenow={freeProgressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Free delivery progress"
        >
          <div
            className="h-full bg-[#4A2922] dark:bg-[#C99D6B] transition-transform duration-200"
            style={{ width: `${freeProgressPct}%` }}
          />
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/25 p-10 text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Your brownie bag is empty
          </h2>
          <p className="text-sm text-[#241A17]/80 dark:text-[#F3ECE1]/80 max-w-md mx-auto">
            Add individual squares or assemble a custom 4, 6, or 12-piece kraft gift box for
            afternoon Dhaka dispatch.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] dark:bg-[#C99D6B] dark:text-[#17110E]"
            >
              Browse Brownies
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gift-box')}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#4A2922]/45 dark:border-[#C99D6B]/50 px-6 py-3 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]"
            >
              Build a Gift Box
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Bag Items (Left 6 Cols) */}
          <section className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#4A2922] dark:text-[#F3ECE1]">
              Items in Your Bag
            </h2>

            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded bg-[#E8D6B9] dark:bg-[#17110E]">
                      <ResilientImage src={item.image} alt={item.alt} aspectClass="h-full w-full" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-base font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                        {item.name}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75">
                          {item.subtitle}
                        </p>
                      )}
                      {item.giftMessage && (
                        <p className="text-xs italic text-[#98734C] dark:text-[#C99D6B]">
                          Card: &ldquo;{item.giftMessage}&rdquo;
                        </p>
                      )}
                      <p className="text-sm font-bold tabular-nums text-[#4A2922] dark:text-[#E8D6B9]">
                        ৳{(item.unitPrice * item.quantity).toLocaleString('en-US')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartItemId, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] text-[#4A2922] dark:text-[#E8D6B9]"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartItemId, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] text-[#4A2922] dark:text-[#E8D6B9]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-[#4A2922]/75 hover:text-[#4A2922] dark:text-[#E8D6B9]/70 dark:hover:text-[#E8D6B9]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-[#E8D6B9]/65 dark:bg-[#241A17] border border-[#98734C]/25 p-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">৳{subtotal.toLocaleString('en-US')}</span>
              </div>
              <div className="flex justify-between">
                <span>Dhaka Delivery</span>
                <span className="font-semibold tabular-nums">
                  {deliveryFee === 0 ? 'Free' : `৳${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#98734C]/25 pt-3 text-lg font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                <span>Total</span>
                <span className="tabular-nums">৳{total.toLocaleString('en-US')}</span>
              </div>
            </div>
          </section>

          {/* Delivery & Payment Form (Right 6 Cols) */}
          <section className="lg:col-span-6 rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#4A2922] dark:text-[#F3ECE1] mb-6">
              Delivery &amp; Payment Details
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium mb-1.5">
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Tasnim Rahman"
                  className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-phone" className="block text-sm font-medium mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="017XX-XXXXXX"
                    className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-area" className="block text-sm font-medium mb-1.5">
                    Dhaka Area *
                  </label>
                  <select
                    id="checkout-area"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                  >
                    {DELIVERY_ZONES.map((z) => (
                      <option key={z.area} value={z.area}>
                        {z.area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-medium mb-1.5">
                  Street Address (House, Road, Flat) *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House 14, Road 71, Apt 4B"
                  className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                />
                {errors.address && (
                  <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-date" className="block text-sm font-medium mb-1.5">
                  Preferred Delivery Date *
                </label>
                <input
                  id="checkout-date"
                  type="date"
                  min={getTodayISO()}
                  value={form.deliveryDate}
                  onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
                  className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                />
                {errors.deliveryDate && (
                  <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300">
                    {errors.deliveryDate}
                  </p>
                )}
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium mb-1.5">Payment Method *</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(['bKash', 'Nagad', 'Cash on Delivery'] as PaymentMethod[]).map((method) => {
                    const checked = form.paymentMethod === method;
                    return (
                      <label
                        key={method}
                        className={`flex min-h-12 cursor-pointer items-center justify-center rounded-md border px-3 text-xs sm:text-sm font-semibold transition-colors ${
                          checked
                            ? 'border-[#4A2922] bg-[#4A2922] text-[#F8F3E9] dark:border-[#C99D6B] dark:bg-[#C99D6B] dark:text-[#17110E]'
                            : 'border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] text-[#4A2922] dark:text-[#E8D6B9]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={checked}
                          onChange={() => setForm({ ...form, paymentMethod: method })}
                          className="sr-only"
                        />
                        <span>{method}</span>
                      </label>
                    );
                  })}
                </div>
                {(form.paymentMethod === 'bKash' || form.paymentMethod === 'Nagad') && (
                  <p className="text-xs text-[#241A17]/80 dark:text-[#F3ECE1]/80 pt-1">
                    {form.paymentMethod === 'bKash'
                      ? `bKash Merchant: ${BRAND_CONTACT.bkashMerchant}`
                      : `Nagad Merchant: ${BRAND_CONTACT.nagadMerchant}`}{' '}
                    — We will confirm payment steps in your WhatsApp thread.
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor="checkout-note" className="block text-sm font-medium mb-1.5">
                  Delivery or Dietary Note (optional)
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Call at gate, vegan batch request, or gift timing..."
                  className="w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4A2922] px-6 py-3.5 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E] dark:hover:bg-[#D8B285] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Review &amp; Send Order on WhatsApp — ৳{total.toLocaleString('en-US')}</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};
