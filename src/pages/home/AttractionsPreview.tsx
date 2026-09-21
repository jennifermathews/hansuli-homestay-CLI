import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { attractions } from '../../data/attractions';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function AttractionsPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.attractions.title)}
          subtitle={t(translations.attractions.subtitle)}
        />
        <div
          ref={ref}
          className={`flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {attractions.slice(0, 6).map((attraction) => (
            <Link
              key={attraction.id}
              to="/attractions"
              className="flex-shrink-0 w-[220px] md:w-[260px] snap-start card group"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={attraction.image}
                  alt={t(attraction.name)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-forest-700" />
                  <span className="text-xs font-medium text-forest-700">{attraction.distance}</span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-serif text-base text-gray-900">{t(attraction.name)}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{t(attraction.highlight)}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/attractions" className="btn-secondary">
            {t(translations.common.viewAll)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
