import { IngredientItem, PageId, PhotoBriefItem, Product } from '../types';

export const BRAND_CONTACT = {
  whatsappNumberDisplay: '+880 1XXX-XXXXXX [PHONE NUMBER]',
  whatsappDigits: '8801700000000', // Replace with active Dhaka business WhatsApp digits before launch
  email: 'orders@khurmaandco.com [EMAIL]',
  instagram: '@khurmaandco [INSTAGRAM HANDLE]',
  facebook: 'fb.com/khurmaandco [FACEBOOK PAGE]',
  kitchenArea: 'Gulshan 2, Dhaka [KITCHEN ADDRESS]',
  licenseNo: '[LICENSE NO. — BSTI / DNCC Trade License]',
  bkashMerchant: '01XXX-XXXXXX [BKASH MERCHANT]',
  nagadMerchant: '01XXX-XXXXXX [NAGAD MERCHANT]',
};

export const FREE_DELIVERY_THRESHOLD = 1500;
export const STANDARD_DELIVERY_FEE = 80;

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Khurma & Co. — Date-Sweetened Brownies in Dhaka',
    description:
      'Homemade fudgy brownies sweetened with whole Medjool and Khalas dates in Dhaka. Healthy dessert Dhaka & sugar-free brownie Bangladesh alternative.',
  },
  shop: {
    title: 'Shop Date Brownies | Khurma & Co. Dhaka',
    description:
      'Order Classic Fudgy, Roasted Walnut, Midnight 85% Dark Cocoa, and Salted Caramel Khalas date brownies with same-day Dhaka delivery.',
  },
  'gift-box': {
    title: 'Build a Gift Box | Khurma & Co. Dhaka',
    description:
      'Curate 4, 6, or 12-piece craft brownie gift boxes for Eid, birthdays, weddings, and Dhaka corporate gifting.',
  },
  ingredients: {
    title: 'Our Ingredients & Allergens | Khurma & Co.',
    description:
      'Whole Medjool and Khalas dates, single-origin cocoa, cultured butter, and honest allergen details for every batch.',
  },
  story: {
    title: 'Our Story & Kitchen | Khurma & Co. Dhaka',
    description:
      'How Khurma & Co. bakes small-batch fudgy brownies sweetened exclusively with whole dates in Dhaka.',
  },
  delivery: {
    title: 'Delivery Zones & FAQ | Khurma & Co. Dhaka',
    description:
      'Dhaka delivery zones (Gulshan, Banani, Dhanmondi, Uttara), 2 PM same-day cutoff, storage guide, and payment options.',
  },
  checkout: {
    title: 'Your Bag & Checkout | Khurma & Co.',
    description:
      'Complete your Dhaka brownie order via bKash, Nagad, or Cash on Delivery, or send directly on WhatsApp.',
  },
  contact: {
    title: 'Contact & Corporate Orders | Khurma & Co. Dhaka',
    description:
      'Reach Khurma & Co. on WhatsApp or via inquiry form for Dhaka cafe partnerships, weddings, and Eid gift boxes.',
  },
  'business-plan': {
    title: 'Business Plan & Launch Guide | Khurma & Co.',
    description:
      'Illustrative Dhaka D2C unit economics, 18-month growth roadmap, KPIs, pre-launch checklist, and deployment guide.',
  },
};

