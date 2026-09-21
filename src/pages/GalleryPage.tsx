import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { galleryImages, type GalleryImage } from '../data/gallery';
import PageHero from '../components/ui/PageHero';
import SEOHead from '../components/seo/SEOHead';

type Category = 'all' | GalleryImage['category'];

const categories: { key: Category; label: { en: string; hi: string } }[] = [
  { key: 'all', label: translations.gallery.all },
  { key: 'property', label: translations.gallery.property },
  { key: 'views', label: translations.gallery.views },
  { key: 'food', label: translations.gallery.food },
  { key: 'trekking', label: translations.gallery.trekking },
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigate = (dir: -1 | 1) => {
    if (lightboxIndex === null) return;
    const next = lightboxIndex + dir;
    if (next >= 0 && next < filtered.length) {
      setLightboxIndex(next);
    }
  };

  return (
    <>
      <SEOHead
        title="Photo Gallery - Hansuli Homestay Rooms, Mountain Views & Treks in Sari Village"
        description="Browse photos of Hansuli Homestay in Sari Village, Ukhimath - hotel rooms, homestay rooms, mountain views, Garhwali food, Deoria Tal trek, Tungnath temple, and Chandrashila peak. See what awaits you near Chopta, Rudraprayag."
        path="/gallery"
      />
      <PageHero
        image="https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1600"
        title={t(translations.gallery.title)}
        subtitle={t(translations.gallery.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-8 pb-1">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.key
                    ? 'bg-forest-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((img, i) => (
              <button
                key={img.id}
                onClick={() => openLightbox(i)}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                  i % 5 === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={img.url}
                  alt={t(img.alt)}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    i % 5 === 0 ? 'h-64 md:h-80' : 'h-32 md:h-40'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {lightboxIndex > 0 && (
            <button
              onClick={() => navigate(-1)}
              className="absolute left-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <img
            src={filtered[lightboxIndex].url.replace('w=800', 'w=1200')}
            alt={t(filtered[lightboxIndex].alt)}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
          />

          {lightboxIndex < filtered.length - 1 && (
            <button
              onClick={() => navigate(1)}
              className="absolute right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div className="absolute bottom-4 text-center text-white/60 text-sm">
            {lightboxIndex + 1} / {filtered.length}
          </div>
        </div>
      )}
    </>
  );
}
