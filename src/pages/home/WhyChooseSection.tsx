import { Mountain, UtensilsCrossed, Tent, Clock, Heart, Wifi } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const icons = [Mountain, UtensilsCrossed, Tent, Clock, Heart, Wifi];

export default function WhyChooseSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-forest-700">
      <div className="container-app">
        <SectionHeader
          title={t(translations.whyChoose.title)}
          light
        />
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {translations.whyChoose.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center border border-white/10 hover:bg-white/15 transition-all duration-300"
              >
                <Icon className="w-8 h-8 text-earth-400 mx-auto mb-3" />
                <p className="text-white text-sm font-medium">{t(item)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
