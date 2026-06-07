type PageBannerProps = {
  title: string;
  subtitle: string;
};

export default function PageBanner({ title, subtitle }: PageBannerProps) {
  return (
    <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 bg-mix overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 20% 50%, rgba(37,99,235,0.4) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 50%, rgba(16,185,129,0.35) 0%, transparent 60%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          {title}
        </h1>
        <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
