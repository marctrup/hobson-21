import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, ArrowDown, FileText, Mail, ClipboardCheck, ShieldCheck, Building2, Sheet, MessageSquare } from "lucide-react";
import { GlobalHeader } from "@/components/GlobalHeader";
import { Button } from "@/components/ui/button";
import { getCaseStudyStructuredData } from "@/utils/seo-data";

const PATH = "/learn/case-studies/new-letting-less-administration";
const URL = `https://hobsonschoice.ai${PATH}`;
const DESCRIPTION =
  "How Hobson coordinates a commercial property new-letting workflow around QUBE, existing spreadsheets, departmental communications and digital approvals.";

const flow = [
  { title: "Give me the papers", owner: "Property manager", text: "Share the lease and ask me to prepare the new letting.", icon: FileText },
  { title: "I read and prepare", owner: "Hobson", text: "I fill your existing Excel form and flag missing information.", icon: Sheet },
  { title: "Shall I draft the emails?", owner: "Your choice", text: "Yes: I prepare editable drafts for Admin and Facilities Management.", note: "No: we continue the conversation. No emails are prepared or sent.", icon: MessageSquare },
  { title: "Review, edit, authorise", owner: "Property manager", text: "Check the drafts. I send the emails in parallel only with your approval.", note: "Not authorised? Drafts stay put, awaiting your instructions.", icon: Mail },
  { title: "Complete the form", owner: "Property manager + Hobson", text: "You supply the remaining details. I prepare the completed form.", icon: ClipboardCheck },
  { title: "Approve or return", owner: "Designated reviewer", text: "The reviewer checks the form. If returned, you amend and resubmit.", note: "Only the approved form goes to Accounts, with authorisation.", icon: ShieldCheck },
  { title: "Accounts updates QUBE", owner: "Accounts + property manager", text: "Accounts enters the information. You verify it. I keep the progress tracker current.", icon: Building2 },
];

const CaseStudyNewLetting = () => (
  <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Helmet>
        <title>A new let. Less administration. — Hobson case study</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="A new let. Less administration. — Hobson case study" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="A new let. Less administration. — Hobson case study" />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">
          {JSON.stringify(getCaseStudyStructuredData({
            headline: "A new let. Less administration.",
            path: PATH,
            description: DESCRIPTION,
            datePublished: "2026-12-07",
          }))}
        </script>
      </Helmet>
    <GlobalHeader />
    <main className="flex-1">
      <article>
        <header className="border-b border-bone bg-wash">
          <div className="mx-auto max-w-5xl px-6 pb-12 pt-8 sm:pb-16">
            <Link to="/learn/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-70">
              <ArrowLeft className="h-4 w-4" /> All case studies
            </Link>
            <div className="mt-10 grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Case study · Commercial property</p>
                <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">A new let.<br />Less administration.</h1>
                <p className="mt-5 max-w-lg text-lg leading-7 text-muted-foreground">Reading leases. Filling forms. Chasing emails. I take on the repetition. Your team keeps the decisions.</p>
              </div>
              <div className="rounded-2xl border border-statement-rule bg-gradient-to-br from-statement to-statement-end p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">One flow. Every year.</p>
                <p className="mt-3 font-serif text-6xl leading-none tracking-tight sm:text-7xl">10 <span className="text-2xl sm:text-3xl">working days</span></p>
                <p className="mt-4 text-lg font-medium">Potentially freed for better work.</p>
                <p className="mt-5 border-t border-statement-rule pt-4 text-sm leading-6 text-muted-foreground">45 minutes × 2 lettings a week × 52 weeks<br /><strong className="font-semibold text-foreground">78 hours, roughly 10 working days.</strong></p>
              </div>
            </div>
            <p className="mt-6 text-xs leading-5 text-muted-foreground">Estimated opportunity based on the existing process, not measured savings. Assumes the full 45 minutes is saved per letting, with eight-hour working days. Actual savings need validation.</p>
          </div>
        </header>

        <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16" aria-labelledby="flow-heading">
          <div className="mb-9 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">The flow with Hobson</p>
            <h2 id="flow-heading" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">I prepare. You decide.</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">Same people. Same Excel forms. Same QUBE. Less passing work back and forth.</p>
          </div>
          <ol className="mx-auto max-w-3xl" aria-label="New letting flow with Hobson">
            {flow.map((step, index) => {
              const Icon = step.icon;
              const hobson = step.owner === "Hobson";
              return (
                <li key={step.title}>
                  <div className={`rounded-xl border p-5 sm:p-6 ${hobson ? "border-primary/20 bg-wash" : "border-bone bg-background"}`}>
                    <div className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-wash text-sm font-semibold text-foreground">{index + 1}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{step.owner}</p>
                        <h3 className="mt-1 font-serif text-xl tracking-tight sm:text-2xl">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
                        {step.note && <p className="mt-3 border-t border-bone pt-3 text-xs leading-5 text-muted-foreground">{step.note}</p>}
                      </div>
                      <Icon className="mt-1 hidden h-5 w-5 shrink-0 text-primary sm:block" aria-hidden="true" />
                    </div>
                  </div>
                  {index < flow.length - 1 && <div className="flex h-8 items-center justify-center" aria-hidden="true"><ArrowDown className="h-4 w-4 text-muted-foreground" /></div>}
                </li>
              );
            })}
          </ol>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm font-medium">Nothing goes out without your say-so.</p>
        </section>

        <section className="border-y border-statement-rule bg-gradient-to-br from-statement to-statement-end" aria-labelledby="more-flows-heading">
          <div className="mx-auto max-w-4xl px-6 py-12 text-center sm:py-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">One flow is only the start</p>
            <h2 id="more-flows-heading" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Small savings. Repeated. Added together.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Your business has many flows. I can take on the repetitive work across them, freeing hours that add up over the year.</p>
            <p className="mt-4 text-sm text-muted-foreground">Each flow has its own saving. This estimate covers new lettings alone.</p>
            <Button asChild size="lg" className="mt-7 h-auto max-w-full whitespace-normal rounded-full px-6 py-3">
              <a href="mailto:info@hobsonschoice.ai?subject=What%20Hobson%20could%20automate%20for%20my%20business">Talk to us about your flows <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></a>
            </Button>
          </div>
        </section>
      </article>
    </main>
  </div>
);

export default CaseStudyNewLetting;