export const HERO_IMAGE = '/src/assets/images/hero_date_brownie_1795852874770.jpg';
export const GIFT_BOX_IMAGE = '/src/assets/images/gift_box_kraft_1795852876960.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'classic-fudgy',
    name: 'Classic Fudgy Date Brownie',
    price: 380,
    weight: '95g square',
    cocoaPercent: 70,
    sweetener: 'Whole Medjool dates',
    filterTags: ['nut-free'],
    dietaryTags: ['No Refined Sugar', 'Nut-Free'],
    shortDescription:
      'Paper-thin crackled crust over a dense, spoon-soft centre sweetened solely with puréed Medjool dates.',
    tastingNote: 'Warm dark chocolate, brown-butter caramel, gentle fig finish.',
    allergens: 'Contains dairy, eggs, wheat. Baked in a kitchen that handles tree nuts.',
    image: '/src/assets/images/product_classic_brownie_1795852875543.jpg',
    photoBrief: 'Overhead three-quarter shot of single classic brownie square on torn kraft paper over warm stone, soft window side light.',
    alt: 'Thick square Classic Fudgy Date Brownie with a glossy crackled top on kraft paper',
  },
  {
    id: 'roasted-walnut',
    name: 'Roasted Walnut',
    price: 400,
    weight: '105g square',
    cocoaPercent: 72,
    sweetener: 'Whole Medjool dates',
    filterTags: ['with-nuts'],
    dietaryTags: ['No Refined Sugar', 'Contains Walnuts'],
    shortDescription:
      'Slow-toasted walnut halves folded into our dark cocoa date batter for warm, earthy crunch in every bite.',
    tastingNote: 'Toasted nuttiness, bittersweet 72% cocoa, mellow caramel depth.',
    allergens: 'Contains tree nuts (walnuts), dairy, eggs, wheat.',
    image: '/src/assets/images/product_walnut_brownie_1795852875617.jpg',
    photoBrief: 'Close-up 45-degree shot of walnut-studded brownie slice showing cross-section crumb and whole toasted walnut halves.',
    alt: 'Roasted Walnut Date Brownie topped with toasted walnut halves on parchment paper',
  },
  {
    id: 'midnight-85',
    name: 'Midnight 85% Dark Cocoa',
    price: 450,
    weight: '95g square',
    cocoaPercent: 85,
    sweetener: 'Soft Khalas dates',
    filterTags: ['extra-dark', 'nut-free'],
    dietaryTags: ['No Refined Sugar', 'Extra Dark'],
    shortDescription:
      'Intense 85% dark chocolate and raw cacao dusted over a velvety crumb balanced with lightly roasted Khalas dates.',
    tastingNote: 'Espresso bitterness, deep roasted cacao, restrained natural sweetness.',
    allergens: 'Contains dairy, eggs, wheat. Vegan coconut-oil batch available on pre-order.',
    image: '/src/assets/images/product_midnight_cocoa_1795852876424.jpg',
    photoBrief: 'Side-lit stoneware plate holding an 85% dark cocoa brownie topped with hand-chopped dark chocolate shards.',
    alt: 'Midnight 85% Dark Cocoa Brownie dusted with raw cocoa and dark chocolate shards',
  },
  {
    id: 'salted-caramel-khalas',
    name: 'Salted Caramel Khalas',
    price: 420,
    weight: '105g square',
    cocoaPercent: 68,
    sweetener: 'Whipped Khalas date caramel',
    filterTags: ['caramel', 'nut-free'],
    dietaryTags: ['No Refined Sugar', 'Nut-Free'],
    shortDescription:
      'Silky whipped Khalas date caramel poured warm over dark chocolate sponge and finished with flaky sea salt.',
    tastingNote: 'Toffee-like Khalas glaze, bright sea-salt crunch, lingering cocoa.',
    allergens: 'Contains dairy, eggs, wheat. Baked in a kitchen that handles tree nuts.',
    image: '/src/assets/images/product_salted_caramel_1795852876446.jpg',
    photoBrief: 'Three-quarter close-up capturing slow caramel drip and flaky salt crystals over a thick dark brownie on parchment.',
    alt: 'Salted Caramel Khalas Brownie glazed with golden date caramel and flaky sea salt',
  },
];

