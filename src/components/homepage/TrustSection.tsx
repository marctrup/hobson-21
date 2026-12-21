import { EvidenceDemo } from "@/components/homepage/EvidenceDemo";

export const TrustSection = () => (
  <section aria-labelledby="trust-heading" className="bg-background py-16 sm:py-20 lg:py-24">
    <div className="container mx-auto px-4">
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Trust, from the source</p>
          <h2 id="trust-heading" className="mt-4 max-w-lg text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Don’t just take my word for it.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            I show you the supporting paper, the clause and the page — so you can check the answer for yourself.
          </p>
          <div className="mt-10 max-w-lg rounded-2xl border border-border bg-wash p-6 sm:p-8">
            <p className="text-xl font-medium italic leading-snug text-muted-foreground sm:text-2xl">
              Thinking “isn’t this just Copilot with my files?”
            </p>
            <h3 className="mt-5 text-balance text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
              More than a chat with your files.
            </h3>
            <ol className="mt-7 space-y-5 border-t border-border pt-7">
              {[
                "I connect your property papers",
                "show the evidence behind my answers",
                "and take on ongoing work — not just the next question.",
              ].map((line, index) => (
                <li key={line} className="flex items-start gap-4">
                  <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                    {index + 1}
                  </span>
                  <span className="text-lg font-medium leading-snug text-foreground">{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="min-w-0">
          <EvidenceDemo />
        </div>
      </div>
    </div>
  </section>
);