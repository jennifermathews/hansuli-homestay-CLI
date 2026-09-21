import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { allRooms } from '../../data/rooms';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function RoomsPreview() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader
          title={t(translations.rooms.title)}
          subtitle={t(translations.rooms.subtitle)}
        />
        <div
          ref={ref}
          className={`flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {allRooms.map((room) => (
            <Link
              key={room.id}
              to="/rooms"
              className="flex-shrink-0 w-[280px] md:w-[320px] snap-start card group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    room.type === 'hotel'
                      ? 'bg-forest-700 text-white'
                      : 'bg-earth-500 text-white'
                  }`}>
                    {room.type === 'hotel' ? t(translations.rooms.hotelRooms) : t(translations.rooms.homestayRooms)}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-gray-900">{room.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{t(room.feature)}</p>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-forest-700 font-semibold">
                    <span className="text-xs text-gray-400">{t(translations.rooms.startingFrom)} </span>
                    ₹{room.pricing.roomOnly.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-gray-400">{t(translations.rooms.perNight)}</span>
                  </p>
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <Users className="w-3.5 h-3.5" />
                    {room.maxOccupancy}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/rooms" className="btn-secondary">
            {t(translations.common.viewAll)}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
