import { MessageCircle } from 'lucide-react';
import { openWhatsApp, buildGeneralEnquiry } from '../../utils/whatsapp';

export default function WhatsAppFab() {
  return (
    <button
      onClick={() => openWhatsApp(buildGeneralEnquiry())}
      className="fixed bottom-24 md:bottom-8 right-4 z-40 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center transition-all duration-300 hover:bg-green-400 hover:shadow-xl hover:scale-110 active:scale-95"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
