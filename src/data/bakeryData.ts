export type BreadCategory =
  | 'Country Sourdough'
  | 'Seeded & Rye'
  | 'Morning Viennoiserie'
  | 'Tasting Box';

export type SliceOption = 'Whole Loaf' | 'Thick Sliced';

export interface BreadProduct {
  id: string;
  name: string;
  category: BreadCategory;
  priceCents: number;
  weightGrams: number;
  hydrationPercent: number;
  fermentationHours: number;
  bakeWindow: string;
  flourBlend: string;
  tastingNotes: string;
  allergens: string;
  tag: string | null;
  allowsSlicing: boolean;
  imageUrl: string | null;
  imageAlt: string;
  specLines?: string[];
}

export interface BakeBatch {
  id: string;
  period: 'Morning Pulls' | 'Afternoon Pulls';
  ovenTime: string;
  productId: string;
  productName: string;
  flourSpec: string;
  batchCount: number;
  remainingCount: number;
}

export interface CraftMetric {
  value: string;
  label: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
  outcomeMetric: string;
}

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_artisan_bakery_1796381921589.jpg',
  alt: 'Freshly baked crusty sourdough boules and batards cooling on a weathered oak baker table beside natural linen cloth',
};

export const CRAFT_METRICS: CraftMetric[] = [
  {
    value: '36 Hours',
    label: 'Cold Fermentation',
    detail: 'Slow wild-levain bulk and cold retard for deep acidity and digestibility.',
  },
  {
    value: '100%',
    label: 'Stone-Milled Flour',
    detail: 'Whole-berry Pacific Northwest wheat and rye milled within 48 hours of mixing.',
  },
  {
    value: '07:00',
    label: 'First Hearth Pull',
    detail: 'Deck ovens unloaded every morning before doors open on NW Alder Street.',
  },
  {
    value: '48',
    label: 'Cafe & Bistro Partners',
    detail: 'Daily pre-dawn bicycle and electric van drops across local dining rooms.',
  },
];

export const BREAD_CATALOG: BreadProduct[] = [
  {
    id: 'country-levain',
    name: 'Heritage Country Levain',
    category: 'Country Sourdough',
    priceCents: 950,
    weightGrams: 900,
    hydrationPercent: 82,
    fermentationHours: 36,
    bakeWindow: '07:00 Pull',
    flourBlend: '75% High-Extraction Red Fife, 20% Edison White, 5% Whole Rye',
    tastingNotes: 'Caramelized dark crust, custardy open crumb, toasted hazelnut finish.',
    allergens: 'Wheat',
    tag: 'Signature Daily',
    allowsSlicing: true,
    imageUrl: '/src/assets/images/loaf_country_levain_1796381921668.jpg',
    imageAlt: 'Round artisan country sourdough boule loaf with caramelized ear on light limestone',
  },
  {
    id: 'sesame-batard',
    name: 'Toasted Sesame & Pepper Batard',
    category: 'Seeded & Rye',
    priceCents: 1050,
    weightGrams: 850,
    hydrationPercent: 80,
    fermentationHours: 36,
    bakeWindow: '08:30 Pull',
    flourBlend: '70% Hard Red Spring, 25% Spelt, 5% Malted Barley',
    tastingNotes: 'Generous jacket of roasted white and black sesame with cracked Tellicherry pepper.',
    allergens: 'Wheat, Sesame',
    tag: 'Morning Favorite',
    allowsSlicing: true,
    imageUrl: '/src/assets/images/loaf_sesame_batard_1796381921602.jpg',
    imageAlt: 'Elongated sourdough batard coated in toasted white and black sesame seeds on limestone',
  },
  {
    id: 'nordic-seeded-rye',
    name: 'Nordic Dark Seeded Rye',
    category: 'Seeded & Rye',
    priceCents: 1100,
    weightGrams: 1050,
    hydrationPercent: 88,
    fermentationHours: 42,
    bakeWindow: '07:00 Pull',
    flourBlend: '100% Stone-Milled Danko Rye & Cracked Rye Berries',
    tastingNotes: 'Dense, malty pan loaf packed with toasted sunflower, pumpkin, and flax seeds.',
    allergens: 'Rye, Oats',
    tag: 'High Fiber',
    allowsSlicing: true,
    imageUrl: '/src/assets/images/loaf_nordic_rye_1796381921806.jpg',
    imageAlt: 'Dark Nordic seeded rye tin loaf topped with pumpkin and sunflower seeds, partially sliced',
  },
  {
    id: 'rosemary-focaccia',
    name: 'Rosemary & Sea Salt Focaccia',
    category: 'Country Sourdough',
    priceCents: 1150,
    weightGrams: 750,
    hydrationPercent: 90,
    fermentationHours: 28,
    bakeWindow: '12:30 Pull',
    flourBlend: '85% Tipo 00 Wheat, 15% Durum Semolina',
    tastingNotes: 'Crisp olive-oil fried underside, featherlight crumb, fresh garden rosemary.',
    allergens: 'Wheat',
    tag: 'Afternoon Bake',
    allowsSlicing: false,
    imageUrl: '/src/assets/images/loaf_rosemary_focaccia_1796381922309.jpg',
    imageAlt: 'Golden olive oil sourdough focaccia slab dimpled with fresh rosemary and flaky sea salt',
  },
  {
    id: 'cardamom-morning-buns',
    name: 'Caramelized Cardamom Knot (Pair)',
    category: 'Morning Viennoiserie',
    priceCents: 900,
    weightGrams: 280,
    hydrationPercent: 64,
    fermentationHours: 24,
    bakeWindow: '07:00 Pull',
    flourBlend: '90% Pastry Roller Wheat, 10% Cultured Pasture Butter Lamination',
    tastingNotes: 'Freshly mortar-crushed green cardamom pods, brown sugar crust, pearl sugar.',
    allergens: 'Wheat, Dairy, Egg',
    tag: 'Limited Batch',
    allowsSlicing: false,
    imageUrl: '/src/assets/images/pastry_cardamom_bun_1796381922114.jpg',
    imageAlt: 'Two twisted caramelized cardamom morning buns glazed with pearl sugar on limestone',
  },
  {
    id: 'weekend-hearth-box',
    name: 'Weekend Hearth Tasting Box',
    category: 'Tasting Box',
    priceCents: 2800,
    weightGrams: 2230,
    hydrationPercent: 84,
    fermentationHours: 36,
    bakeWindow: '08:30 Pull',
    flourBlend: 'Red Fife, Danko Rye, Pastry Roller Wheat & Cultured Butter',
    tastingNotes: 'Curated weekend bundle built for table sharing and weekday freezer slicing.',
    allergens: 'Wheat, Rye, Dairy, Egg',
    tag: 'Save $2.00',
    allowsSlicing: false,
    imageUrl: null,
    imageAlt: 'Weekend Hearth Tasting Box specification card',
    specLines: [
      '1 × Heritage Country Levain (900g)',
      '1 × Nordic Dark Seeded Rye (1,050g)',
      '2 × Caramelized Cardamom Knots (280g)',
    ],
  },
];