export const GIFT_BOX_SIZES = [
  {
    size: 4 as const,
    label: '4-Piece Tasting Box',
    basePrice: 1560,
    note: 'Includes free Dhaka delivery · Craft ribbon & card',
  },
  {
    size: 6 as const,
    label: '6-Piece Signature Box',
    basePrice: 2280,
    note: 'Our classic Eid & dinner-host box · Save ৳120+',
  },
  {
    size: 12 as const,
    label: '12-Piece Office & Gathering Box',
    basePrice: 4440,
    note: 'Ideal for Gulshan/Banani team meetings & family tables',
  },
];

export const SHORT_INGREDIENTS_LIST = [
  {
    name: 'Whole Medjool & Khalas Dates',
    detail: 'Pitted by hand and soaked warm—our only sweetener, bringing natural fruit sugars and fudge texture.',
  },
  {
    name: '70%–85% Dark Cocoa & Chocolate',
    detail: 'Deep roasted cocoa solids with zero artificial vanillin or compound coating.',
  },
  {
    name: 'Cultured Unsalted Butter',
    detail: 'Gently browned in small pans for hazelnut warmth (coconut oil used in pre-ordered vegan trays).',
  },
  {
    name: 'Pasture Eggs & Unbleached Flour',
    detail: 'Just enough structure to hold the dense, truffle-like crumb together cleanly.',
  },
  {
    name: 'Flaky Sea Salt & Toasted Walnuts',
    detail: 'Crisp salt crystals to sharpen the chocolate and dry-roasted walnuts for warmth.',
  },
];

export const FULL_INGREDIENTS: IngredientItem[] = [
  {
    id: 'medjool-dates',
    name: 'Medjool Dates',
    origin: 'Jordan Valley / Imported Grade A',
    purpose: 'Primary natural sweetener & moisture binder',
    notes:
      'Rich, jammy flesh puréed into a smooth paste. Note: whole dates contain natural fruit sugars (fructose & glucose) alongside dietary fibre.',
  },
  {
    id: 'khalas-dates',
    name: 'Khalas Dates',
    origin: 'Al-Ahsa Oasis, Saudi Arabia',
    purpose: 'Butterscotch caramel glaze & deep sweetness',
    notes:
      'Prized for its clean toffee aroma, Khalas forms the base of our Salted Caramel topping without refined white or brown cane sugar.',
  },
  {
    id: 'cocoa',
    name: 'Single-Origin Dark Cocoa & Couverture',
    origin: 'West African & Dutch-processed 70%–85% blends',
    purpose: 'Structural depth, aroma, and crisp top crust',
    notes: 'Sifted twice before folding to eliminate grit and keep the mouthfeel velvety.',
  },
  {
    id: 'butter',
    name: 'Cultured Unsalted Butter (or Virgin Coconut Oil)',
    origin: 'Grass-fed dairy / Cold-pressed local coconut oil for vegan trays',
    purpose: 'Richness and slow-melting fudge body',
    notes: 'We brown half the butter lightly before whisking it into the warm date purée.',
    allergenFlag: 'Dairy (standard batches)',
  },
  {
    id: 'eggs',
    name: 'Farm-Fresh Eggs',
    origin: 'Savar / Gazipur vetted farms',
    purpose: 'Natural lift and glossy crackled top',
    notes: 'Whipped until pale with warm date paste—replacing the egg-and-sugar ribbon step.',
    allergenFlag: 'Eggs (omitted in vegan pre-orders)',
  },
  {
    id: 'flour',
    name: 'Unbleached Wheat Flour',
    origin: 'Stone-milled unbleached baking flour',
    purpose: 'Minimal structural crumb',
    notes: 'Used sparingly (under 14% of total batter weight) so every bite eats like ganache rather than cake.',
    allergenFlag: 'Wheat / Gluten',
  },
  {
    id: 'walnuts',
    name: 'Kashmiri Walnut Halves',
    origin: 'Dry-toasted in our Dhaka kitchen',
    purpose: 'Crisp texture and earthy contrast',
    notes: 'Toasted in small trays each morning and cooled completely before folding.',
    allergenFlag: 'Tree Nuts',
  },
  {
    id: 'sea-salt',
    name: 'Flaky Sea Salt',
    origin: 'Cox’s Bazar / Unrefined finishing crystals',
    purpose: 'Balances cocoa bitterness and caramel warmth',
    notes: 'Sprinkled by hand moments after the tray leaves the oven.',
  },
];

