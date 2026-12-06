export type Language = 'en' | 'hi';

export type ApartmentSize = '1bhk' | '2bhk' | '3bhk' | '4bhk';

export type ServiceId =
  | 'kitchen'
  | 'bathroom'
  | 'balcony'
  | 'fans'
  | 'shifting';

export interface ServiceDetail {
  id: ServiceId;
  number: string;
  image?: string;
  imageAlt?: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  checklist: Record<Language, string[]>;
  equipment: Record<Language, string>;
}

export interface ApartmentPreset {
  id: ApartmentSize;
  label: Record<Language, string>;
  baseHours: number;
  crewCount: number;
  defaultFans: number;
  defaultBathrooms: number;
  defaultBalconies: number;
  areaRange: string;
}

export const CONTACT_INFO = {
  brand: 'Clean Cocoon',
  consultantEn: 'Chetan Consultant',
  consultantHi: 'चेतन कंसल्टेंट',
  phoneDisplay: '9318464085',
  phoneFormatted: '+91 93184 64085',
  telHref: 'tel:+919318464085',
  executiveNameEn: 'Yogesh Kumar',
  executiveNameHi: 'योगेश कुमार',
  executiveRoleEn: 'Executive Manager',
  executiveRoleHi: 'एग्जीक्यूटिव मैनेजर',
  executivePhoneDisplay: '+91 93114 37290',
  executivePhoneDigits: '9311437290',
  executiveTelHref: 'tel:+919311437290',
  hoursEn: 'Monday – Sunday · 8:00 AM – 8:00 PM',
  hoursHi: 'सोमवार – रविवार · सुबह 8:00 – रात 8:00',
};

export const IMAGE_PATHS = {
  hero: '/src/assets/images/hero_unfurnished_apartment_1796370617364.jpg',
  kitchen: '/src/assets/images/service_kitchen_clean_1796370617580.jpg',
  bathroom: '/src/assets/images/service_bathroom_clean_1796370618965.jpg',
  balcony: '/src/assets/images/service_balcony_clean_1796370618627.jpg',
  shifting: '/src/assets/images/service_heavy_shifting_1796370619008.jpg',
};

