import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { PICKUP_WINDOWS } from '../data/bakeryData';
import {
  BagItem,
  calculateBagTotals,
  formatCurrency,
  formatWeight,
  generateOrderCode,
  PickupFormInput,
  validatePickupForm,
  ValidationErrors,
} from '../utils/bakeryLogic';

interface PreOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (key: string, nextQuantity: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

interface ConfirmedReceipt {
  orderCode: string;
  customerName: string;
  email: string;
  pickupWindow: string;
  totalCents: number;
  itemCount: number;
}

const INITIAL_PICKUP: PickupFormInput = {
  customerName: '',
  phone: '',
  email: '',
  pickupWindow: PICKUP_WINDOWS[0],
};

export function PreOrderDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: PreOrderDrawerProps) {
  const [pickupForm, setPickupForm] = useState<PickupFormInput>(INITIAL_PICKUP);
  const [errors, setErrors] = useState<ValidationErrors<PickupFormInput>>({});
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);
  const [orderSequence, setOrderSequence] = useState(1);

  const totals = calculateBagTotals(items);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleConfirmOrder = (event: FormEvent) => {
    event.preventDefault();
    const validation = validatePickupForm(pickupForm);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const orderCode = generateOrderCode('SB', orderSequence * 23 + totals.itemCount);
    setOrderSequence((seq) => seq + 1);
    setReceipt({
      orderCode,
      customerName: pickupForm.customerName.trim(),
      email: pickupForm.email.trim(),
      pickupWindow: pickupForm.pickupWindow,
      totalCents: totals.totalCents,
      itemCount: totals.itemCount,
    });
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-black/15 shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between gap-4">
          <div>
            <h2 id="drawer-title" className="font-display text-xl font-medium text-[#161614]">
              Counter Pre-Order Bag
            </h2>
            <p className="text-xs text-[#52524E] font-mono tabular-nums mt-0.5">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} ·{' '}
              {formatWeight(totals.totalWeightGrams)}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pre-order bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/15 text-[#161614] hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {receipt ? (
            <div className="space-y-6 py-4" data-testid="order-confirmation-receipt">
              <div className="p-5 bg-[#F8F8F6] border border-black/10 rounded-xl space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Order {receipt.orderCode} Confirmed — Reserved in Oven Queue</span>
                </div>
                <p className="text-sm text-[#52524E] leading-relaxed">
                  We have reserved <strong className="text-[#161614]">{receipt.itemCount}</strong>{' '}
                  baked items for <strong className="text-[#161614]">{receipt.customerName}</strong>.
                  A ticket copy was sent to{' '}
                  <strong className="text-[#161614]">{receipt.email}</strong>.
                </p>
              </div>

              <dl className="space-y-3 text-xs border-t border-b border-black/10 py-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52524E]">Pickup Window</dt>
                  <dd className="text-[#161614] font-medium text-right">{receipt.pickupWindow}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52524E]">Counter Location</dt>
                  <dd className="text-[#161614] font-medium text-right">
                    418 NW Alder St, Portland
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#52524E]">Payment Terms</dt>
                  <dd className="text-[#161614] font-medium text-right">
                    Pay at Counter Pickup (Card or Cash)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-black/10 text-sm">
                  <dt className="font-semibold text-[#161614]">Amount Due at Pickup</dt>
                  <dd className="font-mono font-semibold text-[#161614] tabular-nums">
                    {formatCurrency(receipt.totalCents)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setPickupForm(INITIAL_PICKUP);
                  onClose();
                }}
                className="w-full py-3 px-4 min-h-[44px] text-xs font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors cursor-pointer"
              >
                Done &amp; Return to Bakery
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-xl text-[#161614]">Your bread bag is empty</p>
              <p className="text-sm text-[#52524E] max-w-xs mx-auto leading-relaxed">
                Add stone-milled loaves or morning cardamom buns to lock in your pickup time before
                the morning pull sells out.
              </p>
              <a
                href="#loaves"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors"
              >
                Browse Daily Loaves
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Threshold & Multi-loaf Progress Notice */}
              <div className="p-3.5 bg-[#F8F8F6] border border-black/10 rounded-lg text-xs text-[#52524E] space-y-1">
                {totals.discountCents > 0 ? (
                  <p className="text-[#1B3B2B] font-medium">
                    5% multi-loaf bundle savings applied ({formatCurrency(totals.discountCents)} off)
                  </p>
                ) : (
                  <p>Add 4 or more items for 5% multi-loaf savings.</p>
                )}
                {totals.qualifiesForFreeLocalDrop ? (
                  <p className="text-[#161614] font-medium">
                    Qualifies for complimentary neighborhood bike drop (orders $35.00+).
                  </p>
                ) : (
                  <p className="font-mono tabular-nums">
                    {formatCurrency(totals.amountToFreeLocalDropCents)} away from complimentary
                    local drop.
                  </p>
                )}
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-black/10 border-t border-b border-black/10">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#161614]">{item.name}</div>
                      <div className="text-xs text-[#52524E]">
                        {item.sliceOption} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono tabular-nums">
                          {formatCurrency(item.priceCents)} each
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <div className="inline-flex items-center border border-black/15 rounded-md bg-[#F8F8F6]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#161614] hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs font-medium tabular-nums text-[#161614]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#161614] hover:bg-black/5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex items-center justify-center w-8 h-8 text-[#52524E] hover:text-[#991B1B] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="font-mono text-sm font-medium text-[#161614] tabular-nums shrink-0">
                      {formatCurrency(item.priceCents * item.quantity)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals Summary */}
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between text-[#52524E]">
                  <dt>Subtotal</dt>
                  <dd className="font-mono tabular-nums text-[#161614]">
                    {formatCurrency(totals.subtotalCents)}
                  </dd>
                </div>
                {totals.discountCents > 0 && (
                  <div className="flex justify-between text-[#1B3B2B]">
                    <dt>Multi-Loaf Savings (5%)</dt>
                    <dd className="font-mono tabular-nums">
                      -{formatCurrency(totals.discountCents)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold text-[#161614] pt-2 border-t border-black/10">
                  <dt>Total Due at Pickup</dt>
                  <dd className="font-mono tabular-nums">{formatCurrency(totals.totalCents)}</dd>
                </div>
              </dl>

              {/* Pickup Details Form */}
              <form id="pickup-checkout-form" onSubmit={handleConfirmOrder} noValidate className="space-y-4 pt-4 border-t border-black/10">
                <h3 className="text-xs font-semibold text-[#52524E]">
                  Pickup Reservation Details
                </h3>

                <div className="space-y-1">
                  <label
                    htmlFor="pickup-window"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Pickup Window
                  </label>
                  <select
                    id="pickup-window"
                    value={pickupForm.pickupWindow}
                    onChange={(e) =>
                      setPickupForm({ ...pickupForm, pickupWindow: e.target.value })
                    }
                    className="w-full px-3 py-2.5 min-h-[40px] text-xs bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614]"
                  >
                    {PICKUP_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                  {errors.pickupWindow && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.pickupWindow}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="pickup-name"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Full Name
                  </label>
                  <input
                    id="pickup-name"
                    type="text"
                    value={pickupForm.customerName}
                    onChange={(e) =>
                      setPickupForm({ ...pickupForm, customerName: e.target.value })
                    }
                    placeholder="Elena Vance"
                    className="w-full px-3 py-2.5 min-h-[40px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614]"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="pickup-phone"
                      className="block text-xs font-semibold text-[#161614]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="pickup-phone"
                      type="tel"
                      value={pickupForm.phone}
                      onChange={(e) => setPickupForm({ ...pickupForm, phone: e.target.value })}
                      placeholder="(503) 555-0192"
                      className="w-full px-3 py-2.5 min-h-[40px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#991B1B]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="pickup-email"
                      className="block text-xs font-semibold text-[#161614]"
                    >
                      Email for Ticket
                    </label>
                    <input
                      id="pickup-email"
                      type="email"
                      value={pickupForm.email}
                      onChange={(e) => setPickupForm({ ...pickupForm, email: e.target.value })}
                      placeholder="elena@example.com"
                      className="w-full px-3 py-2.5 min-h-[40px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#991B1B]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-[#52524E]">
                  Pay on pickup at the NW Alder Street counter (card or cash accepted).
                </p>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA when items exist */}
        {!receipt && items.length > 0 && (
          <div className="px-6 py-4 border-t border-black/10 bg-[#F8F8F6]">
            <button
              type="submit"
              form="pickup-checkout-form"
              className="w-full py-3 px-4 min-h-[44px] text-sm font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors cursor-pointer font-mono tabular-nums"
            >
              Confirm Pre-Order · {formatCurrency(totals.totalCents)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
