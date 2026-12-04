import { BreadCategory, BreadProduct, SliceOption } from '../data/bakeryData';

export type CategoryFilter = 'All Loaves' | BreadCategory;

export interface BagItem {
  key: string;
  productId: string;
  name: string;
  priceCents: number;
  weightGrams: number;
  sliceOption: SliceOption;
  quantity: number;
  imageUrl: string | null;
}

export interface BagTotals {
  itemCount: number;
  totalWeightGrams: number;
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  qualifiesForFreeLocalDrop: boolean;
  amountToFreeLocalDropCents: number;
}

export interface PickupFormInput {
  customerName: string;
  phone: string;
  email: string;
  pickupWindow: string;
}

export interface WholesaleFormInput {
  contactName: string;
  email: string;
  inquiryType: string;
  weeklyVolume: string;
  notes: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export const FREE_LOCAL_DROP_THRESHOLD_CENTS = 3500;
export const MULTI_LOAF_THRESHOLD_QTY = 4;
export const MULTI_LOAF_DISCOUNT_RATE = 0.05;

export function formatCurrency(cents: number): string {
  const safeCents = Math.max(0, Math.round(cents));
  return `$${(safeCents / 100).toFixed(2)}`;
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2).replace(/\.?0+$/, '')} kg`;
  }
  return `${grams} g`;
}

export function filterLoaves(
  loaves: BreadProduct[],
  category: CategoryFilter,
  searchQuery: string
): BreadProduct[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return loaves.filter((loaf) => {
    const matchesCategory = category === 'All Loaves' || loaf.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      loaf.name,
      loaf.category,
      loaf.flourBlend,
      loaf.tastingNotes,
      loaf.allergens,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function makeBagItemKey(productId: string, sliceOption: SliceOption): string {
  return `${productId}::${sliceOption}`;
}

export function upsertBagItem(
  items: BagItem[],
  product: BreadProduct,
  sliceOption: SliceOption,
  quantityToAdd: number
): BagItem[] {
  const safeQty = Math.max(1, Math.min(24, Math.floor(quantityToAdd)));
  const resolvedSlice: SliceOption = product.allowsSlicing ? sliceOption : 'Whole Loaf';
  const key = makeBagItemKey(product.id, resolvedSlice);

  const existingIndex = items.findIndex((item) => item.key === key);
  if (existingIndex === -1) {
    return [
      ...items,
      {
        key,
        productId: product.id,
        name: product.name,
        priceCents: product.priceCents,
        weightGrams: product.weightGrams,
        sliceOption: resolvedSlice,
        quantity: safeQty,
        imageUrl: product.imageUrl,
      },
    ];
  }

  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: Math.min(24, item.quantity + safeQty) }
      : item
  );
}

export function updateBagQuantity(items: BagItem[], key: string, nextQuantity: number): BagItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.key !== key);
  }
  const clamped = Math.min(24, Math.floor(nextQuantity));
  return items.map((item) => (item.key === key ? { ...item, quantity: clamped } : item));
}

export function removeBagItem(items: BagItem[], key: string): BagItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateBagTotals(items: BagItem[]): BagTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalWeightGrams = items.reduce((sum, item) => sum + item.weightGrams * item.quantity, 0);
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);

  const discountCents =
    itemCount >= MULTI_LOAF_THRESHOLD_QTY
      ? Math.round(subtotalCents * MULTI_LOAF_DISCOUNT_RATE)
      : 0;
  const totalCents = Math.max(0, subtotalCents - discountCents);
  const qualifiesForFreeLocalDrop = totalCents >= FREE_LOCAL_DROP_THRESHOLD_CENTS;
  const amountToFreeLocalDropCents = Math.max(
    0,
    FREE_LOCAL_DROP_THRESHOLD_CENTS - totalCents
  );

  return {
    itemCount,
    totalWeightGrams,
    subtotalCents,
    discountCents,
    totalCents,
    qualifiesForFreeLocalDrop,
    amountToFreeLocalDropCents,
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePickupForm(input: PickupFormInput): ValidationErrors<PickupFormInput> {
  const errors: ValidationErrors<PickupFormInput> = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name for the counter ticket.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Enter a valid phone number (at least 7 digits) for oven updates.';
  }

  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Enter a valid email address for your pickup receipt.';
  }

  if (!input.pickupWindow.trim()) {
    errors.pickupWindow = 'Select a pickup window.';
  }

  return errors;
}

export function validateWholesaleForm(
  input: WholesaleFormInput
): ValidationErrors<WholesaleFormInput> {
  const errors: ValidationErrors<WholesaleFormInput> = {};

  if (input.contactName.trim().length < 2) {
    errors.contactName = 'Enter your name or restaurant name.';
  }

  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Enter a valid business email address.';
  }

  if (!input.inquiryType.trim()) {
    errors.inquiryType = 'Choose an inquiry category.';
  }

  const parsedVolume = Number(input.weeklyVolume);
  if (!input.weeklyVolume.trim() || Number.isNaN(parsedVolume) || parsedVolume < 5) {
    errors.weeklyVolume = 'Enter an estimated quantity (minimum 5 loaves or guests).';
  }

  return errors;
}

export function generateOrderCode(prefix: string, seedNumber: number): string {
  const codeNum = 1040 + (Math.abs(Math.floor(seedNumber)) % 8900);
  return `${prefix}-${codeNum}`;
}
