import { useState, useRef } from 'react';
import { Leaf, Circle, Star, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { menuData } from '../data/menu';
import { openWhatsApp, buildMenuOrderMessage } from '../utils/whatsapp';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEOHead from '../components/seo/SEOHead';

const specialties = [
  {
    name: { en: 'Buransh Juice', hi: 'बुरांश जूस' },
    desc: { en: 'Refreshing rhododendron flower juice, a local Uttarakhand specialty', hi: 'ताज़गी भरा बुरांश फूल का जूस, उत्तराखंड की स्थानीय विशेषता' },
    image: '/restaurant/buransh-juice.webp',
  },
  {
    name: { en: 'Home-style Rajma', hi: 'घर जैसा राजमा' },
    desc: { en: 'Slow-cooked Himalayan rajma with aromatic spices, served with steaming rice', hi: 'सुगंधित मसालों के साथ धीमी आंच पर पकाया हिमालयी राजमा, गरमागरम चावल के साथ' },
    image: '/restaurant/home-style-rajma.webp',
  },
  {
    name: { en: 'Fresh Home-made Parathas', hi: 'ताज़ा घर के बने पराठे' },
    desc: { en: 'Hand-made parathas with fresh butter, perfect fuel for your treks', hi: 'ताज़े मक्खन के साथ हाथ से बने पराठे, आपके ट्रेक के लिए एकदम सही' },
    image: '/restaurant/parathas.webp',
  },
];

export default function RestaurantPage() {
  const { t, lang } = useLanguage();
  const restaurantSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Hansuli Homestay Mountain Kitchen',
    description: 'In-house restaurant serving authentic Garhwali cuisine and home-cooked North Indian meals in Sari Village, Uttarakhand. Specialties include Aloo Paratha, Rajma, Buransh Juice, and Maggi.',
    servesCuisine: ['Garhwali', 'North Indian', 'Himalayan'],
    url: 'https://hansulihomestay.com/restaurant',
    address: { '@type': 'PostalAddress', streetAddress: 'Sari Village', addressLocality: 'Ukhimath', addressRegion: 'Uttarakhand', postalCode: '246469', addressCountry: 'IN' },
  };
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { ref: specialtiesRef, isVisible: specialtiesVisible } = useScrollAnimation();

  const scrollToCategory = (index: number) => {
    setActiveCategory(index);
    sectionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePreOrder = () => {
    openWhatsApp(buildMenuOrderMessage(['(Please list your items here)']));
  };

  return (
    <>
      <SEOHead
        title="Mountain Kitchen - Authentic Garhwali Food & Restaurant in Sari Village"
        description="Enjoy authentic Garhwali cuisine and home-cooked North Indian meals at Hansuli Homestay's mountain kitchen in Sari Village, Ukhimath. Fresh Aloo Paratha, Rajma, Buransh Juice, Maggi & more. Pre-order meals on WhatsApp."
        path="/restaurant"
        structuredData={[restaurantSchema]}
      />
      <PageHero
        image="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1600"
        title={t(translations.restaurant.title)}
        subtitle={t(translations.restaurant.subtitle)}
      />

      <section
        ref={specialtiesRef}
        className={`section-padding bg-warm-100 ${specialtiesVisible ? 'animate-fade-in' : 'opacity-0'}`}
      >
        <div className="container-app">
          <SectionHeader
            title={t(translations.restaurant.specialties)}
            subtitle={t({ en: 'Taste the flavors of Uttarakhand', hi: 'उत्तराखंड के स्वाद चखें' })}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialties.map((item, i) => (
              <div key={i} className="card-elevated">
                <div className="h-44 overflow-hidden">
                  <img src={item.image} alt={t(item.name)} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-gray-900">{t(item.name)}</h3>
                  <p className="text-sm text-gray-600 mt-2">{t(item.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-14 md:top-20 z-30 bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="container-app">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar py-3">
            {menuData.map((cat, i) => (
              <button
                key={i}
                onClick={() => scrollToCategory(i)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === i
                    ? 'bg-forest-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t(cat.name)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-app max-w-3xl">
          {menuData.map((category, catIndex) => (
            <div
              key={catIndex}
              ref={(el) => { sectionRefs.current[catIndex] = el; }}
              className="mb-12 scroll-mt-32"
            >
              <h2 className="font-serif text-2xl text-gray-900 mb-6 pb-2 border-b border-gray-200">
                {t(category.name)}
              </h2>

              {category.subcategories.map((sub, subIndex) => (
                <div key={subIndex} className="mb-6">
                  <h3 className="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-3">
                    {t(sub.name)}
                  </h3>
                  <div className="space-y-1">
                    {sub.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center ${
                            item.isVeg ? 'border-green-500' : 'border-red-500'
                          }`}>
                            <Circle className={`w-2 h-2 fill-current ${
                              item.isVeg ? 'text-green-500' : 'text-red-500'
                            }`} />
                          </div>
                          <div>
                            <p className={`text-sm font-medium text-gray-800 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                              {t(item.name)}
                            </p>
                            {item.isPopular && (
                              <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-600 font-medium mt-0.5">
                                <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                {t({ en: 'Popular', hi: 'लोकप्रिय' })}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">₹{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-forest-700">
        <div className="container-app text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Leaf className="w-5 h-5 text-earth-400" />
            <h3 className="font-serif text-2xl text-white">
              {t({ en: 'Pre-order Your Meals', hi: 'अपना भोजन प्री-ऑर्डर करें' })}
            </h3>
          </div>
          <p className="text-white/70 text-sm mb-6">
            {t({ en: 'Let us know your dietary preferences and meal timings in advance via WhatsApp', hi: 'WhatsApp के माध्यम से अपनी आहार प्राथमिकताएं और भोजन का समय पहले से बताएं' })}
          </p>
          <button onClick={handlePreOrder} className="btn-whatsapp px-8 py-3.5 text-base">
            <MessageCircle className="w-5 h-5" />
            {t(translations.restaurant.orderWhatsApp)}
          </button>
        </div>
      </section>
    </>
  );
}
