import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { openWhatsApp, buildGeneralEnquiry } from '../../utils/whatsapp';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <img
        src="/home/hero-background.jpg"
        alt="Hansuli Homestay panoramic mountain view from Sari Village near Chopta, Ukhimath, Uttarakhand"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="inline-block mb-4 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
          <span className="text-white/90 text-xs md:text-sm font-medium tracking-wide">
            Sari Village, Chopta - Ukhimath, Rudraprayag, Uttarakhand
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-4 leading-tight animate-slide-up">
          Hansuli Homestay
        </h1>

        <p className="text-white/80 text-lg md:text-xl font-light mb-2 animate-slide-up animate-delay-100">
          {t(translations.hero.tagline)}
        </p>
        <p className="text-white/60 text-sm md:text-base mb-8 animate-slide-up animate-delay-200">
          {t(translations.hero.subtitle)}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up animate-delay-300">
          <Link to="/rooms" className="btn-primary w-full sm:w-auto px-8 py-3.5 text-base">
            {t(translations.hero.exploreRooms)}
          </Link>
          <button
            onClick={() => openWhatsApp(buildGeneralEnquiry())}
            className="btn-whatsapp w-full sm:w-auto px-8 py-3.5 text-base"
          >
            <MessageCircle className="w-5 h-5" />
            {t(translations.hero.bookWhatsApp)}
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          document.getElementById('quick-booking')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
