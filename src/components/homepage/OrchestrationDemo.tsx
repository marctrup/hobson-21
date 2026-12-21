import { BookOpen, ChevronDown, ChevronUp, FileText, ShieldCheck } from "lucide-react";
import hobsonOwl from "@/assets/hobson-owl-hero.png";

const PdfBadge = () => (
  <span aria-hidden="true" className="flex h-6 w-7 shrink-0 items-center justify-center rounded bg-destructive text-[9px] font-bold tracking-wide text-destructive-foreground">
    PDF
  </span>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">{children}</span>
);

/** Static copy of a supplied Hobson answer; tenant names and the street address are deliberately left out. */
export const OrchestrationDemo = () => (
  <section aria-labelledby="evidence-demo-heading" className="overflow-hidden rounded-2xl border border-border bg-background shadow-xl shadow-foreground/5">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
      <h2 id="evidence-demo-heading" className="text-sm font-semibold text-foreground">Evidence you can trust</h2>
      <span className="text-xs text-muted-foreground">Flat 1 · names removed</span>
    </div>

    <div className="space-y-4 p-5 sm:p-6">
      <div className="flex justify-end">
        <p className="rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground">what is the rent history</p>
      </div>

      <div className="flex items-start gap-2.5">
        <img src={hobsonOwl} alt="Hobson" className="h-8 w-8 shrink-0 object-contain" />
        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-primary/10 px-4 py-3.5 text-sm leading-relaxed text-foreground">
          <p>For Flat 1, the rent position recorded for the current tenancy is:</p>
          <p className="mt-3 break-words font-semibold">AST + Prescribed information- Fully Signed NT1.pdf</p>
          <ul className="mt-1 list-disc pl-5">
            <li>Rent: <strong>£2,800.00 per calendar month</strong>, payable in advance.</li>
          </ul>
          <p className="mt-3 break-words font-semibold">rent increase 2025-2026 v2 NT F1 AGREED.pdf</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>Current Rent: <strong>£2,800.00 per month</strong>.</li>
            <li>
              New Rent: <strong>£2,900 per month</strong> from <strong>28 November 2025</strong>. The memorandum states this reflects RPI of 4.6%, reduced to 3.57% as goodwill.
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-border sm:ml-10">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <FileText aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          <p className="text-sm font-semibold text-foreground">Supporting papers (2)</p>
          <ChevronUp aria-hidden="true" className="ml-auto h-4 w-4 text-muted-foreground" />
        </div>

        <div className="space-y-3 p-3 sm:p-4">
          <div className="rounded-lg border border-border">
            <div className="flex items-center gap-2.5 border-b border-border px-3 py-2.5">
              <PdfBadge />
              <p className="min-w-0 flex-1 break-words text-xs font-semibold text-foreground sm:text-sm">AST + Prescribed information- Fully Signed NT1.pdf</p>
              <ChevronUp aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
            </div>
            <div className="p-3">
              <p className="text-[11px] text-muted-foreground">1 page · 1 clause</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">1</span>
                <span className="text-sm font-semibold text-foreground">Page 1</span>
                <span className="ml-auto flex flex-wrap justify-end gap-1.5">
                  <Chip><BookOpen aria-hidden="true" className="h-3 w-3" />Open the relevant page</Chip>
                  <Chip>1 citation</Chip>
                </span>
              </div>
              <div className="mt-3 rounded-lg border border-border p-3">
                <span className="rounded bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">Financial Terms</span>
                <blockquote className="mt-2 text-sm italic leading-relaxed text-muted-foreground">“Rent: £2800.00 per calendar month, payable in advance.”</blockquote>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2.5">
            <PdfBadge />
            <div className="min-w-0 flex-1">
              <p className="break-words text-xs font-semibold text-foreground sm:text-sm">rent increase 2025-2026 v2 NT F1 AGREED.pdf</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Page 1 · 4 citations</p>
            </div>
            <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>

    <div className="flex items-start gap-2 border-t border-border bg-wash px-5 py-4 sm:px-6">
      <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p className="text-xs leading-relaxed text-muted-foreground">An answer you can check. A decision that stays yours.</p>
    </div>
  </section>
);
