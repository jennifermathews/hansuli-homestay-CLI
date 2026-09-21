import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const specialties = [
  {
    name: { en: 'Rajma Chawal', hi: 'राजमा चावल' },
    desc: { en: 'Classic Himalayan comfort food', hi: 'क्लासिक हिमालयी आरामदायक भोजन' },
    image: '/restaurant/home-style-rajma.webp',
    price: 140,
  },
  {
    name: { en: 'Buransh Juice', hi: 'बुरांश जूस' },
    desc: { en: 'Local rhododendron flower juice', hi: 'स्थानीय बुरांश फूल का जूस' },
    image: '/restaurant/buransh-juice.webp',
    price: 60,
  },
  {
    name: { en: 'Aloo Paratha', hi: 'आलू पराठा' },
    desc: { en: 'Fresh handmade with butter', hi: 'ताज़ा मक्खन के साथ हस्तनिर्मित' },
    image: '/restaurant/Aloo-Paratha.jpg',
    price: 60,
  },
  {
    name: { en: 'Maggi', hi: 'मैगी' },
    desc: { en: 'Mountain-style hot Maggi', hi: 'पहाड़ी स्टाइल गरम मैगी' },
    image: '/restaurant/maggi.jpg',
    price: 50,
  },
];

export default function RestaurantPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.restaurant.title)}
          subtitle={t(translations.restaurant.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {specialties.map((item, i) => (
            <Link
              key={i}
              to="/restaurant"
              className="card group"
            >
              <div className="relative h-36 md:h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={t(item.name)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full">
                  <span className="text-forest-700 text-xs font-semibold">₹{item.price}</span>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5">
                  <Leaf className="w-3 h-3 text-green-500" />
                  <h3 className="font-medium text-sm text-gray-900">{t(item.name)}</h3>
                </div>
                <p className="text-xs text-gray-500 mt-1">{t(item.desc)}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/restaurant" className="btn-secondary">
            {t({ en: 'See Full Menu', hi: 'पूरा मेनू देखें' })}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
