import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  Copy,
  Eye,
  FileQuestion,
  FileText,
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
  { name: "basaement pump comisioning _report.pdf" },
  { name: "Checkin.pdf" },
  { name: "EnvelopePDF.aspx" },
  { name: "Inspection - 109070.pdf" },
  { name: "JobProforma - 109070.pdf" },
  { name: "rent increase 2024.docx", duplicate: true },
  { name: "rent increase 2024.pdf", duplicate: true },
  { name: "rent increase 2024-2025.docx", duplicate: true },
  { name: "rent increase HG 2024-2025.pdf", duplicate: true },
  { name: "rent increase 2025-2026.docx", duplicate: true },
  { name: "rent increase HG 2025-2026.pdf", duplicate: true },
  { name: "Rent review .txt" },
  { name: "SDAC2209A2 - 32 hamilton gardens quote.pdf" },
  { name: "Tenancy agreement 32H.pdf" },
  { name: "Tenancy Agreement for 32 Hamilton Gardens 26-27.pdf" },
];

type Paper = {
  label: string;
  name: string;
  date: string;
  sources: string;
};

const CURRENT_PAPERS: Paper[] = [
  {
    label: "Common Law Tenancy Agreement",
    name: "Tenancy Agreement for 32 Hamilton Gardens 26–27",
    date: "20 Aug 2026",
    sources: "1 original file",
  },
];

const PAST_PAPERS: Paper[] = [
  {
    label: "Common Law Tenancy Agreement",
    name: "Tenancy agreement 32H",
    date: "20 Oct 2023",
    sources: "1 original file",
  },
  {
    label: "Check-in Report",
    name: "Checkin HG",
    date: "20 Oct 2023",
    sources: "1 original file",
  },
  {
    label: "Notice of Rent Change",
    name: "rent increase HG 2024–2025",
    date: "20 Oct 2024",
    sources: "2 original files · Word + PDF",
  },
  {
    label: "Notice of Rent Change",
    name: "rent increase HG 2025–2026",
    date: "20 Oct 2025",
    sources: "2 original files · Word + PDF",
  },
];

const STATUS = [
  "Connected — your originals stay where they are",
  "Reading, relating and ordering your Papers",
  "Three matters found for your attention",
  "Ready to review each new Paper as it arrives",
];

