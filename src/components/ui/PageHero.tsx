interface Props {
  image: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ image, title, subtitle }: Props) {
  return (
    <section className="page-hero">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="page-hero-overlay" />
      <div className="relative z-10 container-app pb-8 md:pb-12">
        <h1 className="text-3xl md:text-5xl text-white font-serif animate-slide-up">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/80 text-sm md:text-base mt-2 max-w-lg animate-slide-up animate-delay-100">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
