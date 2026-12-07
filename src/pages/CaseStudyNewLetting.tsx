import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileText,
  ListChecks,
  Mail,
  MessageSquare,
  Sheet,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Workflow,
} from "lucide-react";
import { GlobalHeader } from "@/components/GlobalHeader";
import { Button } from "@/components/ui/button";
import { getCaseStudyStructuredData } from "@/utils/seo-data";

const PATH = "/learn/case-studies/new-letting-less-administration";
const URL = `https://hobsonschoice.ai${PATH}`;
const DESCRIPTION =
  "How Hobson coordinates a commercial property new-letting workflow around QUBE, existing spreadsheets, departmental communications and digital approvals.";

const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";
const BRASS = "var(--brass)";
const PAPER = "var(--paper)";
const WASH = "var(--bone-wash)";
const BORDER = "var(--bone)";

const stats = [
  { value: "45 minutes", label: "Existing administrative time per new letting" },
  { value: "78 hours", label: "Potential annual time saving at two new lettings per week" },
  { value: "10+ working days", label: "Potential administrative time recovered annually" },
];

const beforeSteps = [
  { label: "Review lease documents", icon: FileText },
  { label: "Manually complete Excel form", icon: Sheet },
  { label: "Gather missing information", icon: MessageSquare },
  { label: "Email departments", icon: Mail },
  { label: "Circulate printed forms", icon: FileCheck2 },
  { label: "Pass to Accounts", icon: Users },
  { label: "Update QUBE", icon: Building2 },
  { label: "Update progress tracker", icon: ListChecks },
];

const differences = [
  ["Manual document review", "Information gathered from relevant Papers"],
  ["Manual spreadsheet completion", "Existing templates automatically populated"],
  ["Repeated departmental emails", "Coordinated communications"],
  ["Printed approval forms", "Digital approvals within Hobson"],
  ["Manual progress tracking", "Tracker updated from recorded outcomes"],
  ["Staff coordinating every step", "Hobson coordinating the workflow"],
];

const benefits = [
  { title: "Less administration", text: "Reduce repetitive manual work.", icon: Clock3 },
  { title: "Greater consistency", text: "Follow established business processes.", icon: Workflow },
  { title: "Clear accountability", text: "Know who has approved and completed each activity.", icon: ShieldCheck },
  { title: "Existing systems retained", text: "No unnecessary replacement of established software.", icon: Building2 },
];

const Reveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px", threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } motion-reduce:translate-y-0 motion-reduce:opacity-100`}
    >
      {children}
    </div>
  );
};

const SectionHeading = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) => (
  <div className="max-w-3xl">
    <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: BRASS }}>
      {eyebrow}
    </p>
    <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl" style={{ color: INK }}>
      {title}
    </h2>
    {children && <div className="mt-5 text-base leading-7 sm:text-lg" style={{ color: MUTED }}>{children}</div>}
  </div>
);

const Role = ({ children, hobson = false }: { children: React.ReactNode; hobson?: boolean }) => (
  <span
    className="inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]"
    style={
      hobson
        ? { backgroundColor: "hsl(var(--highlight-colour) / 0.10)", color: BRASS }
        : { backgroundColor: WASH, color: MUTED, border: `1px solid ${BORDER}` }
    }
  >
    {children}
  </span>
);