export const APARTMENT_PRESETS: ApartmentPreset[] = [
  {
    id: '1bhk',
    label: { en: '1 BHK Flat', hi: '1 BHK फ्लैट' },
    baseHours: 3.5,
    crewCount: 2,
    defaultFans: 2,
    defaultBathrooms: 1,
    defaultBalconies: 1,
    areaRange: '550 – 750 sq ft',
  },
  {
    id: '2bhk',
    label: { en: '2 BHK Flat', hi: '2 BHK फ्लैट' },
    baseHours: 5.0,
    crewCount: 3,
    defaultFans: 3,
    defaultBathrooms: 2,
    defaultBalconies: 2,
    areaRange: '900 – 1,250 sq ft',
  },
  {
    id: '3bhk',
    label: { en: '3 BHK Flat', hi: '3 BHK फ्लैट' },
    baseHours: 6.5,
    crewCount: 4,
    defaultFans: 4,
    defaultBathrooms: 3,
    defaultBalconies: 2,
    areaRange: '1,400 – 1,850 sq ft',
  },
  {
    id: '4bhk',
    label: { en: '4 BHK / Penthouse', hi: '4 BHK / पेंटहाउस' },
    baseHours: 8.0,
    crewCount: 5,
    defaultFans: 5,
    defaultBathrooms: 4,
    defaultBalconies: 3,
    areaRange: '2,100+ sq ft',
  },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'kitchen',
    number: '01',
    image: IMAGE_PATHS.kitchen,
    imageAlt: 'Spotless unfurnished modular kitchen with clean granite countertop and stainless chimney',
    title: {
      en: 'Kitchen Deep Degreasing',
      hi: 'किचन डीप क्लीनिंग और डीग्रीसिंग',
    },
    summary: {
      en: 'Complete oil, soot, and adhesive removal across empty modular cabinets, granite platforms, sink basins, tiled backsplashes, and exhaust chimneys.',
      hi: 'खाली मॉड्यूलर कैबिनेट, ग्रेनाइट प्लेटफॉर्म, सिंक, टाइल बैकस्प्लैश और चिमनी से तेल व जमी गंदगी की पूरी सफाई।',
    },
    checklist: {
      en: [
        'Interior & exterior wipe-down of empty cabinets and drawers',
        'Chimney baffle filter & exhaust hood oil degreasing',
        'Granite countertop polishing & steel sink descaling',
        'Wall tile grout scrubbing & under-counter plumbing check',
      ],
      hi: [
        'खाली कैबिनेट और दराजों के अंदर-बाहर की पूरी सफाई',
        'चिमनी फिल्टर और एग्जॉस्ट हुड से जमे तेल की सफाई',
        'ग्रेनाइट काउंटरटॉप पॉलिशिंग और स्टील सिंक डीस्केलिंग',
        'दीवार की टाइल्स और कोनों की गहरी धुलाई',
      ],
    },
    equipment: {
      en: 'Food-safe alkaline degreaser & microfiber steam detailers',
      hi: 'सुरक्षित डीग्रीसर और माइक्रोफाइबर स्टीम उपकरण',
    },
  },
  {
    id: 'bathroom',
    number: '02',
    image: IMAGE_PATHS.bathroom,
    imageAlt: 'Freshly sanitized modern bathroom with spotless wall tiles, glass partition, and chrome fixtures',
    title: {
      en: 'Bathroom Descaling & Sanitization',
      hi: 'बाथरूम डीस्केलिंग और सैनिटाइजेशन',
    },
    summary: {
      en: 'Removal of hard-water limescale, soap residue, and cement haze from ceramic wall tiles, glass shower partitions, chrome taps, and floor drains.',
      hi: 'दीवार टाइल्स, ग्लास पार्टिशन, क्रोम नल और फर्श नालियों से खारे पानी के दाग और सीमेंट के निशानों की सफाई।',
    },
    checklist: {
      en: [
        'Hard-water scale removal on taps, mixers, and showerheads',
        'Floor & wall tile grout brushing without acid damage',
        'Glass partition & mirror streak-free polishing',
        'WC basin, exhaust louver, and drain trap sanitization',
      ],
      hi: [
        'नल, मिक्सर और शॉवर से खारे पानी की सफेदी हटाना',
        'बिना एसिड नुकसान के फर्श और दीवार की टाइल स्क्रबिंग',
        'शीशे और ग्लास पार्टिशन की स्पॉट-फ्री पॉलिशिंग',
        'टॉयलेट सीट, एग्जॉस्ट और ड्रेन ट्रैप की कीटाणुरहित सफाई',
      ],
    },
    equipment: {
      en: 'Non-corrosive tile descaler & high-RPM rotary brush',
      hi: 'नॉन-एसिडिक डीस्केलर और रोटरी स्क्रबिंग मशीन',
    },
  },
  {
    id: 'balcony',
    number: '03',
    image: IMAGE_PATHS.balcony,
    imageAlt: 'Clean freshly washed empty apartment balcony with spotless tiles and sliding glass door tracks',
    title: {
      en: 'Balcony, Grill & Track Washing',
      hi: 'बालकनी, ग्रिल और स्लाइडिंग ट्रैक धुलाई',
    },
    summary: {
      en: 'High-pressure floor tile washing, dust and bird-dropping clearance, railing wiping, and deep vacuuming of jammed aluminum sliding-door channels.',
      hi: 'बालकनी टाइल्स की प्रेशर धुलाई, रेलिंग-ग्रिल की सफाई और स्लाइडिंग दरवाजों के ट्रैक से धूल-मिट्टी की निकासी।',
    },
    checklist: {
      en: [
        'Balcony floor tile pressure wash & anti-skid corner scrub',
        'Aluminum window & balcony sliding track deep vacuuming',
        'Glass railing, safety grill, and parapet ledge wipe-down',
        'Rainwater drain outlet clearing and dry squeegee finish',
      ],
      hi: [
        'बालकनी फर्श की प्रेशर वॉशिंग और कोनों की स्क्रबिंग',
        'स्लाइडिंग खिड़की व दरवाजे के एल्यूमिनियम ट्रैक की वैक्यूम सफाई',
        'ग्लास रेलिंग, सेफ्टी ग्रिल और पैरापेट की पूरी धुलाई',
        'ड्रेनेज पाइप की सफाई और वाइपर से सूखी फिनिशिंग',
      ],
    },
    equipment: {
      en: 'Compact water jet & narrow-nozzle wet/dry vacuum',
      hi: 'प्रेशर वॉटर जेट और नैरो-नोज़ल वेट/ड्राई वैक्यूम',
    },
  },
  {
    id: 'fans',
    number: '04',
    title: {
      en: 'Ceiling Fan & High-Fixture Dusting',
      hi: 'सीलिंग फैन और ऊँचे फिक्स्चर की सफाई',
    },
    summary: {
      en: 'Safe step-ladder access to degrease ceiling fan blades, motor canopies, exhaust vents, switchboards, tube lights, and upper wall cornices before floor mopping.',
      hi: 'सीढ़ी की मदद से सीलिंग फैन के ब्लेड, मोटर कैप, एग्जॉस्ट फैन, स्विचबोर्ड और ऊपरी दीवारों की धूल व चिकनाई की सफाई।',
    },
    checklist: {
      en: [
        'Ceiling fan blade top/edge degreasing & canopy dusting',
        'Kitchen & bathroom exhaust fan louver cleaning',
        'Switchboards, door frames, loft doors, and light fixtures',
        'Ceiling corners & curtain rod cobweb removal',
      ],
      hi: [
        'सीलिंग फैन के ब्लेड और मोटर कवर की चिकनाई हटाना',
        'किचन व बाथरूम के एग्जॉस्ट फैन की जाली साफ करना',
        'स्विचबोर्ड, दरवाजे के फ्रेम और लाइट फिक्स्चर की सफाई',
        'छत के कोनों और पर्दे की रॉड से जाले व धूल हटाना',
      ],
    },
    equipment: {
      en: 'Insulated fiberglass ladder & telescopic microfiber dusters',
      hi: 'सेफ्टी लैडर और टेलीस्कोपिक माइक्रोफाइबर डस्टर',
    },
  },
  {
    id: 'shifting',
    number: '05',
    image: IMAGE_PATHS.shifting,
    imageAlt: 'Housekeeping and shifting specialists moving a stainless steel refrigerator on protective floor sliders',
    title: {
      en: 'Heavy Item Shifting & Floor-Safe Placement',
      hi: 'भारी सामान की शिफ्टिंग और सुरक्षित प्लेसमेंट',
    },
    summary: {
      en: 'Coordinated internal shifting and placement of refrigerators, washing machines, steel almirahs, bed boxes, and AC units inside unfurnished flats without floor scratches.',
      hi: 'अनफर्निश्ड फ्लैट में फ्रिज, वॉशिंग मशीन, अलमारी, बेड बॉक्स और अन्य भारी सामान को बिना फर्श खरोंचे सुरक्षित स्थान पर शिफ्ट करना।',
    },
    checklist: {
      en: [
        'Padded lifting straps & high-density felt floor sliders',
        'Room-to-room shifting of refrigerators, washers & wardrobes',
        'Cleaning underneath & behind heavy appliances before placement',
        'Leveling & alignment on freshly mopped vitrified or marble tiles',
      ],
      hi: [
        'पैडेड लिफ्टिंग बेल्ट और प्रोटेक्टिव फ्लोर स्लाइडर का उपयोग',
        'फ्रिज, वॉशिंग मशीन और भारी अलमारी की कमरे-दर-कमरे शिफ्टिंग',
        'सामान रखने से पहले नीचे और पीछे के हिस्से की सफाई',
        'साफ किए गए टाइल या मार्बल फर्श पर बिना खरोंच के सही सेटिंग',
      ],
    },
    equipment: {
      en: 'Heavy-duty appliance dollies, felt glides & lifting harnesses',
      hi: 'हैवी-ड्यूटी डॉली, फेल्ट ग्लाइड्स और लिफ्टिंग हार्नेस',
    },
  },
];

