export const AudienceStrip = () => {
  return (
    <section className="py-10 sm:py-14 bg-background" aria-labelledby="audience-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            id="audience-heading"
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint mb-3"
          >
            Who I work for
          </h2>
          <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight leading-snug">
            I provide AI assistance to operators, occupiers and owners of real estate.
          </p>
        </div>
      </div>
    </section>
  );
};
