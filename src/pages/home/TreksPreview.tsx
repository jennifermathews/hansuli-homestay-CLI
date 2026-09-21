import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, Clock, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { treks } from '../../data/treks';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function TreksPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-warm-100">
      <div className="container-app">
        <SectionHeader
          title={t(translations.treks.title)}
          subtitle={t(translations.treks.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {treks.map((trek) => (
            <Link key={trek.id} to="/treks" className="card-elevated group">
              <div className="relative h-52 md:h-60 overflow-hidden">
                <img
                  src={trek.image}
                  alt={t(trek.name)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-earth-500 text-white text-xs font-medium px-3 py-1 rounded-full mb-2">
                    {trek.duration}
                  </span>
                  <h3 className="font-serif text-xl text-white">{t(trek.shortName)}</h3>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {trek.maxAltitude}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mountain className="w-4 h-4" />
                    {t(trek.difficulty)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {trek.duration}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{t(trek.overview)}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <p className="text-forest-700 font-semibold text-lg">
                    ₹{trek.baseCost.toLocaleString()}
                    <span className="text-xs font-normal text-gray-400"> /{t({ en: 'person', hi: 'व्यक्ति' })}</span>
                  </p>
                  <span className="text-forest-700 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    {t(translations.rooms.viewDetails)}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
