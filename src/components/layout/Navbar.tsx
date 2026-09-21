import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import LanguageToggle from '../ui/LanguageToggle';

const navLinks = [
  { path: '/', label: translations.nav.home },
  { path: '/rooms', label: translations.nav.rooms },
  { path: '/restaurant', label: translations.nav.restaurant },
  { path: '/treks', label: translations.nav.treks },
  { path: '/gallery', label: translations.nav.gallery },
  { path: '/about', label: translations.nav.about },
  { path: '/attractions', label: translations.nav.attractions },
  { path: '/contact', label: translations.nav.contact },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const showSolid = scrolled || !isHome || isOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showSolid
          ? 'bg-white/95 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-app hidden md:flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/updated-logo.jpeg"
            alt="Hansuli Homestay"
            className="w-12 h-12 rounded-full object-cover"
          />
        </Link>

        <div className="flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? showSolid
                    ? 'bg-forest-700 text-white'
                    : 'bg-white/20 text-white'
                  : showSolid
                  ? 'text-gray-600 hover:text-forest-700 hover:bg-forest-50'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {t(link.label)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle variant={showSolid ? 'dark' : 'light'} />
          <a href="tel:+919012505280" className="btn-primary text-xs py-2 px-4">
            <Phone className="w-3.5 h-3.5" />
            {t(translations.nav.bookNow)}
          </a>
        </div>
      </nav>

      <nav className="md:hidden flex items-center justify-between h-14 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/updated-logo.jpeg"
            alt="Hansuli Homestay"
            className="w-10 h-10 rounded-full object-cover"
          />
        </Link>

        <div className="flex items-center gap-2">
          <LanguageToggle variant={showSolid ? 'dark' : 'light'} compact />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg transition-colors ${
              showSolid ? 'text-gray-700' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === link.path
                    ? 'bg-forest-700 text-white'
                    : 'text-gray-700 hover:bg-forest-50'
                }`}
              >
                {t(link.label)}
              </Link>
            ))}
            <a
              href="tel:+919012505280"
              className="btn-primary w-full mt-3"
            >
              <Phone className="w-4 h-4" />
              {t(translations.nav.bookNow)}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
