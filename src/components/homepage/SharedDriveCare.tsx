import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  FileText,
  FolderOpen,
  FolderSearch,
  Link2,
  MoveRight,
  ChevronDown,
  Network,
  RefreshCw,
  ScanSearch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hobsonOwl from "@/assets/owl-mascot.png";

const STEPS = [
  {
    title: "Connect",
    icon: Link2,
  },
  {
    title: "Understand",
    icon: Network,
  },
  {
    title: "Investigate",
    icon: ScanSearch,
  },
  {
    title: "Maintain",
    icon: RefreshCw,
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

type AttentionPaper = {
  name: string;
  meta: string;
  warning: string;
  note: string;
  kind: "misplaced" | "unrelated";
  movedNote: string;
};

const ATTENTION_PAPERS: AttentionPaper[] = [
  {
    name: "Checkin.pdf",
    meta: "20 Oct 2023 · 1 original file",
    warning: "Belongs to another address",
    note: "This document is for Flat 2 Nugent Terrace, occupant Paul Smith.",
    kind: "misplaced",
    movedNote: "Move noted · Flat 2 Nugent Terrace",
  },
  {
    name: "SDAC2209A2 - 32 hamilton gardens quote.pdf",
    meta: "Quotation",
    warning: "Couldn't tell which lease",
    note: "A quotation for work at 32 Hamilton Gardens. I couldn't connect it to any tenancy here.",
    kind: "unrelated",
    movedNote: "Move noted in this demonstration · original remains in your drive",
  },
  {
    name: "EnvelopePDF.aspx",
    meta: "Email envelope",
    warning: "Couldn't tell which lease",
    note: "An email envelope with no occupancy details. I couldn't connect it to any tenancy here.",
    kind: "unrelated",
    movedNote: "Move noted in this demonstration · original remains in your drive",
  },
  {
    name: "basaement pump comisioning _report.pdf",
    meta: "Commissioning report",
    warning: "Couldn't tell which lease",
    note: "A commissioning report for plant. I couldn't connect it to any tenancy here.",
    kind: "unrelated",
    movedNote: "Move noted in this demonstration · original remains in your drive",
  },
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


const OccupationCard = ({
  title,
  status,
  tone,
  papers,
  arrival,
}: {
  title: string;
  status: string;
  tone: "current" | "past";
  papers: Paper[];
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
        {papers.map((paper, index) => (
          <li
            key={paper.name}
            className="relative flex items-start gap-2.5 rounded-lg border border-border/50 bg-background p-2"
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
        {arrival && (
          <li className="relative flex items-center gap-2.5 rounded-lg border border-success-border bg-success-bg/60 p-2">
            <span className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-success ring-4 ring-background" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-success">Just added</p>
              <p className="truncate text-[11px] font-semibold text-foreground">New rent notice</p>
            </div>
            <RefreshCw className="h-3 w-3 shrink-0 text-success" />
          </li>
        )}
      </ol>
    </div>
  );
};

const AttentionPaperCard = ({ paper }: { paper: AttentionPaper }) => {
  const [decision, setDecision] = useState<"ignored" | "confirmed" | "moved" | null>(null);
  const status =
    decision === "ignored"
      ? "Ignored in this demonstration"
      : decision === "confirmed"
        ? "Confirmed as unrelated in this demonstration"
        : paper.movedNote;

  return (
    <li className="rounded-xl border border-border/60 bg-background p-3" aria-label={paper.name}>
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <FileText className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-[11px] font-semibold uppercase leading-snug tracking-[0.05em] text-warning">
            {paper.name}
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{paper.meta}</p>
          <p className="mt-1.5 text-[11px] font-semibold text-warning">{paper.warning}</p>

          <div className="mt-2 rounded-lg bg-primary/5 p-2.5">
            <div className="flex items-center gap-1.5">
              <img src={hobsonOwl} alt="" className="h-4 w-4 shrink-0 object-contain" />
              <span className="text-[10px] font-semibold text-primary">Hobson</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-foreground">{paper.note}</p>
          </div>

          <div className="mt-2.5">
            {decision ? (
              <p
                role="status"
                className="flex items-center gap-1.5 rounded-full border border-success-border bg-success-bg px-2.5 py-1 text-[10px] font-semibold text-success"
              >
                <Check className="h-3 w-3 shrink-0" /> {status}
              </p>
            ) : paper.kind === "misplaced" ? (
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1.5 rounded-full border-primary/25 bg-primary/10 px-3 text-[11px] font-semibold text-primary hover:bg-primary/15 hover:text-primary"
                  onClick={() => setDecision("moved")}
                >
                  <MoveRight className="h-3 w-3" /> Move
                </Button>
              </div>
            ) : (
              <>
                <p className="mb-1.5 text-right text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                  Move is optional
                </p>
                <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 justify-center rounded-full px-2 text-[11px] sm:px-3"
                    onClick={() => setDecision("ignored")}
                  >
                    Ignore
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 justify-center rounded-full border-primary/25 bg-primary/10 px-2 text-[11px] font-semibold text-primary hover:bg-primary/15 hover:text-primary sm:px-3"
                    onClick={() => setDecision("confirmed")}
                  >
                    Confirm
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="col-span-2 h-7 justify-center gap-1.5 rounded-full border-border px-2 text-[11px] text-foreground hover:bg-muted sm:col-span-1 sm:px-3"
                    onClick={() => setDecision("moved")}
                  >
                    <MoveRight className="h-3 w-3" /> Move
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

const JourneyVisual = () => {
  const [attentionOpen, setAttentionOpen] = useState(false);

  return (
    <div
      className="mt-8 rounded-3xl border border-border/70 bg-background p-4 shadow-lg sm:p-6 lg:p-8"
      role="group"
      aria-label="Before and after: Hobson turns a poorly labelled shared directory into two occupational timelines, current and no longer current, with misplaced Papers flagged for your decision"
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)] lg:gap-3">
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-background">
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
            <div className="border-b border-border/50 px-2 pb-2 text-[9px] uppercase tracking-wider text-muted-foreground">
              <span>Name</span>
            </div>
            <ul className="mt-1 space-y-1">
              {DRIVE_FILES.map((file) => (
                <li
                  key={file.name}
                  className="rounded-md border border-transparent bg-background/70 px-2 py-1.5 text-muted-foreground"
                >
                  <span className="flex min-w-0 items-start gap-2">
                    <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 break-words leading-snug sm:truncate">{file.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex min-h-28 items-center justify-center gap-5 lg:min-h-0 lg:flex-col lg:gap-3">
          <svg className="absolute left-[12%] right-[12%] top-1/2 hidden h-8 -translate-y-1/2 text-primary/40 lg:block" viewBox="0 0 130 32" fill="none" aria-hidden="true">
            <path d="M2 16H128" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
          </svg>
          <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-background shadow-sm">
            <img src={hobsonOwl} alt="" className="h-14 w-14 object-contain" />
          </div>
          <div className="relative z-10 max-w-40 lg:text-center">
            <div className="flex items-center gap-2 text-primary lg:hidden">
              <ArrowDown className="h-4 w-4" />
              <span className="text-xs font-semibold">Hobson at work</span>
            </div>
            <ArrowRight className="mx-auto mb-2 hidden h-4 w-4 text-primary lg:block" />
            <p className="hidden text-xs font-semibold text-foreground lg:block">Hobson at work</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">Reads, relates and orders every Paper — then keeps watch</p>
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
              <p className="text-[10px] text-muted-foreground">4 of 7 Papers shown</p>
            </div>
            <div className="space-y-2.5">
              <OccupationCard
                title="Current occupancy"
                status="Current"
                tone="current"
                papers={CURRENT_PAPERS}
                arrival
              />
              <OccupationCard
                title="Earlier occupancy"
                status="No longer current"
                tone="past"
                papers={PAST_PAPERS}
              />
            </div>

            <div className="mt-3 rounded-xl border border-border/60 bg-background">
              <button
                type="button"
                aria-expanded={attentionOpen}
                aria-controls="shared-care-attention"
                onClick={() => setAttentionOpen((open) => !open)}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left hover:bg-muted/60"
              >
                <FolderSearch className="h-4 w-4 shrink-0 text-warning" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground">Needs your attention</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">Papers I couldn't place with confidence</p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-warning-border bg-warning-bg px-2 py-0.5 text-[10px] font-semibold text-warning">
                  4 to check
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${attentionOpen ? "rotate-180" : ""}`} />
              </button>
              <div id="shared-care-attention" hidden={!attentionOpen} className="border-t border-border/60 px-3.5 py-3.5">
                <div className="rounded-xl border border-dashed border-warning-border bg-warning-bg/40 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-warning">Not yet placed · 4</p>
                  <ul className="mt-2.5 space-y-2.5">
                    {ATTENTION_PAPERS.map((paper) => <AttentionPaperCard key={paper.name} paper={paper} />)}
                  </ul>
                  <p className="mt-2.5 text-[10px] leading-relaxed text-muted-foreground">
                    Confirm that a Paper is unrelated, ignore the suggestion, or ask me to move it elsewhere. Demonstration only — originals remain in your drive.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SharedDriveCare = () => {

  return (
    <section className="overflow-hidden border-b border-border/60 bg-wash py-16 sm:py-20 md:py-24" aria-labelledby="shared-care-heading">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-charcoal">
              My first day at work
            </span>
            <h2 id="shared-care-heading" className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Your shared drive.
            </h2>
            <div className="mt-6">
              <p className="mx-auto max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                <span className="whitespace-nowrap">Years of documents</span>{" "}
                <span className="mx-1 text-brass-text" aria-hidden="true">·</span>{" "}
                <span className="whitespace-nowrap">inconsistent folders</span>{" "}
                <span className="mx-1 text-brass-text" aria-hidden="true">·</span>{" "}
                <span className="whitespace-nowrap">duplicates</span>{" "}
                <span className="mx-1 text-brass-text" aria-hidden="true">·</span>{" "}
                <span className="whitespace-nowrap">misplaced agreements</span>{" "}
                <span className="mx-1 text-brass-text" aria-hidden="true">·</span>{" "}
                <span className="whitespace-nowrap">missing Papers</span>
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-balance text-lg font-medium leading-snug text-foreground sm:text-xl">
                Let me get to work on your shared drive — reading your papers, bringing them to life in clear, visual timelines and keeping everything in order for you.
              </p>
            </div>
          </div>

          <div
            className="mt-12 rounded-[2rem] border border-border/60 bg-background p-4 sm:p-6 md:mt-16 lg:p-8"
          >
            <div className="relative">
              <ol className="grid grid-cols-1 gap-x-2 gap-y-6 sm:grid-cols-2 sm:gap-y-2 lg:grid-cols-4 lg:gap-x-14">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.title} className="relative">
                      {index < STEPS.length - 1 && (
                        <>
                          <span
                            aria-hidden="true"
                            className="shared-care-steps-flow-x absolute left-full top-1/2 hidden h-[2px] w-14 -translate-y-1/2 lg:block"
                          />
                          <span
                            aria-hidden="true"
                            className="shared-care-steps-flow-y absolute -bottom-[40px] left-[34px] top-[52px] w-[2px] sm:hidden"
                          />
                        </>
                      )}
                      <div className="h-full w-full p-4">
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors bg-primary text-primary-foreground`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          <span className="mr-1.5 text-xs text-muted-foreground">{index + 1}</span>
                          {step.title}
                        </span>
                      </span>
                    </div>
                  </li>
                );
              })}
              </ol>
            </div>

            <JourneyVisual />
          </div>

          {/* The start, not the end */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-lilac-rule bg-gradient-to-br from-lilac-wash via-lilac-wash to-lilac/35 px-6 py-10 shadow-sm sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
              <div>
                <p className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground">The start, not the end</p>
                <p className="mt-5 text-balance text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  Well-read, well-ordered papers are the foundation for the work that follows.
                </p>
              </div>
              <div className="border-t border-lilac-rule pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
                <p className="text-xl font-semibold leading-snug text-plum sm:text-2xl">
                  My responsibilities can grow with the work you need me to do.
                </p>
                <p className="mt-4 text-base leading-relaxed text-foreground/80">
                  Customers can extend Hobson’s responsibilities with additional skills from a growing library of workflows, including{" "}
                  <span className="font-semibold text-foreground">lease termination</span>,{" "}
                  <span className="font-semibold text-foreground">yielding up</span>,{" "}
                  <span className="font-semibold text-foreground">date management</span>,{" "}
                  <span className="font-semibold text-foreground">rent reviews</span> and{" "}
                  <span className="font-semibold text-foreground">compliance management</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
