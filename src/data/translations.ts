import type { ServiceItem, TrustPillar, StoreStatus } from './pharmacyData';

export type Language = 'en' | 'ta';

export interface LocalizedContent {
  nav: {
    about: string;
    products: string;
    whyUs: string;
    contact: string;
    orderNow: string;
    brandFirst: string;
    brandSecond: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineYears: string;
    subheadline: string;
    medicineLabel: string;
    medicinePlaceholder: string;
    customerLabel: string;
    customerPlaceholder: string;
    whatsappCta: string;
    orderBuilder: string;
    preferCall: string;
    callNowPrefix: string;
    cardLine1: string;
    cardLine2: string;
    cardLine3: string;
    cardTitle: string;
    cardSub: string;
    cardAddressShort: string;
    callouts: {
      genuine: string;
      authorized: string;
      coldStorage: string;
      established: string;
      rxOtc: string;
      fastBadge: string;
      whatsappOrder: string;
      localDelivery: string;
    };
  };
  trust: {
    heading: string;
    areas: string;
    pillars: TrustPillar[];
  };
  about: {
    kicker: string;
    heading: string;
    body: string;
    statEstablishedLabel: string;
    statYearsValue: string;
    statYearsLabel: string;
    statStockLabel: string;
    hoursCardHeader: string;
    openDaysLabel: string;
    openDaysValue: string;
    morningLabel: string;
    eveningLabel: string;
    neighborhoodsLabel: string;
    neighborhoodsValue: string;
    whatsappBtn: string;
    callBtn: string;
  };
  products: {
    kicker: string;
    heading: string;
    orderNowCta: string;
    filters: {
      all: string;
      prescription: string;
      otc: string;
      skincare: string;
      supplements: string;
      assistance: string;
    };
    quickStartLabel: string;
    orderCategoryPrefix: string;
    orderCategorySuffix: string;
    callStoreLabel: string;
    items: ServiceItem[];
  };
  modal: {
    title: string;
    fulfillmentQuestion: string;
    pickupOption: string;
    deliveryOption: string;
    categoriesLabel: string;
    itemsLabel: string;
    itemsPlaceholder: string;
    prescriptionCheck: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    addressLabel: string;
    addressPlaceholder: string;
    previewLabel: string;
    copyText: string;
    copied: string;
    orCall: string;
    cancel: string;
    sendWhatsApp: string;
    closeAria: string;
  };
  footer: {
    ctaTitle: string;
    ctaSubtitle: string;
    whatsappBtn: string;
    callPrefix: string;
    addressTitle: string;
    addressText: string;
    mapsLink: string;
    phoneTitle: string;
    startWhatsApp: string;
    hoursTitle: string;
    morningRow: string;
    eveningRow: string;
    openDaysRow: string;
    copyrightLocation: string;
    prescriptionNotice: string;
  };
}

