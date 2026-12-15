import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { PHARMACY_INFO, type ServiceItem } from '../data/pharmacyData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface ProductsSectionProps {
  lang: Language;
  onOpenOrderModal: (categoryId?: string, prefillText?: string) => void;
}

type FilterOption = 'all' | ServiceItem['filterKey'];

export default function ProductsSection({
  lang,
  onOpenOrderModal,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const t = TRANSLATIONS[lang].products;

  const filterTabs: { key: FilterOption; label: string }[] = [
    { key: 'all', label: t.filters.all },
    { key: 'prescription', label: t.filters.prescription },
    { key: 'otc', label: t.filters.otc },
    { key: 'skincare', label: t.filters.skincare },
    { key: 'supplements', label: t.filters.supplements },
    { key: 'assistance', label: t.filters.assistance },
  ];

  const visibleServices =
    activeFilter === 'all'
      ? t.items
      : t.items.filter((item) => item.filterKey === activeFilter);

  return (
    <section
      id="products"
      className="bg-[#F6FAF7] py-16 md:py-24 border-b border-[#E3ECE7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-display font-bold text-[#007D62] mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#232B27] leading-tight tracking-tight text-balance max-w-2xl">
              {t.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenOrderModal()}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94709]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.orderNowCta}</span>
          </button>
        </div>

        {/* Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label={t.heading}
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E7F3EC] border border-[#D3E5DA] rounded-xl mb-10 w-fit max-w-full"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-display font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884] ${
                  isActive
                    ? 'bg-white text-[#1E2925] shadow-sm'
                    : 'text-[#44514A] hover:text-[#1E2925] hover:bg-white/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid of all 5 Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const isWideCard =
              activeFilter === 'all' &&
              (service.id === 'prescription-medicines' ||
                service.id === 'quick-ordering');

            const isAssistanceCard = service.id === 'quick-ordering';

            return (
              <article
                key={service.id}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isWideCard ? 'lg:col-span-2' : 'lg:col-span-1'
                } ${
                  isAssistanceCard
                    ? 'bg-[#EAF4EE] border border-[#C7DBD0]'
                    : 'bg-white border border-[#DCE8E1]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="font-display text-xl font-bold text-[#232B27] leading-snug">
                      {service.number}. {service.title}
                    </h3>
                  </div>

                  <p className="text-[15px] text-[#44514A] leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <p className="text-xs font-medium text-[#526058] mb-5">
                    {service.note}
                  </p>

                  {/* Quick-Add Interactive Sample Buttons */}
                  <div className="pt-4 border-t border-[#E6EEEA]">
                    <p className="text-xs font-display font-bold text-[#526058] mb-2.5">
                      {t.quickStartLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.sampleItems.map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => onOpenOrderModal(service.id, sample)}
                          className="text-left text-xs font-medium px-3 py-1.5 rounded-lg bg-[#F6FAF7] hover:bg-[#E7F3EC] text-[#232B27] border border-[#D6E5DC] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
                        >
                          + {sample}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E6EEEA] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenOrderModal(service.id)}
                    className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#D94709] hover:text-[#B53704] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94709] rounded-sm"
                  >
                    <span>
                      {[
                        t.orderCategoryPrefix,
                        service.shortLabel,
                        t.orderCategorySuffix,
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  {isAssistanceCard && (
                    <a
                      href={PHARMACY_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 bg-[#FEF08A] hover:bg-[#FDE047] text-[#1E2925] px-3 py-1.5 rounded-md font-display font-bold text-xs tabular-nums transition-colors duration-150 whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {t.callStoreLabel} {PHARMACY_INFO.phoneDisplay}
                      </span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
