import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  FileText,
  FileCheck2,
  Layers3,
  Menu,
  MessageCircle,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import { SimpleButton } from "@/components/ui/simple-button";
import hobsonSaluting from "@/assets/hobson-saluting.png.asset.json";
import { MarketingEmailEntry } from "./MarketingEmailEntry";
import { MarketingWorkspace, MARKETING_SAMPLE_ENTRIES } from "./MarketingWorkspace";


const benefits = [
  { icon: Layers3, title: "Reads papers together", text: "Leases, variations and related rights are understood as one connected history." },
  { icon: Clock3, title: "Builds the timeline", text: "Earlier, current and future arrangements become clear at a glance." },
  { icon: FileCheck2, title: "Answers with sources", text: "Every answer can lead back to the document and passage behind it." },
  { icon: MessageCircle, title: "Ready for questions", text: "Ask about the Unit, its occupancy or what needs checking next." },
];

const PrototypeMarketing = () => {
  const [emailEntryOpen, setEmailEntryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sampleStarted, setSampleStarted] = useState(false);

  const showSample = () => {
    setSampleStarted(true);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      document.getElementById("sample-unit")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Try Hobson free with your property documents | Hobson AI</title>
        <meta name="description" content="Choose the documents for one property Unit, explore Hobson’s clear occupancy timeline and arrange a full demonstration with your own papers." />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:title" content="Try Hobson free with your property documents" />
        <meta property="og:description" content="Start with one Unit. See how Hobson turns connected property papers into a clear occupancy story you can question." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hobsonschoice.ai/prototype-marketing" />
        <meta property="og:site_name" content="Hobson AI" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Try Hobson free with your property documents" />
        <meta name="twitter:description" content="One Unit’s papers, connected into a clear occupancy story. Explore the sample and arrange a full demonstration." />
        <link rel="canonical" href="https://hobsonschoice.ai/prototype-marketing" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Try Hobson free with your property documents",
            description: "Explore how Hobson connects one Unit’s property documents into an evidence-backed occupancy timeline.",
            url: "https://hobsonschoice.ai/prototype-marketing",
            about: { "@type": "SoftwareApplication", name: "Hobson AI", applicationCategory: "BusinessApplication" },
          })}
        </script>
      </Helmet>

      <header className="sticky top-0 z-50 border-b bg-background" role="banner">
        <div className="container mx-auto flex max-w-[1440px] items-center justify-between px-4 py-1 sm:px-6">
          <Link to="/" aria-label="Hobson home" onClick={() => setMobileOpen(false)}>
            <img src="/hobson-logo.png" alt="Hobson AI" className="h-[59px] w-auto" />
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Try Hobson navigation">
            <a href="#how-it-works" className="text-sm font-medium text-foreground transition-colors hover:text-primary">How it works</a>
            <a href="#why-hobson" className="text-sm font-medium text-foreground transition-colors hover:text-primary">Why Hobson</a>
            <a href="#sample-unit" className="text-sm font-medium text-foreground transition-colors hover:text-primary">Example</a>
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <SimpleButton asChild variant="outline" className="rounded-xl border-primary text-primary hover:text-primary">
              <Link to="/contact">Arrange a full demo</Link>
            </SimpleButton>
            <SimpleButton asChild className="rounded-xl">
              <a href="#how-it-works">Try Hobson free</a>
            </SimpleButton>
          </div>
          <SimpleButton
            variant="ghost"
            size="icon"
            className="sm:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </SimpleButton>
        </div>
        {mobileOpen && (
          <nav className="border-t bg-background px-5 py-5 sm:hidden" aria-label="Mobile try Hobson navigation">
            <div className="flex flex-col gap-4">
              <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="text-base font-medium">How it works</a>
              <a href="#why-hobson" onClick={() => setMobileOpen(false)} className="text-base font-medium">Why Hobson</a>
              <a href="#sample-unit" onClick={() => setMobileOpen(false)} className="text-base font-medium">Example</a>
              <SimpleButton asChild variant="outline" className="mt-2 border-primary text-primary">
                <Link to="/contact">Arrange a full demo</Link>
              </SimpleButton>
              <SimpleButton asChild><a href="#how-it-works" onClick={() => setMobileOpen(false)}>Try Hobson free</a></SimpleButton>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="overflow-x-hidden">
        <section className="bg-wash pb-16 pt-10 sm:pt-12 lg:pb-20" aria-labelledby="marketing-title">
          <div className="container mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div>
              <p className="mb-4 inline-flex rounded-md bg-accent px-3 py-1.5 text-xs font-semibold uppercase tracking-normal text-primary">
                Try Hobson for free
              </p>
              <h1 id="marketing-title" className="max-w-[650px] text-4xl font-bold leading-[1.12] tracking-normal xl:text-5xl">
                Try Hobson with <span className="text-primary">a Unit’s documents.</span>
              </h1>
              <p className="mt-4 max-w-[590px] text-base leading-relaxed text-muted-foreground">
                Your papers, connected into an occupancy timeline — then a conversation you can explore. Start with your own documents or try Evans House.
              </p>

              <div id="how-it-works" className="mt-7 scroll-mt-28 rounded-lg border bg-card p-4 shadow-sm">
                {emailEntryOpen ? (
                  <MarketingEmailEntry onBack={() => setEmailEntryOpen(false)} />
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <SimpleButton
                      variant="outline"
                      onClick={() => setEmailEntryOpen(true)}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => { event.preventDefault(); setEmailEntryOpen(true); }}
                      className="flex h-auto min-h-[246px] w-full flex-col whitespace-normal rounded-lg border-dashed border-primary/40 bg-wash px-5 py-7 text-center hover:bg-accent"
                      aria-label="Browse Unit documents"
                    >
                      <UploadCloud className="mb-4 h-11 w-11 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      <span className="text-base font-semibold sm:text-lg">Drop a Unit’s documents here</span>
                      <span className="mt-1 text-base text-primary underline underline-offset-4">Browse files <ArrowRight className="ml-1 inline h-4 w-4" /></span>
                      <span className="mt-4 text-xs leading-relaxed text-muted-foreground">PDF, Word or scanned images<br />25 MB each · 10 files</span>
                    </SimpleButton>
                    <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <p>Verify your email before uploading. Preview only; uploads stay locked.</p>
                    </div>
                  </div>
                  <div className="relative border-t pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <span className="absolute -top-3 left-1/2 bg-card px-2 text-[10px] font-semibold text-muted-foreground sm:-left-3 sm:top-1/2 sm:-translate-y-1/2 sm:px-1 sm:py-2">OR</span>
                    <h2 className="text-sm font-semibold">Try a sample Unit</h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Evans House, with four connected sample papers.</p>
                    <ul className="my-4 divide-y text-xs">
                      {MARKETING_SAMPLE_ENTRIES.map((entry) => <li key={entry.title} className="flex items-center gap-2 py-2.5"><FileText className="h-3.5 w-3.5 shrink-0 text-primary" /><span>{entry.title}</span></li>)}
                    </ul>
                    <SimpleButton variant="outline" className="h-auto w-full whitespace-normal border-primary px-2 py-2 text-xs text-primary" onClick={showSample}>Use sample Unit <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0" /></SimpleButton>
                  </div>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
                <span>01 · Add papers</span><ArrowRight className="h-3 w-3" /><span>02 · Connect the history</span><ArrowRight className="h-3 w-3" /><span>03 · Explore Hobson</span>
              </div>
            </div>

            <div className="relative pb-8 lg:pt-16">
              <ArrowRight className="absolute -left-8 top-1/2 hidden h-6 w-6 text-primary lg:block" aria-hidden="true" />
              <MarketingWorkspace sampleStarted={sampleStarted} />
              <img
                src={hobsonSaluting.url}
                alt="Hobson welcoming you to the sample Unit"
                className="pointer-events-none absolute -bottom-8 -left-3 w-20 object-contain sm:-left-6 sm:w-24"
              />
            </div>
          </div>
        </section>

        <section id="why-hobson" className="scroll-mt-24 border-t bg-background py-12 sm:py-16" aria-labelledby="why-hobson-title">
          <div className="container mx-auto max-w-[1400px] px-4 sm:px-6">
            <h2 id="why-hobson-title" className="sr-only">What Hobson does with your documents</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {benefits.map(({ icon: Icon, title, text }, index) => (
                <article key={title} className={`flex gap-4 lg:px-7 ${index > 0 ? "lg:border-l" : "lg:pl-0"}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                  <div>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default PrototypeMarketing;
