import { MapPin, Mountain, Droplets, Building, Trees } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { attractions, dayTrips } from '../data/attractions';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEOHead from '../components/seo/SEOHead';
import { attractionsSchema } from '../components/seo/schemas';

const categoryIcons: Record<string, typeof Mountain> = {
  lake: Droplets,
  temple: Building,
  peak: Mountain,
  meadow: Trees,
  town: Building,
};

export default function AttractionsPage() {
  const { t } = useLanguage();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();
  const { ref: tripsRef, isVisible: tripsVisible } = useScrollAnimation();
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation();

  return (
    <>
      <SEOHead
        title="Nearby Attractions - Deoria Tal, Tungnath, Chandrashila, Chopta from Sari Village"
        description="Explore top tourist attractions near Hansuli Homestay in Sari Village: Deoria Tal (380m walk), Tungnath Temple (12km), Chandrashila Peak (14km), Chopta (8km), Rohini Bugyal, Ukhimath, Kalimath & Augustmuni. Day trip itineraries from Rudraprayag."
        path="/attractions"
        image="/nearby-attractions/nearby-attractions-banner.jpg"
        structuredData={[attractionsSchema]}
      />
      <PageHero
        image="/nearby-attractions/nearby-attractions-banner.jpg"
        title={t(translations.attractions.title)}
        subtitle={t(translations.attractions.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div
            ref={gridRef}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
              gridVisible ? 'animate-fade-in' : 'opacity-0'
            }`}
          >
            {attractions.map((attraction) => {
              const Icon = categoryIcons[attraction.category] || Mountain;
              return (
                <div key={attraction.id} className="card-elevated group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={attraction.image}
                      alt={t(attraction.name)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-forest-700" />
                      <span className="text-xs font-medium text-forest-700">{attraction.distance}</span>
                    </div>
                    <div className="absolute top-3 left-3 w-8 h-8 bg-forest-700/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-gray-900">{t(attraction.name)}</h3>
                    <p className="text-xs text-earth-500 font-medium mt-1">{t(attraction.highlight)}</p>
                    <p className="text-sm text-gray-600 mt-3 leading-relaxed">{t(attraction.description)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-100">
        <div className="container-app">
          <div ref={tripsRef} className={tripsVisible ? 'animate-fade-in' : 'opacity-0'}>
            <SectionHeader
              title={t({ en: 'Suggested Day Trips', hi: 'सुझाई गई दिन की यात्राएं' })}
              subtitle={t({ en: 'Curated itineraries from Hansuli Homestay', hi: 'हंसुली होमस्टे से क्यूरेटेड यात्रा कार्यक्रम' })}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {dayTrips.map((trip, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-forest-100 rounded-xl flex items-center justify-center mb-4">
                    <span className="font-serif text-lg text-forest-700">{i + 1}</span>
                  </div>
                  <h3 className="font-medium text-gray-900">{t(trip.title)}</h3>
                  <p className="text-sm text-gray-500 mt-2">{t(trip.description)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div ref={mapRef} className={mapVisible ? 'animate-fade-in' : 'opacity-0'}>
            <SectionHeader
              title={t({ en: 'Explore the Map', hi: 'मानचित्र का अन्वेषण करें' })}
            />
            <div className="rounded-2xl overflow-hidden h-72 md:h-96 max-w-4xl mx-auto bg-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27654.5!2d79.1!3d30.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDMxJzAzLjIiTiA3OcKwMDgnMDIuOSJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Attractions Map"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