export interface ProofRecord {
  id: string;
  title: Record<Language, string>;
  metrics: Record<Language, string>;
  before: Record<Language, string>;
  outcome: Record<Language, string>;
  clientName: string;
  clientRole: Record<Language, string>;
}

export const PROOF_RECORDS: ProofRecord[] = [
  {
    id: 'case-1',
    title: {
      en: '3 BHK Pre-Possession Handover',
      hi: '3 BHK प्री-पजेशन हैंडओवर सफाई',
    },
    metrics: {
      en: '6.5 Hours · 4-Person Crew · 5 Fans & 3 Bathrooms',
      hi: '6.5 घंटे · 4 कर्मचारियों की टीम · 5 पंखे और 3 बाथरूम',
    },
    before: {
      en: 'Post-painting dust, stubborn balcony mortar spots, and hard-water residue across three unused bathrooms.',
      hi: 'पेंट के बाद जमी धूल, बालकनी में सीमेंट के दाग और तीन बाथरूम में खारे पानी की परत।',
    },
    outcome: {
      en: 'All sliding tracks vacuumed, fans degreased, and double-door refrigerator shifted into the kitchen alcove with zero tile marks.',
      hi: 'सभी स्लाइडिंग ट्रैक वैक्यूम किए गए, पंखे साफ हुए और डबल-डोर फ्रिज बिना किसी खरोंच के किचन में सेट किया गया।',
    },
    clientName: 'Rajeev Malhotra',
    clientRole: {
      en: 'Apartment Owner, Sector 62',
      hi: 'अपार्टमेंट मालिक, सेक्टर 62',
    },
  },
  {
    id: 'case-2',
    title: {
      en: '2 BHK Tenant Move-In & Shifting',
      hi: '2 BHK किरायेदार मूव-इन और भारी शिफ्टिंग',
    },
    metrics: {
      en: '5.0 Hours · 3-Person Crew · 4 Heavy Appliances Shifted',
      hi: '5.0 घंटे · 3 कर्मचारियों की टीम · 4 भारी सामान शिफ्ट',
    },
    before: {
      en: 'Grease buildup on ceiling fans and chimney hood alongside heavy washing machine and steel almirah waiting in the lobby.',
      hi: 'सीलिंग फैन व चिमनी पर जमी चिकनाई और लॉबी में रखी भारी वॉशिंग मशीन व स्टील अलमारी।',
    },
    outcome: {
      en: 'Kitchen and bathrooms sanitized first, followed by slider-assisted shifting of all heavy items into final room positions.',
      hi: 'पहले किचन और बाथरूम की गहरी सफाई हुई, फिर स्लाइडर्स की मदद से सभी भारी सामान सही कमरों में स्थापित किए गए।',
    },
    clientName: 'Neha Sharma',
    clientRole: {
      en: 'Incoming Resident, Indirapuram',
      hi: 'नव-निवासी, इंदिरापुरम',
    },
  },
];

