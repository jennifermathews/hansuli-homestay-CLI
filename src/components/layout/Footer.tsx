import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-700 text-white hidden md:block">
      <div className="container-app py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/updated-logo.jpeg"
                alt="Hansuli Homestay"
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {t(translations.footer.tagline)}
            </p>
            <p className="text-white/50 text-xs">
              Sari Village, Ukhimath, Rudraprayag, Uttarakhand 246469
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-earth-400">
              {t(translations.footer.quickLinks)}
            </h4>
            <div className="space-y-2">
              {[
                { path: '/rooms', label: translations.nav.rooms },
                { path: '/restaurant', label: translations.nav.restaurant },
                { path: '/treks', label: translations.nav.treks },
                { path: '/gallery', label: translations.nav.gallery },
                { path: '/about', label: translations.nav.about },
                { path: '/attractions', label: translations.nav.attractions },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-white/70 hover:text-white text-sm transition-colors"
                >
                  {t(link.label)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-earth-400">
              {t(translations.footer.contactInfo)}
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/919012505280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                +91-9012505280 (WhatsApp)
              </a>
              <a
                href="tel:+919410776813"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +91-9410776813
              </a>
              <a
                href="tel:+918449217741"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                +91-8449217741
              </a>
              <a
                href="mailto:hansulihomestay@gmail.com"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                hansulihomestay@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-earth-400">
              {t(translations.contact.address)}
            </h4>
            <div className="flex items-start gap-3 text-white/70 text-sm">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>Vill Sari, Post Sari, Ukhimath, Rudraprayag District, Uttarakhand 246469, India</p>
            </div>
            <a
              href="https://maps.google.com/?q=30.5175393,79.1336823"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-earth-400 hover:text-earth-300 text-sm font-medium transition-colors"
            >
              {t(translations.contact.getDirections)} →
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Hansuli Homestay. {t(translations.footer.rights)}
          </p>
          <p className="text-white/40 text-xs italic">
            {t(translations.footer.tagline)}
          </p>
        </div>
      </div>
    </footer>
  );
}