export const PLACEHOLDER_REVIEWS = [
  {
    id: 'review-1',
    tag: '[REVIEW 1]',
    quote:
      '"[Insert verified customer quote here once launched — e.g. feedback on texture, packaging, and sweetness balance from a Gulshan dinner host.]"',
    attribution: '[Customer Name · Gulshan 2, Dhaka]',
  },
  {
    id: 'review-2',
    tag: '[REVIEW 2]',
    quote:
      '"[Insert verified corporate or office gifting review here — e.g. Banani team box delivery experience and freshness.]"',
    attribution: '[Customer Name & Role · Banani, Dhaka]',
  },
  {
    id: 'review-3',
    tag: '[REVIEW 3]',
    quote:
      '"[Insert verified repeat buyer review here — e.g. Midnight 85% Dark Cocoa taste note.]"',
    attribution: '[Customer Name · Dhanmondi, Dhaka]',
  },
];

export const INSTAGRAM_BRIEFS: PhotoBriefItem[] = [
  {
    id: 'ig-1',
    label: '[PHOTO · IG 01]',
    aspect: 'aspect-square',
    brief: 'Overhead shot of a freshly baked slab being sliced on unbleached kraft paper with a brass pastry knife.',
    lighting: 'Warm morning window light from the left, crisp shadow edge.',
  },
  {
    id: 'ig-2',
    label: '[PHOTO · IG 02]',
    aspect: 'aspect-square',
    brief: 'Hand pouring warm Khalas date caramel from a stoneware pitcher over dark chocolate brownies.',
    lighting: 'Back-side afternoon light to catch the glossy caramel ribbon.',
  },
  {
    id: 'ig-3',
    label: '[PHOTO · IG 03]',
    aspect: 'aspect-square',
    brief: 'Flat-lay of pitted Medjool dates, cocoa nibs, flaky salt bowl, and kraft ribbon before morning prep.',
    lighting: 'Soft diffused overhead daylight on warm beige linen.',
  },
  {
    id: 'ig-4',
    label: '[PHOTO · IG 04]',
    aspect: 'aspect-square',
    brief: 'Stack of 6-piece kraft gift boxes tied with natural cotton twine ready for Gulshan & Banani riders.',
    lighting: 'Warm directional side light inside the packing table nook.',
  },
];

export const STORY_PHOTO_BRIEFS: PhotoBriefItem[] = [
  {
    id: 'kitchen-1',
    label: '[PHOTO · KITCHEN 01]',
    aspect: 'aspect-[4/3]',
    brief: 'Hands pitting whole Medjool and Khalas dates over a ceramic bowl before warm soaking.',
    lighting: 'Documentary natural light, 35mm lens, shallow focus on hands and dates.',
  },
  {
    id: 'kitchen-2',
    label: '[PHOTO · KITCHEN 02]',
    aspect: 'aspect-[4/3]',
    brief: 'Folding 85% dark cocoa batter with a silicone spatula in a stainless bowl, showing glossy ribbons.',
    lighting: 'Warm overhead studio/window mix highlighting chocolate sheen.',
  },
  {
    id: 'kitchen-3',
    label: '[PHOTO · KITCHEN 03]',
    aspect: 'aspect-[4/3]',
    brief: 'Cooling rack of uncut brownie slabs resting on parchment paper beside handwritten batch card.',
    lighting: 'Soft golden-hour side light across the crackled crust.',
  },
];