export const TRANSLATIONS: Record<Language, LocalizedContent> = {
  en: {
    nav: {
      about: 'About Us',
      products: 'Products & Services',
      whyUs: 'Why Choose Us',
      contact: 'Contact & Hours',
      orderNow: 'Order Now',
      brandFirst: 'GOKULAM',
      brandSecond: 'PHARMACY',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Ponniammanmedu, Chennai – 600110 · Established 1998',
      headlinePrefix: 'Your Trusted Neighborhood since',
      headlineYears: 'YEARS',
      subheadline:
        'Serving families in and around West Thanigachalam Nagar for over 25 years with genuine medicines, healthcare essentials, and dependable local care.',
      medicineLabel: 'Your Medicine List or Prescription Note',
      medicinePlaceholder:
        "Type medicine names & quantities (e.g. Dolo 650mg - 1 strip), or write 'Sending prescription photo on WhatsApp'",
      customerLabel: 'Your Name & Neighborhood / Street',
      customerPlaceholder:
        'Insert your name & area (e.g. Suresh · West Thanigachalam Nagar)',
      whatsappCta: 'Order via WhatsApp',
      orderBuilder: 'Order Builder',
      preferCall: 'Prefer a Direct Call?',
      callNowPrefix: 'Call Now:',
      cardLine1: 'Right Medicines,',
      cardLine2: 'Right on Time,',
      cardLine3: 'Right in Your Neighborhood.',
      cardTitle: 'Gokulam Pharmacy',
      cardSub: 'West Thanigachalam Nagar · Est. 1998',
      cardAddressShort: 'No. 82/F',
      callouts: {
        genuine: '100% Genuine Stock',
        authorized: 'Authorized Sources',
        coldStorage: 'Safe Cold Storage',
        established: 'Established 1998',
        rxOtc: 'Rx & OTC Care',
        fastBadge: 'Fast',
        whatsappOrder: 'WhatsApp Ordering',
        localDelivery: 'Local Delivery',
      },
    },
    trust: {
      heading: 'Why Choose Gokulam Pharmacy?',
      areas: 'Ponniammanmedu · West Thanigachalam Nagar · Kolathur',
      pillars: [
        {
          id: 'trust',
          title: '25+ Years of Community Trust',
          description: 'Proudly serving Ponniammanmedu since 1998.',
        },
        {
          id: 'genuine',
          title: '100% Genuine Products',
          description:
            'Quality-assured medicines stored under proper temperature and safety standards.',
        },
        {
          id: 'hours',
          title: 'Convenient Morning & Evening Hours',
          description:
            'Open Monday to Saturday from 9:00 AM to 2:00 PM and 4:30 PM to 10:30 PM.',
        },
        {
          id: 'whatsapp',
          title: 'Fast WhatsApp & Call Ordering',
          description:
            'Send your prescription ahead of time to save waiting at the counter.',
        },
      ],
    },
    about: {
      kicker: 'About Gokulam Pharmacy · Established 1998 · Chennai – 600110',
      heading: 'Over Two Decades of Trusted Care in Chennai – 600110',
      body: 'Established in 1998, Gokulam Pharmacy has been a reliable healthcare partner for residents of Ponniammanmedu, West Thanigachalam Nagar, and neighboring Kolathur. We are committed to providing 100% genuine prescription medicines, over-the-counter remedies, and daily wellness products with prompt, courteous service. Whether you are managing a long-term prescription or need everyday health essentials, our experienced team ensures accurate dispensing and attentive support for every customer.',
      statEstablishedLabel: 'Established & Trusted',
      statYearsValue: '25+ Yrs',
      statYearsLabel: 'Serving Ponniammanmedu',
      statStockLabel: 'Authorized Genuine Stock',
      hoursCardHeader: 'Store Hours & Status',
      openDaysLabel: 'Open Days',
      openDaysValue: 'Monday to Saturday',
      morningLabel: 'Morning Session',
      eveningLabel: 'Evening Session',
      neighborhoodsLabel: 'Neighborhoods Served',
      neighborhoodsValue: 'Ponniammanmedu · West Thanigachalam Nagar · Kolathur',
      whatsappBtn: 'Order via WhatsApp',
      callBtn: 'Call Store',
    },
    products: {
      kicker: 'Products & Services · Ponniammanmedu',
      heading: 'Everything Your Family Needs for Everyday Health',
      orderNowCta: 'Order Medicines Now',
      filters: {
        all: 'All Essentials',
        prescription: 'Prescription',
        otc: 'OTC & First Aid',
        skincare: 'Personal & Skin Care',
        supplements: 'Supplements',
        assistance: 'Local Delivery & Support',
      },
      quickStartLabel: 'Quick-start an order:',
      orderCategoryPrefix: 'Order',
      orderCategorySuffix: 'via WhatsApp',
      callStoreLabel: 'Call',
      items: [
        {
          id: 'prescription-medicines',
          number: '01',
          filterKey: 'prescription',
          title: 'Prescription Medicines',
          shortLabel: 'Prescription',
          description:
            'Authentic allopathic medicines sourced from authorized distributors, dispensed strictly against valid doctor prescriptions.',
          note: 'Valid doctor prescription required · Share photo on WhatsApp for quick check',
          sampleItems: [
            'Monthly blood pressure / diabetes refill',
            'Antibiotic course (will share Rx photo)',
            'Pediatric prescription medicines',
          ],
        },
        {
          id: 'otc-essentials',
          number: '02',
          filterKey: 'otc',
          title: 'Over-the-Counter (OTC) Essentials',
          shortLabel: 'OTC & First Aid',
          description:
            'Trusted relief for everyday ailments including fever, cold, cough, pain management, and first-aid supplies.',
          note: 'Immediate availability · Ready for counter pickup or local dispatch',
          sampleItems: [
            'Fever & pain relief tablets',
            'Cough syrup & throat lozenges',
            'First-aid bandages & antiseptic lotion',
          ],
        },
        {
          id: 'personal-skin-care',
          number: '03',
          filterKey: 'skincare',
          title: 'Personal & Skin Care',
          shortLabel: 'Skin & Personal',
          description:
            'Daily hygiene and wellness essentials including medicated soaps, face washes, creams, lip care, and personal care items.',
          note: 'Dermatologist-trusted brands · Gentle daily care',
          sampleItems: [
            'Medicated soap & gentle face wash',
            'Moisturizing cream & lip balm',
            'Antifungal / soothing skin care',
          ],
        },
        {
          id: 'health-supplements',
          number: '04',
          filterKey: 'supplements',
          title: 'Health Supplements & Nutrition',
          shortLabel: 'Supplements',
          description:
            'Vitamins, immunity boosters, and nutritional support for all age groups.',
          note: 'Children, adults & senior wellness formulas',
          sampleItems: [
            'Vitamin D3 & Calcium tablets',
            'Daily multivitamin & immunity support',
            'Nutritional health drink powder',
          ],
        },
        {
          id: 'quick-ordering',
          number: '05',
          filterKey: 'assistance',
          title: 'Quick Ordering & Local Assistance',
          shortLabel: 'Local Assistance',
          description:
            'Easy prescription sharing via WhatsApp or phone for fast order confirmation and neighborhood delivery support.',
          note: 'Serving West Thanigachalam Nagar, Ponniammanmedu & Kolathur',
          sampleItems: [
            'Send prescription photo on WhatsApp',
            'Reserve order for zero counter wait',
          ],
        },
      ],
    },
    modal: {
      title: 'Order Medicines via WhatsApp',
      fulfillmentQuestion: 'How would you like to receive your order?',
      pickupOption: 'Counter Pickup (No Wait)',
      deliveryOption: 'Local Delivery Support',
      categoriesLabel: 'Select Categories (Optional)',
      itemsLabel: 'Medicines, Quantities or Notes',
      itemsPlaceholder:
        'List medicine names & quantity (e.g., Telma 40 - 1 strip, Crocin 650 - 1 strip, Cetaphil cleanser)',
      prescriptionCheck:
        'I will attach my doctor prescription photo in WhatsApp chat',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Lakshmi Narayanan',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: 'e.g., 98410 XXXXX',
      phoneError: 'Enter a valid 10-digit mobile number',
      addressLabel:
        'Area & Street Landmark (Ponniammanmedu / West Thanigachalam Nagar / Kolathur)',
      addressPlaceholder: 'Door no., street name & nearby landmark',
      previewLabel: 'WhatsApp Message Preview',
      copyText: 'Copy Text',
      copied: 'Copied',
      orCall: 'Or Call',
      cancel: 'Cancel',
      sendWhatsApp: 'Send Order on WhatsApp',
      closeAria: 'Close order modal',
    },
    footer: {
      ctaTitle: 'Need Medicines Today? Skip the Counter Wait.',
      ctaSubtitle:
        'Send your prescription photo or medicine list on WhatsApp and we will confirm availability right away.',
      whatsappBtn: 'Order via WhatsApp',
      callPrefix: 'Call',
      addressTitle: 'Address',
      addressText:
        'No. 82/F, 1st Main Road, West Thanigachalam Nagar, Ponniammanmedu, Chennai – 600110, Tamil Nadu',
      mapsLink: 'View Directions on Google Maps',
      phoneTitle: 'Phone / WhatsApp',
      startWhatsApp: 'Start WhatsApp Order',
      hoursTitle: 'Store Hours',
      morningRow: 'Morning:',
      eveningRow: 'Evening:',
      openDaysRow: 'Open Monday to Saturday',
      copyrightLocation: 'Gokulam Pharmacy. Ponniammanmedu, Chennai – 600110.',
      prescriptionNotice:
        'Prescription medicines dispensed strictly against valid doctor prescriptions.',
    },
  },
  ta: {
    nav: {
      about: 'எங்களை பற்றி',
      products: 'சேவைகள்',
      whyUs: 'சிறப்பம்சங்கள்',
      contact: 'தொடர்பு',
      orderNow: 'ஆர்டர் செய்ய',
      brandFirst: 'கோகுலம்',
      brandSecond: 'பார்மசி',
      openMenu: 'வழிசெலுத்தல் மெனுவைத் திற',
      closeMenu: 'வழிசெலுத்தல் மெனுவை மூடு',
    },
    hero: {
      kicker: 'பொன்னியம்மன்மேடு, சென்னை – 600110 · 1998 முதல்',
      headlinePrefix: 'உங்கள் நம்பிக்கைக்குரிய அண்டை மருந்தகம் —',
      headlineYears: 'ஆண்டுகளாக',
      subheadline:
        'மேற்கு தணிகாசலம் நகர் மற்றும் சுற்றுவட்டாரக் குடும்பங்களுக்கு 25 ஆண்டுகளுக்கும் மேலாக அசல் மருந்துகள், சுகாதாரப் பொருட்கள் மற்றும் நம்பகமான உள்ளூர் சேவையை வழங்கி வருகிறோம்.',
      medicineLabel: 'மருந்துகளின் பட்டியல் அல்லது மருந்துச் சீட்டு குறிப்பு',
      medicinePlaceholder:
        "மருந்துகளின் பெயர் & அளவை எழுதவும் (எ.கா. Dolo 650mg - 1 ஸ்டிரிப்) அல்லது 'WhatsApp-ல் மருந்துச் சீட்டு அனுப்புகிறேன்' எனக் குறிப்பிடவும்",
      customerLabel: 'உங்கள் பெயர் & பகுதி / தெரு',
      customerPlaceholder:
        'உங்கள் பெயர் & பகுதியை உள்ளிடவும் (எ.கா. சுரேஷ் · மேற்கு தணிகாசலம் நகர்)',
      whatsappCta: 'WhatsApp-ல் ஆர்டர் செய்ய',
      orderBuilder: 'ஆர்டர் படிவம்',
      preferCall: 'நேரடியாக பேச விரும்புகிறீர்களா?',
      callNowPrefix: 'உடனே அழைக்க:',
      cardLine1: 'சரியான மருந்துகள்,',
      cardLine2: 'சரியான நேரத்தில்,',
      cardLine3: 'உங்கள் அருகிலேயே.',
      cardTitle: 'கோகுலம் பார்மசி',
      cardSub: 'மேற்கு தணிகாசலம் நகர் · 1998 முதல்',
      cardAddressShort: 'எண். 82/F',
      callouts: {
        genuine: '100% அசல் மருந்துகள்',
        authorized: 'அங்கீகரிக்கப்பட்ட விநியோகம்',
        coldStorage: 'பாதுகாப்பான குளிர்பதனம்',
        established: '1998 முதல் சேவை',
        rxOtc: 'மருந்துச் சீட்டு & OTC',
        fastBadge: 'விரைவு',
        whatsappOrder: 'WhatsApp ஆர்டர்',
        localDelivery: 'உள்ளூர் டெலிவரி',
      },
    },
    trust: {
      heading: 'ஏன் கோகுலம் பார்மசியை தேர்ந்தெடுக்க வேண்டும்?',
      areas: 'பொன்னியம்மன்மேடு · மேற்கு தணிகாசலம் நகர் · கொளத்தூர்',
      pillars: [
        {
          id: 'trust',
          title: '25+ ஆண்டுகால மக்கள் நம்பிக்கை',
          description: '1998 முதல் பொன்னியம்மன்மேடு மக்களுக்குப் பெருமையுடன் சேவை செய்கிறோம்.',
        },
        {
          id: 'genuine',
          title: '100% அசல் தயாரிப்புகள்',
          description:
            'சரியான வெப்பநிலை மற்றும் பாதுகாப்பு தரத்தில் பராமரிக்கப்படும் தரமான மருந்துகள்.',
        },
        {
          id: 'hours',
          title: 'வசதியான காலை & மாலை நேரங்கள்',
          description:
            'திங்கள் முதல் சனி வரை காலை 9:00 – 2:00 மற்றும் மாலை 4:30 – 10:30 வரை திறந்திருக்கும்.',
        },
        {
          id: 'whatsapp',
          title: 'விரைவான WhatsApp & தொலைபேசி ஆர்டர்',
          description:
            'கவுண்டரில் காத்திருப்பதைத் தவிர்க்க உங்கள் மருந்துச் சீட்டை முன்கூட்டியே அனுப்புங்கள்.',
        },
      ],
    },
    about: {
      kicker: 'கோகுலம் பார்மசி பற்றி · 1998 முதல் · சென்னை – 600110',
      heading: 'சென்னை – 600110-ல் இரண்டு தசாப்தங்களுக்கு மேலான நம்பகமான சேவை',
      body: '1998-ம் ஆண்டு நிறுவப்பட்ட கோகுலம் பார்மசி, பொன்னியம்மன்மேடு, மேற்கு தணிகாசலம் நகர் மற்றும் அருகிலுள்ள கொளத்தூர் பகுதி மக்களுக்கு நம்பகமான சுகாதாரத் துணையாக இருந்து வருகிறது. 100% அசல் மருந்துச் சீட்டு மருந்துகள், பொது சுகாதார மருந்துகள் (OTC) மற்றும் தினசரி ஆரோக்கியப் பொருட்களை விரைவான, மரியாதையான சேவையுடன் வழங்குவதில் நாங்கள் உறுதியாக உள்ளோம். நீண்ட கால மருந்துகளோ அல்லது அன்றாட சுகாதாரத் தேவைகளோ எதுவாயினும், எங்கள் அனுபவம் வாய்ந்த குழு துல்லியமான மருந்து விநியோகத்தையும் அக்கறையான ஆதரவையும் உறுதி செய்கிறது.',
      statEstablishedLabel: 'நிறுவப்பட்டு நம்பகமான சேவை',
      statYearsValue: '25+ ஆண்டுகள்',
      statYearsLabel: 'பொன்னியம்மன்மேடு சேவை',
      statStockLabel: 'அங்கீகரிக்கப்பட்ட அசல் மருந்துகள்',
      hoursCardHeader: 'கடை நேரம் & தற்போதைய நிலை',
      openDaysLabel: 'திறந்திருக்கும் நாட்கள்',
      openDaysValue: 'திங்கள் முதல் சனி வரை',
      morningLabel: 'காலை நேரம்',
      eveningLabel: 'மாலை நேரம்',
      neighborhoodsLabel: 'சேவை செய்யப்படும் பகுதிகள்',
      neighborhoodsValue: 'பொன்னியம்மன்மேடு · மேற்கு தணிகாசலம் நகர் · கொளத்தூர்',
      whatsappBtn: 'WhatsApp-ல் ஆர்டர் செய்ய',
      callBtn: 'கடைக்கு அழைக்க',
    },
    products: {
      kicker: 'தயாரிப்புகள் & சேவைகள் · பொன்னியம்மன்மேடு',
      heading: 'உங்கள் குடும்பத்தின் அன்றாட ஆரோக்கியத்திற்கு தேவையான அனைத்தும்',
      orderNowCta: 'இப்போதே ஆர்டர் செய்ய',
      filters: {
        all: 'அனைத்து பிரிவுகளும்',
        prescription: 'மருந்துச் சீட்டு',
        otc: 'OTC & முதலுதவி',
        skincare: 'சருமம் & தனிநபர் பராமரிப்பு',
        supplements: 'ஊட்டச்சத்து',
        assistance: 'உள்ளூர் டெலிவரி & உதவி',
      },
      quickStartLabel: 'விரைவாக ஆர்டர் தொடங்க:',
      orderCategoryPrefix: '',
      orderCategorySuffix: 'வழியாக WhatsApp ஆர்டர்',
      callStoreLabel: 'அழைக்க',
      items: [
        {
          id: 'prescription-medicines',
          number: '01',
          filterKey: 'prescription',
          title: 'மருந்துச் சீட்டு மருந்துகள் (Prescription)',
          shortLabel: 'மருந்துச் சீட்டு',
          description:
            'அங்கீகரிக்கப்பட்ட விநியோகஸ்தர்களிடம் இருந்து பெறப்படும் அசல் ஆங்கில மருந்துகள், செல்லுபடியாகும் மருத்துவரின் மருந்துச் சீட்டின் அடிப்படையில் மட்டுமே வழங்கப்படும்.',
          note: 'மருத்துவரின் மருந்துச் சீட்டு அவசியம் · WhatsApp-ல் புகைப்படம் அனுப்பி சரிபார்க்கவும்',
          sampleItems: [
            'மாதாந்திர BP / சர்க்கரை நோய் மருந்துகள்',
            'ஆன்டிபயாடிக் மருந்துகள் (சீட்டு அனுப்புவேன்)',
            'குழந்தைகளுக்கான மருந்துச் சீட்டு மருந்துகள்',
          ],
        },
        {
          id: 'otc-essentials',
          number: '02',
          filterKey: 'otc',
          title: 'மருந்துச் சீட்டு இல்லா அத்தியாவசியங்கள் (OTC)',
          shortLabel: 'OTC & முதலுதவி',
          description:
            'காய்ச்சல், சளி, இருமல், வலி நிவாரணம் மற்றும் முதலுதவிப் பொருட்கள் போன்ற அன்றாட உபாதைகளுக்கான நம்பகமான மருந்துகள்.',
          note: 'உடனடி கையிருப்பு · கவுண்டர் பிக்கப் அல்லது உள்ளூர் டெலிவரிக்குத் தயார்',
          sampleItems: [
            'காய்ச்சல் & வலி நிவாரண மாத்திரைகள்',
            'இருமல் சிரப் & தொண்டை மாத்திரைகள்',
            'முதலுதவி பேண்டேஜ் & ஆன்டிசெப்டிக்',
          ],
        },
        {
          id: 'personal-skin-care',
          number: '03',
          filterKey: 'skincare',
          title: 'தனிநபர் & சருமப் பராமரிப்பு',
          shortLabel: 'சருமம் & பராமரிப்பு',
          description:
            'மருத்துவ சோப்புகள், ஃபேஸ் வாஷ், கிரீம்கள், உதடு பராமரிப்பு மற்றும் தினசரி சுகாதாரப் பொருட்கள்.',
          note: 'மருத்துவர் பரிந்துரைக்கும் பிராண்டுகள் · மென்மையான தினசரி பராமரிப்பு',
          sampleItems: [
            'மருத்துவ சோப்பு & ஃபேஸ் வாஷ்',
            'மாய்ஸ்சரைசிங் கிரீம் & லிப் பாம்',
            'சருமப் பாதுகாப்பு களிம்புகள்',
          ],
        },
        {
          id: 'health-supplements',
          number: '04',
          filterKey: 'supplements',
          title: 'ஆரோக்கிய சப்ளிமெண்ட்ஸ் & ஊட்டச்சத்து',
          shortLabel: 'ஊட்டச்சத்து',
          description:
            'அனைத்து வயதினருக்குமான வைட்டமின்கள், நோய் எதிர்ப்பு சக்தி ஊக்கிகள் மற்றும் ஊட்டச்சத்து ஆதரவு.',
          note: 'குழந்தைகள், பெரியவர்கள் & முதியோருக்கான சத்துணவுகள்',
          sampleItems: [
            'வைட்டமின் D3 & கால்சியம் மாத்திரைகள்',
            'தினசரி மல்டிவைட்டமின் மாத்திரைகள்',
            'ஊட்டச்சத்து பானம் (Health Drink Powder)',
          ],
        },
        {
          id: 'quick-ordering',
          number: '05',
          filterKey: 'assistance',
          title: 'விரைவான ஆர்டர் & உள்ளூர் உதவி',
          shortLabel: 'உள்ளூர் உதவி',
          description:
            'WhatsApp அல்லது தொலைபேசி மூலம் மருந்துச் சீட்டைப் பகிர்ந்து விரைவான ஆர்டர் உறுதிப்படுத்தல் மற்றும் அண்டை டெலிவரி உதவியைப் பெறுங்கள்.',
          note: 'மேற்கு தணிகாசலம் நகர், பொன்னியம்மன்மேடு & கொளத்தூர் சேவை',
          sampleItems: [
            'WhatsApp-ல் மருந்துச் சீட்டு புகைப்படம் அனுப்ப',
            'காத்திருப்பின்றி பெற முன்பதிவு செய்ய',
          ],
        },
      ],
    },
    modal: {
      title: 'WhatsApp வழியாக மருந்து ஆர்டர் செய்ய',
      fulfillmentQuestion: 'உங்கள் ஆர்டரை எப்படிப் பெற விரும்புகிறீர்கள்?',
      pickupOption: 'கடையில் நேரில் பெற (காத்திருப்பு இல்லை)',
      deliveryOption: 'உள்ளூர் டெலிவரி உதவி',
      categoriesLabel: 'பிரிவுகளைத் தேர்ந்தெடுக்கவும் (விருப்பமானது)',
      itemsLabel: 'மருந்துகளின் பெயர், அளவு அல்லது குறிப்புகள்',
      itemsPlaceholder:
        'மருந்துகளின் பெயர் & அளவை எழுதவும் (எ.கா. Telma 40 - 1 ஸ்டிரிப், Crocin 650 - 1 ஸ்டிரிப்)',
      prescriptionCheck:
        'WhatsApp உரையாடலில் எனது மருத்துவரின் மருந்துச் சீட்டு புகைப்படத்தை இணைப்பேன்',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'எ.கா., லட்சுமி நாராயணன்',
      phoneLabel: 'கைபேசி எண்',
      phonePlaceholder: 'எ.கா., 98410 XXXXX',
      phoneError: 'சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்',
      addressLabel:
        'பகுதி & தெரு அடையாளம் (பொன்னியம்மன்மேடு / மேற்கு தணிகாசலம் நகர் / கொளத்தூர்)',
      addressPlaceholder: 'கதவு எண், தெரு பெயர் & அருகிலுள்ள அடையாளம்',
      previewLabel: 'WhatsApp செய்தி முன்னோட்டம்',
      copyText: 'நகலெடுக்க',
      copied: 'நகலெடுக்கப்பட்டது',
      orCall: 'அல்லது அழைக்க',
      cancel: 'ரத்து செய்',
      sendWhatsApp: 'WhatsApp-ல் ஆர்டர் அனுப்புக',
      closeAria: 'ஆர்டர் சாளரத்தை மூடு',
    },
    footer: {
      ctaTitle: 'இன்றே மருந்துகள் தேவையா? கவுண்டரில் காத்திருக்காதீர்கள்.',
      ctaSubtitle:
        'உங்கள் மருந்துச் சீட்டு புகைப்படம் அல்லது மருந்துப் பட்டியலை WhatsApp-ல் அனுப்புங்கள்; கையிருப்பை உடனே உறுதிப்படுத்துகிறோம்.',
      whatsappBtn: 'WhatsApp-ல் ஆர்டர் செய்ய',
      callPrefix: 'அழைக்க',
      addressTitle: 'முகவரி',
      addressText:
        'எண். 82/F, 1-வது மெயின் ரோடு, மேற்கு தணிகாசலம் நகர், பொன்னியம்மன்மேடு, சென்னை – 600110, தமிழ்நாடு',
      mapsLink: 'Google Maps-ல் வழி பார்க்க',
      phoneTitle: 'தொலைபேசி / WhatsApp',
      startWhatsApp: 'WhatsApp ஆர்டரைத் தொடங்குக',
      hoursTitle: 'கடை திறந்திருக்கும் நேரம்',
      morningRow: 'காலை:',
      eveningRow: 'மாலை:',
      openDaysRow: 'திங்கள் முதல் சனி வரை திறந்திருக்கும்',
      copyrightLocation: 'கோகுலம் பார்மசி. பொன்னியம்மன்மேடு, சென்னை – 600110.',
      prescriptionNotice:
        'செல்லுபடியாகும் மருத்துவரின் மருந்துச் சீட்டின் அடிப்படையில் மட்டுமே மருந்துகள் வழங்கப்படும்.',
    },
  },
};

