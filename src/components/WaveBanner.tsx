interface WaveBannerProps {
  title: string;
  subtitle: string;
}

export function WaveBanner({ title, subtitle }: WaveBannerProps) {
  return (
    <section className="relative w-full bg-brand-red text-white pt-10 pb-14 md:pt-12 md:pb-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
        <h1 className="font-display text-[34px] md:text-[42px] font-semibold uppercase leading-tight">
          {title}
        </h1>
        <p className="mt-2 text-white/90 text-[14px] md:text-[15px] max-w-2xl">
          {subtitle}
        </p>
      </div>

      {/* Wavy Bottom Edge */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-6 md:h-8 text-[var(--bg-main)] fill-current"
        aria-hidden="true"
      >
        <path d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z" />
      </svg>
    </section>
  );
}
