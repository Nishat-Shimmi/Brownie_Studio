export type PageId =
  | 'home'
  | 'shop'
  | 'gift-box'
  | 'ingredients'
  | 'story'
  | 'delivery'
  | 'checkout'
  | 'contact'
  | 'business-plan';

export type ProductFilter = 'all' | 'nut-free' | 'with-nuts' | 'extra-dark' | 'caramel';

export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  cocoaPercent: number;
  sweetener: string;
  filterTags: Exclude<ProductFilter, 'all'>[];
  dietaryTags: string[];
  shortDescription: string;
  tastingNote: string;
  allergens: string;
  image: string;
  photoBrief: string;
  alt: string;
}

export interface CartItem {
  cartItemId: string;
  productId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
  alt: string;
  subtitle?: string;
  isGiftBox?: boolean;
  giftMessage?: string;
}

export type PaymentMethod = 'bKash' | 'Nagad' | 'Cash on Delivery';

export interface OrderFormState {
  name: string;
  phone: string;
  address: string;
  area: string;
  deliveryDate: string;
  note: string;
  paymentMethod: PaymentMethod;
}

export interface IngredientItem {
  id: string;
  name: string;
  origin: string;
  purpose: string;
  notes: string;
  allergenFlag?: string;
}

export interface PhotoBriefItem {
  id: string;
  label: string;
  aspect: string;
  brief: string;
  lighting: string;
}
