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
            I show you the supporting paper, the clause and the page, so you can check the answer for yourself.
          </p>
          <div className="mt-10 max-w-lg rounded-2xl border border-statement-rule bg-gradient-to-br from-statement via-statement to-statement-end p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-plum">Why accuracy comes first</p>
            <h3 className="mt-4 text-balance text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
              Because I get the facts right, I can be trusted with the work.
            </h3>
            <ol className="mt-7 border-t border-statement-rule pt-7">
              {[
                { title: "Every fact, from the source", text: "Each date, rent and clause is read from your papers and tied to the page it came from." },
                { title: "One accurate record", text: "Those facts are connected into a dependable picture of each property, kept current as papers arrive." },
                { title: "Work I can take on", text: "From that record I prepare rent reviews, renewals and key dates, not just the next answer.", final: true },
              ].map((step, index, steps) => (
                <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < steps.length - 1 && (
                    <span aria-hidden="true" className="absolute left-4 top-8 h-full w-px -translate-x-1/2 bg-statement-rule" />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${step.final ? "bg-primary text-primary-foreground" : "border border-statement-rule bg-background text-plum"}`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold leading-snug text-foreground">{step.title}</span>
                    <span className="mt-1 block text-base leading-relaxed text-muted-foreground">{step.text}</span>
                  </span>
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