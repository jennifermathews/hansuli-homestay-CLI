import { Star, Quote, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Anwesha Mandal',
    rating: 5,
    text: {
      en: 'Overall experience is outstanding, from room service to food service, this property deserves a five star accommodation.',
      hi: 'समग्र अनुभव उत्कृष्ट है, रूम सर्विस से लेकर फूड सर्विस तक, यह प्रॉपर्टी पांच सितारा आवास की हकदार है।',
    },
  },
  {
    name: 'Suresh Wala',
    rating: 5,
    text: {
      en: 'My stay at Hansuli Hotel in Uttarakhand was nothing short of amazing! Nestled amidst the breathtaking hills, this hotel offers a perfect blend of comfort, hospitality, and scenic beauty. From the moment I arrived, I felt welcomed and at home.',
      hi: 'उत्तराखंड में हंसुली होटल में मेरा प्रवास अद्भुत से कम नहीं था! मनोरम पहाड़ियों के बीच बसा, यह होटल आराम, आतिथ्य और प्राकृतिक सौंदर्य का सही मिश्रण प्रदान करता है।',
    },
  },
  {
    name: 'Nagarajan R Durai',
    rating: 5,
    text: {
      en: 'The accommodation at Hansuli hotel was good. The rooms were very clean and one can get a picturesque view of Sari village and mount Chandrashila from here. It was calm, peaceful and safe. The food was also good. The service was very nice.',
      hi: 'हंसुली होटल में आवास अच्छा था। कमरे बहुत साफ थे और यहां से सारी गांव और चंद्रशिला पर्वत का मनोरम दृश्य देखा जा सकता है। यह शांत, शांतिपूर्ण और सुरक्षित था।',
    },
  },
];

const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/euRqpR4TnjrsPPGo6';

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-cream-100">
      <div className="container-app">
        <SectionHeader
          title={t(translations.testimonials.title)}
          subtitle={t(translations.testimonials.subtitle)}
        />

        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <span className="text-2xl font-bold text-gray-900">4.9</span>
          <span className="text-gray-500">
            {t({ en: 'on Google Reviews', hi: 'Google समीक्षाओं पर' })}
          </span>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {testimonials.map((review, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative">
              <Quote className="w-8 h-8 text-earth-200 absolute top-4 right-4" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{t(review.text)}</p>
              <div className="border-t border-gray-100 pt-3">
                <p className="font-medium text-sm text-gray-900">{review.name}</p>
                <p className="text-xs text-gray-400">
                  {t({ en: 'Google Review', hi: 'Google समीक्षा' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {t({ en: 'Read More Reviews on Google', hi: 'Google पर अधिक समीक्षाएं पढ़ें' })}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
