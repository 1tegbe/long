interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-hero-grid text-white py-16 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center rounded-full bg-[#60A5FA]/15 border border-[#60A5FA]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mb-4">
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
