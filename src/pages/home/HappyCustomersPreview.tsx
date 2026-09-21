import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { happyCustomerMedia, type HappyCustomerMedia } from '../../data/happyCustomers';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const previewItems = happyCustomerMedia.slice(0, 6);

function MediaCard({ item, onClick }: { item: HappyCustomerMedia; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
    >
      {item.type === 'video' ? (
        <>
          <video
            src={item.url}
            className="w-full h-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="w-5 h-5 text-forest-700 ml-0.5" fill="currentColor" />
            </div>
          </div>
        </>
      ) : (
        <>
          <img
            src={item.url}
            alt="Happy guest"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </>
      )}
    </div>
  );
}

function LightboxModal({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  items: HappyCustomerMedia[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="max-w-4xl max-h-[85vh] w-full mx-4">
        {currentItem.type === 'video' ? (
          <video
            key={currentItem.id}
            src={currentItem.url}
            className="w-full h-full max-h-[85vh] object-contain rounded-lg"
            controls
            autoPlay
            playsInline
          />
        ) : (
          <img
            src={currentItem.url}
            alt="Happy guest"
            className="w-full h-full max-h-[85vh] object-contain rounded-lg"
          />
        )}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
        {currentIndex + 1} / {items.length}
      </div>
    </div>
  );
}

export default function HappyCustomersPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? previewItems.length - 1 : lightboxIndex - 1);
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === previewItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.happyCustomers.title)}
          subtitle={t(translations.happyCustomers.subtitle)}
        />

        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {previewItems.map((item, index) => (
            <MediaCard key={item.id} item={item} onClick={() => openLightbox(index)} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-6 py-3 bg-forest-700 text-white rounded-xl font-medium hover:bg-forest-800 transition-colors"
          >
            {t(translations.happyCustomers.viewAll)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          items={previewItems}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goToPrev}
          onNext={goToNext}
        />
      )}
    </section>
  );
}
