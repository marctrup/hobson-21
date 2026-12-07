import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CalendarDays, Clock3, Workflow } from "lucide-react";
import { GlobalHeader } from "@/components/GlobalHeader";

const BRASS = "var(--brass)";
const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";
const PAPER = "var(--paper)";
const RULE = "var(--bone-wash)";

const CaseStudies = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PAPER }}>
      <Helmet>
        <title>Case studies — Hobson AI</title>
        <meta
          name="description"
          content="See how Hobson coordinates property administration around existing documents, processes and systems."
        />
        <link rel="canonical" href="https://hobsonschoice.ai/learn/case-studies" />
        <meta property="og:title" content="Hobson case studies" />
        <meta property="og:description" content="See how Hobson coordinates property administration around existing documents, processes and systems." />
        <meta property="og:url" content="https://hobsonschoice.ai/learn/case-studies" />
        <meta property="og:type" content="website" />
      </Helmet>
      <GlobalHeader />

      <main className="flex-1">
        <section
          style={{
            backgroundColor: "var(--bone-wash)",
            borderBottom: `1px solid hsl(var(--highlight-colour) / 0.2)`,
          }}
        >
          <div className="mx-auto max-w-3xl px-6 pt-6 pb-12 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: BRASS }}>
              Learn <span style={{ color: BRASS, opacity: 0.5 }}>/</span> Case studies
            </p>
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight" style={{ color: INK }}>
              Find the one that sounds like you.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl mx-auto" style={{ color: MUTED }}>
              A closer look at the property work Hobson is being designed to coordinate.
            </p>
            <div className="mx-auto mt-8 h-px w-24" style={{ backgroundColor: RULE }} />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <Link
            to="/learn/case-studies/new-letting-less-administration"
            className="group block overflow-hidden rounded-[24px] border border-bone bg-background shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label="Read A new lease. Less administration."
          >
            <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-bone px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em]" style={{ color: MUTED }}>
                    Commercial property
                  </span>
                  <span className="inline-flex items-center rounded-full border border-bone px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em]" style={{ color: MUTED }}>
                    Workflow design
                  </span>
                </div>
                <h2 className="mt-6 font-serif text-3xl sm:text-4xl font-normal leading-tight tracking-tight" style={{ color: INK }}>
                  A new lease.<br />Less administration.
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-7" style={{ color: MUTED }}>
                  How a commercial property asset management business could turn a manual new letting process into one coordinated workflow — without replacing QUBE.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-bone pt-5 text-sm font-medium">
                  <span className="text-primary">Read the case study</span>
                  <ArrowRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
              <div className="flex flex-col justify-center border-t border-bone p-7 sm:p-10 lg:border-l lg:border-t-0" style={{ backgroundColor: "var(--bone-wash)" }}>
                <Workflow className="h-6 w-6 text-primary" />
                <p className="mt-6 font-serif text-4xl font-normal tracking-tight" style={{ color: BRASS }}>45 minutes</p>
                <p className="mt-2 text-sm leading-6" style={{ color: MUTED }}>Existing administration for every new letting.</p>
                <div className="my-6 h-px" style={{ backgroundColor: "var(--bone)" }} />
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-6" style={{ color: INK }}>
                    <strong>78 hours</strong> of potential annual time saving, subject to pilot validation.
                  </p>
                </div>
                <div className="mt-3 flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-6" style={{ color: INK }}>
                    <strong>10 working days</strong> of potential annual savings.
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </section>
      </main>
    </div>
  );
};

export default CaseStudies;
