import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({ title, subtitle, centered = true, light = false }: Props) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`mb-8 md:mb-12 ${centered ? 'text-center' : ''} ${
        isVisible ? 'animate-slide-up' : 'opacity-0'
      }`}
    >
      <h2 className={`section-title ${light ? 'text-white' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${centered ? 'mx-auto' : ''} ${light ? 'text-white/70' : ''}`}>
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full ${light ? 'bg-earth-400' : 'bg-earth-400'} ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