export const DELIVERY_ZONES = [
  { area: 'Gulshan 1 & 2', fee: '৳80 (Free over ৳1,500)', window: 'Same-day 4:00 PM – 8:00 PM' },
  { area: 'Banani & Baridhara', fee: '৳80 (Free over ৳1,500)', window: 'Same-day 4:00 PM – 8:00 PM' },
  { area: 'Mohakhali & Niketan', fee: '৳80 (Free over ৳1,500)', window: 'Same-day 4:00 PM – 8:00 PM' },
  { area: 'Dhanmondi & Lalmatia', fee: '৳80 (Free over ৳1,500)', window: 'Same-day 5:00 PM – 8:30 PM' },
  { area: 'Bashundhara R/A', fee: '৳80 (Free over ৳1,500)', window: 'Same-day 5:00 PM – 8:30 PM' },
  { area: 'Uttara (Sectors 1–14)', fee: '৳80 (Free over ৳1,500)', window: 'Next-day or evening rider slot' },
];

export const FAQS = [
  {
    q: 'Are your brownies completely sugar-free?',
    a: 'We use zero refined white sugar, brown sugar, corn syrup, or artificial sweeteners. Every brownie is sweetened solely with whole Medjool and Khalas dates—which naturally contain fruit sugars along with fibre and minerals.',
  },
  {
    q: 'When is the cut-off for same-day delivery in Dhaka?',
    a: 'Orders placed before 2:00 PM are baked in our afternoon batch and dispatched between 4:00 PM and 8:30 PM across Gulshan, Banani, Dhanmondi, Uttara, Baridhara, and Bashundhara R/A. Orders after 2:00 PM arrive the next afternoon.',
  },
  {
    q: 'How should I store the brownies and how long do they keep?',
    a: 'Because we bake without artificial preservatives, keep them in an airtight tin for up to 3 days at cool room temperature (AC room), 7 days refrigerated (bring to room temp or warm 10 seconds before eating), or 30 days wrapped individually in the freezer.',
  },
  {
    q: 'Do you offer vegan or nut-free options?',
    a: 'Classic Fudgy, Midnight 85%, and Salted Caramel Khalas are made without nuts—though all batches share our home kitchen with walnuts. Vegan batches (made with cold-pressed coconut oil and flax) are baked to pre-order with 24 hours notice.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'You can pay via bKash, Nagad, or Cash on Delivery upon arrival in Dhaka. For corporate or Eid gift boxes of 5+ boxes, we take a 50% bKash/Nagad advance to reserve oven capacity.',
  },
];

