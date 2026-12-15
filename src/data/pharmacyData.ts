export const PHARMACY_INFO = {
  name: 'Gokulam Pharmacy',
  phoneDisplay: '+91 98413 27856',
  phoneHref: 'tel:+919841327856',
  whatsappNumber: '919841327856',
  establishedYear: '1998',
  servingSinceYear: '1998',
  pinCode: '600110',
  address:
    'No. 82/F, 1st Main Road, West Thanigachalam Nagar, Ponniammanmedu, Chennai – 600110, Tamil Nadu',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gokulam+Pharmacy+No.+82%2FF+1st+Main+Road+West+Thanigachalam+Nagar+Ponniammanmedu+Chennai+600110',
  hours: {
    days: 'Monday to Saturday',
    morning: '9:00 AM – 2:00 PM',
    evening: '4:30 PM – 10:30 PM',
  },
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  filterKey: 'prescription' | 'otc' | 'skincare' | 'supplements' | 'assistance';
  title: string;
  shortLabel: string;
  description: string;
  note: string;
  sampleItems: string[];
}

export const PRODUCTS_AND_SERVICES: ServiceItem[] = [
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
];

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: TrustPillar[] = [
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
];

export interface WhatsAppOrderPayload {
  itemsText: string;
  customerName?: string;
  customerPhone?: string;
  fulfillment?: 'pickup' | 'delivery';
  areaOrAddress?: string;
  categories?: string[];
  willSendPrescription?: boolean;
  lang?: 'en' | 'ta';
}

export function buildWhatsAppMessage(payload: WhatsAppOrderPayload): string {
  const isTamil = payload.lang === 'ta';
  const lines: string[] = [
    isTamil
      ? 'வணக்கம் கோகுலம் பார்மசி, நான் மருந்து ஆர்டர் செய்ய விரும்புகிறேன்.'
      : 'Hello Gokulam Pharmacy, I would like to place an order.',
  ];

  if (payload.categories && payload.categories.length > 0) {
    lines.push(
      `${isTamil ? 'பிரிவு' : 'Category'}: ${payload.categories.join(', ')}`
    );
  }

  const trimmedItems = payload.itemsText.trim();
  if (trimmedItems) {
    lines.push(
      `${isTamil ? 'மருந்துகள் / தேவைகள்' : 'Medicines / Requirements'}:\n${trimmedItems}`
    );
  } else {
    lines.push(
      isTamil
        ? 'மருந்துகள் / தேவைகள்: மருந்துகளின் கையிருப்பு பற்றி விசாரிக்க விரும்புகிறேன்.'
        : 'Medicines / Requirements: I would like to enquire about medicine availability.'
    );
  }

  if (payload.willSendPrescription) {
    lines.push(
      isTamil
        ? 'மருந்துச் சீட்டு: இந்த WhatsApp உரையாடலில் எனது மருத்துவரின் மருந்துச் சீட்டு புகைப்படத்தை இணைப்பேன்.'
        : 'Prescription: I will attach my doctor prescription photo in this chat.'
    );
  }

  if (payload.fulfillment) {
    lines.push(
      `${isTamil ? 'விருப்பமான முறை' : 'Preferred Option'}: ${
        payload.fulfillment === 'delivery'
          ? isTamil
            ? 'உள்ளூர் டெலிவரி உதவி'
            : 'Neighborhood Delivery Support'
          : isTamil
          ? 'கடையில் நேரில் பெற (காத்திருப்பு இல்லை)'
          : 'Counter Pickup (Save Waiting Time)'
      }`
    );
  }

  if (payload.customerName?.trim()) {
    lines.push(
      `${isTamil ? 'பெயர்' : 'Name'}: ${payload.customerName.trim()}`
    );
  }

  if (payload.customerPhone?.trim()) {
    lines.push(
      `${isTamil ? 'தொலைபேசி' : 'Phone'}: ${payload.customerPhone.trim()}`
    );
  }

  if (payload.areaOrAddress?.trim()) {
    lines.push(
      `${isTamil ? 'பகுதி / முகவரி' : 'Area / Address'}: ${payload.areaOrAddress.trim()}`
    );
  }

  return lines.join('\n\n');
}

export function buildWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const message = buildWhatsAppMessage(payload);
  return `https://wa.me/${PHARMACY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface StoreStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export function getChennaiStoreStatus(now: Date = new Date()): StoreStatus {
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

  if (weekday === 'Sun') {
    return {
      isOpen: false,
      label: 'Closed Today (Sunday)',
      detail: 'Opens Monday at 9:00 AM · Leave a WhatsApp message anytime',
    };
  }

  const morningStart = 9 * 60; // 9:00 AM
  const morningEnd = 14 * 60; // 2:00 PM
  const eveningStart = 16 * 60 + 30; // 4:30 PM
  const eveningEnd = 22 * 60 + 30; // 10:30 PM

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
