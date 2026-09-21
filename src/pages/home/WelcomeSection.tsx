import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function WelcomeSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.welcome.title)}
          subtitle={t(translations.welcome.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          <div className="relative">
            <img
              src="/home/welcome.webp"
              alt="Hansuli Homestay"
              className="rounded-2xl w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-earth-400 text-white px-5 py-3 rounded-xl shadow-lg hidden md:block">
              <p className="font-serif text-2xl">10+</p>
              <p className="text-xs">{t({ en: 'Years of Hospitality', hi: 'वर्ष मेहमानवाज़ी' })}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {t(translations.welcome.description)}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-forest-50 rounded-xl p-4">
                <p className="font-serif text-2xl text-forest-700">9</p>
                <p className="text-xs text-gray-600">{t({ en: 'Room Types', hi: 'कमरे के प्रकार' })}</p>
              </div>
              <div className="bg-earth-50 rounded-xl p-4">
                <p className="font-serif text-2xl text-earth-600">380m</p>
                <p className="text-xs text-gray-600">{t({ en: 'to Deoria Tal', hi: 'दियोरिया ताल' })}</p>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-6 text-forest-700 font-medium text-sm hover:gap-3 transition-all"
            >
              {t(translations.welcome.readMore)}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
