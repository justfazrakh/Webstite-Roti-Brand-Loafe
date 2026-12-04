import { Plus, Search, Wheat, X } from 'lucide-react';
import { useState } from 'react';
import { BREAD_CATALOG, BreadProduct } from '../data/bakeryData';
import { CategoryFilter, filterLoaves, formatCurrency, formatWeight } from '../utils/bakeryLogic';

interface BreadCatalogSectionProps {
  onSelectLoaf: (product: BreadProduct) => void;
  onQuickAdd: (product: BreadProduct) => void;
  recentlyAddedId: string | null;
}

const CATEGORIES: CategoryFilter[] = [
  'All Loaves',
  'Country Sourdough',
  'Seeded & Rye',
  'Morning Viennoiserie',
  'Tasting Box',
];

function LoafImageFrame({ product }: { product: BreadProduct }) {
  const [failed, setFailed] = useState(false);

  if (!product.imageUrl || failed) {
    return (
      <div className="w-full h-full flex flex-col justify-between p-6 bg-[#EFEFEA] text-[#161614]">
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-xs tracking-wide text-[#52524E]">
            Curated Bundle
          </span>
          <Wheat className="w-5 h-5 text-[#1B3B2B] shrink-0" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          {product.specLines && product.specLines.length > 0 ? (
            <ul className="space-y-1.5 text-xs text-[#161614] font-medium">
              {product.specLines.map((line) => (
                <li key={line} className="border-b border-black/10 pb-1 last:border-b-0">
                  {line}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-display text-lg text-[#161614]">{product.name}</p>
          )}
        </div>

        <div className="font-mono text-xs text-[#52524E] tabular-nums">
          Total Weight {formatWeight(product.weightGrams)} · Stone-Milled
        </div>
      </div>
    );
  }

  return (
    <img
      src={product.imageUrl}
      alt={product.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

export function BreadCatalogSection({
  onSelectLoaf,
  onQuickAdd,
  recentlyAddedId,
}: BreadCatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Loaves');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleLoaves = filterLoaves(BREAD_CATALOG, activeCategory, searchQuery);

  return (
    <section id="loaves" className="py-16 lg:py-20 border-b border-black/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium text-[#52524E]">
              Daily Hearth Menu <span aria-hidden="true">·</span> 5% Savings on 4+ Loaves
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-medium tracking-tight text-[#161614]">
              Baked on the stone deck today
            </h2>
          </div>

          <div className="w-full lg:w-72 relative">
            <label htmlFor="loaf-search" className="sr-only">
              Search loaves, grains, or ingredients
            </label>
            <Search
              className="w-4 h-4 text-[#52524E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="loaf-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search loaves or grains..."
              className="w-full pl-10 pr-9 py-2.5 min-h-[42px] text-sm bg-white border border-black/15 rounded-lg text-[#161614] placeholder:text-[#52524E]/70 focus:border-[#1B3B2B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear loaf search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#52524E] hover:text-[#161614] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter loaves by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEFEA] rounded-lg max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#161614] shadow-sm'
                      : 'text-[#52524E] hover:text-[#161614]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono tabular-nums text-[#52524E]">
            Showing {visibleLoaves.length} of {BREAD_CATALOG.length} bakes
          </p>
        </div>

        {/* 3-Column Product Grid or Empty State */}
        {visibleLoaves.length === 0 ? (
          <div className="py-16 px-6 bg-white border border-black/10 rounded-xl text-center space-y-4">
            <p className="font-display text-xl text-[#161614]">
              No loaves match &ldquo;{searchQuery || activeCategory}&rdquo;
            </p>
            <p className="text-sm text-[#52524E] max-w-md mx-auto">
              Try clearing your search or switching back to all daily bakes from the stone oven.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Loaves');
                setSearchQuery('');
              }}
              className="inline-flex items-center px-4 py-2.5 min-h-[40px] text-xs font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleLoaves.map((loaf) => {
              const isJustAdded = recentlyAddedId === loaf.id;
              return (
                <article
                  key={loaf.id}
                  data-testid={`loaf-card-${loaf.id}`}
                  className="group flex flex-col bg-white border border-black/10 rounded-xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectLoaf(loaf)}
                    aria-label={`View grain details for ${loaf.name}`}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#EFEFEA] text-left cursor-pointer"
                  >
                    <LoafImageFrame product={loaf} />
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      {/* Clean unboxed metadata (zero-pill rule) */}
                      <div className="flex items-center justify-between gap-2 text-xs text-[#52524E]">
                        <span className="font-medium">
                          {loaf.category}
                        </span>
                        <span className="font-mono tabular-nums">{loaf.bakeWindow}</span>
                      </div>

                      <div className="flex items-start justify-between gap-3 min-h-[3.25rem]">
                        <h3 className="font-display text-lg font-medium text-[#161614] leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectLoaf(loaf)}
                            className="text-left hover:text-[#1B3B2B] transition-colors cursor-pointer"
                          >
                            {loaf.name}
                          </button>
                        </h3>
                        <span className="font-mono text-[15px] font-medium text-[#161614] tabular-nums shrink-0 pt-0.5">
                          {formatCurrency(loaf.priceCents)}
                        </span>
                      </div>

                      <p className="text-sm text-[#52524E] leading-relaxed">
                        {loaf.tastingNotes}
                      </p>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-black/10">
                      <div className="flex items-center gap-2 text-xs text-[#52524E] font-mono tabular-nums">
                        <span>{formatWeight(loaf.weightGrams)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{loaf.hydrationPercent}% hydration</span>
                        {loaf.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-sans text-[#1B3B2B] font-medium">{loaf.tag}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectLoaf(loaf)}
                          className="px-4 py-2 min-h-[40px] text-xs font-semibold text-[#161614] bg-[#F8F8F6] hover:bg-[#EFEFEA] border border-black/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Grain &amp; Specs
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(loaf)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isJustAdded ? 'Added to Bag' : 'Add to Bag'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
