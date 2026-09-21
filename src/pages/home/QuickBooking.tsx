import { useState } from 'react';
import { Calendar, Users, Search } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import { openWhatsApp, buildBookingMessage } from '../../utils/whatsapp';

export default function QuickBooking() {
  const { t } = useLanguage();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = () => {
    openWhatsApp(
      buildBookingMessage({ checkIn, checkOut, guests })
    );
  };

  return (
    <section id="quick-booking" className="relative -mt-12 md:-mt-16 z-20 container-app">
      <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {t(translations.quickBooking.checkIn)}
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={today}
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {t(translations.quickBooking.checkOut)}
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn || today}
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              {t(translations.quickBooking.guests)}
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="input-field"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {t(translations.rooms.persons)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={handleSubmit} className="btn-primary w-full py-3">
              <Search className="w-4 h-4" />
              {t(translations.quickBooking.checkAvailability)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
