import { Helmet } from "react-helmet-async";
import { GlobalHeader } from "@/components/GlobalHeader";

const BRASS = "var(--brass)";
const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";

const LAVENDER_BORDER = "var(--bone)";
const PAPER = "var(--paper)";
const RULE = "var(--bone-wash)";

const CaseStudies = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PAPER }}>
      <Helmet>
        <title>Case studies — Hobson AI</title>
        <meta
          name="description"
          content="Examples of how Hobson is being used in real property work. Stories are being written up as the work happens."
        />
        <link rel="canonical" href="https://hobsonschoice.ai/learn/case-studies" />
        <meta property="og:title" content="Hobson case studies" />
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
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.24em]"
              style={{ color: BRASS }}
            >
              Learn <span style={{ color: BRASS, opacity: 0.5 }}>/</span> Case studies
            </p>
            <h1
              className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight"
              style={{ color: INK }}
            >
              Find the one that sounds like you.
            </h1>
            <p
              className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl mx-auto"
              style={{ color: MUTED }}
            >
              These aren't finished success stories — they're real partnerships
              underway.
            </p>
            <div className="mx-auto mt-8 h-px w-24" style={{ backgroundColor: RULE }} />
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 pt-20 pb-24">
          <div
            className="rounded-[20px] px-8 py-14 text-center"
            style={{
              backgroundColor: "var(--bone-wash)",
              border: "1px dashed var(--bone)",
            }}
          >
            <p
              className="font-serif text-2xl font-normal tracking-tight"
              style={{ color: INK }}
            >
              Nothing worth reading yet.
            </p>
            <p
              className="mt-4 text-[15px] leading-relaxed max-w-md mx-auto"
              style={{ color: MUTED }}
            >
              I'm writing these stories up as the work happens. Do come back —
              or tell me about your situation and I may well write the first one
              about it.
            </p>
            <a
              href="mailto:rochelle.t@hobsonschoice.ai?subject=Tell%20Hobson%20about%20my%20situation"
              className="mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: BRASS, color: "hsl(var(--primary-foreground))" }}
            >
              Tell me about your situation
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CaseStudies;
