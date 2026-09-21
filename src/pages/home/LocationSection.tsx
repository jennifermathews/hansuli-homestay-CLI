import { MapPin, Navigation, Car } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const directions = [
  {
    from: { en: 'From Rishikesh', hi: 'ऋषिकेश से' },
    distance: '190 km',
    time: '7-8 hrs',
  },
  {
    from: { en: 'From Haridwar', hi: 'हरिद्वार से' },
    distance: '210 km',
    time: '8-9 hrs',
  },
  {
    from: { en: 'From Dehradun', hi: 'देहरादून से' },
    distance: '230 km',
    time: '9-10 hrs',
  },
  {
    from: { en: 'From Delhi', hi: 'दिल्ली से' },
    distance: '430 km',
    time: '12-14 hrs',
  },
];

export default function LocationSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-warm-100">
      <div className="container-app">
        <SectionHeader
          title={t(translations.location.title)}
          subtitle={t(translations.location.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          <div className="rounded-2xl overflow-hidden h-64 md:h-80 bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.7!2d79.1336823!3d30.5175393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDMxJzAzLjIiTiA3OcKwMDgnMDIuOSJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hansuli Homestay Location"
            />
          </div>

          <div>
            <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm text-gray-900">Hansuli Homestay</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Vill Sari, Post Sari, Ukhimath, Rudraprayag District, Uttarakhand 246469
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=30.5175393,79.1336823"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full mt-4 text-xs"
              >
                <Navigation className="w-4 h-4" />
                {t(translations.contact.getDirections)}
              </a>
            </div>

            <h3 className="font-serif text-lg text-gray-900 mb-3">
              {t(translations.contact.howToReach)}
            </h3>
            <div className="space-y-2">
              {directions.map((dir, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-700">{t(dir.from)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-forest-700">{dir.distance}</span>
                    <span className="text-xs text-gray-400 ml-2">{dir.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
