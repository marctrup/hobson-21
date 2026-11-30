import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Lightbulb,
  MapPin,
  RotateCcw,
  TriangleAlert,
  X,
} from "lucide-react";
import owlDefault from "@/assets/prototype/owl-default.png";
import { Button } from "@/components/ui/button";
import { useAutoFollowScroll } from "./prototype/useAutoFollowScroll";
import {
  distinctDescriptions,
  interpretDescriptionQuestion,
  SOHO_ADDRESS,
  SOHO_CHECKS,
  SOHO_FACTS,
  SOHO_GROUPS,
  timelineFor,
  type DescriptionView,
  type SourceDescription,
  type TimelineGroup,
} from "./prototypeDescription";

type Message = { id: number; role: "user" | "hobson"; text: string };

const PAPER_COUNT = distinctDescriptions().length;
const SEED: Message[] = [
  { id: 1, role: "hobson", text: "You’re at Soho House, 3–5 Burlington Gardens. Ask me to describe the Unit or its current occupancy." },
  { id: 2, role: "user", text: "Summarise Unit Soho House" },
  { id: 3, role: "hobson", text: `Of course. Here is the Unit summary, drawn from the descriptions in ${PAPER_COUNT} distinct papers.` },
];

const SUGGESTIONS = [
  { label: "Summarise the Unit", text: "Summarise Unit Soho House" },
  { label: "Describe the current occupancy", text: "Describe the current occupancy" },
  { label: "Tell me about this property", text: "Tell me about this property" },
  { label: "What needs checking?", text: "What needs checking?" },
];

