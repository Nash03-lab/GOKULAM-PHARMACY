import { useState } from 'react';
import { Phone, MessageCircle, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import { PHARMACY_INFO, buildWhatsAppOrderUrl } from '../data/pharmacyData';

interface HeroSectionProps {
  onOpenOrderModal: (categoryId?: string, prefillText?: string, prefillName?: string) => void;
}

export default function HeroSection({ onOpenOrderModal }: HeroSectionProps) {
  const [medicineNotes, setMedicineNotes] = useState('');
  const [customerDetails, setCustomerDetails] = useState('');

  const whatsappDirectUrl = buildWhatsAppOrderUrl({
    itemsText: medicineNotes,
    customerName: customerDetails,
  });

  return (
    <section
      id="top"
      className="bg-[#E7F3EC] border-b border-[#D5E7DD] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline, Copy & Reference-Inspired Quick WhatsApp Order Form */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-display font-bold tracking-wide text-[#007D62] mb-3">
              Ponniammanmedu, Chennai – 600110 · Established 1998
            </p>

            <h1 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#2A322E] leading-[1.18] tracking-tight text-balance mb-5">
              Your Trusted Neighborhood since{' '}
              <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                <span className="text-[1.35em] leading-none font-black text-[#007A5E] tabular-nums">
                  25+
                </span>
                <span>YEARS</span>
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-[#44514A] leading-relaxed max-w-xl mb-7">
              Serving families in and around West Thanigachalam Nagar for over 25
              years with genuine medicines, healthcare essentials, and dependable
              local care.
            </p>

            {/* Quick Order Box styled after the reference screenshot's clean input stack */}
            <div className="space-y-4 max-w-xl">
              <div>
                <label
                  htmlFor="hero-medicine-input"
                  className="block text-sm font-medium text-[#2A322E] mb-1.5"
                >
                  Your Medicine List or Prescription Note
                </label>
                <textarea
                  id="hero-medicine-input"
                  rows={3}
                  value={medicineNotes}
                  onChange={(e) => setMedicineNotes(e.target.value)}
                  placeholder="Type medicine names & quantities (e.g. Dolo 650mg - 1 strip), or write 'Sending prescription photo on WhatsApp'"
                  className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/25 rounded-lg px-4 py-3 text-[15px] text-[#232B27] placeholder:text-[#73847B] outline-none transition-all resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-customer-input"
                  className="block text-sm font-medium text-[#2A322E] mb-1.5"
                >
                  Your Name &amp; Neighborhood / Street
                </label>
                <input
                  id="hero-customer-input"
                  type="text"
                  value={customerDetails}
                  onChange={(e) => setCustomerDetails(e.target.value)}
                  placeholder="Insert your name & area (e.g. Suresh · West Thanigachalam Nagar)"
                  className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/25 rounded-lg px-4 py-3 text-[15px] text-[#232B27] placeholder:text-[#73847B] outline-none transition-all"
                />
              </div>

              {/* Action Row mirroring the screenshot's vibrant orange CTA + yellow highlight callout */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm tracking-wide uppercase shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94709]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenOrderModal(undefined, medicineNotes, customerDetails)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white hover:bg-[#F3F8F5] text-[#232B27] border border-[#C7DBD0] font-display font-semibold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#00876A]" aria-hidden="true" />
                    <span>Order Builder</span>
                  </button>
                </div>

                <div className="flex flex-col sm:items-end">
                  <span className="text-xs font-display font-bold text-[#2A322E] mb-1">
                    Prefer a Direct Call?
                  </span>
                  <a
                    href={PHARMACY_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 bg-[#FEF08A] hover:bg-[#FDE047] text-[#1E2925] px-3 py-1.5 rounded-md font-display font-bold text-sm tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#232B27]"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Call Now: {PHARMACY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Annotated Emerald Pharmacy Showcase mirroring the reference diagram */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[580px] py-4 lg:py-6 lg:px-14">
              {/* Desktop Annotated Callout Labels & Curved SVG Leader Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 580 420"
                className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-20"
                fill="none"
              >
                {/* Top Left: 100% Genuine Stock */}
                <path
                  d="M 88 64 C 130 62, 165 78, 195 104"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Mid Left: Authorized Sources */}
                <path
                  d="M 88 158 C 118 154, 138 166, 152 186"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Bottom Left: Safe Cold Storage */}
                <path
                  d="M 92 318 C 132 328, 168 326, 198 310"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Top Right: Established 1998 */}
                <path
                  d="M 488 70 C 446 76, 412 94, 386 116"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Mid Right: Rx & OTC Care */}
                <path
                  d="M 490 162 C 458 172, 438 184, 424 200"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Center Right: Fast WhatsApp Ordering */}
                <path
                  d="M 486 248 C 440 242, 386 238, 344 248"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
                {/* Bottom Right: Local Delivery */}
                <path
                  d="M 488 340 C 450 352, 412 348, 382 328"
                  stroke="#232B27"
                  strokeWidth="1.25"
                />
              </svg>

              {/* Left Callouts (Desktop / Tablet) */}
              <div className="hidden sm:block absolute left-0 top-12 z-30 text-right max-w-[96px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  100% Genuine Stock
                </span>
              </div>
              <div className="hidden sm:block absolute left-0 top-[140px] z-30 text-right max-w-[96px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  Authorized Sources
                </span>
              </div>
              <div className="hidden sm:block absolute left-0 bottom-16 z-30 text-right max-w-[96px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  Safe Cold Storage
                </span>
              </div>

              {/* Right Callouts (Desktop / Tablet) */}
              <div className="hidden sm:block absolute right-0 top-12 z-30 text-left max-w-[100px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  Established 1998
                </span>
              </div>
              <div className="hidden sm:block absolute right-0 top-[142px] z-30 text-left max-w-[102px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  Rx &amp; OTC Care
                </span>
              </div>
              <div className="hidden sm:block absolute right-0 top-[232px] z-30 text-left max-w-[104px]">
                <span className="inline-block bg-[#FEF08A] text-[#1E2925] px-1.5 py-0.5 rounded text-[10px] font-display font-extrabold tracking-wide uppercase mb-1">
                  Fast
                </span>
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  WhatsApp Ordering
                </span>
              </div>
              <div className="hidden sm:block absolute right-0 bottom-12 z-30 text-left max-w-[102px]">
                <span className="text-[10px] font-display font-bold tracking-wider uppercase text-[#232B27] leading-tight block">
                  Local Delivery
                </span>
              </div>

              {/* Center Circular Greenish-Gold Medallion Card */}
              <div className="relative mx-auto w-full max-w-[356px] aspect-square rounded-full bg-gradient-to-br from-[#C4AE43] via-[#8F9E3C] to-[#4E753D] p-3 shadow-lg">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#7A9A3E] via-[#4D7741] to-[#2B593F] flex flex-col items-center justify-between px-7 py-7 text-center text-white border border-[#FDE68A]/30">
                  {/* Subtle botanical wave & golden aura geometry */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 300"
                    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                    fill="none"
                  >
                    <circle
                      cx="150"
                      cy="150"
                      r="138"
                      stroke="#FDE68A"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M-20 80 Q 80 40, 160 110 T 330 90"
                      stroke="#FDE68A"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M-20 140 Q 90 100, 175 170 T 330 150"
                      stroke="#FFFFFF"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M-20 200 Q 100 160, 190 230 T 330 210"
                      stroke="#FDE68A"
                      strokeWidth="1.25"
                    />
                  </svg>

                  {/* Top Headline Inside Circular Visual */}
                  <div className="relative z-10 pt-2 max-w-[230px]">
                    <p className="font-display font-extrabold text-[13px] sm:text-[15px] italic tracking-tight leading-snug text-white drop-shadow-sm">
                      Right Medicines,
                    </p>
                    <p className="font-display font-extrabold text-[13px] sm:text-[15px] italic tracking-tight leading-snug text-[#FDE68A] drop-shadow-sm">
                      Right on Time,
                    </p>
                    <p className="font-display font-extrabold text-[13px] sm:text-[15px] italic tracking-tight leading-snug text-white drop-shadow-sm">
                      Right in Your Neighborhood.
                    </p>
                  </div>

                  {/* Center Pharmacy Crest */}
                  <div className="relative z-10 flex flex-col items-center my-1">
                    <div className="w-14 h-14 rounded-full bg-white text-[#3F6B3B] flex items-center justify-center shadow-md border-4 border-[#FDE68A]/55">
                      <ShieldCheck className="w-7 h-7 stroke-[2.2]" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display font-bold text-base sm:text-lg tracking-tight text-white">
                      Gokulam Pharmacy
                    </p>
                    <p className="text-[11px] text-[#F4F8EC] font-medium">
                      West Thanigachalam Nagar · Est. 1998
                    </p>
                  </div>

                  {/* Bottom Contact Bar Inside Circle */}
                  <div className="relative z-10 w-[84%] pt-2 border-t border-[#FDE68A]/30 flex items-center justify-center gap-2 text-[10px] font-display font-semibold tracking-wide text-[#FDF7D8] tabular-nums">
                    <span>No. 82/F</span>
                    <span aria-hidden="true">·</span>
                    <span>+91 98413 27856</span>
                  </div>
                </div>
              </div>

              {/* Mobile Summary Row for Callouts */}
              <div className="sm:hidden mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-display font-semibold text-[#2E3833]">
                <span>100% Genuine Stock</span>
                <span aria-hidden="true">·</span>
                <span>Established 1998</span>
                <span aria-hidden="true">·</span>
                <span>Fast WhatsApp Order</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
