import test from 'node:test';
import assert from 'node:assert/strict';
import { BREAD_CATALOG } from '../data/bakeryData';
import {
  calculateBagTotals,
  filterLoaves,
  formatCurrency,
  formatWeight,
  generateOrderCode,
  removeBagItem,
  updateBagQuantity,
  upsertBagItem,
  validatePickupForm,
  validateWholesaleForm,
} from './bakeryLogic';

test('filterLoaves filters by category and search query accurately', () => {
  const all = filterLoaves(BREAD_CATALOG, 'All Loaves', '');
  assert.equal(all.length, BREAD_CATALOG.length);

  const ryeAndSeeded = filterLoaves(BREAD_CATALOG, 'Seeded & Rye', '');
  assert.equal(ryeAndSeeded.length, 2);
  assert.ok(ryeAndSeeded.every((l) => l.category === 'Seeded & Rye'));

  const rosemarySearch = filterLoaves(BREAD_CATALOG, 'All Loaves', 'rosemary');
  assert.equal(rosemarySearch.length, 1);
  assert.equal(rosemarySearch[0].id, 'rosemary-focaccia');

  const flourSearch = filterLoaves(BREAD_CATALOG, 'Country Sourdough', 'Red Fife');
  assert.equal(flourSearch.length, 1);
  assert.equal(flourSearch[0].id, 'country-levain');

  const emptySearch = filterLoaves(BREAD_CATALOG, 'All Loaves', 'blueberry muffin');
  assert.equal(emptySearch.length, 0);
});

test('upsertBagItem, updateBagQuantity, and removeBagItem maintain separate slice variants', () => {
  const levain = BREAD_CATALOG[0];
  const focaccia = BREAD_CATALOG[3]; // allowsSlicing: false

  let bag = upsertBagItem([], levain, 'Whole Loaf', 1);
  bag = upsertBagItem(bag, levain, 'Thick Sliced', 2);
  bag = upsertBagItem(bag, focaccia, 'Thick Sliced', 1); // should normalize to Whole Loaf

  assert.equal(bag.length, 3);
  assert.equal(bag[0].quantity, 1);
  assert.equal(bag[1].quantity, 2);
  assert.equal(bag[2].sliceOption, 'Whole Loaf');

  // Incrementing existing variant combines quantities
  bag = upsertBagItem(bag, levain, 'Whole Loaf', 1);
  assert.equal(bag[0].quantity, 2);

  // Updating quantity to 0 removes item
  bag = updateBagQuantity(bag, bag[1].key, 0);
  assert.equal(bag.length, 2);

  bag = removeBagItem(bag, bag[0].key);
  assert.equal(bag.length, 1);
});

test('calculateBagTotals computes subtotal, 4+ loaf discount, and local delivery threshold', () => {
  const levain = BREAD_CATALOG[0]; // $9.50, 900g
  let bag = upsertBagItem([], levain, 'Whole Loaf', 2);

  let totals = calculateBagTotals(bag);
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotalCents, 1900);
  assert.equal(totals.discountCents, 0);
  assert.equal(totals.totalCents, 1900);
  assert.equal(totals.qualifiesForFreeLocalDrop, false);
  assert.equal(totals.amountToFreeLocalDropCents, 1600);

  // Add 2 more loaves -> 4 total triggers 5% multi-loaf discount and reaches >= $35 free local drop
  bag = upsertBagItem(bag, levain, 'Whole Loaf', 2);
  totals = calculateBagTotals(bag);
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotalCents, 3800);
  assert.equal(totals.discountCents, 190); // 5% of 3800
  assert.equal(totals.totalCents, 3610);
  assert.equal(totals.qualifiesForFreeLocalDrop, true);
  assert.equal(totals.amountToFreeLocalDropCents, 0);
});

test('validatePickupForm enforces name, phone, email, and pickup window', () => {
  const invalid = validatePickupForm({
    customerName: 'A',
    phone: '123',
    email: 'not-an-email',
    pickupWindow: '',
  });
  assert.ok(invalid.customerName);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.pickupWindow);

  const valid = validatePickupForm({
    customerName: 'Elena Vance',
    phone: '(503) 555-0192',
    email: 'elena@example.com',
    pickupWindow: 'Tomorrow · 08:00 – 10:00 (Morning Oven)',
  });
  assert.deepEqual(valid, {});
});

test('validateWholesaleForm enforces minimum volume and email format', () => {
  const invalid = validateWholesaleForm({
    contactName: '',
    email: 'bad',
    inquiryType: '',
    weeklyVolume: '2',
    notes: '',
  });
  assert.ok(invalid.contactName);
  assert.ok(invalid.email);
  assert.ok(invalid.inquiryType);
  assert.ok(invalid.weeklyVolume);

  const valid = validateWholesaleForm({
    contactName: 'Alderwood Provisions',
    email: 'chef@alderwood.example',
    inquiryType: 'Cafe & Restaurant Wholesale',
    weeklyVolume: '45',
    notes: 'Daily morning drop preferred.',
  });
  assert.deepEqual(valid, {});
});

test('formatting helpers format currency, weights, and order codes cleanly', () => {
  assert.equal(formatCurrency(950), '$9.50');
  assert.equal(formatCurrency(2800), '$28.00');
  assert.equal(formatWeight(850), '850 g');
  assert.equal(formatWeight(1050), '1.05 kg');
  assert.equal(formatWeight(2000), '2 kg');
  assert.equal(generateOrderCode('SB', 12), 'SB-1052');
});
