import {
  Wifi, Car, Zap, UtensilsCrossed, BellRing, Shield, Eye, Droplets, Camera, Coffee,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const amenities = [
  { icon: Wifi, label: { en: 'Wi-Fi', hi: 'वाई-फाई' } },
  { icon: Car, label: { en: 'Free Parking', hi: 'मुफ्त पार्किंग' } },
  { icon: Zap, label: { en: 'Power Backup', hi: 'पावर बैकअप' } },
  { icon: UtensilsCrossed, label: { en: 'Restaurant', hi: 'रेस्टोरेंट' } },
  { icon: BellRing, label: { en: 'Room Service', hi: 'रूम सर्विस' } },
  { icon: Shield, label: { en: 'CCTV Security', hi: 'सीसीटीवी सुरक्षा' } },
  { icon: Eye, label: { en: 'Balcony Views', hi: 'बालकनी दृश्य' } },
  { icon: Droplets, label: { en: 'Hot Water', hi: 'गर्म पानी' } },
  { icon: Camera, label: { en: 'Photography', hi: 'फोटोग्राफी' } },
  { icon: Coffee, label: { en: 'Tea/Coffee Maker', hi: 'चाय/कॉफ़ी मेकर' } },
];

export default function AmenitiesPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.amenities.title)}
          subtitle={t(translations.amenities.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 max-w-3xl mx-auto ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {amenities.map((amenity, i) => {
            const Icon = amenity.icon;
            return (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white border border-gray-100 hover:border-forest-200 hover:shadow-sm transition-all"
              >
                <Icon className="w-6 h-6 text-forest-600" />
                <span className="text-xs text-gray-700 font-medium text-center">{t(amenity.label)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