const OccupationCard = ({
  title,
  status,
  tone,
  papers,
  activeStep,
  arrival,
}: {
  title: string;
  status: string;
  tone: "current" | "past";
  papers: Paper[];
  activeStep: number;
  arrival?: boolean;
}) => {
  const current = tone === "current";
  return (
    <div className={`rounded-xl border bg-background p-3 ${current ? "border-success-border/70" : "border-border/60"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <span
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] ${
            current ? "border-success-border bg-success-bg text-success" : "border-border bg-muted text-muted-foreground"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${current ? "bg-success" : "bg-muted-foreground"}`} aria-hidden="true" />
          {status}
        </span>
      </div>
      <ol className="relative mt-2.5 space-y-1.5 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-border">
        {arrival && (
          <li className="shared-care-arrival relative flex items-center gap-2.5 rounded-lg border border-success-border bg-success-bg/60 p-2">
            <span className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-success ring-4 ring-background" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-success">Just added</p>
              <p className="truncate text-[11px] font-semibold text-foreground">New rent notice</p>
            </div>
            <RefreshCw className="h-3 w-3 shrink-0 text-success" />
          </li>
        )}
        {papers.map((paper, index) => (
          <li
            key={paper.name}
            className="relative flex items-start gap-2.5 rounded-lg border border-border/50 bg-wash p-2 transition-transform duration-500"
            style={{ transform: activeStep >= 1 ? "translateX(0)" : `translateX(${index % 2 ? 3 : -2}px)` }}
          >
            <span
              className={`relative z-10 mt-1 h-2 w-2 shrink-0 rounded-full ring-4 ring-background ${current ? "bg-success" : "bg-muted-foreground/45"}`}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-primary/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-primary">
                {paper.label}
              </span>
              <p className="mt-1 flex min-w-0 items-start gap-1.5 text-[11px] font-semibold text-foreground" title={paper.name}>
                <FileText className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                <span className="min-w-0 flex-1 break-words leading-snug lg:truncate">{paper.name}</span>
              </p>
              <p className="mt-0.5 text-[9px] text-muted-foreground">
                {paper.date} · {paper.sources}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

const JourneyVisual = ({ activeStep }: { activeStep: number }) => {
  const investigating = activeStep === 2;
  const maintaining = activeStep === 3;

  return (
    <div
      className="mt-8 rounded-3xl border border-border/70 bg-background p-4 shadow-lg sm:p-6 lg:p-8"
      role="group"
      aria-label="Before and after: Hobson turns a poorly labelled shared directory into two occupational timelines, current and no longer current, with an AI summary"
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)] lg:gap-3">
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-wash">
          <div className="flex flex-col gap-2 border-b border-border/60 bg-background px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FolderOpen className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Before · your shared drive</p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">32 HG · 15 files</p>
              </div>
            </div>
            <span className="flex items-center gap-1 whitespace-nowrap text-[10px] font-medium text-muted-foreground">
              <Check className="h-3 w-3 text-primary" /> Originals stay put
            </span>
          </div>

          <div className="px-3 pb-3 pt-2 font-mono text-[10px] sm:text-[11px]">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 border-b border-border/50 px-2 pb-2 text-[9px] uppercase tracking-wider text-muted-foreground">
              <span>Name</span>
              <span>To identify it</span>
            </div>
            <ul className="mt-1 space-y-1">
              {DRIVE_FILES.map((file) => (
                <li
                  key={file.name}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border px-2 py-1.5 transition-colors duration-500 ${
                    investigating && file.duplicate
                      ? "border-primary/30 bg-primary/5 text-foreground"
                      : "border-transparent bg-background/70 text-muted-foreground"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{file.name}</span>
                  </span>
                  <span className={`flex items-center gap-1 whitespace-nowrap font-sans text-[9px] ${file.duplicate ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                    <Eye className="h-3 w-3" /> {file.duplicate ? "Open & compare" : "Open"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-lg border border-border/60 bg-background px-3 py-2.5 font-sans text-[11px] leading-relaxed text-foreground">
              Which is current? Which are duplicates? <span className="text-muted-foreground">You would have to open them to find out.</span>
            </p>
          </div>
        </div>

        <div className="relative flex min-h-28 items-center justify-center gap-5 lg:min-h-0 lg:flex-col lg:gap-3">
          <svg className="absolute left-[12%] right-[12%] top-1/2 hidden h-8 -translate-y-1/2 text-primary/40 lg:block" viewBox="0 0 130 32" fill="none" aria-hidden="true">
            <path d="M2 16H128" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" className="shared-care-flow" />
          </svg>
          <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-background shadow-sm">
            <span className="shared-care-watch absolute inset-0 rounded-full border border-primary/20" aria-hidden="true" />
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

        <div className="overflow-hidden rounded-2xl border border-primary/20 bg-background transition-all duration-700">
          <div className="flex items-start gap-3 border-b border-border/60 bg-background px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">After · with Hobson</p>
              <p className="mt-0.5 text-sm font-semibold leading-snug text-foreground">32 HG · 8 Papers, read and understood</p>
            </div>
            <span className="hidden shrink-0 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary sm:inline-block">In order</span>
          </div>

          <div className="relative p-3.5">
            <div className="mb-2.5 flex items-center justify-between gap-3 px-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Occupation history</p>
              <p className="text-[10px] text-muted-foreground">5 of 7 Papers shown</p>
            </div>
            <div className="space-y-2.5">
              <OccupationCard
                title="Current occupancy"
                status="Current"
                tone="current"
                papers={CURRENT_PAPERS}
                activeStep={activeStep}
                arrival={maintaining}
              />
              <OccupationCard
                title="Earlier occupancy"
                status="No longer current"
                tone="past"
                papers={PAST_PAPERS}
                activeStep={activeStep}
              />
            </div>

            <div className="mt-3 rounded-xl border border-border/60 bg-wash p-3.5">
              <div className="flex items-center gap-2">
                <FolderSearch className="h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs font-semibold text-foreground">Needs your decision · misplaced Paper</p>
              </div>
              <p className="mt-2 text-xs font-semibold text-foreground">Inventory report · not added to 32 HG</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                Flat 2 Golders Green Road · occupant Paul Smith<br />
                From 2nd December 2025 · original remains in your drive
              </p>
            </div>

            {investigating && (
              <div className="shared-care-arrival mt-3 flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-[11px] text-foreground">
                <Copy className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span><strong>Duplicates understood:</strong> six files matched to three rent notices.</span>
              </div>
            )}

            <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3.5">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs font-semibold text-foreground">AI summary · In brief</p>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-foreground">
                I’ve removed duplicates from your organised view and noticed that the inventory report does not belong in this folder. It is for Flat 2 Golders Green Road, for occupant Paul Smith from 2nd December 2025.
              </p>
              <p className="mt-2.5 border-t border-primary/15 pt-2 text-[9px] font-medium text-muted-foreground">
                8 Papers read · 7 belong here · 1 flagged for another address · originals untouched
              </p>
            </div>
          </div>
        </div>
      </div>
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
