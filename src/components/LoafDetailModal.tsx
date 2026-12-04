import { Minus, Plus, Wheat, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BreadProduct, SliceOption } from '../data/bakeryData';
import { formatCurrency, formatWeight } from '../utils/bakeryLogic';

interface LoafDetailModalProps {
  product: BreadProduct | null;
  onClose: () => void;
  onAddToBag: (product: BreadProduct, sliceOption: SliceOption, quantity: number) => void;
}

export function LoafDetailModal({ product, onClose, onAddToBag }: LoafDetailModalProps) {
  const [sliceOption, setSliceOption] = useState<SliceOption>('Whole Loaf');
  const [quantity, setQuantity] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSliceOption('Whole Loaf');
    setQuantity(1);
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const lineTotalCents = product.priceCents * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-loaf-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-white border border-black/15 rounded-xl overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Media Column */}
          <div className="md:col-span-5 bg-[#EFEFEA] min-h-[240px] flex flex-col">
            {product.imageUrl && !imgFailed ? (
              <img
                src={product.imageUrl}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover min-h-[260px]"
              />
            ) : (
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#52524E]">
                    Box Breakdown
                  </span>
                  <Wheat className="w-5 h-5 text-[#1B3B2B]" aria-hidden="true" />
                </div>
                <ul className="space-y-2 text-sm text-[#161614] font-medium my-6">
                  {(product.specLines ?? []).map((line) => (
                    <li key={line} className="pb-2 border-b border-black/10 last:border-b-0">
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#52524E]">
                  Packed in breathable waxed kraft bread bags for counter pickup.
                </p>
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#52524E] font-medium">
                    {product.category} <span aria-hidden="true">·</span> {product.bakeWindow}
                  </p>
                  <h2
                    id="modal-loaf-title"
                    className="font-display text-2xl font-medium text-[#161614] mt-1"
                  >
                    {product.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${product.name} details`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/15 text-[#161614] hover:bg-black/5 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="font-mono text-xl font-medium text-[#161614] tabular-nums">
                {formatCurrency(product.priceCents)}
              </div>

              <p className="text-sm text-[#52524E] leading-relaxed">{product.tastingNotes}</p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-black/10 text-xs">
                <div>
                  <dt className="text-[#52524E]">Weight &amp; Hydration</dt>
                  <dd className="font-mono tabular-nums text-[#161614] font-medium mt-0.5">
                    {formatWeight(product.weightGrams)} · {product.hydrationPercent}%
                  </dd>
                </div>
                <div>
                  <dt className="text-[#52524E]">Fermentation</dt>
                  <dd className="font-mono tabular-nums text-[#161614] font-medium mt-0.5">
                    {product.fermentationHours} hours cold retard
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[#52524E]">Flour &amp; Grain Formula</dt>
                  <dd className="text-[#161614] font-medium mt-0.5">{product.flourBlend}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[#52524E]">Allergens</dt>
                  <dd className="text-[#161614] font-medium mt-0.5">{product.allergens}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/10">
              {product.allowsSlicing && (
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-[#52524E]">
                    Preparation Option
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFEFEA] rounded-lg">
                    {(['Whole Loaf', 'Thick Sliced'] as SliceOption[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSliceOption(opt)}
                        className={`py-2 px-3 min-h-[38px] text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          sliceOption === opt
                            ? 'bg-white text-[#161614] shadow-sm'
                            : 'text-[#52524E] hover:text-[#161614]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#F8F8F6]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 inline-flex items-center justify-center text-[#161614] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span
                    aria-label="Selected quantity"
                    className="w-9 text-center font-mono text-sm font-medium tabular-nums text-[#161614]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(24, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-11 inline-flex items-center justify-center text-[#161614] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product, sliceOption, quantity);
                    onClose();
                  }}
                  className="flex-1 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors whitespace-nowrap cursor-pointer font-mono tabular-nums"
                >
                  Add to Pre-Order · {formatCurrency(lineTotalCents)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
