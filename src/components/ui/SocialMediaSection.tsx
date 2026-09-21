import { Instagram, Facebook, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from './SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const socialLinks = {
  instagram: 'https://www.instagram.com/hansulihomestay',
  facebook: 'https://www.facebook.com/hansulihomestay',
};

export default function SocialMediaSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeader
          title={t({ en: 'Follow Us', hi: 'हमें फॉलो करें' })}
          subtitle={t({
            en: 'Stay connected and see our latest updates',
            hi: 'जुड़े रहें और हमारे नवीनतम अपडेट देखें',
          })}
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 p-4 flex items-center gap-3">
              <Instagram className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">Instagram</span>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1.5 text-white/90 text-sm hover:text-white transition-colors"
              >
                @hansulihomestay
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="p-4">
              <iframe
                src="https://www.instagram.com/hansulihomestay/embed"
                className="w-full border-0"
                height="400"
                scrolling="no"
                title="Instagram Feed"
                loading="lazy"
              />
            </div>
            <div className="px-4 pb-4">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
                {t({ en: 'Follow on Instagram', hi: 'Instagram पर फॉलो करें' })}
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#1877F2] p-4 flex items-center gap-3">
              <Facebook className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">Facebook</span>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1.5 text-white/90 text-sm hover:text-white transition-colors"
              >
                Hansuli Homestay
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="p-4">
              <iframe
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fhansulihomestay&tabs=timeline&width=500&height=400&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true"
                className="w-full border-0"
                height="400"
                scrolling="no"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Facebook Feed"
                loading="lazy"
              />
            </div>
            <div className="px-4 pb-4">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#1877F2] text-white font-medium rounded-xl hover:bg-[#166FE5] transition-colors"
              >
                <Facebook className="w-5 h-5" />
                {t({ en: 'Follow on Facebook', hi: 'Facebook पर फॉलो करें' })}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
