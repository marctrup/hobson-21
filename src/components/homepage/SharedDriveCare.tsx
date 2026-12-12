import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  Copy,
  FileQuestion,
  FileText,
  Folder,
  FolderOpen,
  FolderSearch,
  Link2,
  Network,
  RefreshCw,
  ScanSearch,
} from "lucide-react";
import hobsonOwl from "@/assets/owl-mascot.png";

const STEPS = [
  {
    title: "Connect",
    icon: Link2,
    description:
      "Hobson works with your existing shared drive. No document migration or folder restructuring required.",
  },
  {
    title: "Understand",
    icon: Network,
    description:
      "Hobson reads your Papers, identifies properties, establishes occupational relationships and builds document timelines.",
  },
  {
    title: "Investigate",
    icon: ScanSearch,
    description:
      "Hobson identifies duplicate documents, potentially misplaced Papers and referenced agreements that cannot be located.",
  },
  {
    title: "Maintain",
    icon: RefreshCw,
    description:
      "As new documents are added, Hobson reviews them, updates the property information and brings matters requiring attention to your team.",
  },
];

const DRIVE_FILES = [
  { name: "Lease — signed.pdf", issue: "Duplicate" },
  { name: "Lease — FINAL.pdf", issue: "Duplicate" },
  { name: "Lease — final (2).pdf", issue: "Duplicate" },
];

const TIMELINE = [
  { date: "12 Jun 2025", name: "Licence to Assign", detail: "Current occupational relationship" },
  { date: "25 Dec 2023", name: "Rent Review Memorandum", detail: "Linked to the 2021 lease" },
  { date: "4 Aug 2021", name: "Deed of Variation", detail: "Changes to the original terms" },
  { date: "26 Jun 2000", name: "Lease", detail: "The beginning of this timeline" },
];

const STATUS = [
  "Connected — your originals stay where they are",
  "Reading, relating and ordering your Papers",
  "Three matters found for your attention",
  "Ready to review each new Paper as it arrives",
];

