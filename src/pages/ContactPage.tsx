import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Navigation, Clock, Car, Brain as Train, Plane } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { openWhatsApp, buildContactMessage } from '../utils/whatsapp';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import SocialMediaSection from '../components/ui/SocialMediaSection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEOHead from '../components/seo/SEOHead';

const transportHubs = [
  {
    icon: Train,
    name: { en: 'Nearest Railway Station', hi: 'निकटतम रेलवे स्टेशन' },
    detail: { en: 'Rishikesh (190 km)', hi: 'ऋषिकेश (190 किमी)' },
  },
  {
    icon: Plane,
    name: { en: 'Nearest Airport', hi: 'निकटतम हवाई अड्डा' },
    detail: { en: 'Jolly Grant, Dehradun (230 km)', hi: 'जॉली ग्रांट, देहरादून (230 किमी)' },
  },
  {
    icon: Car,
    name: { en: 'Nearest Bus Stand', hi: 'निकटतम बस अड्डा' },
    detail: { en: 'Ukhimath (15 km)', hi: 'उखीमठ (15 किमी)' },
  },
];

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(buildContactMessage({
      name: form.name,
      phone: form.phone,
      subject: form.subject || 'General Enquiry',
      message: form.message,
    }));
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: 'Hansuli Homestay',
    telephone: ['+91-9410776813', '+91-8449217741'],
    email: 'hansulihomestay@gmail.com',
    url: 'https://hansulihomestay.com/contact',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sari Village',
      addressLocality: 'Ukhimath',
      addressRegion: 'Uttarakhand',
      postalCode: '246469',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 30.5175393, longitude: 79.1336823 },
  };

  return (
    <>
      <SEOHead
        title="Contact Hansuli Homestay - Book Rooms in Sari Village, Ukhimath, Rudraprayag"
        description="Contact Hansuli Homestay in Sari Village, Ukhimath, Rudraprayag. Call +91-9410776813, WhatsApp +91-9012505280, or email hansulihomestay@gmail.com. Get directions from Delhi, Rishikesh, Dehradun. Nearest bus stand: Ukhimath (15km)."
        path="/contact"
        structuredData={[contactSchema]}
      />
      <PageHero
        image="https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=1600"
        title={t(translations.contact.title)}
        subtitle={t(translations.contact.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-12">
            <a
              href="https://wa.me/919012505280"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl p-5 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Lakhpat Singh - WhatsApp</p>
                <p className="text-sm text-gray-500">+91-9012505280</p>
              </div>
            </a>

            <a
              href="tel:+919410776813"
              className="flex items-center gap-4 bg-forest-50 border border-forest-200 rounded-2xl p-5 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-forest-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Lakhpat Singh - {t(translations.common.callNow)}</p>
                <p className="text-sm text-gray-500">+91-9410776813</p>
              </div>
            </a>

            <a
              href="tel:+918449217741"
              className="flex items-center gap-4 bg-forest-50 border border-forest-200 rounded-2xl p-5 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-forest-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Himanshu Negi - {t(translations.common.callNow)}</p>
                <p className="text-sm text-gray-500">+91-8449217741</p>
              </div>
            </a>

            <a
              href="mailto:hansulihomestay@gmail.com"
              className="flex items-center gap-4 bg-earth-50 border border-earth-200 rounded-2xl p-5 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-earth-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{t(translations.common.email)}</p>
                <p className="text-sm text-gray-500">hansulihomestay@gmail.com</p>
              </div>
            </a>
          </div>

          <div
            ref={formRef}
            className={`max-w-2xl mx-auto ${formVisible ? 'animate-fade-in' : 'opacity-0'}`}
          >
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h3 className="font-serif text-xl text-gray-900 mb-2">
                {t({ en: 'Send us a Message', hi: 'हमें संदेश भेजें' })}
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                {t({ en: 'Your message will be sent via WhatsApp for a quick response', hi: 'त्वरित प्रतिक्रिया के लिए आपका संदेश WhatsApp के माध्यम से भेजा जाएगा' })}
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder={t(translations.contact.name)}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field"
                    required
                  />
                  <input
                    type="tel"
                    placeholder={t(translations.contact.phone)}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="input-field"
                  />
                </div>
                <input
                  type="email"
                  placeholder={t(translations.contact.email)}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                />
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="input-field"
                >
                  <option value="">{t(translations.contact.subject)}</option>
                  <option value="Booking Enquiry">{t(translations.contact.subjectOptions.booking)}</option>
                  <option value="Trek Enquiry">{t(translations.contact.subjectOptions.trek)}</option>
                  <option value="General Enquiry">{t(translations.contact.subjectOptions.general)}</option>
                  <option value="Feedback">{t(translations.contact.subjectOptions.feedback)}</option>
                </select>
                <textarea
                  placeholder={t(translations.contact.message)}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-field"
                  rows={4}
                  required
                />
                <button type="submit" className="btn-whatsapp w-full py-3.5">
                  <MessageCircle className="w-5 h-5" />
                  {t(translations.contact.send)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <SectionHeader title={t(translations.contact.address)} />
          <div
            ref={mapRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto ${
              mapVisible ? 'animate-fade-in' : 'opacity-0'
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
                title="Hansuli Homestay Location Map - Sari Village, Ukhimath, Rudraprayag"
              />
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Hansuli Homestay</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Vill Sari, Post Sari, Ukhimath, Rudraprayag District, Uttarakhand 246469, India
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    {t({ en: 'Check-in / Check-out: 12:00 PM', hi: 'चेक-इन / चेक-आउट: दोपहर 12:00 बजे' })}
                  </p>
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

              <div className="space-y-2">
                <h3 className="font-serif text-lg text-gray-900">
                  {t({ en: 'Nearest Transport Hubs', hi: 'निकटतम परिवहन केंद्र' })}
                </h3>
                {transportHubs.map((hub, i) => {
                  const Icon = hub.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <Icon className="w-4 h-4 text-forest-700 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-700">{t(hub.name)}</p>
                      </div>
                      <p className="text-sm text-forest-700 font-medium">{t(hub.detail)}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <SectionHeader title={t(translations.contact.howToReach)} />
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 border border-gray-100">
            <div className="space-y-4">
              {[
                {
                  from: { en: 'From Delhi', hi: 'दिल्ली से' },
                  desc: { en: 'Delhi → Haridwar → Rishikesh → Devprayag → Rudraprayag → Ukhimath → Sari Village (430 km, 12-14 hrs by road)', hi: 'दिल्ली → हरिद्वार → ऋषिकेश → देवप्रयाग → रुद्रप्रयाग → उखीमठ → सारी गांव (430 किमी, सड़क मार्ग से 12-14 घंटे)' },
                },
                {
                  from: { en: 'From Rishikesh', hi: 'ऋषिकेश से' },
                  desc: { en: 'Rishikesh → Devprayag → Rudraprayag → Ukhimath → Sari Village (190 km, 7-8 hrs by road)', hi: 'ऋषिकेश → देवप्रयाग → रुद्रप्रयाग → उखीमठ → सारी गांव (190 किमी, सड़क मार्ग से 7-8 घंटे)' },
                },
                {
                  from: { en: 'From Dehradun', hi: 'देहरादून से' },
                  desc: { en: 'Dehradun → Rishikesh → Devprayag → Rudraprayag → Ukhimath → Sari Village (230 km, 9-10 hrs by road)', hi: 'देहरादून → ऋषिकेश → देवप्रयाग → रुद्रप्रयाग → उखीमठ → सारी गांव (230 किमी, सड़क मार्ग से 9-10 घंटे)' },
                },
              ].map((route, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-gray-900">{t(route.from)}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{t(route.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SocialMediaSection />
    </>
  );
}
