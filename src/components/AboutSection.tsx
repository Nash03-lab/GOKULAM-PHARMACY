import { Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { PHARMACY_INFO, getChennaiStoreStatus } from '../data/pharmacyData';

interface AboutSectionProps {
  onOpenOrderModal: () => void;
}

export default function AboutSection({ onOpenOrderModal }: AboutSectionProps) {
  const status = getChennaiStoreStatus();

  return (
    <section id="about" className="bg-white py-16 md:py-24 border-b border-[#E6EEEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: About Us Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-display font-bold text-[#007D62] mb-3">
                <span>About Gokulam Pharmacy</span>
                <span aria-hidden="true">·</span>
                <span>Established 1998</span>
                <span aria-hidden="true">·</span>
                <span>Chennai – 600110</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#232B27] leading-tight tracking-tight text-balance mb-6">
                Over Two Decades of Trusted Care in Chennai – 600110
              </h2>

              <p className="text-base sm:text-[17px] text-[#3E4A44] leading-[1.75] max-w-2xl">
                Established in 1998, Gokulam Pharmacy has been a reliable
                healthcare partner for residents of Ponniammanmedu, West
                Thanigachalam Nagar, and neighboring Kolathur. We are committed
                to providing 100% genuine prescription medicines,
                over-the-counter remedies, and daily wellness products with
                prompt, courteous service. Whether you are managing a long-term
                prescription or need everyday health essentials, our experienced
                team ensures accurate dispensing and attentive support for every
                customer.
              </p>
            </div>

            {/* Clean unboxed key figures row */}
            <div className="mt-10 pt-8 border-t border-[#E6EEEA] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  1998
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  Established &amp; Trusted
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  25+ Yrs
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  Serving Ponniammanmedu
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  Authorized Genuine Stock
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Store Hours, Neighborhoods & Quick Contact Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-[#F6FAF7] border border-[#DCE8E1] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DCE8E1]">
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-wider text-[#526058]">
                      Store Hours &amp; Status
                    </p>
                    <p className="font-display text-lg font-bold text-[#232B27] mt-1">
                      {status.label}
                    </p>
                    <p className="text-xs text-[#526058] mt-0.5">{status.detail}</p>
                  </div>
                  <Clock className="w-5 h-5 text-[#00876A] shrink-0 mt-1" aria-hidden="true" />
                </div>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">Open Days</dt>
                    <dd className="font-display font-semibold text-[#232B27]">
                      {PHARMACY_INFO.hours.days}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">Morning Session</dt>
                    <dd className="font-display font-semibold text-[#232B27] tabular-nums">
                      {PHARMACY_INFO.hours.morning}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">Evening Session</dt>
                    <dd className="font-display font-semibold text-[#232B27] tabular-nums">
                      {PHARMACY_INFO.hours.evening}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-5 border-t border-[#DCE8E1] flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#00876A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1">
                      Neighborhoods Served
                    </p>
                    <p className="text-sm text-[#232B27] leading-relaxed">
                      Ponniammanmedu · West Thanigachalam Nagar · Kolathur
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#DCE8E1] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenOrderModal}
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94709]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order via WhatsApp</span>
                </button>
                <a
                  href={PHARMACY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white hover:bg-[#EAF4EE] text-[#232B27] border border-[#C7DBD0] font-display font-bold text-sm tabular-nums transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
                >
                  <Phone className="w-4 h-4 text-[#00876A] shrink-0" aria-hidden="true" />
                  <span>Call Store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