export const BAKE_SCHEDULE: BakeBatch[] = [
  {
    id: 'batch-0700-levain',
    period: 'Morning Pulls',
    ovenTime: '07:00',
    productId: 'country-levain',
    productName: 'Heritage Country Levain',
    flourSpec: 'Red Fife · 82% Hydration',
    batchCount: 48,
    remainingCount: 14,
  },
  {
    id: 'batch-0700-rye',
    period: 'Morning Pulls',
    ovenTime: '07:00',
    productId: 'nordic-seeded-rye',
    productName: 'Nordic Dark Seeded Rye',
    flourSpec: '100% Danko Rye · 42h Ferment',
    batchCount: 24,
    remainingCount: 9,
  },
  {
    id: 'batch-0700-cardamom',
    period: 'Morning Pulls',
    ovenTime: '07:30',
    productId: 'cardamom-morning-buns',
    productName: 'Caramelized Cardamom Knot (Pair)',
    flourSpec: 'Cultured Butter · Green Cardamom',
    batchCount: 36,
    remainingCount: 6,
  },
  {
    id: 'batch-0830-sesame',
    period: 'Morning Pulls',
    ovenTime: '08:30',
    productId: 'sesame-batard',
    productName: 'Toasted Sesame & Pepper Batard',
    flourSpec: 'Spelt & Spring Wheat · 80% Hydration',
    batchCount: 32,
    remainingCount: 11,
  },
  {
    id: 'batch-1230-focaccia',
    period: 'Afternoon Pulls',
    ovenTime: '12:30',
    productId: 'rosemary-focaccia',
    productName: 'Rosemary & Sea Salt Focaccia',
    flourSpec: 'Tipo 00 & Semolina · Olive Oil',
    batchCount: 28,
    remainingCount: 15,
  },
  {
    id: 'batch-1430-levain',
    period: 'Afternoon Pulls',
    ovenTime: '14:30',
    productId: 'country-levain',
    productName: 'Heritage Country Levain (Late Pull)',
    flourSpec: 'Red Fife · Dinner Table Loaf',
    batchCount: 30,
    remainingCount: 19,
  },
  {
    id: 'batch-1530-sesame',
    period: 'Afternoon Pulls',
    ovenTime: '15:30',
    productId: 'sesame-batard',
    productName: 'Toasted Sesame & Pepper Batard',
    flourSpec: 'Spelt & Spring Wheat · Warm Crust',
    batchCount: 20,
    remainingCount: 12,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Switching our lunch tartines to PT. Bahagia Sentosa Heritage Levain cut bread prep trim in half and kept its crust crisp through evening service.',
    authorName: 'Claire Halvorsen',
    role: 'Executive Chef',
    organization: 'Alderwood Provisions',
    outcomeMetric: '+34% Lunch Sandwich Repeat Orders in 90 Days',
  },
  {
    id: 'test-2',
    quote:
      'Their pre-dawn cardamom knot and rye delivery arrives warm at 6:15 AM sharp. We sell out of morning pastry boards before ten.',
    authorName: 'Marcus Takahashi',
    role: 'Roastery Owner',
    organization: 'Kestrel Coffee Bar',
    outcomeMetric: 'Zero Day-Old Waste Across 6 Months',
  },
];

export const PICKUP_WINDOWS = [
  'Tomorrow · 08:00 – 10:00 (Morning Oven)',
  'Tomorrow · 10:30 – 12:30 (Midday Counter)',
  'Tomorrow · 13:00 – 15:30 (Afternoon Pull)',
  'Saturday · 08:00 – 11:00 (Weekend Hearth)',
];
