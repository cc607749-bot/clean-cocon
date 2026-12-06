import { useState } from 'react';
import { ArrowRight, Check, Copy, Phone } from 'lucide-react';
import { CONTACT_INFO, IMAGE_PATHS, Language, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onPrimaryCta: () => void;
}

export function Hero({ lang, onLanguageChange, onPrimaryCta }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Language & Consultancy Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              {lang === 'en' ? CONTACT_INFO.consultantEn : CONTACT_INFO.consultantHi}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href={CONTACT_INFO.telHref}
              className="font-mono tabular-nums font-medium text-teal-800 hover:underline underline-offset-4"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              {lang === 'en'
                ? `${CONTACT_INFO.executiveNameEn} (${CONTACT_INFO.executiveRoleEn})`
                : `${CONTACT_INFO.executiveNameHi} (${CONTACT_INFO.executiveRoleHi})`}
            </span>
            <a
              href={CONTACT_INFO.executiveTelHref}
              className="font-mono tabular-nums font-medium text-teal-800 hover:underline underline-offset-4"
            >
              {CONTACT_INFO.executivePhoneDisplay}
            </a>
          </div>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                lang === 'hi'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-10">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-sm font-medium text-teal-800">
                {UI_COPY.hero.kicker[lang]}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                {UI_COPY.hero.subtext[lang]}
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onPrimaryCta}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={CONTACT_INFO.telHref}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm sm:text-base font-semibold text-slate-800 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-lg"
                >
                  <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span>{UI_COPY.hero.callPrefix[lang]}</span>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums font-medium text-slate-800 hover:text-teal-800 underline underline-offset-4 decoration-slate-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Copied 9318464085' : 'नंबर कॉपी किया गया'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Copy 9318464085' : '9318464085 कॉपी करें'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={IMAGE_PATHS.hero}
                alt="Sunlit unfurnished apartment living room with spotless vitrified floor tiles, ceiling fan, and freshly cleaned balcony"
                fallbackTitle="Freshly Deep-Cleaned Unfurnished Apartment"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {UI_COPY.hero.strip.map((item) => (
            <div key={item.num} className="flex items-baseline gap-2.5">
              <span className="font-mono tabular-nums text-sm font-semibold text-teal-800 shrink-0">
                {item.num}
              </span>
              <p className="text-sm font-medium text-slate-800 leading-snug">
                {item[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
