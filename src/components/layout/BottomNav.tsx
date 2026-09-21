import { Link, useLocation } from 'react-router-dom';
import { Home, BedDouble, UtensilsCrossed, Mountain, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

const mainTabs = [
  { path: '/', icon: Home, label: translations.nav.home },
  { path: '/rooms', icon: BedDouble, label: translations.nav.rooms },
  { path: '/restaurant', icon: UtensilsCrossed, label: translations.nav.restaurant },
  { path: '/treks', icon: Mountain, label: translations.nav.treks },
];

const moreTabs = [
  { path: '/gallery', label: translations.nav.gallery },
  { path: '/about', label: translations.nav.about },
  { path: '/attractions', label: translations.nav.attractions },
  { path: '/contact', label: translations.nav.contact },
];

export default function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();
  const [showMore, setShowMore] = useState(false);
  const isMoreActive = moreTabs.some((tab) => tab.path === location.pathname);

  return (
    <>
      {showMore && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setShowMore(false)}
        >
          <div
            className="absolute bottom-20 left-4 right-4 bg-white rounded-2xl shadow-xl p-2 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {moreTabs.map((tab) => (
              <Link
                key={tab.path}
                to={tab.path}
                onClick={() => setShowMore(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === tab.path
                    ? 'bg-forest-700 text-white'
                    : 'text-gray-700 active:bg-gray-50'
                }`}
              >
                {t(tab.label)}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-gray-200"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="flex items-center justify-around h-16">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.path;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex flex-col items-center justify-center gap-0.5 flex-1 py-1 transition-all active:scale-90 ${
                  isActive ? 'text-forest-700' : 'text-gray-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : ''}`} />
                <span className="text-[10px] font-medium">{t(tab.label)}</span>
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-forest-700 mt-0.5" />
                )}
              </Link>
            );
          })}
          <button
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col items-center justify-center gap-0.5 flex-1 py-1 transition-all active:scale-90 ${
              isMoreActive ? 'text-forest-700' : 'text-gray-400'
            }`}
          >
            <MoreHorizontal className={`w-5 h-5 ${isMoreActive ? 'stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] font-medium">{t(translations.nav.more)}</span>
            {isMoreActive && (
              <div className="w-1 h-1 rounded-full bg-forest-700 mt-0.5" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
