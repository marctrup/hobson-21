import { useRef, useState, type DragEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import { SimpleButton } from "@/components/ui/simple-button";
import hobsonSaluting from "@/assets/hobson-saluting.png.asset.json";
import {
  formatMarketingFileSize,
  MARKETING_FILE_ACCEPT,
  selectMarketingFiles,
} from "./prototypeMarketing";

type SampleScope = "current" | "history";

const SAMPLE_ENTRIES = [
  { date: "1993", group: "Earlier occupancy", title: "Lease of restaurant unit", detail: "The original lease begins the Unit’s documented occupancy story." },
  { date: "26 June 2000", group: "Earlier occupancy", title: "Reversionary lease dated 26 June", detail: "A future lease is agreed, connecting the next part of the chain." },
  { date: "17 September 2014", group: "Current occupancy", title: "Reversionary lease dated 17 September", detail: "Soho House UK Limited’s current documented term begins." },
  { date: "4 August 2021", group: "Current occupancy", title: "Deed of Variation dated 2021", detail: "The rent review provisions and basic rent are varied." },
  { date: "4 August 2021", group: "Current occupancy", title: "Sitting-out licence dated 4 August", detail: "A related right for outdoor seating sits alongside the lease." },
] as const;

const benefits = [
  { icon: Layers3, title: "Reads papers together", text: "Leases, variations and related rights are understood as one connected history." },
  { icon: Clock3, title: "Builds the timeline", text: "Earlier, current and future arrangements become clear at a glance." },
  { icon: FileCheck2, title: "Answers with sources", text: "Every answer can lead back to the document and passage behind it." },
  { icon: MessageCircle, title: "Ready for questions", text: "Ask about the Unit, its occupancy or what needs checking next." },
];

const PrototypeMarketing = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [readyForDemo, setReadyForDemo] = useState(false);
  const [sampleScope, setSampleScope] = useState<SampleScope>("current");
  const [mobileOpen, setMobileOpen] = useState(false);

  const addFiles = (incoming: File[]) => {
    const selection = selectMarketingFiles(incoming, files);
    setFiles((current) => [...current, ...selection.accepted]);
    setErrors(selection.errors);
    setReadyForDemo(false);
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    addFiles(Array.from(event.dataTransfer.files));
  };

  const visibleEntries = SAMPLE_ENTRIES.filter(
    (entry) => sampleScope === "history" || entry.group === "Current occupancy",
  );

  const showSample = () => {
    setSampleScope("current");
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
        <section className="bg-wash pb-24 pt-12 sm:pt-16 lg:pb-28 lg:pt-20" aria-labelledby="marketing-title">
          <div className="container mx-auto grid max-w-[1440px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <div>
              <p className="mb-5 inline-flex rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Try Hobson for free
              </p>
              <h1 id="marketing-title" className="max-w-[650px] text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl xl:text-[3.55rem]">
                Upload a Unit’s documents and <span className="text-primary">see what Hobson can do.</span>
              </h1>
              <p className="mt-6 max-w-[590px] text-lg leading-relaxed text-muted-foreground">
                Start with the papers for one Unit. In a full demonstration, I shall read them together, connect their relationships and give you a clear occupancy story to question.
              </p>

              <div id="how-it-works" className="mt-9 scroll-mt-28 rounded-2xl border bg-card p-4 shadow-[0_16px_45px_-30px_hsl(var(--shadow-colour)/0.35)] sm:p-5">
                {!readyForDemo ? (
                  <>
                    <label
                      htmlFor="unit-documents"
                      onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
                      onDragOver={(event) => event.preventDefault()}
                      onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
                      onDrop={onDrop}
                      className={`flex min-h-[224px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-7 text-center transition-colors ${dragging ? "border-primary bg-accent" : "border-primary/40 bg-wash hover:bg-accent"}`}
                    >
                      <UploadCloud className="mb-4 h-11 w-11 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      <span className="text-base font-semibold sm:text-lg">Drop a Unit’s documents here</span>
                      <span className="mt-1 text-base text-primary underline underline-offset-4">or browse files</span>
                      <span className="mt-4 text-xs leading-relaxed text-muted-foreground">PDF, Word or scanned images · up to 25 MB each · 10 files</span>
                    </label>
                    <input
                      ref={inputRef}
                      id="unit-documents"
                      type="file"
                      className="sr-only"
                      multiple
                      accept={MARKETING_FILE_ACCEPT}
                      aria-label="Choose Unit documents"
                      onChange={(event) => {
                        addFiles(Array.from(event.target.files ?? []));
                        event.target.value = "";
                      }}
                    />

                    {files.length > 0 && (
                      <div className="mt-4">
                        <div className="mb-2 flex items-center justify-between gap-4">
                          <h2 className="text-sm font-semibold">{files.length} {files.length === 1 ? "document" : "documents"} selected</h2>
                          <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => inputRef.current?.click()}>Add more</button>
                        </div>
                        <ul className="max-h-44 space-y-2 overflow-y-auto pr-1" aria-label="Selected documents">
                          {files.map((file) => (
                            <li key={`${file.name}:${file.size}`} className="flex items-center gap-3 rounded-lg border bg-background px-3 py-2.5">
                              <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                              <span className="min-w-0 flex-1 truncate text-sm font-medium" title={file.name}>{file.name}</span>
                              <span className="shrink-0 text-xs text-muted-foreground">{formatMarketingFileSize(file.size)}</span>
                              <button
                                type="button"
                                className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
                                aria-label={`Remove ${file.name}`}
                                onClick={() => { setFiles((current) => current.filter((item) => item !== file)); setReadyForDemo(false); }}
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {errors.length > 0 && (
                      <div className="mt-3 space-y-1 text-sm text-destructive" role="alert">
                        {errors.map((error) => <p key={error}>{error}</p>)}
                      </div>
                    )}

                    <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <p>Preview only: your files stay in this browser. They are not uploaded or read.</p>
                    </div>

                    {files.length > 0 && (
                      <SimpleButton className="mt-4 w-full rounded-xl" size="lg" onClick={() => setReadyForDemo(true)}>
                        Continue with {files.length} {files.length === 1 ? "document" : "documents"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </SimpleButton>
                    )}
                  </>
                ) : (
                  <div className="px-2 py-6 text-center" role="status">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-xl font-semibold">Your documents are ready for a full demonstration.</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      They have stayed in this browser and have not been read. Arrange a demonstration and I shall show you how I turn papers like these into connected, source-backed answers.
                    </p>
                    <SimpleButton asChild size="lg" className="mt-6 w-full rounded-xl">
                      <Link to="/contact">Arrange my full demonstration <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </SimpleButton>
                    <button type="button" className="mt-4 text-sm font-medium text-primary hover:underline" onClick={() => setReadyForDemo(false)}>
                      Back to my selected documents
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-sm text-muted-foreground">Not ready with your own papers?</p>
                <SimpleButton variant="outline" className="w-full rounded-xl border-primary text-primary hover:text-primary sm:w-auto" onClick={showSample}>
                  Try the sample Unit <ArrowRight className="ml-2 h-4 w-4" />
                </SimpleButton>
              </div>
            </div>

            <div className="relative lg:pl-2">
              <div id="sample-unit" className="relative scroll-mt-24 overflow-hidden rounded-2xl border bg-card shadow-[0_24px_70px_-34px_hsl(var(--shadow-colour)/0.38)]" aria-label="Interactive illustrative Soho House Unit">
                <div className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"><Building2 className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">Soho House</p>
                      <p className="truncate text-xs text-muted-foreground">Ground Floor &amp; Basement</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">Sample Unit</span>
                </div>
                <div className="flex items-center gap-2 border-b px-4 py-2 text-xs text-muted-foreground sm:px-5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="truncate">3–5 Burlington Gardens, London W1S 3EP</span>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <img src={hobsonSaluting.url} alt="Hobson the owl" className="h-10 w-10 shrink-0 object-contain" />
                    <div className="rounded-xl rounded-tl-sm bg-wash px-4 py-3 text-sm font-medium">
                      What would you like me to summarise?
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-[52px]" aria-label="Sample summary scope">
                    <button
                      type="button"
                      aria-pressed={sampleScope === "current"}
                      onClick={() => setSampleScope("current")}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${sampleScope === "current" ? "border-primary bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-accent"}`}
                    >
                      Current occupancy
                    </button>
                    <button
                      type="button"
                      aria-pressed={sampleScope === "history"}
                      onClick={() => setSampleScope("history")}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${sampleScope === "history" ? "border-primary bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-accent"}`}
                    >
                      Occupancy history
                    </button>
                  </div>

                  <div className="mt-5 border-t pt-4" aria-live="polite">
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">{sampleScope === "current" ? "Current occupancy" : "Occupancy history"}</h2>
                      <span className="text-xs text-muted-foreground">{visibleEntries.length} illustrative entries</span>
                    </div>
                    <ol className="space-y-0">
                      {visibleEntries.map((entry, index) => (
                        <li key={`${entry.date}:${entry.title}`} className="relative grid grid-cols-[18px_1fr] gap-3 pb-4 last:pb-0">
                          {index < visibleEntries.length - 1 && <span className="absolute left-[7px] top-4 h-full w-px bg-border" aria-hidden="true" />}
                          <span className="relative mt-1.5 h-[15px] w-[15px] rounded-full border-4 border-accent bg-primary" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-muted-foreground">{entry.date} · {entry.group}</p>
                            <p className="mt-0.5 text-sm font-semibold">{entry.title}</p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{entry.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t bg-wash px-4 py-3 text-xs text-muted-foreground sm:px-5">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <span className="flex-1">Ask me about this property…</span>
                  <Send className="h-4 w-4 text-primary" />
                </div>
              </div>
              <img
                src={hobsonSaluting.url}
                alt="Hobson welcoming you to the sample Unit"
                className="pointer-events-none absolute -bottom-[70px] -left-7 w-24 object-contain sm:-left-9 sm:w-28 lg:-bottom-[76px] lg:w-32"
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

        <section className="bg-wash py-16 sm:py-20" aria-labelledby="full-demo-title">
          <div className="container mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Your papers, properly connected</p>
              <h2 id="full-demo-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">See Hobson with your own documents.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Bring the papers for one Unit or a whole portfolio. I shall show you the reading, the occupancy timeline and the evidence behind my answers.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <SimpleButton asChild size="lg" className="rounded-xl">
                <Link to="/contact">Arrange a full demonstration <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </SimpleButton>
              <a href="mailto:rochelle.t@hobsonschoice.ai?subject=Full%20Hobson%20demonstration" className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-primary hover:underline">
                Email Rochelle
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PrototypeMarketing;
