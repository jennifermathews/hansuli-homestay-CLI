import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const hosts = [
  {
    name: 'Lakhpat Singh',
    role: translations.about.founder,
    experience: '12+',
    phone: '+91-9410776813',
    whatsapp: '919012505280',
    image: null,
    message: {
      en: 'I am passionate about hospitality and nature-based travel. Hosting guests gives me joy, especially when I can help them experience peaceful mountain life, scenic views, and local culture.',
      hi: 'मुझे आतिथ्य और प्रकृति-आधारित यात्रा का शौक है। मेहमानों की मेजबानी मुझे खुशी देती है, खासकर जब मैं उन्हें शांतिपूर्ण पहाड़ी जीवन, सुंदर दृश्य और स्थानीय संस्कृति का अनुभव कराने में मदद कर सकता हूं।',
    },
  },
  {
    name: 'Himanshu Negi',
    role: translations.about.cofounderTitle,
    experience: '8+',
    phone: '+91-8449217741',
    whatsapp: '918449217741',
    image: '/about-us/himanshu-negi.jpeg',
    message: {
      en: 'Together with Lakhpat Singh, we are committed to providing quality service, a peaceful environment, and a homely atmosphere for every guest who visits Hansuli.',
      hi: 'लखपत सिंह के साथ मिलकर, हम हंसुली आने वाले हर मेहमान को गुणवत्तापूर्ण सेवा, शांतिपूर्ण वातावरण और घर जैसा माहौल प्रदान करने के लिए प्रतिबद्ध हैं।',
    },
  },
];

export default function HostsSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.hosts.title)}
          subtitle={t(translations.hosts.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {hosts.map((host, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-forest-100 bg-gray-100 flex items-center justify-center overflow-hidden">
                {host.image ? (
                  <img src={host.image} alt={host.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-xs text-center px-2">Photo Coming Soon</span>
                )}
              </div>
              <h3 className="font-serif text-xl text-gray-900">{host.name}</h3>
              <p className="text-earth-500 text-sm font-medium">{t(host.role)}</p>
              <p className="text-xs text-gray-400 mt-1">
                {host.experience} {t(translations.about.experience)}
              </p>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{t(host.message)}</p>
              <div className="flex items-center justify-center gap-3 mt-4">
                <a
                  href={`tel:${host.phone}`}
                  className="flex items-center gap-1.5 text-forest-700 text-xs font-medium px-3 py-2 rounded-lg bg-forest-50 hover:bg-forest-100 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {t(translations.common.callNow)}
                </a>
                <a
                  href={`https://wa.me/${host.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-green-700 text-xs font-medium px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
