import { ArrowRight, Wheat } from 'lucide-react';
import { useState } from 'react';
import { CRAFT_METRICS, HERO_IMAGE } from '../data/bakeryData';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-black/10">
      <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Direct Storefront CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#52524E]">
                Portland, Oregon <span aria-hidden="true">·</span> Stone-Milled Daily{' '}
                <span aria-hidden="true">·</span> Open 07:00
              </p>

              <h1
                className="font-display font-medium tracking-tight text-[#161614] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Stone-milled sourdough, baked fresh every morning.
              </h1>

              <p className="text-base text-[#52524E] leading-relaxed max-w-[48ch]">
                We mill regional Pacific Northwest Red Fife and Danko rye in-house, ferment every
                dough for 36 hours on wild levain, and pull blistered loaves from stone deck ovens
                starting at 7:00 AM.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#loaves"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Today&apos;s Loaves</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#schedule"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#161614] hover:text-[#1B3B2B] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  View Bake Schedule
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-black/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52524E]">
              <span>418 NW Alder Street, Portland</span>
              <span aria-hidden="true">·</span>
              <span>Reserve ahead for same-day pickup</span>
            </div>
          </div>

          {/* Right Column: Full-height 16:9 Editorial Bakery Photography */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[280px] lg:min-h-[440px] rounded-xl overflow-hidden bg-[#EFEFEA] border border-black/10">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFEFEA] to-[#E4E3DC]">
                  <Wheat className="w-10 h-10 text-[#1B3B2B] mb-3" aria-hidden="true" />
                  <p className="font-display text-xl text-[#161614]">PT. Bahagia Sentosa Hearth Table</p>
                  <p className="text-sm text-[#52524E] mt-1">
                    Freshly pulled country levain and batards
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Craft Metrics Strip */}
        <div className="mt-12 pt-8 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CRAFT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-mono text-2xl font-medium text-[#161614] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#161614]">{metric.label}</div>
              <p className="text-xs text-[#52524E] leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
