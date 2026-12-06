/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ApartmentSize, Language, ServiceId } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { ScopeEstimator } from './components/ScopeEstimator';
import { WorkProcess } from './components/WorkProcess';
import { ContactBooking } from './components/ContactBooking';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [apartmentSize, setApartmentSize] = useState<ApartmentSize>('2bhk');
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>([
    'kitchen',
    'bathroom',
    'balcony',
    'fans',
    'shifting',
  ]);
  const [heavyItemCount, setHeavyItemCount] = useState<number>(3);

  const handleToggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header lang={lang} onBookClick={scrollToContact} />

      <main className="flex-1">
        <Hero
          lang={lang}
          onLanguageChange={setLang}
          onPrimaryCta={scrollToContact}
        />

        <ServicesBento
          lang={lang}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />

        <ScopeEstimator
          lang={lang}
          apartmentSize={apartmentSize}
          onApartmentSizeChange={setApartmentSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          heavyItemCount={heavyItemCount}
          onHeavyItemCountChange={setHeavyItemCount}
          onApplyToBooking={scrollToContact}
        />

        <WorkProcess lang={lang} />

        <ContactBooking
          lang={lang}
          apartmentSize={apartmentSize}
          onApartmentSizeChange={setApartmentSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          heavyItemCount={heavyItemCount}
        />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
