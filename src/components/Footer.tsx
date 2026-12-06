import { CONTACT_INFO, Language, UI_COPY } from '../data/content';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-bold text-white tracking-tight">
              Clean Cocoon
            </p>
            <p className="text-sm text-slate-400">
              {lang === 'en'
                ? 'Chetan Consultant · Unfurnished Apartment Deep Cleaning & Heavy Item Shifting'
                : 'चेतन कंसल्टेंट की हाउसकीपिंग सेवाएँ · अनफर्निश्ड अपार्टमेंट की डीप क्लीनिंग'}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-slate-300"
          >
            <a href="#services" className="hover:text-white transition-colors">
              {UI_COPY.nav.services[lang]}
            </a>
            <a href="#shifting" className="hover:text-white transition-colors">
              {UI_COPY.nav.shifting[lang]}
            </a>
            <a href="#estimator" className="hover:text-white transition-colors">
              {UI_COPY.nav.estimator[lang]}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {UI_COPY.nav.contact[lang]}
            </a>
            <a
              href={CONTACT_INFO.telHref}
              className="font-mono tabular-nums font-semibold text-teal-400 hover:text-teal-300 transition-colors"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.executiveTelHref}
              className="font-mono tabular-nums font-semibold text-teal-400 hover:text-teal-300 transition-colors"
            >
              {CONTACT_INFO.executivePhoneDisplay}
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Clean Cocoon ·{' '}
            {lang === 'en' ? CONTACT_INFO.consultantEn : CONTACT_INFO.consultantHi} ·{' '}
            {lang === 'en'
              ? `${CONTACT_INFO.executiveNameEn}, ${CONTACT_INFO.executiveRoleEn}`
              : `${CONTACT_INFO.executiveNameHi}, ${CONTACT_INFO.executiveRoleHi}`}
          </p>
          <p>
            {lang === 'en'
              ? 'Balcony · Ceiling Fan · Kitchen · Bathroom · Heavy Item Shifting'
              : 'बालकनी · सीलिंग फैन · किचन · बाथरूम · भारी सामान शिफ्टिंग'}
          </p>
        </div>
      </div>
    </footer>
  );
}
