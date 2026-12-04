import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  generateOrderCode,
  validateWholesaleForm,
  ValidationErrors,
  WholesaleFormInput,
} from '../utils/bakeryLogic';

const INITIAL_WHOLESALE: WholesaleFormInput = {
  contactName: '',
  email: '',
  inquiryType: 'Cafe & Restaurant Wholesale',
  weeklyVolume: '',
  notes: '',
};

export function WholesaleSection() {
  const [form, setForm] = useState<WholesaleFormInput>(INITIAL_WHOLESALE);
  const [errors, setErrors] = useState<ValidationErrors<WholesaleFormInput>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submissionCount, setSubmissionCount] = useState(1);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateWholesaleForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmittedRef(generateOrderCode('WH', submissionCount * 17 + form.contactName.length));
    setSubmissionCount((c) => c + 1);
  };

  return (
    <section id="wholesale" className="py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-medium text-[#52524E]">
            Wholesale &amp; Catering <span aria-hidden="true">·</span> Pre-Dawn Delivery
          </p>
          <h2 className="font-display text-3xl font-medium tracking-tight text-[#161614]">
            Partner with our bakehouse
          </h2>
          <p className="text-sm text-[#52524E] leading-relaxed max-w-md">
            We supply Portland cafes, restaurants, wine bars, and private dinners with custom-scored
            levain, sandwich Pullman loaves, and morning cardamom knots delivered before 6:30 AM.
          </p>

          <dl className="pt-4 border-t border-black/10 space-y-3 text-xs">
            <div className="flex justify-between gap-4">
              <dt className="text-[#52524E]">Wholesale Minimum</dt>
              <dd className="font-mono text-[#161614] font-medium tabular-nums">
                15 loaves / week
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#52524E]">Delivery Window</dt>
              <dd className="font-mono text-[#161614] font-medium tabular-nums">
                Tue–Sun · 05:30 – 06:45
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#52524E]">Tasting Box Samples</dt>
              <dd className="text-[#161614] font-medium">Included for kitchen trials</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-white border border-black/10 rounded-xl p-6 md:p-8">
          {submittedRef ? (
            <div className="space-y-4 py-4" data-testid="wholesale-confirmation">
              <div className="inline-flex items-center gap-2 text-[#1B3B2B] font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Wholesale Inquiry Received · {submittedRef}</span>
              </div>
              <p className="text-sm text-[#52524E] leading-relaxed">
                Thank you, <strong className="text-[#161614]">{form.contactName}</strong>. Our head
                baker will send a sample drop schedule and wholesale pricing sheet to{' '}
                <strong className="text-[#161614]">{form.email}</strong> within one business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setForm(INITIAL_WHOLESALE);
                }}
                className="px-4 py-2.5 min-h-[40px] text-xs font-semibold text-[#161614] bg-[#F8F8F6] hover:bg-[#EFEFEA] border border-black/15 rounded-lg transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-name"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Name or Business
                  </label>
                  <input
                    id="wholesale-name"
                    type="text"
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder="Alderwood Provisions"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614] focus:bg-white focus:border-[#1B3B2B]"
                  />
                  {errors.contactName && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.contactName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-email"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Work Email
                  </label>
                  <input
                    id="wholesale-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="chef@alderwood.com"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614] focus:bg-white focus:border-[#1B3B2B]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-type"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Program Type
                  </label>
                  <select
                    id="wholesale-type"
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614] focus:bg-white focus:border-[#1B3B2B]"
                  >
                    <option value="Cafe & Restaurant Wholesale">Cafe &amp; Restaurant Wholesale</option>
                    <option value="Private Event Catering">Private Event Catering</option>
                    <option value="Office Weekly Bread Drop">Office Weekly Bread Drop</option>
                  </select>
                  {errors.inquiryType && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.inquiryType}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wholesale-volume"
                    className="block text-xs font-semibold text-[#161614]"
                  >
                    Estimated Weekly Loaves
                  </label>
                  <input
                    id="wholesale-volume"
                    type="number"
                    min={5}
                    value={form.weeklyVolume}
                    onChange={(e) => setForm({ ...form, weeklyVolume: e.target.value })}
                    placeholder="40"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-mono tabular-nums bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614] focus:bg-white focus:border-[#1B3B2B]"
                  />
                  {errors.weeklyVolume && (
                    <p className="text-xs text-[#991B1B]" role="alert">
                      {errors.weeklyVolume}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wholesale-notes"
                  className="block text-xs font-semibold text-[#161614]"
                >
                  Loaf Preferences &amp; Delivery Notes (Optional)
                </label>
                <textarea
                  id="wholesale-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about your menu, slicing specs, or preferred tasting box drop."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-black/15 rounded-lg text-[#161614] focus:bg-white focus:border-[#1B3B2B]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#52524E]">
                  No commitment required. Sample loaves baked every Wednesday morning.
                </p>
                <button
                  type="submit"
                  className="px-5 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-[#1B3B2B] hover:bg-[#142D20] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Tasting &amp; Rate Card
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