const Stage = ({
  number,
  title,
  role,
  hobson = false,
  children,
  last = false,
}: {
  number: string;
  title: string;
  role: string;
  hobson?: boolean;
  children: React.ReactNode;
  last?: boolean;
}) => (
  <div className="relative flex gap-4 sm:gap-6">
    {!last && <span className="absolute bottom-0 left-[21px] top-11 w-px sm:left-[25px]" style={{ backgroundColor: BORDER }} aria-hidden="true" />}
    <span
      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-semibold sm:h-[52px] sm:w-[52px] sm:text-sm ${
        hobson ? "bg-primary text-primary-foreground" : "border border-bone bg-background"
      }`}
      style={hobson ? undefined : { color: INK }}
    >
      {number}
    </span>
    <div className="min-w-0 flex-1 pb-10 pt-1">
      <Role hobson={hobson}>{role}</Role>
      <h3 className="mt-3 font-serif text-2xl font-normal tracking-tight" style={{ color: INK }}>{title}</h3>
      <div className="mt-3 text-[15px] leading-7" style={{ color: MUTED }}>{children}</div>
    </div>
  </div>
);

const Tracker = () => (
  <aside className="self-start xl:sticky xl:top-24" aria-labelledby="tracker-heading">
    <div className="overflow-hidden rounded-2xl border border-bone bg-background shadow-sm">
      <div className="flex items-center gap-3 border-b border-bone px-5 py-4" style={{ backgroundColor: WASH }}>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Sheet className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold" style={{ color: INK }}>New lettings tracker</p>
          <p className="text-xs" style={{ color: MUTED }}>Illustrative Excel record</p>
        </div>
      </div>
      <dl className="divide-y divide-bone px-5 text-sm">
        {[
          ["Property", "18 Bedford Street"],
          ["Unit", "First floor"],
          ["Tenant", "North & Grey Ltd"],
          ["Form type", "New letting"],
          ["Initial approval", "4 December 2026"],
          ["Accounts handover", "Ready after approval"],
          ["Final verification", "Outstanding"],
        ].map(([label, value]) => (
          <div key={label} className="grid grid-cols-[1fr_1.15fr] gap-3 py-3">
            <dt style={{ color: MUTED }}>{label}</dt>
            <dd className="font-medium" style={{ color: INK }}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center gap-2 border-t border-bone px-5 py-3 text-xs" style={{ color: MUTED }}>
        <CheckCircle2 className="h-4 w-4 text-primary" />
        Updated as each activity is completed
      </div>
    </div>
    <h3 id="tracker-heading" className="mt-6 font-serif text-2xl font-normal leading-snug" style={{ color: INK }}>
      No more manually updating progress trackers.
    </h3>
    <p className="mt-3 text-sm leading-6" style={{ color: MUTED }}>
      Hobson maintains the existing Excel tracker as each applicable activity is completed, giving the team visibility of what has been done and what remains outstanding.
    </p>
  </aside>
);

const CaseStudyNewLetting = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PAPER }}>
      <Helmet>
        <title>A new lease. Less administration. — Hobson case study</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="A new lease. Less administration. — Hobson case study" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="A new lease. Less administration. — Hobson case study" />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">
          {JSON.stringify(getCaseStudyStructuredData({
            headline: "A new lease. Less administration.",
            path: PATH,
            description: DESCRIPTION,
            datePublished: "2026-12-07",
          }))}
        </script>
      </Helmet>
      <GlobalHeader />

      <main className="flex-1">
        <article>
          <header className="border-b border-bone" style={{ backgroundColor: WASH }}>
            <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 sm:pb-20">
              <Link to="/learn/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-70">
                <ArrowLeft className="h-4 w-4" /> All case studies
              </Link>
              <div className="mt-12 max-w-4xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: BRASS }}>
                  Case study · Commercial property asset management
                </p>
                <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl md:text-6xl" style={{ color: INK }}>
                  A new lease.<br />Less administration.
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8" style={{ color: MUTED }}>
                  How Hobson transforms a manual new letting process into an intelligent, coordinated workflow — working alongside the client's existing property management software, QUBE.
                </p>
              </div>
              <div className="mt-12 grid overflow-hidden rounded-2xl border border-bone bg-background sm:grid-cols-3">
                {stats.map((stat, index) => (
                  <div key={stat.value} className={`p-6 sm:p-8 ${index > 0 ? "border-t border-bone sm:border-l sm:border-t-0" : ""}`}>
                    <p className="font-serif text-3xl font-normal tracking-tight sm:text-4xl" style={{ color: BRASS }}>{stat.value}</p>
                    <p className="mt-3 text-sm leading-6" style={{ color: MUTED }}>{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 max-w-3xl text-xs leading-5" style={{ color: MUTED }}>
                Savings are estimates based on the existing process and two new lettings per week. They are subject to pilot validation, not independently measured results.
              </p>
            </div>
          </header>

          <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading eyebrow="The challenge" title="A new letting shouldn't mean another 45 minutes of administration.">
              <p>Every new commercial letting triggers a series of administrative tasks.</p>
              <p className="mt-4">The property team must review legal documents, populate spreadsheets, obtain missing information, coordinate departmental communications and circulate forms for approval before information can be entered into QUBE.</p>
              <p className="mt-4">Much of this work is manual, repetitive and dependent on colleagues passing information between departments.</p>
            </SectionHeading>
          </Reveal>

          <section className="border-y border-bone" style={{ backgroundColor: WASH }}>
            <Reveal className="mx-auto max-w-[1400px] px-6 py-20 sm:py-24">
              <SectionHeading eyebrow="Before Hobson" title="Eight steps. Too much passing back and forth." />
              <ol className="mt-10 flex flex-col gap-3 md:flex-row md:items-stretch md:overflow-x-auto md:pb-4" aria-label="The existing administrative workflow">
                {beforeSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.label} className="relative flex min-w-0 flex-col items-center gap-3 md:min-w-[174px] md:flex-1">
                      <div className="flex w-full items-center gap-3 rounded-xl border border-bone bg-background p-4 md:h-full md:min-h-[150px] md:flex-col md:items-start md:justify-between">
                        <div className="flex w-full items-center justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ backgroundColor: WASH, color: MUTED }}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[10px] font-semibold tabular-nums" style={{ color: MUTED }}>{String(index + 1).padStart(2, "0")}</span>
                        </div>
                        <p className="text-sm font-medium leading-5" style={{ color: INK }}>{step.label}</p>
                      </div>
                      {index < beforeSteps.length - 1 && (
                        <>
                          <ArrowDown className="h-4 w-4 shrink-0 md:hidden" style={{ color: MUTED }} aria-hidden="true" />
                          <ArrowRight className="hidden h-4 w-4 shrink-0 md:absolute md:-right-3.5 md:top-1/2 md:z-10 md:block md:-translate-y-1/2" style={{ color: MUTED }} aria-hidden="true" />
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </section>

          <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.85fr]">
              <SectionHeading eyebrow="The solution" title="One conversation. An entire workflow.">
                <p>Rather than asking the property team to change its existing systems or business processes, Hobson coordinates the administrative journey around them.</p>
              </SectionHeading>
              <div className="rounded-2xl border border-bone p-6 sm:p-8" style={{ backgroundColor: WASH }}>
                <p className="text-[15px] leading-7" style={{ color: INK }}>
                  The team continues using QUBE, its existing Excel templates and established departmental responsibilities.
                </p>
                <div className="my-6 h-px" style={{ backgroundColor: BORDER }} />
                <p className="text-[15px] leading-7" style={{ color: MUTED }}>
                  Hobson takes care of the repetitive work, coordinates the people involved and keeps track of progress.
                </p>
              </div>
            </div>
          </Reveal>

          <section className="border-y border-bone" style={{ backgroundColor: WASH }}>
            <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
              <Reveal>
                <SectionHeading eyebrow="The journey with Hobson" title="Preparation moves. Decisions stay with people.">
                  <p>Hobson's activities and human approvals are marked separately throughout the journey.</p>
                </SectionHeading>
              </Reveal>
              <div className="mt-12 grid gap-12 xl:grid-cols-[minmax(0,1fr)_320px]">
                <Reveal>
                  <div>
                    <Stage number="01" title="Start with a conversation" role="Property manager instructs">
                      <p>The property manager simply asks Hobson to prepare the new letting information.</p>
                      <div className="mt-5 flex items-start gap-3 rounded-xl border border-bone bg-background p-4 shadow-sm">
                        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <p className="font-medium" style={{ color: INK }}>“Please prepare the QUBE form for our new letting.”</p>
                      </div>
                    </Stage>
                    <Stage number="02" title="From legal documents to Excel" role="Hobson prepares" hobson>
                      <p>Hobson reviews the relevant lease and supporting documents and populates the client's existing QUBE spreadsheet template.</p>
                      <p className="mt-3">Missing information and fields requiring confirmation are identified.</p>
                    </Stage>
                    <Stage number="03" title="First digital approval" role="Property manager approves">
                      <p>The property manager reviews and approves the initial information directly within Hobson.</p>
                    </Stage>
                    <Stage number="04" title="Three activities, progressing together" role="Coordinated in parallel" hobson>
                      <p>Departmental communications can progress independently. Every email is sent only following authorisation.</p>
                      <div className="relative mt-6 grid gap-3 md:grid-cols-3">
                        <span className="absolute left-[16.66%] right-[16.66%] top-0 hidden h-px md:block" style={{ backgroundColor: BORDER }} aria-hidden="true" />
                        {[
                          { title: "Complete the form", text: "Hobson gathers outstanding information through conversation and prepares the completed spreadsheet.", icon: Sheet },
                          { title: "Business rates", text: "Hobson prepares the departmental email, attaches the relevant documents and includes instructions to update business rates.", icon: Mail },
                          { title: "Facilities management", text: "Hobson gathers the property manager's instructions and prepares the communication to the facilities management team.", icon: Users },
                        ].map((branch) => {
                          const Icon = branch.icon;
                          return (
                            <div key={branch.title} className="relative rounded-xl border border-bone bg-background p-5 pt-6 shadow-sm">
                              <span className="absolute -top-[5px] left-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary md:block" aria-hidden="true" />
                              <Icon className="h-5 w-5 text-primary" />
                              <h4 className="mt-4 font-semibold" style={{ color: INK }}>{branch.title}</h4>
                              <p className="mt-2 text-sm leading-6" style={{ color: MUTED }}>{branch.text}</p>
                            </div>
                          );
                        })}
                      </div>
                    </Stage>
                    <Stage number="05" title="Digital approval, not printed paperwork" role="Designated reviewer approves">
                      <p>Hobson coordinates the second approval, notifying the designated reviewer when the completed form is ready.</p>
                      <p className="mt-3">The reviewer checks and signs off the form directly within Hobson.</p>
                    </Stage>
                    <Stage number="06" title="A clear handover to Accounts" role="Accounts completes its own process">
                      <p>Hobson prepares and sends the approved spreadsheet to Accounts following authorisation.</p>
                      <p className="mt-3">Accounts continues using its existing systems, saves the approved form, updates QUBE and confirms completion within Hobson.</p>
                    </Stage>
                    <Stage number="07" title="Final verification" role="Property manager signs off" last>
                      <p>The property manager checks the QUBE entries and digitally signs off the completed work.</p>
                      <p className="mt-3">Hobson retains the record of approvals, communications and completed activities.</p>
                    </Stage>
                  </div>
                </Reveal>
                <Reveal><Tracker /></Reveal>
              </div>
            </div>
          </section>

          <Reveal className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <SectionHeading eyebrow="The difference" title="The same process. Far less administration." />
            <div className="mt-10 overflow-hidden rounded-2xl border border-bone">
              <div className="grid grid-cols-2 px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] sm:px-7" style={{ backgroundColor: WASH, color: MUTED }}>
                <span>Before Hobson</span><span style={{ color: BRASS }}>With Hobson</span>
              </div>
              {differences.map(([before, after]) => (
                <div key={before} className="grid grid-cols-2 border-t border-bone px-5 py-5 text-sm leading-6 sm:px-7">
                  <span className="pr-4" style={{ color: MUTED }}>{before}</span>
                  <span className="flex items-start gap-2 font-medium" style={{ color: INK }}><Check className="mt-1 h-4 w-4 shrink-0 text-primary" />{after}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <section className="border-y border-bone" style={{ backgroundColor: INK }}>
            <Reveal className="mx-auto max-w-6xl px-6 py-20 text-primary-foreground sm:py-24">
              <div className="mx-auto max-w-4xl text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/65">Working with your existing systems</p>
                <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
                  We're not replacing QUBE.<br />We're automating the work around it.
                </h2>
              </div>
              <div className="mt-12 flex flex-col items-center justify-center gap-3 lg:flex-row">
                <div className="w-full max-w-[220px] rounded-xl border border-primary-foreground/20 px-5 py-5 text-center">
                  <FileText className="mx-auto h-5 w-5 text-primary-foreground/70" />
                  <p className="mt-3 text-sm font-medium">Legal documents</p>
                </div>
                <ArrowDown className="h-5 w-5 text-primary-foreground/45 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 text-primary-foreground/45 lg:block" />
                <div className="w-full max-w-[220px] rounded-xl bg-primary px-5 py-5 text-center text-primary-foreground shadow-lg">
                  <Sparkles className="mx-auto h-5 w-5" />
                  <p className="mt-3 text-sm font-semibold">Hobson coordinates</p>
                </div>
                <ArrowDown className="h-5 w-5 text-primary-foreground/45 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 text-primary-foreground/45 lg:block" />
                <div className="w-full max-w-[300px] rounded-xl border border-primary-foreground/20 px-5 py-5 text-center">
                  <p className="text-sm font-medium">Your established workflow</p>
                  <p className="mt-2 text-xs leading-5 text-primary-foreground/65">Excel templates · departmental communications · digital approvals · progress tracking</p>
                </div>
                <ArrowDown className="h-5 w-5 text-primary-foreground/45 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 text-primary-foreground/45 lg:block" />
                <div className="w-full max-w-[220px] rounded-xl border border-primary-foreground/20 px-5 py-5 text-center">
                  <UserCheck className="mx-auto h-5 w-5 text-primary-foreground/70" />
                  <p className="mt-3 text-sm font-medium">Accounts updates QUBE</p>
                  <p className="mt-1 text-xs text-primary-foreground/65">Existing software retained</p>
                </div>
              </div>
              <div className="mx-auto mt-12 max-w-3xl text-center text-base leading-7 text-primary-foreground/75">
                <p>Businesses shouldn't have to replace their property management software to benefit from AI.</p>
                <p className="mt-4">Hobson works around existing systems, processes and responsibilities, helping property teams spend less time on administration and more time managing property.</p>
              </div>
            </Reveal>
          </section>

          <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading eyebrow="Beyond time savings" title="A quieter way to coordinate the work." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="rounded-2xl border border-bone bg-background p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-5 font-serif text-xl font-normal" style={{ color: INK }}>{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-6" style={{ color: MUTED }}>{benefit.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="mx-auto max-w-6xl px-6 pb-20 sm:pb-24">
            <div className="rounded-[24px] border border-bone px-6 py-12 text-center sm:px-12 sm:py-16" style={{ backgroundColor: WASH }}>
              <ClipboardCheck className="mx-auto h-7 w-7 text-primary" />
              <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl" style={{ color: INK }}>
                Your processes. Your systems.<br />Your AI co-worker.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7" style={{ color: MUTED }}>
                Every property business operates differently. Hobson adapts to your established workflows, helping automate the administrative work that connects your people, documents and systems.
              </p>
              <Button asChild size="lg" className="mt-8 h-auto max-w-full whitespace-normal rounded-full px-6 py-3 text-center font-semibold">
                <a href="mailto:rochelle.t@hobsonschoice.ai?subject=What%20Hobson%20could%20automate%20for%20my%20business">
                  Discover what Hobson could automate for your business <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </Reveal>
        </article>
      </main>
    </div>
  );
};

export default CaseStudyNewLetting;
