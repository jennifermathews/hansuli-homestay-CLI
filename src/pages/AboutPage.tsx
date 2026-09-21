import { Heart, Shield, Leaf, Home, Users, Star, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import HappyCustomersSection from './about/HappyCustomersSection';
import SEOHead from '../components/seo/SEOHead';

const values = [
  {
    icon: Heart,
    title: { en: 'Warm Hospitality', hi: 'गर्मजोशी भरी मेहमानवाज़ी' },
    desc: { en: 'Every guest is treated like family with genuine care and attention', hi: 'हर मेहमान को परिवार की तरह सच्ची देखभाल और ध्यान से व्यवहार किया जाता है' },
  },
  {
    icon: Shield,
    title: { en: 'Clean & Comfortable', hi: 'साफ और आरामदायक' },
    desc: { en: 'Spotless rooms with modern amenities for a worry-free stay', hi: 'चिंता-मुक्त ठहराव के लिए आधुनिक सुविधाओं के साथ बेदाग कमरे' },
  },
  {
    icon: Leaf,
    title: { en: 'Nature Conservation', hi: 'प्रकृति संरक्षण' },
    desc: { en: 'Committed to eco-friendly practices and preserving the natural beauty', hi: 'पर्यावरण-अनुकूल प्रथाओं और प्राकृतिक सुंदरता को संरक्षित करने के लिए प्रतिबद्ध' },
  },
  {
    icon: Home,
    title: { en: 'Authentic Experience', hi: 'प्रामाणिक अनुभव' },
    desc: { en: 'Experience genuine Himalayan village life and local culture', hi: 'वास्तविक हिमालयी ग्राम जीवन और स्थानीय संस्कृति का अनुभव करें' },
  },
  {
    icon: Users,
    title: { en: 'Local Community', hi: 'स्थानीय समुदाय' },
    desc: { en: 'Supporting the local village economy through sustainable tourism', hi: 'सतत पर्यटन के माध्यम से स्थानीय ग्राम अर्थव्यवस्था का समर्थन' },
  },
  {
    icon: Star,
    title: { en: 'Guest Safety', hi: 'अतिथि सुरक्षा' },
    desc: { en: 'CCTV surveillance, secure premises, and trained staff for peace of mind', hi: 'मन की शांति के लिए सीसीटीवी निगरानी, सुरक्षित परिसर और प्रशिक्षित कर्मचारी' },
  },
];

const timeline = [
  { year: '2015', event: { en: 'Hansuli Homestay founded by Lakhpat Singh', hi: 'लखपत सिंह द्वारा हंसुली होमस्टे की स्थापना' } },
  { year: '2016', event: { en: 'First guests welcomed, homestay rooms operational', hi: 'पहले मेहमानों का स्वागत, होमस्टे कमरे चालू' } },
  { year: '2018', event: { en: 'Himanshu Negi joins as Co-Founder, expansion begins', hi: 'हिमांशु नेगी सह-संस्थापक के रूप में शामिल, विस्तार शुरू' } },
  { year: '2020', event: { en: 'Hotel rooms added, restaurant fully operational', hi: 'होटल कमरे जोड़े गए, रेस्तरां पूरी तरह चालू' } },
  { year: '2023', event: { en: 'Trek packages launched, modern amenities upgraded', hi: 'ट्रेक पैकेज लॉन्च, आधुनिक सुविधाओं का उन्नयन' } },
  { year: '2025', event: { en: '10 years of hospitality, 9 room categories available', hi: '10 वर्ष मेहमानवाज़ी, 9 कमरा श्रेणियां उपलब्ध' } },
];

const hosts = [
  {
    name: 'Lakhpat Singh',
    role: translations.about.founder,
    experience: '12+',
    phone: '+91-9410776813',
    whatsapp: '919012505280',
    image: null,
  },
  {
    name: 'Himanshu Negi',
    role: translations.about.cofounderTitle,
    experience: '8+',
    phone: '+91-8449217741',
    whatsapp: '918449217741',
    image: '/about-us/himanshu-negi.jpeg',
  },
];

export default function AboutPage() {
  const { t } = useLanguage();
  const { ref: journeyRef, isVisible: journeyVisible } = useScrollAnimation();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation();
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimation();

  return (
    <>
      <SEOHead
        title="About Hansuli Homestay - Family-Run Since 2015 in Sari Village, Uttarakhand"
        description="Learn about Hansuli Homestay, a family-run Himalayan retreat in Sari Village near Chopta, Ukhimath, Rudraprayag. Founded in 2015 by Lakhpat Singh with 12+ years of hospitality experience. 9 room types, eco-friendly practices, warm Garhwali hospitality."
        path="/about"
      />
      <PageHero
        image="https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=1600"
        title={t(translations.about.title)}
        subtitle={t(translations.about.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div
            ref={journeyRef}
            className={`max-w-3xl mx-auto text-center ${journeyVisible ? 'animate-fade-in' : 'opacity-0'}`}
          >
            <h2 className="font-serif text-3xl text-gray-900 mb-6">
              {t({ en: 'Our Journey', hi: 'हमारी यात्रा' })}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">{t(translations.about.journey)}</p>
            <p className="text-gray-600 leading-relaxed">{t(translations.about.cofounder)}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <SectionHeader
            title={t(translations.hosts.title)}
            subtitle={t(translations.hosts.subtitle)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {hosts.map((host, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                <div className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-forest-100 bg-gray-100 flex items-center justify-center overflow-hidden">
                  {host.image ? (
                    <img src={host.image} alt={host.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-400 text-sm text-center px-2">Photo Coming Soon</span>
                  )}
                </div>
                <h3 className="font-serif text-2xl text-gray-900">{host.name}</h3>
                <p className="text-earth-500 font-medium">{t(host.role)}</p>
                <p className="text-sm text-gray-400 mt-1">
                  {host.experience} {t(translations.about.experience)}
                </p>
                <div className="flex items-center justify-center gap-3 mt-5">
                  <a
                    href={`tel:${host.phone}`}
                    className="flex items-center gap-1.5 text-forest-700 text-sm font-medium px-4 py-2.5 rounded-xl bg-forest-50 hover:bg-forest-100 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {t(translations.common.callNow)}
                  </a>
                  <a
                    href={`https://wa.me/${host.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-green-700 text-sm font-medium px-4 py-2.5 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div ref={valuesRef} className={valuesVisible ? 'animate-fade-in' : 'opacity-0'}>
            <SectionHeader title={t(translations.about.ourValues)} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-forest-700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{t(value.title)}</h3>
                      <p className="text-sm text-gray-500 mt-1">{t(value.desc)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-forest-700">
        <div className="container-app">
          <div ref={timelineRef} className={timelineVisible ? 'animate-fade-in' : 'opacity-0'}>
            <SectionHeader
              title={t({ en: 'Our Milestones', hi: 'हमारे मील के पत्थर' })}
              light
            />
            <div className="max-w-2xl mx-auto">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-4 pb-6 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-earth-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">{item.year}</span>
                    </div>
                    {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-white/20 mt-2" />}
                  </div>
                  <p className="text-white/80 text-sm pt-2.5">{t(item.event)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HappyCustomersSection />

      <section className="section-padding">
        <div className="container-app text-center max-w-2xl mx-auto">
          <SectionHeader title={t(translations.about.ourPromise)} />
          <div className="bg-cream-100 rounded-2xl p-8">
            <p className="font-serif text-2xl text-forest-700 italic">
              "{t(translations.hero.tagline)}"
            </p>
            <p className="text-gray-600 text-sm mt-4 leading-relaxed">
              {t({
                en: 'At Hansuli Homestay, we believe that hospitality goes beyond just providing accommodation. It is about creating connections, sharing stories over warm meals, and making every guest feel at home in the mountains.',
                hi: 'हंसुली होमस्टे में, हम मानते हैं कि मेहमानवाज़ी सिर्फ आवास प्रदान करने से परे है। यह कनेक्शन बनाने, गर्म भोजन के साथ कहानियां साझा करने और हर मेहमान को पहाड़ों में घर जैसा महसूस कराने के बारे में है।',
              })}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
