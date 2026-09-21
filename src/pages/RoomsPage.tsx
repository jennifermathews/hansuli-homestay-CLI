import { useState } from 'react';
import { Users, ChevronDown, ChevronUp, MessageCircle, Bed, Eye, Coffee, Droplets, Zap, BellRing, Luggage, Fan, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { hotelRooms, homestayRooms, roomFaqs, type Room } from '../data/rooms';
import { openWhatsApp, buildRoomBookingMessage, buildBookingMessage } from '../utils/whatsapp';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEOHead from '../components/seo/SEOHead';

const amenityIcons: Record<string, typeof Bed> = {
  'King Size Bed': Bed,
  'King + Single Bed': Bed,
  'Panoramic Window': Eye,
  'Balcony': Eye,
  'Tea/Coffee Maker': Coffee,
  'Geyser': Droplets,
  'Room Service': BellRing,
  'Power Backup': Zap,
  'Outdoor Dining': Fan,
};

function ImageGallery({ images, name }: { images: string[]; name: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3">
      <div className="relative h-52 md:h-64 overflow-hidden rounded-t-2xl">
        <img
          src={images[currentIndex]}
          alt={`${name} - Image ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 px-1 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden transition-all ${
                idx === currentIndex ? 'ring-2 ring-forest-600 ring-offset-1' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${name} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function RoomCard({ room }: { room: Room }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card-elevated">
      <div className="relative">
        <ImageGallery images={room.images} name={room.name} />
        <div className="absolute top-3 left-3 z-10">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            room.type === 'hotel' ? 'bg-forest-700 text-white' : 'bg-earth-500 text-white'
          }`}>
            {room.type === 'hotel' ? t(translations.rooms.hotelRooms) : t(translations.rooms.homestayRooms)}
          </span>
        </div>
        <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
          <Users className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-xs font-medium text-gray-700">
            {room.maxOccupancy} {t(translations.rooms.persons)}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-xl text-gray-900">{room.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{t(room.feature)}</p>
        <p className="text-sm text-gray-600 mt-3 leading-relaxed">{t(room.description)}</p>

        <div className="grid grid-cols-3 gap-2 mt-4 p-3 bg-gray-50 rounded-xl">
          <div className="text-center">
            <p className="text-xs text-gray-400">{t(translations.rooms.roomOnly)}</p>
            <p className="text-base font-semibold text-gray-900">₹{room.pricing.roomOnly.toLocaleString()}</p>
          </div>
          <div className="text-center border-x border-gray-200">
            <p className="text-xs text-gray-400">{t(translations.rooms.withBreakfast)}</p>
            <p className="text-base font-semibold text-forest-700">₹{room.pricing.withBreakfast.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">{t(translations.rooms.withMeals)}</p>
            <p className="text-base font-semibold text-earth-600">₹{room.pricing.withMeals.toLocaleString()}</p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm text-forest-700 font-medium mt-3 hover:text-forest-600 transition-colors"
        >
          {t(translations.rooms.amenities)}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="mt-3 grid grid-cols-2 gap-2 animate-slide-up">
            {room.amenities.map((amenity) => {
              const Icon = amenityIcons[amenity] || Luggage;
              return (
                <div key={amenity} className="flex items-center gap-2 text-xs text-gray-600">
                  <Icon className="w-3.5 h-3.5 text-forest-600" />
                  {amenity}
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={() => openWhatsApp(buildRoomBookingMessage(room.name, room.type))}
          className="btn-whatsapp w-full mt-4"
        >
          <MessageCircle className="w-4 h-4" />
          {t(translations.rooms.bookRoom)}
        </button>
      </div>
    </div>
  );
}

function BookingForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '', phone: '', room: '', checkIn: '', checkOut: '', guests: '2', mealPlan: '', requests: '',
  });

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(buildBookingMessage({
      name: form.name,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: Number(form.guests),
      roomPreference: form.room,
      mealPlan: form.mealPlan,
      specialRequests: form.requests,
    }));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-serif text-xl text-gray-900 mb-4">{t(translations.rooms.bookingEnquiry)}</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="text" placeholder={t(translations.contact.name)} value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
        <input type="tel" placeholder={t(translations.contact.phone)} value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
        <select value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} className="input-field">
          <option value="">{t({ en: 'Select Room', hi: 'कमरा चुनें' })}</option>
          {[...hotelRooms, ...homestayRooms].map((r) => (
            <option key={r.id} value={r.name}>{r.name} - {t(r.feature)}</option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-3">
          <input type="date" value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} min={today} className="input-field" />
          <input type="date" value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} min={form.checkIn || today} className="input-field" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="input-field">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {t(translations.rooms.persons)}</option>
            ))}
          </select>
          <select value={form.mealPlan} onChange={(e) => setForm({ ...form, mealPlan: e.target.value })} className="input-field">
            <option value="">{t({ en: 'Meal Plan', hi: 'भोजन योजना' })}</option>
            <option value="Room Only">{t(translations.rooms.roomOnly)}</option>
            <option value="With Breakfast">{t(translations.rooms.withBreakfast)}</option>
            <option value="With Meals">{t(translations.rooms.withMeals)}</option>
          </select>
        </div>
        <textarea placeholder={t({ en: 'Special Requests', hi: 'विशेष अनुरोध' })} value={form.requests}
          onChange={(e) => setForm({ ...form, requests: e.target.value })} className="input-field" rows={3} />
        <button type="submit" className="btn-whatsapp w-full">
          <MessageCircle className="w-4 h-4" />
          {t(translations.rooms.bookRoom)}
        </button>
      </form>
    </div>
  );
}

