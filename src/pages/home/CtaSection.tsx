import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { openWhatsApp, buildGeneralEnquiry } from '../../utils/whatsapp';

export default function CtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src="https://images.pexels.com/photos/1624438/pexels-photo-1624438.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt="Mountains"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-forest-700/85" />
      <div className="relative z-10 text-center px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">
          {t(translations.cta.title)}
        </h2>
        <p className="text-white/70 text-sm md:text-base mb-8 max-w-md mx-auto">
          {t(translations.cta.subtitle)}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => openWhatsApp(buildGeneralEnquiry())}
            className="btn-whatsapp px-8 py-3.5 text-base w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            {t(translations.hero.bookWhatsApp)}
          </button>
          <a href="tel:+919012505280" className="btn-earth px-8 py-3.5 text-base w-full sm:w-auto">
            <Phone className="w-5 h-5" />
            {t(translations.common.callNow)}
          </a>
        </div>
      </div>
    </section>
  );
}
