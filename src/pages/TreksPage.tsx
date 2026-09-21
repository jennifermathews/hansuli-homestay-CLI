import { useState } from 'react';
import { TrendingUp, MapPin, Clock, Mountain, MessageCircle, Check, Sun, Thermometer, ChevronDown, ChevronUp, IndianRupee } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { treks, packingList } from '../data/treks';
import { openWhatsApp, buildTrekEnquiryMessage } from '../utils/whatsapp';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEOHead from '../components/seo/SEOHead';

function TrekCard({ trek }: { trek: typeof treks[0] }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(true);
  const [form, setForm] = useState({ name: '', groupSize: '', dates: '', requirements: '' });

  const handleEnquire = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(buildTrekEnquiryMessage({
      name: form.name,
      trekName: t(trek.name),
      groupSize: Number(form.groupSize) || undefined,
      preferredDates: form.dates,
      specialRequirements: form.requirements,
    }));
  };

  return (
    <div className="card-elevated">
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={trek.image} alt={t(trek.name)} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-earth-500 text-white text-xs font-medium px-3 py-1 rounded-full">{trek.duration}</span>
            <span className="bg-white/20 backdrop-blur text-white text-xs font-medium px-3 py-1 rounded-full">{t(trek.difficulty)}</span>
          </div>
          <h2 className="font-serif text-2xl text-white">{t(trek.name)}</h2>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-forest-50 rounded-xl p-3 text-center">
            <TrendingUp className="w-5 h-5 text-forest-700 mx-auto mb-1" />
            <p className="text-xs text-gray-500">{t(translations.treks.altitude)}</p>
            <p className="text-sm font-semibold text-gray-900">{trek.maxAltitude}</p>
          </div>
          <div className="bg-earth-50 rounded-xl p-3 text-center">
            <Mountain className="w-5 h-5 text-earth-600 mx-auto mb-1" />
            <p className="text-xs text-gray-500">{t(translations.treks.difficulty)}</p>
            <p className="text-sm font-semibold text-gray-900">{t(trek.difficulty)}</p>
          </div>
          <div className="bg-cream-100 rounded-xl p-3 text-center">
            <IndianRupee className="w-5 h-5 text-amber-600 mx-auto mb-1" />
            <p className="text-xs text-gray-500">{t(translations.treks.trekCost)}</p>
            <p className="text-sm font-semibold text-gray-900">₹{trek.baseCost.toLocaleString()}</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-4">{t(trek.overview)}</p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-forest-700 font-medium text-sm mb-4"
        >
          {t({ en: 'Day-by-Day Itinerary', hi: 'दिन-प्रतिदिन यात्रा कार्यक्रम' })}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="space-y-4 mb-6 animate-slide-up">
            {trek.days.map((day) => (
              <div key={day.day} className="relative pl-8 pb-4 border-l-2 border-forest-200 last:border-0 last:pb-0">
                <div className="absolute left-0 top-0 -translate-x-1/2 w-6 h-6 bg-forest-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">{day.day}</span>
                </div>
                <h4 className="font-medium text-sm text-gray-900">{t(day.title)}</h4>
                <p className="text-xs text-gray-500 mt-1">{t(day.description)}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {day.altitude && (
                    <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-[10px] text-gray-600">
                      <TrendingUp className="w-3 h-3" /> {day.altitude}
                    </span>
                  )}
                  {day.distance && (
                    <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-[10px] text-gray-600">
                      <MapPin className="w-3 h-3" /> {day.distance}
                    </span>
                  )}
                  {day.duration && (
                    <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-[10px] text-gray-600">
                      <Clock className="w-3 h-3" /> {day.duration}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">{t(translations.treks.transport)}</h4>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">
              {t({ en: 'From Rishikesh:', hi: 'ऋषिकेश से:' })} <strong className="text-gray-900">₹{trek.transportCost.fromRishikesh.toLocaleString()}</strong>
            </span>
            <span className="text-gray-600">
              {t({ en: 'From Delhi:', hi: 'दिल्ली से:' })} <strong className="text-gray-900">₹{trek.transportCost.fromDelhi.toLocaleString()}</strong>
            </span>
          </div>
        </div>

        <div className="bg-forest-50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">{t(translations.treks.enquire)}</h4>
          <form onSubmit={handleEnquire} className="space-y-2">
            <input type="text" placeholder={t(translations.contact.name)} value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder={t({ en: 'Group Size', hi: 'समूह आकार' })} value={form.groupSize}
                onChange={(e) => setForm({ ...form, groupSize: e.target.value })} className="input-field text-sm" />
              <input type="text" placeholder={t({ en: 'Preferred Dates', hi: 'पसंदीदा तिथियां' })} value={form.dates}
                onChange={(e) => setForm({ ...form, dates: e.target.value })} className="input-field text-sm" />
            </div>
            <button type="submit" className="btn-whatsapp w-full text-sm">
              <MessageCircle className="w-4 h-4" />
              {t(translations.treks.bookTrek)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function TreksPage() {
  const { t } = useLanguage();
  const trekSchemas = treks.map((trek) => ({
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: trek.name.en,
    description: trek.overview.en,
    touristType: ['Trekker', 'Adventure Traveler'],
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: trek.baseCost.toString(), availability: 'https://schema.org/InStock' },
    provider: { '@type': 'LodgingBusiness', name: 'Hansuli Homestay', url: 'https://hansulihomestay.com' },
    image: trek.image.startsWith('http') ? trek.image : `https://hansulihomestay.com${trek.image}`,
  }));
  const { ref: packRef, isVisible: packVisible } = useScrollAnimation();
  const { ref: bestRef, isVisible: bestVisible } = useScrollAnimation();

  return (
    <>
      <SEOHead
        title="Chopta Tungnath Chandrashila Trek Packages from Sari Village | Deoria Tal Trek"
        description="Book guided trek packages from Hansuli Homestay, Sari Village. Chopta Chandrashila Tungnath Trek with Deoria Tal (5D/4N, ₹9,999) and Chopta Tungnath Trek (3D/2N, ₹4,999). Expert local guides, meals included. Near Ukhimath, Rudraprayag."
        path="/treks"
        image="/treks/chopta-chandrashila-banner.webp"
        structuredData={trekSchemas}
      />
      <PageHero
        image="/treks/chopta-chandrashila-banner.webp"
        title={t(translations.treks.title)}
        subtitle={t(translations.treks.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div className="space-y-8">
            {treks.map((trek) => (
              <TrekCard key={trek.id} trek={trek} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div ref={packRef} className={packVisible ? 'animate-fade-in' : 'opacity-0'}>
              <SectionHeader title={t(translations.treks.whatToPack)} centered={false} />
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="space-y-2.5">
                  {packingList.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-forest-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-forest-700" />
                      </div>
                      <span className="text-sm text-gray-700">{t(item)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div ref={bestRef} className={bestVisible ? 'animate-fade-in' : 'opacity-0'}>
              <SectionHeader title={t(translations.treks.bestTime)} centered={false} />
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                    <Sun className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{t({ en: 'Spring/Summer (Mar-Jun)', hi: 'वसंत/ग्रीष्म (मार्च-जून)' })}</p>
                      <p className="text-xs text-gray-500 mt-1">{t({ en: 'Clear skies, pleasant weather, best for Chandrashila sunrise. Rhododendrons bloom in March-April.', hi: 'साफ आसमान, सुखद मौसम, चंद्रशिला सूर्योदय के लिए सर्वोत्तम। मार्च-अप्रैल में बुरांश खिलते हैं।' })}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl">
                    <Thermometer className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{t({ en: 'Autumn (Sep-Nov)', hi: 'शरद (सितम्बर-नवम्बर)' })}</p>
                      <p className="text-xs text-gray-500 mt-1">{t({ en: 'Post-monsoon crystal-clear views, snow-capped peaks, crisp mountain air. Best visibility for Himalayan panoramas.', hi: 'मानसून के बाद क्रिस्टल-क्लियर दृश्य, बर्फ से ढकी चोटियां, ताज़ी पहाड़ी हवा। हिमालयी मनोरमा के लिए सर्वोत्तम दृश्यता।' })}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
                    <Mountain className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{t({ en: 'Winter (Dec-Feb)', hi: 'शीत (दिसम्बर-फरवरी)' })}</p>
                      <p className="text-xs text-gray-500 mt-1">{t({ en: 'Snow treks available for experienced trekkers. Deoria Tal accessible year-round. Heavy snowfall at higher altitudes.', hi: 'अनुभवी ट्रेकर्स के लिए स्नो ट्रेक उपलब्ध। दियोरिया ताल साल भर सुलभ। अधिक ऊंचाई पर भारी बर्फबारी।' })}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
