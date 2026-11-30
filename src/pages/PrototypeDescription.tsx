import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  Building2,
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
  SOHO_GROUPS,
  timelineFor,
  type DescriptionView,
  type SourceDescription,
  type TimelineGroup,
} from "./prototypeDescription";

type Message = {
  id: number;
  role: "user" | "hobson";
  text?: string;
  summary?: DescriptionView;
  checks?: boolean;
};

type OpenDetail = { messageId: number; kind: "timeline" | "checks" } | null;

const PAPER_COUNT = distinctDescriptions().length;
const SEED: Message[] = [
  { id: 1, role: "hobson", text: "You’re at Soho House, 3–5 Burlington Gardens. Ask me to describe the Unit or its current occupancy." },
  { id: 2, role: "user", text: "Summarise Unit Soho House" },
  { id: 3, role: "hobson", summary: "unit" },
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
    <li className="relative pl-6">
      <span className={`absolute left-[3px] top-[18px] h-2 w-2 rounded-full border-2 ${open ? "border-primary bg-primary" : "border-primary/45 bg-background"}`} aria-hidden />
      <div className={`rounded-lg ${open ? "bg-secondary/70" : "hover:bg-secondary/50"}`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "Read"} extracted description: ${item.title}, ${item.date}`}
          onClick={onToggle}
          className="flex w-full items-start gap-3 px-3 py-2.5 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-medium text-primary">{item.date}</span>
            <span className="mt-0.5 block text-sm font-semibold text-foreground">{item.title}</span>
            <span className="mt-1 block text-xs leading-5 text-muted-foreground">{item.summary}</span>
          </span>
          {open ? <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /> : <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
        </button>
        {open && (
          <div id={detailsId} className="mx-3 border-t border-border pb-3 pt-3">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"><FileText className="h-3.5 w-3.5 text-primary" aria-hidden />Extracted description</p>
            <p className="text-sm leading-6 text-foreground">{item.description}</p>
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
    <section aria-label={group} className="mt-4">
      <div className="mb-1 flex items-center gap-3">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.13em] text-foreground">{group}</h3>
        <span className="h-px flex-1 bg-border" aria-hidden />
        <span className="text-[11px] text-muted-foreground">{items.length}</span>
      </div>
      <ul className="relative before:absolute before:bottom-5 before:left-[6px] before:top-5 before:w-px before:bg-primary/20">
        {items.map((item) => <TimelineEntry key={item.id} item={item} open={expanded === item.id} onToggle={() => onToggle(item.id)} />)}
      </ul>
    </section>
  );
}

function ChecksList() {
  return (
    <ol className="grid gap-3">
      {SOHO_CHECKS.map((check, index) => (
        <li key={check.title} className="flex gap-2.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-background text-[11px] font-semibold text-warning">{index + 1}</span>
          <div><h3 className="text-sm font-semibold text-foreground">{check.title}</h3><p className="mt-0.5 text-xs leading-5 text-muted-foreground">{check.detail}</p></div>
        </li>
      ))}
    </ol>
  );
}

function ChatSummary({ messageId, view, detail, expandedSource, onDetail, onSource, onScope }: {
  messageId: number;
  view: DescriptionView;
  detail: OpenDetail;
  expandedSource: string | null;
  onDetail: (kind: "timeline" | "checks") => void;
  onSource: (id: string) => void;
  onScope: (view: DescriptionView) => void;
}) {
  const items = timelineFor(view);
  const timelineOpen = detail?.messageId === messageId && detail.kind === "timeline";
  const checksOpen = detail?.messageId === messageId && detail.kind === "checks";
  const title = view === "unit" ? "Unit summary" : "Current occupancy";
  return (
    <article aria-label={`Soho House ${title.toLowerCase()}`} className="overflow-hidden rounded-xl border border-primary/20 bg-background shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/55 px-4 py-2.5">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary"><Building2 className="h-3.5 w-3.5" aria-hidden />{title}</p>
        <div role="group" aria-label="Change summary scope" className="flex gap-1 text-xs">
          <button type="button" aria-pressed={view === "unit"} disabled={view === "unit"} onClick={() => onScope("unit")} className="rounded-full px-2.5 py-1 text-primary disabled:bg-background disabled:font-semibold">Unit</button>
          <button type="button" aria-pressed={view === "occupancy"} disabled={view === "occupancy"} onClick={() => onScope("occupancy")} className="rounded-full px-2.5 py-1 text-primary disabled:bg-background disabled:font-semibold">Current occupancy</button>
        </div>
      </div>

      <div className="px-4 py-4 sm:px-5">
        <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">Soho House</h2>
        <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />{SOHO_ADDRESS} · Basement and ground-floor restaurant</p>
        <p className="mt-3 text-sm leading-6 text-foreground">
          Soho House UK Limited, trading as Cecconi’s, is the current documented occupier under a lease from <strong className="font-semibold">1 July 2014 to 30 June 2029</strong>. The basic rent is <strong className="font-semibold">£1,050,000 a year plus VAT</strong>. A further five-year lease has been agreed for <strong className="font-semibold">2029–2034</strong>.
        </p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          {view === "unit"
            ? "Earlier papers take the Unit’s restaurant history back to 1992; related documents cover outdoor seating, heaters and a rent concession."
            : "Related papers cover assignment and rent-review changes, outdoor seating, heaters and a 2021 rent concession."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
          <Button type="button" variant="ghost" size="sm" aria-expanded={timelineOpen} onClick={() => onDetail("timeline")} className="h-8 gap-1.5 px-2.5 text-xs text-primary">
            <FileText className="h-3.5 w-3.5" aria-hidden />{timelineOpen ? "Hide timeline" : `Show ${view === "unit" ? "Unit" : "occupancy"} timeline`}{timelineOpen ? <ChevronDown className="h-3 w-3" aria-hidden /> : <ChevronRight className="h-3 w-3" aria-hidden />}
          </Button>
          <Button type="button" variant="ghost" size="sm" aria-expanded={checksOpen} onClick={() => onDetail("checks")} className="h-8 gap-1.5 px-2.5 text-xs text-primary">
            <TriangleAlert className="h-3.5 w-3.5" aria-hidden />{checksOpen ? "Hide checks" : "3 points to check"}{checksOpen ? <ChevronDown className="h-3 w-3" aria-hidden /> : <ChevronRight className="h-3 w-3" aria-hidden />}
          </Button>
        </div>

        {timelineOpen && (
          <div className="mt-3 border-t border-border pt-2">
            {SOHO_GROUPS.map((group) => <TimelineGroup key={group} group={group} items={items.filter((item) => item.group === group)} expanded={expandedSource} onToggle={onSource} />)}
          </div>
        )}
        {checksOpen && <div className="mt-3 border-t border-warning-border bg-warning-bg/35 px-3 py-3"><ChecksList /></div>}
        <p className="mt-3 text-[11px] leading-4 text-muted-foreground"><span>{PAPER_COUNT} distinct papers</span> · supplied extraction descriptions only · one repeated description set aside.</p>
      </div>
    </article>
  );
}

export default function PrototypeDescription() {
  const [messages, setMessages] = useState<Message[]>(SEED);
  const [input, setInput] = useState("");
  const [detail, setDetail] = useState<OpenDetail>(null);
  const [expandedSource, setExpandedSource] = useState<string | null>(null);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const nextId = useRef(4);
  const conversation = useAutoFollowScroll([messages, detail, expandedSource]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMessage: Message = { id: nextId.current++, role: "user", text };
    const intent = interpretDescriptionQuestion(text);
    let hobsonMessage: Message;
    if (!intent) {
      hobsonMessage = { id: nextId.current++, role: "hobson", text: "I can summarise this Unit or describe its current occupancy. Which would you like?" };
    } else if (intent.showChecks) {
      hobsonMessage = { id: nextId.current++, role: "hobson", checks: true };
    } else {
      hobsonMessage = { id: nextId.current++, role: "hobson", summary: intent.view };
    }
    setMessages((current) => [...current, userMessage, hobsonMessage]);
    setInput("");
    setDetail(null);
    setExpandedSource(null);
    setSuggestionsOpen(false);
  };

  const restart = () => {
    setMessages(SEED);
    setInput("");
    setDetail(null);
    setExpandedSource(null);
    setSuggestionsOpen(false);
    nextId.current = 4;
  };

  return (
    <>
      <Helmet><title>Description prototype | Hobson</title><meta name="description" content="A private illustrative chat answer built from extracted property paper descriptions." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <main id="main-content" className="flex h-dvh w-full justify-center overflow-hidden bg-secondary/45 text-foreground">
        <section aria-label="Chat with Hobson" className="flex h-full w-full max-w-[920px] flex-col border-x border-border bg-background">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
            <div className="min-w-0"><p className="truncate text-xs text-muted-foreground">3–5 Burlington Gardens</p><h1 className="truncate text-sm font-semibold">Soho House</h1></div>
            <Button variant="ghost" size="sm" aria-label="Restart demo" onClick={restart}><RotateCcw className="h-3.5 w-3.5 sm:mr-2" aria-hidden /><span className="max-sm:hidden">Restart</span></Button>
          </header>

          <div ref={conversation.ref} role="log" aria-label="Conversation" className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6">
            <div className="mx-auto flex max-w-[780px] flex-col gap-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex min-w-0 gap-2.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "hobson" && <img src={owlDefault} alt="Hobson" className="h-9 w-9 shrink-0 object-contain" />}
                  {message.role === "user" ? (
                    <p className="max-w-[85%] whitespace-pre-line break-words rounded-xl bg-primary px-3.5 py-2.5 text-sm leading-6 text-primary-foreground">{message.text}</p>
                  ) : message.summary ? (
                    <div className="min-w-0 flex-1"><ChatSummary messageId={message.id} view={message.summary} detail={detail} expandedSource={expandedSource} onDetail={(kind) => setDetail((current) => current?.messageId === message.id && current.kind === kind ? null : { messageId: message.id, kind })} onSource={(id) => setExpandedSource((current) => current === id ? null : id)} onScope={(view) => send(view === "unit" ? "Summarise Unit Soho House" : "Describe the current occupancy")} /></div>
                  ) : message.checks ? (
                    <section aria-label="Points worth checking" className="min-w-0 flex-1 rounded-xl border border-warning-border bg-warning-bg/35 px-4 py-4">
                      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold"><TriangleAlert className="h-4 w-4 text-warning" aria-hidden />Three points worth checking</h2>
                      <ChecksList />
                    </section>
                  ) : (
                    <p className="max-w-[85%] whitespace-pre-line break-words rounded-xl bg-secondary px-3.5 py-2.5 text-sm leading-6 text-foreground">{message.text}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-t border-border bg-background px-3 pb-3 pt-2 sm:px-6">
            <div className="mx-auto max-w-[780px]">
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
          </div>
        </section>
      </main>
    </>
  );
}