export const UI_COPY = {
  nav: {
    services: { en: 'Services', hi: 'सेवाएँ' },
    shifting: { en: 'Heavy Shifting', hi: 'भारी शिफ्टिंग' },
    estimator: { en: 'Scope Planner', hi: 'कार्य योजना' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    cta: { en: 'Book Inspection', hi: 'निरीक्षण बुक करें' },
  },
  hero: {
    kicker: {
      en: 'Chetan Consultant · Unfurnished Apartment Housekeeping',
      hi: 'चेतन कंसल्टेंट की हाउसकीपिंग सेवाएँ · अनफर्निश्ड अपार्टमेंट विशेषज्ञ',
    },
    headline: {
      en: 'Deep-cleaned unfurnished apartments and safe heavy shifting.',
      hi: 'अनफर्निश्ड अपार्टमेंट की डीप क्लीनिंग और सुरक्षित भारी सामान शिफ्टिंग।',
    },
    subtext: {
      en: 'Before furniture arrives or tenants move in, our trained crew scrubs balconies, ceiling fans, modular kitchens, and tiled bathrooms—and shifts heavy appliances without scratching your floors.',
      hi: 'सामान जमाने या शिफ्ट होने से पहले हमारी प्रशिक्षित टीम बालकनी, सीलिंग फैन, किचन और बाथरूम की गहरी सफाई करती है और भारी सामान को बिना फर्श खराब किए सही जगह रखती है।',
    },
    primaryCta: {
      en: 'Book Deep Clean & Shifting',
      hi: 'डीप क्लीनिंग और शिफ्टिंग बुक करें',
    },
    callPrefix: {
      en: 'Direct Desk · Chetan Consultant:',
      hi: 'सीधा संपर्क · चेतन कंसल्टेंट:',
    },
    strip: [
      {
        num: '01.',
        en: 'Balcony, Grill & Sliding Track Wash',
        hi: 'बालकनी, ग्रिल और ट्रैक धुलाई',
      },
      {
        num: '02.',
        en: 'Ceiling Fan & Exhaust Degreasing',
        hi: 'सीलिंग फैन और एग्जॉस्ट सफाई',
      },
      {
        num: '03.',
        en: 'Kitchen & Bathroom Descaling',
        hi: 'किचन व बाथरूम डीस्केलिंग',
      },
      {
        num: '04.',
        en: 'Floor-Safe Heavy Item Shifting',
        hi: 'फर्श-सुरक्षित भारी सामान शिफ्टिंग',
      },
    ],
  },
  servicesSection: {
    eyebrow: {
      en: 'Specialized Housekeeping Scope',
      hi: 'प्रमुख सेवाएँ एवं कार्यक्षेत्र',
    },
    heading: {
      en: 'Every surface scrubbed. Every heavy item placed with care.',
      hi: 'हर कोने की गहरी सफाई, हर भारी सामान की सुरक्षित शिफ्टिंग।',
    },
    subheading: {
      en: 'Unfurnished flats expose dust traps, paint residue, and heavy placement bottlenecks. We handle both cleaning and shifting in one coordinated visit.',
      hi: 'अनफर्निश्ड अपार्टमेंट में जमी धूल, पेंट के दाग और भारी उपकरणों को रखने की चुनौती का एक ही विजिट में संपूर्ण समाधान।',
    },
  },
};
