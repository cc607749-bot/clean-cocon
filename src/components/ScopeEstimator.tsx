import { Minus, Plus, ArrowRight, Check } from 'lucide-react';
import {
  APARTMENT_PRESETS,
  ApartmentSize,
  Language,
  ServiceId,
  SERVICES,
} from '../data/content';

interface ScopeEstimatorProps {
  lang: Language;
  apartmentSize: ApartmentSize;
  onApartmentSizeChange: (size: ApartmentSize) => void;
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
  heavyItemCount: number;
  onHeavyItemCountChange: (count: number) => void;
  onApplyToBooking: () => void;
}

export function ScopeEstimator({
  lang,
  apartmentSize,
  onApartmentSizeChange,
  selectedServices,
  onToggleService,
  heavyItemCount,
  onHeavyItemCountChange,
  onApplyToBooking,
}: ScopeEstimatorProps) {
  const activePreset =
    APARTMENT_PRESETS.find((p) => p.id === apartmentSize) ?? APARTMENT_PRESETS[1];

  const hasShifting = selectedServices.includes('shifting');
  const serviceRatio = Math.max(selectedServices.length, 1) / 5;
  const shiftingHours = hasShifting ? Math.ceil(heavyItemCount * 0.35 * 2) / 2 : 0;
  const estimatedHours =
    Math.round((activePreset.baseHours * (0.45 + 0.55 * serviceRatio) + shiftingHours) * 2) / 2;

  const recommendedCrew =
    hasShifting && heavyItemCount >= 4
      ? Math.max(activePreset.crewCount, 3)
      : activePreset.crewCount;

  const equipmentList =
    lang === 'en'
      ? [
          selectedServices.includes('balcony') && 'Pressure Washer & Track Vacuum',
          selectedServices.includes('fans') && 'Insulated Step Ladder & Microfiber Dusters',
          selectedServices.includes('kitchen') && 'Alkaline Chimney Degreaser',
          selectedServices.includes('bathroom') && 'Non-Acidic Scale Remover',
          hasShifting && 'Padded Straps & Felt Floor Sliders',
        ].filter(Boolean)
      : [
          selectedServices.includes('balcony') && 'प्रेशर वॉशर और ट्रैक वैक्यूम',
          selectedServices.includes('fans') && 'सेफ्टी लैडर और माइक्रोफाइबर डस्टर',
          selectedServices.includes('kitchen') && 'चिमनी व किचन डीग्रीसर',
          selectedServices.includes('bathroom') && 'नॉन-एसिडिक टाइल डीस्केलर',
          hasShifting && 'पैडेड बेल्ट और फेल्ट फ्लोर स्लाइडर्स',
        ].filter(Boolean);

  return (
    <section id="estimator" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-teal-800">
                {lang === 'en' ? 'Interactive Scope Planner' : 'अपार्टमेंट कार्य योजनाकार'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {lang === 'en'
                  ? 'Plan your unfurnished flat cleaning & shifting crew.'
                  : 'अपने खाली फ्लैट की सफाई और शिफ्टिंग टीम की योजना बनाएं।'}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {lang === 'en'
                  ? 'Select your apartment size and required services below to calculate the recommended crew size, duration, and equipment before calling Chetan Consultant.'
                  : 'नीचे अपने फ्लैट का आकार और आवश्यक सेवाएँ चुनें ताकि चेतन कंसल्टेंट से बात करने से पहले आपको टीम, समय और उपकरणों का सटीक अनुमान मिल सके।'}
              </p>
            </div>

            {/* Step 1: Apartment Configuration */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-900">
                {lang === 'en' ? '01. Apartment Size' : '01. अपार्टमेंट का आकार'}
              </label>
              <div
                role="radiogroup"
                aria-label="Apartment size"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl"
              >
                {APARTMENT_PRESETS.map((preset) => {
                  const active = preset.id === apartmentSize;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onApartmentSizeChange(preset.id)}
                      className={`px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {preset.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Services Selection */}
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-slate-900">
                {lang === 'en'
                  ? '02. Cleaning & Shifting Modules'
                  : '02. सफाई और शिफ्टिंग सेवाएँ चुनें'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((service) => {
                  const checked = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      aria-pressed={checked}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                        checked
                          ? 'border-teal-700 bg-teal-50/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono tabular-nums text-xs font-semibold text-teal-800 shrink-0">
                          {service.number}
                        </span>
                        <span className="text-sm font-medium truncate">
                          {service.title[lang]}
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-teal-700 text-white'
                            : 'border border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Heavy Item Counter when Shifting is Selected */}
            {hasShifting && (
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-slate-200 bg-slate-50">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {lang === 'en'
                      ? 'Heavy Items to Shift Internally'
                      : 'शिफ्ट किए जाने वाले भारी सामान की संख्या'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {lang === 'en'
                      ? 'Fridge, washing machine, steel almirah, bed frames, or AC units'
                      : 'फ्रिज, वॉशिंग मशीन, अलमारी, बेड या एसी यूनिट'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onHeavyItemCountChange(Math.max(1, heavyItemCount - 1))}
                    aria-label="Decrease heavy items"
                    className="w-10 h-10 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono tabular-nums text-base font-semibold text-slate-900 w-8 text-center">
                    {heavyItemCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onHeavyItemCountChange(Math.min(12, heavyItemCount + 1))}
                    aria-label="Increase heavy items"
                    className="w-10 h-10 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Live Summary */}
          <aside className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {lang === 'en' ? 'Dispatch Estimate' : 'अनुमानित कार्य विवरण'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {activePreset.label[lang]} · {activePreset.areaRange}
                </p>
              </div>
              <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                {selectedServices.length}/5 {lang === 'en' ? 'Active' : 'चयनित'}
              </span>
            </div>

            {/* Key Metrics Table */}
            <dl className="grid grid-cols-2 gap-6 py-2">
              <div>
                <dt className="text-xs text-slate-500">
                  {lang === 'en' ? 'Assigned Crew' : 'टीम के सदस्य'}
                </dt>
                <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                  {recommendedCrew} {lang === 'en' ? 'Specialists' : 'विशेषज्ञ'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {lang === 'en' ? 'Estimated Duration' : 'अनुमानित समय'}
                </dt>
                <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                  {estimatedHours.toFixed(1)} {lang === 'en' ? 'hrs' : 'घंटे'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {lang === 'en' ? 'Standard Coverage' : 'फिक्स्चर कवरेज'}
                </dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-slate-800 mt-1">
                  {activePreset.defaultBathrooms}{' '}
                  {lang === 'en' ? 'Baths' : 'बाथरूम'} · {activePreset.defaultFans}{' '}
                  {lang === 'en' ? 'Fans' : 'पंखे'} · {activePreset.defaultBalconies}{' '}
                  {lang === 'en' ? 'Balconies' : 'बालकनी'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {lang === 'en' ? 'Heavy Shifting' : 'भारी सामान शिफ्टिंग'}
                </dt>
                <dd className="font-mono tabular-nums text-sm font-semibold text-slate-800 mt-1">
                  {hasShifting
                    ? `${heavyItemCount} ${lang === 'en' ? 'Items (Sliders)' : 'सामान (स्लाइडर्स)'}`
                    : lang === 'en'
                    ? 'Not selected'
                    : 'शामिल नहीं'}
                </dd>
              </div>
            </dl>

            {/* Equipment Included */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <p className="text-xs font-semibold text-slate-700">
                {lang === 'en'
                  ? 'Equipment Brought to Your Apartment'
                  : 'टीम द्वारा लाए जाने वाले उपकरण'}
              </p>
              {equipmentList.length > 0 ? (
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {equipmentList.map((eq) => (
                    <li key={String(eq)} className="flex items-start gap-2">
                      <span className="text-teal-700 font-semibold" aria-hidden="true">
                        —
                      </span>
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">
                  {lang === 'en'
                    ? 'Select at least one cleaning or shifting module on the left.'
                    : 'बाएँ से कम से कम एक सेवा चुनें।'}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onApplyToBooking}
              disabled={selectedServices.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
            >
              <span>
                {lang === 'en'
                  ? 'Apply Scope to Booking Request'
                  : 'इस योजना के साथ बुकिंग करें'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
