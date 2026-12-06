import { FormEvent, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Phone } from 'lucide-react';
import {
  APARTMENT_PRESETS,
  ApartmentSize,
  CONTACT_INFO,
  Language,
  ServiceId,
  SERVICES,
} from '../data/content';

interface ContactBookingProps {
  lang: Language;
  apartmentSize: ApartmentSize;
  onApartmentSizeChange: (size: ApartmentSize) => void;
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
  heavyItemCount: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
  services?: string;
}

export function ContactBooking({
  lang,
  apartmentSize,
  onApartmentSizeChange,
  selectedServices,
  onToggleService,
  heavyItemCount,
}: ContactBookingProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState<'chetan' | 'yogesh' | null>(null);

  const handleCopy = async (id: 'chetan' | 'yogesh', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      nextErrors.name =
        lang === 'en'
          ? 'Please enter your full name (at least 2 characters).'
          : 'कृपया अपना पूरा नाम दर्ज करें।';
    }

    if (digitsOnly.length !== 10) {
      nextErrors.phone =
        lang === 'en'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।';
    }

    if (selectedServices.length === 0) {
      nextErrors.services =
        lang === 'en'
          ? 'Please select at least one service.'
          : 'कृपया कम से कम एक सेवा चुनें।';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const activePreset =
    APARTMENT_PRESETS.find((p) => p.id === apartmentSize) ?? APARTMENT_PRESETS[1];

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Chetan Consultant Direct Contact Desk */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-teal-800">
                {lang === 'en' ? 'Direct Consultancy Desk' : 'सीधा संपर्क विवरण'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                {lang === 'en'
                  ? 'Speak directly with Chetan Consultant.'
                  : 'चेतन कंसल्टेंट से सीधे बात करें।'}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'For urgent unfurnished flat cleaning, same-day crew dispatch, or custom heavy item shifting quotes, call directly or submit your flat details.'
                  : 'अनफर्निश्ड अपार्टमेंट की डीप क्लीनिंग या भारी सामान शिफ्टिंग की बुकिंग के लिए सीधे कॉल करें या दाईं ओर दिया गया फॉर्म भरें।'}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'en' ? 'Principal Consultant' : 'प्रमुख सलाहकार'}
                </p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {lang === 'en' ? CONTACT_INFO.consultantEn : CONTACT_INFO.consultantHi}
                </p>
                <p className="text-sm text-slate-600">
                  {lang === 'en'
                    ? 'Clean Cocoon Housekeeping & Shifting Services'
                    : 'क्लीन कोकून हाउसकीपिंग एवं शिफ्टिंग सेवाएँ'}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    {lang === 'en' ? 'Primary Phone Number' : 'संपर्क फ़ोन नंबर'}
                  </p>
                  <a
                    href={CONTACT_INFO.telHref}
                    className="font-mono tabular-nums text-3xl font-bold tracking-tight text-teal-800 hover:text-teal-900 transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_INFO.telHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Call Now' : 'अभी कॉल करें'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('chetan', CONTACT_INFO.phoneDisplay)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    {copiedId === 'chetan' ? (
                      <>
                        <Check className="w-4 h-4 text-teal-700" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Number Copied' : 'कॉपी हो गया'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copy Number' : 'नंबर कॉपी करें'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500">
                    {lang === 'en'
                      ? CONTACT_INFO.executiveRoleEn
                      : CONTACT_INFO.executiveRoleHi}
                  </p>
                  <p className="font-display text-xl font-bold text-slate-900">
                    {lang === 'en'
                      ? CONTACT_INFO.executiveNameEn
                      : CONTACT_INFO.executiveNameHi}
                  </p>
                  <a
                    href={CONTACT_INFO.executiveTelHref}
                    className="inline-block font-mono tabular-nums text-2xl font-bold tracking-tight text-teal-800 hover:text-teal-900 transition-colors pt-1"
                  >
                    {CONTACT_INFO.executivePhoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_INFO.executiveTelHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-teal-800 bg-white border border-teal-700/40 hover:bg-teal-50 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'en' ? 'Call Yogesh Kumar' : 'योगेश कुमार को कॉल करें'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('yogesh', CONTACT_INFO.executivePhoneDigits)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    {copiedId === 'yogesh' ? (
                      <>
                        <Check className="w-4 h-4 text-teal-700" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Number Copied' : 'कॉपी हो गया'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copy Number' : 'नंबर कॉपी करें'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 space-y-1.5 text-sm text-slate-600">
                <p className="font-medium text-slate-800">
                  {lang === 'en' ? CONTACT_INFO.hoursEn : CONTACT_INFO.hoursHi}
                </p>
                <p>
                  {lang === 'en'
                    ? 'Pre-move-in inspections · Owner & tenant handovers · On-site supervision'
                    : 'प्री-मूव-इन निरीक्षण · मकान मालिक और किरायेदार हैंडओवर सफाई'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Validated Booking Request Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      {lang === 'en'
                        ? 'Inspection Request Recorded'
                        : 'निरीक्षण अनुरोध दर्ज हो गया है'}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {lang === 'en'
                        ? `Thank you, ${name.trim()}. Your scope summary for ${activePreset.label.en} is ready for Chetan Consultant.`
                        : `धन्यवाद, ${name.trim()}। ${activePreset.label.hi} के लिए आपका कार्य विवरण तैयार है।`}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Callback Number' : 'आपका फ़ोन नंबर'}
                    </dt>
                    <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                      {phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Flat Configuration' : 'फ्लैट का प्रकार'}
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {activePreset.label[lang]}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">
                      {lang === 'en' ? 'Selected Services' : 'चयनित सेवाएँ'}
                    </dt>
                    <dd className="font-medium text-slate-800 mt-0.5">
                      {SERVICES.filter((s) => selectedServices.includes(s.id))
                        .map((s) => s.title[lang])
                        .join(' · ')}
                      {selectedServices.includes('shifting') &&
                        ` (${heavyItemCount} ${lang === 'en' ? 'heavy items' : 'भारी सामान'})`}
                    </dd>
                  </div>
                  {locality.trim() && (
                    <div>
                      <dt className="text-xs text-slate-500">
                        {lang === 'en' ? 'Society / Locality' : 'सोसायटी / पता'}
                      </dt>
                      <dd className="font-medium text-slate-800 mt-0.5">{locality.trim()}</dd>
                    </div>
                  )}
                  {preferredDate && (
                    <div>
                      <dt className="text-xs text-slate-500">
                        {lang === 'en' ? 'Preferred Date' : 'पसंदीदा तारीख'}
                      </dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-800 mt-0.5">
                        {preferredDate}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={CONTACT_INFO.telHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? `Confirm Immediately on ${CONTACT_INFO.phoneDisplay}`
                        : `तुरंत कॉल करें: ${CONTACT_INFO.phoneDisplay}`}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                  >
                    {lang === 'en' ? 'Edit Request' : 'विवरण बदलें'}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {lang === 'en'
                      ? 'Request Inspection & Quote'
                      : 'निरीक्षण और कोटेशन का अनुरोध करें'}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {lang === 'en'
                      ? 'Share your apartment details and Chetan Consultant will confirm crew availability.'
                      : 'अपने अपार्टमेंट की जानकारी साझा करें, चेतन कंसल्टेंट जल्द ही समय की पुष्टि करेंगे।'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="client-name" className="block text-sm font-semibold text-slate-800">
                      {lang === 'en' ? 'Your Name *' : 'आपका नाम *'}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={lang === 'en' ? 'e.g. Amit Verma' : 'जैसे: अमित वर्मा'}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="client-phone" className="block text-sm font-semibold text-slate-800">
                      {lang === 'en' ? 'Mobile Number *' : 'मोबाइल नंबर *'}
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                    {errors.phone && (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="flat-size" className="block text-sm font-semibold text-slate-800">
                      {lang === 'en' ? 'Apartment Type' : 'अपार्टमेंट का प्रकार'}
                    </label>
                    <select
                      id="flat-size"
                      value={apartmentSize}
                      onChange={(e) => onApartmentSizeChange(e.target.value as ApartmentSize)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    >
                      {APARTMENT_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label[lang]} ({p.areaRange})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="preferred-date" className="block text-sm font-semibold text-slate-800">
                      {lang === 'en' ? 'Preferred Cleaning Date' : 'पसंदीदा तारीख'}
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="locality" className="block text-sm font-semibold text-slate-800">
                    {lang === 'en' ? 'Apartment Society / Sector' : 'सोसायटी / सेक्टर / पता'}
                  </label>
                  <input
                    id="locality"
                    type="text"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Tower, flat status, or society name'
                        : 'सोसायटी का नाम या सेक्टर लिखें'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                  />
                </div>

                {/* Synced Services Checkboxes */}
                <div className="space-y-2">
                  <span className="block text-sm font-semibold text-slate-800">
                    {lang === 'en' ? 'Required Services *' : 'आवश्यक सेवाएँ *'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            onToggleService(service.id);
                            if (errors.services) {
                              setErrors((prev) => ({ ...prev, services: undefined }));
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                            active
                              ? 'bg-teal-700 text-white border-teal-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          <span>{service.title[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.services}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="notes" className="block text-sm font-semibold text-slate-800">
                    {lang === 'en'
                      ? 'Heavy Items or Specific Instructions'
                      : 'भारी सामान या विशेष निर्देश'}
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Mention number of ceiling fans, balcony stains, or heavy items like fridge/almirah to shift.'
                        : 'पंखे, बालकनी के दाग या शिफ्ट किए जाने वाले भारी सामान की जानकारी लिखें।'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                >
                  {lang === 'en'
                    ? 'Submit Booking Request'
                    : 'बुकिंग अनुरोध सबमिट करें'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