export const BUSINESS_PLAN_DATA = {
  unitEconomicsNote:
    'All figures below are illustrative planning assumptions in BDT (৳) per 6-piece signature box (avg. selling price ৳2,280) and should be reconciled against actual supplier invoices prior to launch.',
  unitEconomics: [
    { item: 'Medjool & Khalas Dates (240g per box)', amount: 340, share: '14.9%' },
    { item: '70%–85% Dark Cocoa, Chocolate & Cultured Butter', amount: 460, share: '20.2%' },
    { item: 'Eggs, Flour, Walnuts & Flaky Sea Salt', amount: 145, share: '6.4%' },
    { item: 'Kraft Box, Parchment Liners, Twine & Printed Card', amount: 135, share: '5.9%' },
    { item: 'Direct Kitchen Utilities & Baking Labour Allocation', amount: 240, share: '10.5%' },
    { item: 'Net Rider Subsidy (blended after ৳1,500 free-shipping rule)', amount: 65, share: '2.9%' },
    { item: 'Total Variable Cost per 6-Piece Box', amount: 1385, share: '60.7%', isTotal: true },
    { item: 'Illustrative Gross Contribution Margin', amount: 895, share: '39.3%', isHighlight: true },
  ],
  roadmap: [
    {
      phase: 'Phase 1 · Months 0–3',
      title: 'Validate in Gulshan & Banani',
      bullets: [
        'Launch 4 core SKUs + 4/6/12-piece craft gift boxes via Instagram, WhatsApp, and direct web orders.',
        'Target 120–180 boxes/month from health-conscious households and Friday dinner hosts.',
        'Tighten cold-chain/rider handoff so brownies arrive intact during Dhaka afternoons.',
      ],
    },
    {
      phase: 'Phase 2 · Months 4–9',
      title: 'Grow Repeat & Café Wholesale',
      bullets: [
        'Partner with 4–6 specialty cafés in Banani, Gulshan, and Dhanmondi for counter trays.',
        'Introduce corporate pantry subscriptions and Eid / Ramadan curated hampers.',
        'Build repeat reorder loops via WhatsApp batch reminders every Thursday afternoon.',
      ],
    },
    {
      phase: 'Phase 3 · Months 10–18',
      title: 'Scale Production & City Reach',
      bullets: [
        'Transition from home kitchen to a dedicated small commissary bakery in central Dhaka.',
        'Expand chilled dispatch slots to Uttara and Mirpur DOHS with scheduled evening runs.',
        'Add seasonal limited runs (pistachio tahini, roasted hazelnut) while holding core 4 SKUs lean.',
      ],
    },
  ],
  channels: [
    {
      channel: 'WhatsApp Direct & Broadcast',
      role: 'Primary conversion & Thursday bake-drop repeat orders for Dhaka regulars.',
    },
    {
      channel: 'Instagram Visual Storytelling',
      role: 'Process reels (date soaking, brownie cutting) targeting Gulshan, Banani, Dhanmondi, Uttara.',
    },
    {
      channel: 'Corporate & Event Gifting',
      role: 'Direct outreach to agencies, embassies, and wedding planners for custom ribbon boxes.',
    },
    {
      channel: 'Specialty Café Placement',
      role: '2–3 cafés carrying branded counter squares as customer acquisition with zero ad spend.',
    },
  ],
  kpis: [
    { metric: 'Monthly Box Volume (Illustrative Target)', m3: '150 boxes', m9: '420 boxes', m18: '850 boxes' },
    { metric: '30-Day Repeat Customer Rate', m3: '22%', m9: '32%', m18: '38%' },
    { metric: 'Average Order Value (BDT)', m3: '৳1,650', m9: '৳1,950', m18: '৳2,200' },
    { metric: 'Gross Margin After Packaging', m3: '36%', m9: '39%', m18: '42%' },
  ],
  risks: [
    {
      risk: 'Imported Medjool date & couverture cocoa price swings',
      response: 'Lock quarterly wholesale pricing with Old Dhaka/Chawk Bazar importers and maintain dual Khalas/Medjool ratios.',
    },
    {
      risk: 'Dhaka heat & traffic softening glaze during delivery',
      response: 'Insulated kraft liners with chilled gel sleeves for afternoon dispatch; strict 2 PM cut-off for evening cool slots.',
    },
    {
      risk: 'Short 3-day preservative-free shelf life',
      response: 'Bake strictly to daily order volume with small morning buffer; freeze zero unsold stock for resale.',
    },
  ],
};

export const LAUNCH_CHECKLIST = [
  'Replace [PHONE NUMBER] and WhatsApp digits (8801700000000) in src/data/storeData.ts with your active Dhaka business WhatsApp.',
  'Replace [BKASH MERCHANT] and [NAGAD MERCHANT] instructions and confirm whether advance payment or Cash on Delivery is default.',
  'Verify final retail prices (৳380–৳450 single, ৳1,560–৳4,440 boxes) against current Dhaka butter, walnut, and Medjool date costs.',
  'Replace [PHOTO] placeholder blocks on Story & Instagram sections with real kitchen and packaging photographs following the suggested briefs.',
  'Replace [REVIEW 1]–[REVIEW 3] only with genuine, permissioned customer quotes after initial tastings.',
  'Insert your real [LICENSE NO.] (DNCC Trade License / BSTI food registration) and kitchen pickup address in Footer & Delivery pages.',
];
