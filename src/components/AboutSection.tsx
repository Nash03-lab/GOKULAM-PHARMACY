import { Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { PHARMACY_INFO } from '../data/pharmacyData';
import {
  TRANSLATIONS,
  getLocalizedStoreStatus,
  type Language,
} from '../data/translations';

interface AboutSectionProps {
  lang: Language;
  onOpenOrderModal: () => void;
}

export default function AboutSection({
  lang,
  onOpenOrderModal,
}: AboutSectionProps) {
  const t = TRANSLATIONS[lang].about;
  const status = getLocalizedStoreStatus(lang);

  return (
    <section
      id="about"
      className="bg-white py-16 md:py-24 border-b border-[#E6EEEA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: About Us Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-display font-bold text-[#007D62] mb-3">
                {t.kicker}
              </p>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#232B27] leading-tight tracking-tight text-balance mb-6">
                {t.heading}
              </h2>

              <p className="text-base sm:text-[17px] text-[#3E4A44] leading-[1.75] max-w-2xl">
                {t.body}
              </p>
            </div>

            {/* Clean unboxed key figures row */}
            <div className="mt-10 pt-8 border-t border-[#E6EEEA] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  1998
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  {t.statEstablishedLabel}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  {t.statYearsValue}
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  {t.statYearsLabel}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00876A] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#526058] mt-1">
                  {t.statStockLabel}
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
                      {t.hoursCardHeader}
                    </p>
                    <p className="font-display text-lg font-bold text-[#232B27] mt-1">
                      {status.label}
                    </p>
                    <p className="text-xs text-[#526058] mt-0.5">{status.detail}</p>
                  </div>
                  <Clock
                    className="w-5 h-5 text-[#00876A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">{t.openDaysLabel}</dt>
                    <dd className="font-display font-semibold text-[#232B27] text-right">
                      {t.openDaysValue}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">{t.morningLabel}</dt>
                    <dd className="font-display font-semibold text-[#232B27] tabular-nums">
                      {PHARMACY_INFO.hours.morning}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#526058]">{t.eveningLabel}</dt>
                    <dd className="font-display font-semibold text-[#232B27] tabular-nums">
                      {PHARMACY_INFO.hours.evening}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 pt-5 border-t border-[#DCE8E1] flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#00876A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1">
                      {t.neighborhoodsLabel}
                    </p>
                    <p className="text-sm text-[#232B27] leading-relaxed">
                      {t.neighborhoodsValue}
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
                  <span>{t.whatsappBtn}</span>
                </button>
                <a
                  href={PHARMACY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white hover:bg-[#EAF4EE] text-[#232B27] border border-[#C7DBD0] font-display font-bold text-sm tabular-nums transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
                >
                  <Phone
                    className="w-4 h-4 text-[#00876A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.callBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