const JourneyVisual = ({ activeStep }: { activeStep: number }) => {
  const investigating = activeStep === 2;
  const maintaining = activeStep === 3;

  return (
    <div
      className="mt-8 rounded-3xl border border-border/70 bg-background p-4 shadow-lg sm:p-6 lg:p-8"
      role="img"
      aria-label="An illustration of Hobson turning an untidy shared drive into connected occupational timelines"
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)] lg:gap-3">
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-wash" aria-hidden="true">
          <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-background px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FolderOpen className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Your shared drive</p>
                <p className="text-[11px] text-muted-foreground">Years of Papers, just as they are</p>
              </div>
            </div>
            <span className="flex items-center gap-1 whitespace-nowrap text-[10px] font-medium text-muted-foreground">
              <Check className="h-3 w-3 text-primary" /> Originals stay put
            </span>
          </div>

          <div className="space-y-2.5 p-4 font-mono text-[11px] sm:text-xs">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Folder className="h-3.5 w-3.5" /> Portfolio
            </div>
            <div className="ml-3 border-l border-border/70 pl-3">
              <div className="flex items-center gap-2 py-1 text-foreground">
                <FolderOpen className="h-3.5 w-3.5 text-primary" /> 1 The Avenue
              </div>
              <div className="ml-3 mt-1 space-y-1.5 border-l border-border/70 pl-3">
                {DRIVE_FILES.map((file, index) => (
                  <div
                    key={file.name}
                    className={`flex items-center gap-2 rounded-md border px-2.5 py-2 transition-all duration-500 ${
                      investigating
                        ? "border-primary/30 bg-primary/5 text-foreground"
                        : "border-border/50 bg-background text-muted-foreground"
                    }`}
                    style={{ transform: `translateX(${index === 1 ? 3 : index === 2 ? -2 : 0}px)` }}
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{file.name}</span>
                    <Copy
                      className={`h-3.5 w-3.5 shrink-0 text-primary transition-opacity duration-300 ${
                        investigating ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                ))}
                <div
                  className={`flex items-center gap-2 rounded-md border border-dashed px-2.5 py-2 transition-colors duration-500 ${
                    investigating ? "border-primary/40 bg-primary/5 text-foreground" : "border-border bg-background/60 text-muted-foreground"
                  }`}
                >
                  <FileQuestion className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1 truncate">Licence to Alter — referenced</span>
                </div>
              </div>
            </div>
            <div className="ml-3 border-l border-border/70 pl-3 pt-1">
              <div className="flex items-center gap-2 py-1 text-muted-foreground">
                <Folder className="h-3.5 w-3.5" /> Archive — other properties
              </div>
              <div
                className={`ml-6 flex items-center gap-2 rounded-md border px-2.5 py-2 transition-colors duration-500 ${
                  investigating ? "border-primary/30 bg-primary/5 text-foreground" : "border-border/50 bg-background text-muted-foreground"
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0 flex-1 truncate">Deed of Assignment.pdf</span>
                <FolderSearch
                  className={`h-3.5 w-3.5 shrink-0 text-primary transition-opacity duration-300 ${
                    investigating ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-28 items-center justify-center gap-5 lg:min-h-0 lg:flex-col lg:gap-3" aria-hidden="true">
          <svg className="absolute left-[12%] right-[12%] top-1/2 hidden h-8 -translate-y-1/2 text-primary/40 lg:block" viewBox="0 0 130 32" fill="none">
            <path d="M2 16H128" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" className="shared-care-flow" />
          </svg>
          <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-background shadow-sm">
            <span className="shared-care-watch absolute inset-0 rounded-full border border-primary/20" />
            <img src={hobsonOwl} alt="" className="h-14 w-14 object-contain" />
          </div>
          <div className="relative z-10 max-w-40 lg:text-center">
            <div className="flex items-center gap-2 text-primary lg:hidden">
              <ArrowDown className="h-4 w-4" />
              <span className="text-xs font-semibold">Hobson at work</span>
            </div>
            <ArrowRight className="mx-auto mb-2 hidden h-4 w-4 text-primary lg:block" />
            <p className="hidden text-xs font-semibold text-foreground lg:block">Hobson at work</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{STATUS[activeStep]}</p>
          </div>
        </div>

        <div
          className={`overflow-hidden rounded-2xl border bg-background transition-all duration-700 ${
            activeStep === 0 ? "border-border/60 opacity-60" : "border-primary/20 opacity-100"
          }`}
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 border-b border-border/60 bg-background px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">1 The Avenue</p>
              <p className="text-[11px] text-muted-foreground">Occupational timeline · connected Papers</p>
            </div>
            <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">Understood</span>
          </div>

          <div className="relative p-4 pb-5">
            <div className="absolute bottom-7 left-[23px] top-7 w-px bg-border" />
            <ol className="space-y-2.5">
              {maintaining && (
              <li className="shared-care-arrival relative flex items-center gap-3 rounded-lg border border-primary/25 bg-primary/5 p-2.5">
                  <span className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-primary ring-4 ring-background" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium text-primary">Just added</p>
                    <p className="truncate text-xs font-semibold text-foreground">New side letter</p>
                  </div>
                  <RefreshCw className="h-3.5 w-3.5 text-primary" />
                </li>
              )}
              {TIMELINE.map((paper, index) => (
                <li
                  key={paper.name}
                  className="relative flex items-center gap-3 rounded-lg border border-border/50 bg-wash p-2.5 transition-transform duration-500"
                  style={{ transform: activeStep >= 1 ? "translateX(0)" : `translateX(${index % 2 ? 5 : -3}px)` }}
                >
                  <span className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-primary/70 ring-4 ring-background" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-muted-foreground">{paper.date}</p>
                    <p className="truncate text-xs font-semibold text-foreground">{paper.name}</p>
                    <p className="truncate text-[10px] text-muted-foreground">{paper.detail}</p>
                  </div>
                  <Link2 className="h-3.5 w-3.5 shrink-0 text-primary/60" />
                </li>
              ))}
              {investigating && (
                <li className="shared-care-arrival relative ml-6 flex items-center gap-2 rounded-lg border border-dashed border-primary/35 bg-primary/5 p-2.5 text-xs text-foreground">
                  <FileQuestion className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1 truncate">Licence to Alter</span>
                  <span className="text-[10px] font-medium text-primary">Not located</span>
                </li>
              )}
            </ol>
            <div className="shared-care-scan pointer-events-none absolute inset-x-4 top-4 h-px bg-primary/30" />
          </div>
        </div>
      </div>
      <p className="sr-only">
        Hobson leaves the original documents in the shared drive, reads and connects them, organises occupational timelines and reports matters for attention.
      </p>
    </div>
  );
};

export const SharedDriveCare = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % STEPS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="overflow-hidden border-b border-border/60 bg-background py-16 sm:py-20 md:py-24" aria-labelledby="shared-care-heading">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
              Ongoing responsibility
            </span>
            <h2 id="shared-care-heading" className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Your shared drive. Now with someone looking after it.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>Years of property documents, inconsistent folder structures, duplicate files, misplaced agreements and missing Papers.</p>
              <p className="font-medium text-foreground">Connect Hobson to your existing shared drive and let your AI co-worker get to work.</p>
              <p>Hobson reads your property documents, understands how they relate to one another and continuously brings order to your property information.</p>
            </div>
          </div>

          <div
            className="mt-12 rounded-[2rem] border border-border/60 bg-wash p-4 sm:p-6 md:mt-16 lg:p-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="mb-5 flex items-center justify-between gap-4 px-1">
              <p className="text-sm font-semibold text-foreground">From scattered Papers to shared understanding</p>
              <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <RefreshCw className="shared-care-cycle h-3.5 w-3.5 text-primary" /> A continuous cycle
              </span>
            </div>

            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const active = activeStep === index;
                return (
                  <li key={step.title} className="relative">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveStep(index)}
                      className={`h-full w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? "border-primary/25 bg-background shadow-md"
                          : "border-transparent bg-transparent hover:border-border/60 hover:bg-background/60"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                            active ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          <span className="mr-1.5 text-xs text-muted-foreground">{index + 1}</span>
                          {step.title}
                        </span>
                      </span>
                      <span className={`mt-3 text-xs leading-relaxed text-muted-foreground transition-opacity sm:block ${active ? "block opacity-100" : "hidden opacity-80"}`}>
                        {step.description}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <JourneyVisual activeStep={activeStep} />
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <article className="rounded-3xl border border-border/70 bg-background p-6 shadow-lg sm:p-8 lg:col-span-7">
              <header className="flex items-center gap-3 border-b border-border/60 pb-5">
                <img src={hobsonOwl} alt="" className="h-12 w-12 shrink-0 object-contain" />
                <div>
                  <h3 className="font-semibold text-foreground">Hobson</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">Keeping an eye on your property information</p>
                </div>
              </header>
              <div className="pt-5 text-sm leading-relaxed text-foreground sm:text-base">
                <p>I've reviewed the Papers for your property and identified three matters that may require your attention.</p>
                <ul className="mt-5 space-y-3">
                  <li className="flex gap-3 rounded-xl bg-wash p-3.5">
                    <FileQuestion className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>A lease refers to a Licence to Alter that I cannot locate.</span>
                  </li>
                  <li className="flex gap-3 rounded-xl bg-wash p-3.5">
                    <FolderSearch className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>A Deed of Assignment appears to be filed under another property.</span>
                  </li>
                  <li className="flex gap-3 rounded-xl bg-wash p-3.5">
                    <Copy className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>I've identified three copies of the same lease.</span>
                  </li>
                </ul>
                <p className="mt-5 border-t border-border/60 pt-5 text-muted-foreground">
                  Your occupational timelines are now organised and up to date. I'll continue reviewing new Papers as they are added.
                </p>
              </div>
            </article>

            <div className="flex flex-col justify-center rounded-3xl border border-border/60 bg-wash p-7 sm:p-9 lg:col-span-5">
              <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <RefreshCw className="h-5 w-5" />
              </span>
              <h3 className="text-balance text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                Not another system to maintain. A co-worker that helps maintain it for you.
              </h3>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Your documents remain where they are. Hobson works alongside your existing systems, continuously understanding, connecting and maintaining your property information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
