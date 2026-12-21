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
          <div className="mt-8 max-w-lg space-y-6 border-t border-border pt-6">
            <div>
              <h3 className="text-base font-semibold text-foreground">More than a chat with your files.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Thinking “isn’t this just Copilot with my files?” I connect your property papers, show the evidence behind my answers and take on ongoing work — not just the next question.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Preparation is mine. The decision is yours.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                I prepare the work for your approval. Nothing goes out without your say-so.
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <EvidenceDemo />
        </div>
      </div>
    </div>
  </section>
);