export function getLocalizedStoreStatus(
  lang: Language,
  now: Date = new Date()
): StoreStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  const morningStart = 9 * 60;
  const morningEnd = 14 * 60;
  const eveningStart = 16 * 60 + 30;
  const eveningEnd = 22 * 60 + 30;

  if (lang === 'ta') {
    if (weekday === 'Sun') {
      return {
        isOpen: false,
        label: 'இன்று விடுமுறை (ஞாயிறு)',
        detail: 'திங்கள் காலை 9:00 மணிக்குத் திறக்கும் · WhatsApp-ல் எப்போது வேண்டுமானாலும் தகவல் அனுப்பலாம்',
      };
    }
    if (totalMinutes >= morningStart && totalMinutes < morningEnd) {
      return {
        isOpen: true,
        label: 'இப்போது திறந்துள்ளது · காலை நேரம்',
        detail: 'மதியம் 2:00 வரை திறந்திருக்கும் · மாலை 4:30 – 10:30',
      };
    }
    if (totalMinutes >= eveningStart && totalMinutes < eveningEnd) {
      return {
        isOpen: true,
        label: 'இப்போது திறந்துள்ளது · மாலை நேரம்',
        detail: 'இரவு 10:30 மணி வரை திறந்திருக்கும்',
      };
    }
    if (totalMinutes >= morningEnd && totalMinutes < eveningStart) {
      return {
        isOpen: false,
        label: 'மதிய இடைவேளை',
        detail: 'இன்று மாலை 4:30 மணிக்கு மீண்டும் திறக்கும் · முன்கூட்டியே WhatsApp ஆர்டர் செய்யலாம்',
      };
    }
    if (totalMinutes < morningStart) {
      return {
        isOpen: false,
        label: 'காலை 9:00 மணிக்குத் திறக்கும்',
        detail: 'காலை: 9:00 AM – 2:00 PM · முன்கூட்டியே WhatsApp ஆர்டர் செய்யலாம்',
      };
    }
    return {
      isOpen: false,
      label: 'இரவு நேரம் முடிந்தது',
      detail: 'அடுத்த பணி நாள் காலை 9:00 மணிக்குத் திறக்கும் · WhatsApp-ல் முன்பதிவு செய்யலாம்',
    };
  }

  if (weekday === 'Sun') {
    return {
      isOpen: false,
      label: 'Closed Today (Sunday)',
      detail: 'Opens Monday at 9:00 AM · Leave a WhatsApp message anytime',
    };
  }
  if (totalMinutes >= morningStart && totalMinutes < morningEnd) {
    return {
      isOpen: true,
      label: 'Open Now · Morning Session',
      detail: 'Open until 2:00 PM · Evening session 4:30 PM – 10:30 PM',
    };
  }
  if (totalMinutes >= eveningStart && totalMinutes < eveningEnd) {
    return {
      isOpen: true,
      label: 'Open Now · Evening Session',
      detail: 'Open until 10:30 PM tonight',
    };
  }
  if (totalMinutes >= morningEnd && totalMinutes < eveningStart) {
    return {
      isOpen: false,
      label: 'Afternoon Break',
      detail: 'Reopens today at 4:30 PM · Send WhatsApp order ahead',
    };
  }
  if (totalMinutes < morningStart) {
    return {
      isOpen: false,
      label: 'Opens at 9:00 AM',
      detail: 'Morning: 9:00 AM – 2:00 PM · Send WhatsApp order ahead',
    };
  }
  return {
    isOpen: false,
    label: 'Closed for the Night',
    detail: 'Opens next business day at 9:00 AM · Send WhatsApp order ahead',
  };
}
