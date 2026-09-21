import { useLanguage } from '../../context/LanguageContext';

interface Props {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export default function LanguageToggle({ variant = 'dark', compact = false }: Props) {
  const { lang, toggleLang } = useLanguage();

  const baseClasses = compact ? 'h-7 rounded-full' : 'h-8 rounded-full';
  const bgClasses =
    variant === 'light'
      ? 'bg-white/20 border border-white/30'
      : 'bg-gray-100 border border-gray-200';

  return (
    <button
      onClick={toggleLang}
      className={`${baseClasses} ${bgClasses} flex items-center transition-all duration-300 active:scale-95 overflow-hidden relative`}
      aria-label="Toggle language"
    >
      <div className="flex items-center relative">
        <span
          className={`${compact ? 'px-2 text-[10px]' : 'px-3 text-xs'} font-semibold z-10 transition-colors duration-300 ${
            lang === 'en'
              ? variant === 'light'
                ? 'text-forest-700'
                : 'text-white'
              : variant === 'light'
              ? 'text-white/70'
              : 'text-gray-500'
          }`}
        >
          EN
        </span>
        <span
          className={`${compact ? 'px-2 text-[10px]' : 'px-3 text-xs'} font-semibold z-10 transition-colors duration-300 ${
            lang === 'hi'
              ? variant === 'light'
                ? 'text-forest-700'
                : 'text-white'
              : variant === 'light'
              ? 'text-white/70'
              : 'text-gray-500'
          }`}
        >
          HI
        </span>
      </div>
      <div
        className={`absolute top-0.5 bottom-0.5 ${compact ? 'w-7' : 'w-9'} rounded-full transition-all duration-300 ${
          variant === 'light' ? 'bg-white/30' : 'bg-forest-700'
        } ${lang === 'hi' ? (compact ? 'left-7' : 'left-9') : 'left-0.5'}`}
      />
    </button>
  );
}
