import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { PHARMACY_INFO } from '../data/pharmacyData';

interface FooterProps {
  onOpenOrderModal: () => void;
}

export default function Footer({ onOpenOrderModal }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#1B2420] text-[#E6EFEA]">
      {/* Conversion / Ready to Order Callout Band */}
      <div className="border-b border-white/10 bg-[#212D27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
              Need Medicines Today? Skip the Counter Wait.
            </h2>
            <p className="text-sm sm:text-base text-[#C4D6CC] mt-2 max-w-2xl">
              Send your prescription photo or medicine list on WhatsApp and we
              will confirm availability right away.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenOrderModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94709]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </button>
            <a
              href={PHARMACY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#FEF08A] hover:bg-[#FDE047] text-[#1E2925] font-display font-bold text-sm tabular-nums transition-colors duration-150 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {PHARMACY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Contact & Location Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Pharmacy Identity & Address */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-extrabold tracking-tight text-white mb-4">
              <span className="text-[#12B886]">GOKULAM</span> PHARMACY
            </p>
            <div className="flex items-start gap-3 text-sm text-[#C4D6CC] leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#12B886] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-white mb-1">Address</p>
                <p>{PHARMACY_INFO.address}</p>
                <a
                  href={PHARMACY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-display font-bold text-[#12B886] hover:text-[#38D9A9] transition-colors"
                >
                  <span>View Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Phone & WhatsApp */}
          <div className="md:col-span-3">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Phone / WhatsApp
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={PHARMACY_INFO.phoneHref}
                className="flex items-center gap-2.5 text-[#E6EFEA] hover:text-[#12B886] font-display font-bold tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#12B886] shrink-0" aria-hidden="true" />
                <span>{PHARMACY_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="flex items-center gap-2.5 text-[#C4D6CC] hover:text-[#12B886] transition-colors cursor-pointer"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#12B886] shrink-0"
                  aria-hidden="true"
                />
                <span>Start WhatsApp Order</span>
              </button>
            </div>
          </div>

          {/* Column 3: Store Hours */}
          <div className="md:col-span-4">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Store Hours
            </p>
            <div className="flex items-start gap-3 text-sm text-[#C4D6CC]">
              <Clock
                className="w-4 h-4 text-[#12B886] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <dl className="space-y-2 w-full">
                <div className="flex items-center justify-between gap-4">
                  <dt>Morning:</dt>
                  <dd className="font-display font-semibold text-white tabular-nums">
                    {PHARMACY_INFO.hours.morning}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Evening:</dt>
                  <dd className="font-display font-semibold text-white tabular-nums">
                    {PHARMACY_INFO.hours.evening}
                  </dd>
                </div>
                <div className="pt-1 text-xs text-[#9BB0A4]">
                  Open {PHARMACY_INFO.hours.days}
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Local Info Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9BB0A4]">
          <p>
            © {new Date().getFullYear()} {PHARMACY_INFO.name}. Ponniammanmedu,
            Chennai – {PHARMACY_INFO.pinCode}.
          </p>
          <p>
            Prescription medicines dispensed strictly against valid doctor
            prescriptions.
          </p>
        </div>
      </div>
    </footer>
  );
}
