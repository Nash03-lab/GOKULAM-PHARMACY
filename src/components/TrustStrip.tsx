import { ShieldCheck, Clock, Award, MessageSquare } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/translations';

interface TrustStripProps {
  lang: Language;
}

const ICONS = [Award, ShieldCheck, Clock, MessageSquare];

export default function TrustStrip({ lang }: TrustStripProps) {
  const t = TRANSLATIONS[lang].trust;

  return (
    <section
      id="why-us"
      aria-label={t.heading}
      className="bg-[#00A884] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/20 pb-5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {t.heading}
          </h2>
          <p className="text-sm font-medium text-white/90">{t.areas}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.pillars.map((item, idx) => {
            const Icon = ICONS[idx] ?? ShieldCheck;
            return (
              <div key={item.id} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold leading-snug text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
