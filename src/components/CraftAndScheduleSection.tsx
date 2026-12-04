import { useState } from 'react';
import { BAKE_SCHEDULE, BREAD_CATALOG, BreadProduct, TESTIMONIALS } from '../data/bakeryData';

interface CraftAndScheduleSectionProps {
  onReserveFromSchedule: (product: BreadProduct) => void;
}

const MILLING_PILLARS = [
  {
    number: '01.',
    title: 'Whole-Berry Stone Milling',
    description:
      'We mill organic Willamette Valley Red Fife and Danko rye berries on granite stones in small weekly runs, keeping the wheat germ oils intact before mixing.',
  },
  {
    number: '02.',
    title: '36-Hour Cold Retardation',
    description:
      'Long cold fermentation breaks down complex starches and phytic acid naturally without commercial yeast, yielding a custardy crumb that stays fresh for five days.',
  },
  {
    number: '03.',
    title: 'High-Steam Stone Deck Baking',
    description:
      'Loaves hit 250°C hearth stone under heavy steam injection for deep caramelization, crisp crust blistering, and clean aroma across every morning pull.',
  },
];

export function CraftAndScheduleSection({
  onReserveFromSchedule,
}: CraftAndScheduleSectionProps) {
  const [period, setPeriod] = useState<'Morning Pulls' | 'Afternoon Pulls'>('Morning Pulls');
  const [reservedBatchId, setReservedBatchId] = useState<string | null>(null);

  const batches = BAKE_SCHEDULE.filter((batch) => batch.period === period);

  const handleReserve = (batchId: string, productId: string) => {
    const found = BREAD_CATALOG.find((item) => item.id === productId);
    if (!found) return;
    onReserveFromSchedule(found);
    setReservedBatchId(batchId);
    window.setTimeout(() => {
      setReservedBatchId((current) => (current === batchId ? null : current));
    }, 1800);
  };

  return (
    <section className="py-16 lg:py-20 border-b border-black/10 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Grain Craft & Partner Proof */}
        <div id="craft" className="lg:col-span-6 space-y-10">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#52524E]">Grain &amp; Fermentation</p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#161614]">
              Milled to order, fermented slowly
            </h2>
            <p className="text-sm text-[#52524E] leading-relaxed max-w-prose">
              Every loaf begins with single-origin grain harvested within 140 miles of our Portland
              ovens. No dough conditioners, no commercial yeast, and no frozen bake-off.
            </p>
          </div>

          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {MILLING_PILLARS.map((pillar) => (
              <div key={pillar.title} className="py-5 space-y-1.5">
                <h3 className="font-display text-lg font-medium text-[#161614]">
                  <span className="font-mono text-sm text-[#1B3B2B] mr-2">{pillar.number}</span>
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#52524E] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          {/* Adjacent Social Proof / Partner Outcomes */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold text-[#52524E]">
              Hospitality Partner Outcomes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="p-5 bg-[#F8F8F6] border border-black/10 rounded-xl flex flex-col justify-between gap-4"
                >
                  <p className="text-sm text-[#161614] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                  <footer className="space-y-1.5 pt-3 border-t border-black/10">
                    <div className="text-xs font-mono font-medium text-[#1B3B2B]">
                      {item.outcomeMetric}
                    </div>
                    <div className="text-xs font-semibold text-[#161614]">{item.authorName}</div>
                    <div className="text-xs text-[#52524E]">
                      {item.role}, {item.organization}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Daily Oven Release Schedule */}
        <div
          id="schedule"
          className="lg:col-span-6 bg-[#F8F8F6] border border-black/10 rounded-xl p-6 md:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/10">
            <div>
              <p className="text-xs font-medium text-[#52524E]">Today&apos;s Deck Schedule</p>
              <h2 className="font-display text-2xl font-medium text-[#161614] mt-1">
                Oven Release Times
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Oven release period"
              className="inline-flex items-center gap-1 p-1 bg-[#EFEFEA] rounded-lg shrink-0"
            >
              {(['Morning Pulls', 'Afternoon Pulls'] as const).map((tab) => {
                const active = period === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPeriod(tab)}
                    className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#161614] shadow-sm'
                        : 'text-[#52524E] hover:text-[#161614]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-black/10">
            {batches.map((batch) => {
              const isReserved = reservedBatchId === batch.id;
              return (
                <div
                  key={batch.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="font-mono text-sm font-medium text-[#161614] tabular-nums pt-0.5 w-14 shrink-0">
                      {batch.ovenTime}
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#161614]">
                        {batch.productName}
                      </div>
                      <div className="text-xs text-[#52524E]">
                        {batch.flourSpec} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono tabular-nums">
                          {batch.remainingCount}/{batch.batchCount} open
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReserve(batch.id, batch.productId)}
                    className="px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#161614] bg-white hover:bg-[#1B3B2B] hover:text-white border border-black/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isReserved ? 'Added to Bag' : 'Reserve Loaf'}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#52524E] pt-2 border-t border-black/10 leading-relaxed">
            Pre-orders lock in loaves from your chosen oven pull. Counter walk-in availability
            varies after 11:00 AM.
          </p>
        </div>
      </div>
    </section>
  );
}
