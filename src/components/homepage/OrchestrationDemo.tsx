import { FileText, ShieldCheck } from "lucide-react";
import hobsonOwl from "@/assets/hobson-owl-hero.png";

/** Static, explicitly illustrative evidence: never presented as a pilot result. */
export const OrchestrationDemo = () => (
  <section aria-labelledby="evidence-demo-heading" className="overflow-hidden rounded-2xl border border-border bg-background shadow-xl shadow-foreground/5">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
      <h2 id="evidence-demo-heading" className="text-sm font-semibold text-foreground">Evidence you can trust</h2>
      <span className="text-xs text-muted-foreground">Illustrative example</span>
    </div>
    <div className="space-y-5 p-5 sm:p-6">
      <div className="ml-8 rounded-2xl rounded-tr-sm bg-foreground px-4 py-3 text-sm leading-relaxed text-background">
        What is the current annual rent for this Unit?
      </div>
      <div className="flex items-start gap-3">
        <img src={hobsonOwl} alt="" className="h-9 w-9 shrink-0 object-contain" />
        <div className="min-w-0 flex-1">
          <p className="mb-2 text-sm font-semibold text-primary">Hobson</p>
          <p className="text-base leading-relaxed text-foreground">
            The current rent is <strong>£48,000 a year.</strong> The later deed of variation changed the original £45,000 rent in the lease.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Here is the wording that supports my answer.</p>
        </div>
      </div>
      <div className="rounded-xl border border-primary/20 bg-wash p-4 sm:p-5">
        <div className="flex items-start gap-2">
          <FileText aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-semibold text-foreground">Deed of variation</p>
            <p className="mt-1 text-xs text-muted-foreground">Clause 2.1 · Page 2</p>
          </div>
          <span className="ml-auto shrink-0 rounded-full border border-border bg-background px-2 py-1 text-[10px] font-medium text-foreground">Current rent</span>
        </div>
        <blockquote className="mt-4 border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-foreground">
          “With effect from 1 January 2026, the Annual Rent shall be £48,000.”
        </blockquote>
      </div>
      <details className="rounded-xl border border-border px-4 py-3 text-sm">
        <summary className="cursor-pointer font-medium text-primary marker:text-primary">Compare with the original lease</summary>
        <div className="mt-3 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">Lease · Clause 4.1 · Page 6</p>
          <blockquote className="mt-2 leading-relaxed text-foreground">“The Tenant shall pay the Annual Rent of £45,000.”</blockquote>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Read with the later variation, not as the current rent on its own.</p>
        </div>
      </details>
      <p className="text-xs leading-relaxed text-muted-foreground">Sample wording and figures, not a customer’s papers.</p>
    </div>
    <div className="flex items-start gap-2 border-t border-border bg-wash px-5 py-4 sm:px-6">
      <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p className="text-xs leading-relaxed text-muted-foreground">An answer you can check. A decision that stays yours.</p>
    </div>
  </section>
);
