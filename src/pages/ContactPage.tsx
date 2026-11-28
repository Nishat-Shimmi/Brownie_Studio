import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONTACT } from '../data/storeData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Corporate & Office Boxes');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || message.trim().length < 10) {
      setError('Please include your name, phone or email, and a short note (10+ characters).');
      return;
    }
    setError('');
    setSent(true);
  };

  const whatsappDirectUrl = `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    'Assalamu Alaikum Khurma & Co.! I would like to ask about an order / gifting.'
  )}`;

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-3 border-b border-[#98734C]/25 pb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
          Dhaka Kitchen &amp; Events
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
          Planning Eid hampers, wedding favours, office tea boxes in Gulshan/Banani, or specialty
          café wholesale? Reach us directly on WhatsApp or send an inquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg bg-[#E8D6B9]/65 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
              Direct Channels
            </h2>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4A2922] px-5 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="space-y-3 pt-2 text-sm text-[#241A17]/85 dark:text-[#F3ECE1]/85">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#98734C]" aria-hidden="true" />
                <span>{BRAND_CONTACT.whatsappNumberDisplay}</span>
              </div>
              <p>Instagram: {BRAND_CONTACT.instagram}</p>
              <p>Facebook: {BRAND_CONTACT.facebook}</p>
              <p>Kitchen Pickup: {BRAND_CONTACT.kitchenArea}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 sm:p-8">
          {sent ? (
            <div className="space-y-4 py-6">
              <div className="flex items-center gap-2.5 text-[#4A2922] dark:text-[#C99D6B]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-bold">Inquiry Recorded</h2>
              </div>
              <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
                Thank you, {name}. Your note about <strong>{topic}</strong> is ready. For the
                fastest reply during Dhaka baking hours (10 AM – 7 PM), please tap below to send
                this directly on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                    `Inquiry (${topic}) from ${name} (${contact}): ${message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#4A2922] px-5 py-3 text-sm font-semibold text-[#F8F3E9] dark:bg-[#C99D6B] dark:text-[#17110E]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Forward to WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="inline-flex min-h-12 items-center rounded-md border border-[#98734C]/45 px-5 py-3 text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                Send an Inquiry
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Farhan / Ops Team"
                    className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-info" className="block text-sm font-medium mb-1.5">
                    Phone or Email *
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-12 w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 text-sm"
                >
                  <option>Corporate &amp; Office Boxes</option>
                  <option>Eid / Wedding Favours</option>
                  <option>Café Wholesale Counter</option>
                  <option>Vegan Batch Pre-Order</option>
                  <option>General Question</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share box count, preferred date, and Dhaka delivery area..."
                  className="w-full rounded-md border border-[#98734C]/45 bg-[#F8F3E9] dark:bg-[#17110E] px-4 py-3 text-sm"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700 dark:text-red-300">{error}</p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4A2922] px-6 py-3 text-sm font-semibold text-[#F8F3E9] hover:bg-[#3A1F1A] dark:bg-[#C99D6B] dark:text-[#17110E]"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