function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={isVisible ? 'animate-fade-in' : 'opacity-0'}>
      <SectionHeader title={t(translations.rooms.faq)} />
      <div className="max-w-2xl mx-auto space-y-2">
        {roomFaqs.map((faq, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-sm font-medium text-gray-900">{t(faq.q)}</span>
              {openIndex === i ? (
                <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
              )}
            </button>
            {openIndex === i && (
              <div className="px-5 pb-4 animate-slide-up">
                <p className="text-sm text-gray-600">{t(faq.a)}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RoomsPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<'hotel' | 'homestay'>('hotel');

  const rooms = tab === 'hotel' ? hotelRooms : homestayRooms;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: roomFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q.en,
      acceptedAnswer: { '@type': 'Answer', text: faq.a.en },
    })),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hansulihomestay.com/' },
      { '@type': 'ListItem', position: 2, name: 'Rooms & Stays', item: 'https://hansulihomestay.com/rooms' },
    ],
  };

  return (
    <>
      <SEOHead
        title="Rooms & Stays - Hotel Rooms from ₹3,499 & Homestay from ₹1,400 in Sari Village"
        description="Book comfortable hotel rooms (₹3,499-₹5,500) and budget homestay rooms (₹1,400-₹2,700) at Hansuli Homestay in Sari Village, Ukhimath, Rudraprayag. Mountain views, attached bathrooms, balconies, free parking. Near Deoria Tal & Chopta."
        path="/rooms"
        image="/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.18.jpeg"
        structuredData={[faqSchema, breadcrumb]}
      />
      <PageHero
        image="/rooms-iamges-repos/GulbandLuxury_RoomwithAttachedBathroom_/WhatsApp_Image_2026-02-13_at_17.14.18.jpeg"
        title={t(translations.rooms.title)}
        subtitle={t(translations.rooms.subtitle)}
      />

      <section className="section-padding">
        <div className="container-app">
          <div className="flex items-center justify-center gap-2 mb-8">
            <button
              onClick={() => setTab('hotel')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                tab === 'hotel'
                  ? 'bg-forest-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(translations.rooms.hotelRooms)}
            </button>
            <button
              onClick={() => setTab('homestay')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                tab === 'homestay'
                  ? 'bg-earth-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t(translations.rooms.homestayRooms)}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-app max-w-2xl">
          <BookingForm />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <FaqSection />
        </div>
      </section>
    </>
  );
}
