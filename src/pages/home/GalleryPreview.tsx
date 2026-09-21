import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { galleryImages } from '../../data/gallery';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function GalleryPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const previewImages = galleryImages.slice(0, 6);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeader
          title={t(translations.gallery.title)}
          subtitle={t(translations.gallery.subtitle)}
        />
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {previewImages.map((img, i) => (
            <Link
              key={img.id}
              to="/gallery"
              className={`relative rounded-2xl overflow-hidden group ${
                i === 0 ? 'col-span-2 row-span-2 h-64 md:h-80' : 'h-32 md:h-40'
              }`}
            >
              <img
                src={img.url}
                alt={t(img.alt)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/gallery" className="btn-secondary">
            {t(translations.common.viewAll)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
