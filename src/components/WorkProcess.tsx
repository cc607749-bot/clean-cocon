import { Language, PROOF_RECORDS } from '../data/content';

interface WorkProcessProps {
  lang: Language;
}

export function WorkProcess({ lang }: WorkProcessProps) {
  const steps = [
    {
      num: '01.',
      title: {
        en: 'Top-to-Bottom Dry Dusting',
        hi: 'ऊपर से नीचे की सूखी सफाई',
      },
      detail: {
        en: 'Ceiling corners, fan blades, exhaust vents, and switchboards are degreased before any water touches the floor.',
        hi: 'फर्श धोने से पहले छत के कोनों, सीलिंग फैन, एग्जॉस्ट वेंट और स्विचबोर्ड की चिकनाई व धूल साफ की जाती है।',
      },
    },
    {
      num: '02.',
      title: {
        en: 'Wet Scrubbing & Track Flush',
        hi: 'गीली स्क्रबिंग और ट्रैक धुलाई',
      },
      detail: {
        en: 'Balconies, sliding aluminum tracks, kitchen counters, and bathroom tiles are descaled and vacuum-dried.',
        hi: 'बालकनी, स्लाइडिंग ट्रैक, किचन प्लेटफॉर्म और बाथरूम टाइल्स की डीस्केलिंग व वैक्यूम ड्राई फिनिशिंग।',
      },
    },
    {
      num: '03.',
      title: {
        en: 'Protected Heavy Shifting & Sign-Off',
        hi: 'सुरक्षित भारी शिफ्टिंग और अंतिम जांच',
      },
      detail: {
        en: 'Appliances and wardrobes are positioned on felt floor sliders, followed by final inspection with Chetan Consultant.',
        hi: 'फेल्ट स्लाइडर्स पर भारी सामान सेट किया जाता है और चेतन कंसल्टेंट के साथ अंतिम गुणवत्ता जांच होती है।',
      },
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 3-Step Execution Protocol */}
        <div>
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-sm font-semibold text-teal-800">
              {lang === 'en' ? 'Execution Sequence' : 'कार्य प्रणाली'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {lang === 'en'
                ? 'Why cleaning and heavy shifting happen in one visit.'
                : 'एक ही विजिट में संपूर्ण सफाई और भारी सामान सेटिंग।'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200">
            {steps.map((step) => (
              <div key={step.num} className="space-y-2.5">
                <span className="font-mono tabular-nums text-sm font-semibold text-teal-800">
                  {step.num}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {step.title[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Handover Proof Records */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {lang === 'en' ? 'Recent Apartment Handovers' : 'हालिया अपार्टमेंट कार्य विवरण'}
            </h3>
            <p className="text-sm text-slate-600">
              {lang === 'en'
                ? 'Verified move-in readiness led by Chetan Consultant'
                : 'चेतन कंसल्टेंट द्वारा निर्देशित सत्यापित कार्य'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROOF_RECORDS.map((record) => (
              <article
                key={record.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="font-display text-xl font-bold text-slate-900">
                      {record.title[lang]}
                    </h4>
                    <p className="font-mono tabular-nums text-xs font-medium text-teal-800">
                      {record.metrics[lang]}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                    <div>
                      <span className="font-semibold text-slate-800">
                        {lang === 'en' ? 'Site Condition: ' : 'प्रारंभिक स्थिति: '}
                      </span>
                      <span className="text-slate-600">{record.before[lang]}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">
                        {lang === 'en' ? 'Result: ' : 'परिणाम: '}
                      </span>
                      <span className="text-slate-600">{record.outcome[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">{record.clientName}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  <span>{record.clientRole[lang]}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
