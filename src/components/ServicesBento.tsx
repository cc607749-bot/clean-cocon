import { Check, Plus } from 'lucide-react';
import { Language, ServiceId, SERVICES, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ServicesBentoProps {
  lang: Language;
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
}

function FanFixtureGraphic() {
  return (
    <div className="h-full min-h-[220px] rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-6">
      <svg
        viewBox="0 0 320 200"
        className="w-full max-w-[280px] h-auto text-slate-800"
        fill="none"
        aria-hidden="true"
      >
        {/* Ceiling line */}
        <line x1="24" y1="22" x2="296" y2="22" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* Downrod & canopy */}
        <path d="M148 22 L172 22 L166 34 L154 34 Z" fill="#0F766E" />
        <rect x="158" y="34" width="4" height="32" fill="#334155" />
        {/* Motor hub */}
        <ellipse cx="160" cy="72" rx="20" ry="9" fill="#0F172A" />
        {/* Three clean geometric fan blades */}
        <path
          d="M140 72 C110 64, 68 62, 46 68 C42 70, 44 77, 52 78 C78 82, 114 78, 140 74 Z"
          fill="#E2E8F0"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <path
          d="M180 72 C210 64, 252 62, 274 68 C278 70, 276 77, 268 78 C242 82, 206 78, 180 74 Z"
          fill="#E2E8F0"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <path
          d="M156 80 L164 80 L168 106 C168 110, 152 110, 152 106 Z"
          fill="#CBD5E1"
          stroke="#475569"
          strokeWidth="1.5"
        />
        {/* Clean air sweep arcs */}
        <path
          d="M78 122 Q160 138 242 122"
          stroke="#0F766E"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M104 142 Q160 154 216 142"
          stroke="#94A3B8"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        {/* Exhaust louver & switchboard schematic */}
        <rect
          x="36"
          y="148"
          width="54"
          height="32"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <line x1="44" y1="158" x2="82" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <line x1="44" y1="164" x2="82" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="44" y1="170" x2="82" y2="170" stroke="#64748B" strokeWidth="1.5" />

        <rect
          x="230"
          y="148"
          width="54"
          height="32"
          rx="4"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <rect x="242" y="157" width="8" height="14" rx="1.5" fill="#0F766E" />
        <rect x="255" y="157" width="8" height="14" rx="1.5" fill="#CBD5E1" />
        <rect x="268" y="157" width="8" height="14" rx="1.5" fill="#CBD5E1" />
      </svg>
    </div>
  );
}

export function ServicesBento({
  lang,
  selectedServices,
  onToggleService,
}: ServicesBentoProps) {
  const kitchen = SERVICES[0];
  const bathroom = SERVICES[1];
  const balcony = SERVICES[2];
  const fans = SERVICES[3];
  const shifting = SERVICES[4];

  const renderToggleButton = (id: ServiceId) => {
    const isSelected = selectedServices.includes(id);
    return (
      <button
        type="button"
        onClick={() => onToggleService(id)}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
          isSelected
            ? 'bg-teal-700 text-white hover:bg-teal-800'
            : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
        }`}
      >
        {isSelected ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Included in Scope' : 'योजना में शामिल'}</span>
          </>
        ) : (
          <>
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Add to Scope' : 'योजना में जोड़ें'}</span>
          </>
        )}
      </button>
    );
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-semibold text-teal-800">
            {UI_COPY.servicesSection.eyebrow[lang]}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {UI_COPY.servicesSection.heading[lang]}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {UI_COPY.servicesSection.subheading[lang]}
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01. Kitchen Deep Degreasing (col-span-2) */}
          <article className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-12 flex-1">
              <div className="md:col-span-6 bg-slate-100">
                <ResilientImage
                  src={kitchen.image!}
                  alt={kitchen.imageAlt!}
                  fallbackTitle={kitchen.title[lang]}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                      {kitchen.number}.
                    </span>
                    {renderToggleButton(kitchen.id)}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                    {kitchen.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {kitchen.summary[lang]}
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                    {kitchen.checklist[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-slate-500 pt-2">
                  {kitchen.equipment[lang]}
                </p>
              </div>
            </div>
          </article>

          {/* 02. Bathroom Descaling & Sanitization (col-span-1) */}
          <article className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-slate-100">
              <ResilientImage
                src={bathroom.image!}
                alt={bathroom.imageAlt!}
                fallbackTitle={bathroom.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                    {bathroom.number}.
                  </span>
                  {renderToggleButton(bathroom.id)}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">
                  {bathroom.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {bathroom.summary[lang]}
                </p>
                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {bathroom.checklist[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-500">{bathroom.equipment[lang]}</p>
            </div>
          </article>

          {/* 03. Balcony, Grill & Track Washing (col-span-1) */}
          <article className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-slate-100">
              <ResilientImage
                src={balcony.image!}
                alt={balcony.imageAlt!}
                fallbackTitle={balcony.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                    {balcony.number}.
                  </span>
                  {renderToggleButton(balcony.id)}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">
                  {balcony.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {balcony.summary[lang]}
                </p>
                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {balcony.checklist[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-500">{balcony.equipment[lang]}</p>
            </div>
          </article>

          {/* 04. Ceiling Fan & High-Fixture Dusting (col-span-2) */}
          <article className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                      {fans.number}.
                    </span>
                    {renderToggleButton(fans.id)}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                    {fans.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {fans.summary[lang]}
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                    {fans.checklist[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-slate-500">{fans.equipment[lang]}</p>
              </div>
              <div className="md:col-span-5">
                <FanFixtureGraphic />
              </div>
            </div>
          </article>

          {/* 05. Heavy Item Shifting & Floor-Safe Placement (col-span-3 full width feature) */}
          <article
            id="shifting"
            className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-slate-100">
                <ResilientImage
                  src={shifting.image!}
                  alt={shifting.imageAlt!}
                  fallbackTitle={shifting.title[lang]}
                  className="w-full h-72 lg:h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                      {shifting.number}.
                    </span>
                    {renderToggleButton(shifting.id)}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                    {shifting.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {shifting.summary[lang]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                    {shifting.checklist[lang].map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>{shifting.equipment[lang]}</span>
                  <span className="font-medium text-slate-700">
                    {lang === 'en'
                      ? 'Refrigerators · Washers · Almirahs · Bed Frames'
                      : 'फ्रिज · वॉशिंग मशीन · अलमारी · बेड बॉक्स'}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