function TimelineEntry({ item, open, onToggle }: { item: SourceDescription; open: boolean; onToggle: () => void }) {
  const detailsId = `source-${item.id}`;
  return (
    <li className="relative pl-7">
      <span className={`absolute left-[3px] top-5 h-2.5 w-2.5 rounded-full border-2 ${open ? "border-primary bg-primary" : "border-primary/45 bg-background"}`} aria-hidden />
      <div className={`overflow-hidden rounded-lg border transition-colors ${open ? "border-primary/30 bg-background" : "border-transparent bg-transparent hover:border-border hover:bg-background"}`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "Read"} extracted description: ${item.title}, ${item.date}`}
          onClick={onToggle}
          className="grid w-full grid-cols-[1fr_auto] gap-3 px-3 py-3 text-left sm:grid-cols-[140px_1fr_auto] sm:px-4"
        >
          <span className="col-span-2 text-xs font-medium text-primary sm:col-span-1 sm:pt-0.5">{item.date}</span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-foreground">{item.title}</span>
            <span className="mt-1 block text-sm leading-6 text-muted-foreground">{item.summary}</span>
          </span>
          {open ? <ChevronDown className="mt-1 h-4 w-4 text-primary" aria-hidden /> : <ChevronRight className="mt-1 h-4 w-4 text-muted-foreground" aria-hidden />}
        </button>
        {open && (
          <div id={detailsId} className="mx-3 mb-3 border-t border-border pt-3 sm:mx-4 sm:pl-[152px]">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              <FileText className="h-3.5 w-3.5 text-primary" aria-hidden />Extracted description
            </p>
            <p className="text-sm leading-7 text-foreground">{item.description}</p>
          </div>
        )}
      </div>
    </li>
  );
}

function TimelineGroup({ group, items, expanded, onToggle }: {
  group: TimelineGroup;
  items: SourceDescription[];
  expanded: string | null;
  onToggle: (id: string) => void;
}) {
  if (!items.length) return null;
  return (
    <section aria-label={group} className="mt-7">
      <div className="mb-2 flex items-center gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">{group}</h3>
        <span className="h-px flex-1 bg-border" aria-hidden />
        <span className="text-xs text-muted-foreground">{items.length} {items.length === 1 ? "paper" : "papers"}</span>
      </div>
      <ul className="relative space-y-1 before:absolute before:bottom-5 before:left-2 before:top-5 before:w-px before:bg-primary/20">
        {items.map((item) => <TimelineEntry key={item.id} item={item} open={expanded === item.id} onToggle={() => onToggle(item.id)} />)}
      </ul>
    </section>
  );
}

function SummaryAnswer({ view, expanded, checksOpen, resetVersion, onToggleSource, onToggleChecks, onView }: {
  view: DescriptionView;
  expanded: string | null;
  checksOpen: boolean;
  resetVersion: number;
  onToggleSource: (id: string) => void;
  onToggleChecks: () => void;
  onView: (view: DescriptionView) => void;
}) {
  const items = timelineFor(view);
  const title = view === "unit" ? "Unit summary" : "Current occupancy";
  const scrollArea = useRef<HTMLDivElement>(null);
  const checks = useRef<HTMLElement>(null);

  useEffect(() => {
    scrollArea.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [view, resetVersion]);

  useEffect(() => {
    if (!checksOpen) return;
    const frame = requestAnimationFrame(() => checks.current?.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    }));
    return () => cancelAnimationFrame(frame);
  }, [checksOpen]);

  return (
    <section aria-label={`Soho House ${title.toLowerCase()}`} className="flex min-h-0 min-w-0 flex-1 flex-col bg-secondary/45">
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-background px-4 py-2 sm:px-6">
        <p className="flex items-center gap-2 text-sm font-medium"><FileText className="h-4 w-4 text-primary" aria-hidden />Answer from your papers</p>
        <div role="group" aria-label="Summary scope" className="flex rounded-lg bg-secondary p-1">
          {(["unit", "occupancy"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => onView(option)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${view === option ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {option === "unit" ? "Unit" : "Current occupancy"}
            </button>
          ))}
        </div>
      </header>

      <div ref={scrollArea} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-7 lg:px-10 lg:py-9">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            <Building2 className="h-4 w-4" aria-hidden />{title}
            <span className="h-1 w-1 rounded-full bg-primary/40" aria-hidden />
            <span className="font-medium normal-case tracking-normal text-muted-foreground">{PAPER_COUNT} distinct papers</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">Soho House</h1>
          <p className="mt-2 flex items-start gap-1.5 text-sm leading-6 text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden />{SOHO_ADDRESS} · Basement and ground-floor restaurant</p>

          <div className="mt-6 border-l-2 border-primary pl-4 sm:pl-5">
            <p className="text-[16px] leading-8 text-foreground sm:text-[17px]">
              Soho House UK Limited, trading as Cecconi’s, is the current documented occupier under a 15-year lease running from <strong className="font-semibold">1 July 2014 to 30 June 2029</strong>. The basic rent has been <strong className="font-semibold">£1,050,000 a year plus VAT since 1 July 2022</strong>. A further five-year lease has been agreed for <strong className="font-semibold">1 July 2029 to 30 June 2034</strong>.
            </p>
            <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
              {view === "unit"
                ? "The Unit’s documented history goes back to a restaurant lease commencing in 1992. Related documents also cover outdoor seating, outdoor heaters and a rent concession agreed in 2021."
                : "The current record also includes variations to assignment and rent review provisions, a 2021 rent concession, and separate documents covering outdoor seating and heaters."}
            </p>
          </div>

          <section aria-labelledby="at-a-glance" className="mt-8">
            <h2 id="at-a-glance" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">At a glance</h2>
            <dl className="mt-3 grid overflow-hidden rounded-xl border border-border bg-background sm:grid-cols-2 xl:grid-cols-3">
              {SOHO_FACTS.map((fact, index) => (
                <div key={fact.label} className={`px-4 py-4 ${index > 0 ? "border-t border-border sm:border-t-0" : ""} ${index % 2 === 1 ? "sm:border-l" : ""} ${index > 1 ? "sm:border-t" : ""} xl:border-t-0 ${index > 0 && index % 3 !== 0 ? "xl:border-l" : "xl:border-l-0"} ${index >= 3 ? "xl:border-t" : ""}`}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.09em] text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium leading-6 text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="unit-story" className="mt-9">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="unit-story" className="text-xl font-semibold tracking-[-0.015em] text-foreground">{view === "unit" ? "The Unit’s story" : "The occupancy’s story"}</h2>
                <p className="mt-1 text-sm text-muted-foreground">Select an entry to read the extracted description behind it.</p>
              </div>
              <span className="text-xs text-muted-foreground">{items.length} timeline entries</span>
            </div>
            {SOHO_GROUPS.map((group) => (
              <TimelineGroup key={group} group={group} items={items.filter((item) => item.group === group)} expanded={expanded} onToggle={onToggleSource} />
            ))}
          </section>

          <section ref={checks} className="mt-8 overflow-hidden rounded-xl border border-warning-border bg-warning-bg/45" aria-label="Points worth checking">
            <button type="button" aria-expanded={checksOpen} onClick={onToggleChecks} className="flex w-full items-center gap-3 px-4 py-4 text-left">
              <TriangleAlert className="h-5 w-5 shrink-0 text-warning" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">Points worth checking</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">Three details to resolve before relying on the whole history</span>
              </span>
              <span className="rounded-full bg-background px-2 py-1 text-xs font-semibold text-warning">3</span>
              {checksOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden /> : <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />}
            </button>
            {checksOpen && (
              <ol className="grid gap-4 border-t border-warning-border px-4 py-4 sm:px-5">
                {SOHO_CHECKS.map((check, index) => (
                  <li key={check.title} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-background text-xs font-semibold text-warning">{index + 1}</span>
                    <div><h3 className="text-sm font-semibold text-foreground">{check.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{check.detail}</p></div>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <footer className="mt-6 flex items-start gap-2 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <p>Built only from the supplied extraction descriptions. One repeated description is set aside rather than counted as another distinct paper.</p>
          </footer>
        </div>
      </div>
    </section>
  );
}

export default function PrototypeDescription() {
  const [messages, setMessages] = useState<Message[]>(SEED);
  const [input, setInput] = useState("");
  const [view, setView] = useState<DescriptionView>("unit");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [checksOpen, setChecksOpen] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const conversation = useAutoFollowScroll([messages]);

  const reply = (text: string) => setMessages((current) => [...current, { id: Date.now() + current.length, role: "hobson", text }]);

  const changeView = (next: DescriptionView) => {
    setView(next);
    setExpanded(null);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), role: "user", text }]);
    setInput("");
    setSuggestionsOpen(false);
    const intent = interpretDescriptionQuestion(text);
    if (!intent) {
      reply("I can describe or summarise this Unit and its current occupancy using the supplied paper descriptions. Try “Summarise the Unit” or “Describe the current occupancy”.");
      return;
    }
    changeView(intent.view);
    setChecksOpen(!!intent.showChecks);
    if (intent.showChecks) {
      reply("There are three specific points: the future lease length conflicts, a referenced 2008 agreement is missing, and one rent-variation description is repeated. I’ve opened the details beneath the timeline.");
    } else {
      reply(intent.view === "occupancy"
        ? "Here is the current occupancy, with earlier Unit history removed. The future arrangement remains separate from the present lease."
        : `Here is the whole Unit history, drawn from ${PAPER_COUNT} distinct papers. Earlier occupancy, the current occupancy and the future arrangement are kept separate.`);
    }
  };

  const restart = () => {
    setMessages(SEED);
    setInput("");
    setView("unit");
    setExpanded(null);
    setChecksOpen(false);
    setResetVersion((version) => version + 1);
    setSuggestionsOpen(false);
  };

  return (
    <>
      <Helmet><title>Description prototype | Hobson</title><meta name="description" content="A private illustrative answer built from extracted property paper descriptions." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <main id="main-content" className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground md:flex-row">
        <aside className="flex w-[68px] shrink-0 flex-col items-center border-r border-border bg-background py-4 max-md:hidden" aria-label="Prototype context">
          <img src={owlDefault} alt="Hobson" className="h-10 w-10 object-contain" />
          <span className="mt-8 grid h-10 w-10 place-items-center rounded-lg bg-secondary text-primary" title="Unit"><Building2 className="h-5 w-5" aria-hidden /><span className="sr-only">Unit</span></span>
          <span className="mt-auto grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-semibold">MT</span>
        </aside>

        <section aria-label="Chat with Hobson" className="flex h-[40%] min-h-[250px] w-full shrink-0 flex-col border-b border-border bg-background md:h-full md:min-h-0 md:w-[380px] md:border-b-0 md:border-r lg:w-[420px]">
          <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
            <div className="min-w-0"><p className="truncate text-xs text-muted-foreground">3–5 Burlington Gardens</p><p className="truncate text-sm font-semibold">Soho House</p></div>
            <Button variant="ghost" size="sm" aria-label="Restart demo" onClick={restart}><RotateCcw className="h-3.5 w-3.5 sm:mr-2" aria-hidden /><span className="max-sm:hidden">Restart</span></Button>
          </header>

          <div ref={conversation.ref} role="log" aria-label="Conversation" className="relative flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex min-w-0 gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                {message.role === "hobson" && <img src={owlDefault} alt="Hobson" className="h-8 w-8 shrink-0 object-contain" />}
                <p className={`max-w-[85%] whitespace-pre-line break-words rounded-xl px-3.5 py-2.5 text-sm leading-6 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>{message.text}</p>
              </div>
            ))}
          </div>

          <div className="shrink-0 border-t border-border px-3 pb-3 pt-2">
            {suggestionsOpen && (
              <div role="group" aria-label="Things you might try" className="mb-2 border-b border-border pb-2">
                <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">Things you might try</span><Button type="button" variant="ghost" size="icon" aria-label="Close suggestions" onClick={() => setSuggestionsOpen(false)} className="h-7 w-7"><X className="h-3.5 w-3.5" aria-hidden /></Button></div>
                {SUGGESTIONS.map((suggestion) => <button key={suggestion.label} type="button" onClick={() => send(suggestion.text)} className="block w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary">{suggestion.label}</button>)}
              </div>
            )}
            <form onSubmit={(event) => { event.preventDefault(); send(input); }} className="flex items-center gap-1 rounded-full border border-input bg-background px-2 py-1.5 focus-within:ring-2 focus-within:ring-ring">
              <Button type="button" variant="ghost" size="icon" aria-label="Things you might try" aria-expanded={suggestionsOpen} onClick={() => setSuggestionsOpen((open) => !open)} className="h-8 w-8 shrink-0"><Lightbulb className="h-4 w-4" aria-hidden /></Button>
              <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Ask Hobson" placeholder="Ask about this Unit" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              <Button type="submit" size="icon" variant="ghost" disabled={!input.trim()} aria-label="Send message" className="h-8 w-8 shrink-0 text-primary"><ArrowRight className="h-5 w-5" aria-hidden /></Button>
            </form>
          </div>
        </section>

        <SummaryAnswer view={view} expanded={expanded} checksOpen={checksOpen} resetVersion={resetVersion} onToggleSource={(id) => setExpanded((current) => current === id ? null : id)} onToggleChecks={() => setChecksOpen((open) => !open)} onView={changeView} />
      </main>
    </>
  );
}
