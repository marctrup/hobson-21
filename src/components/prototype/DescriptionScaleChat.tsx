import { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import owlDefault from "@/assets/prototype/owl-default.png";
import { Button } from "@/components/ui/button";
import { useAutoFollowScroll } from "@/pages/prototype/useAutoFollowScroll";
import {
  boundedOccupancyMatches,
  formatOccupancyDate,
  groupOccupanciesByPeriod,
  PORTFOLIO_OCCUPANCIES,
  searchOccupancies,
  UNIT_GROUP_OCCUPANCIES,
  type CurrentOccupancy,
  type DescriptionScale,
  type OccupancyPeriodSummary,
} from "@/pages/prototypeDescriptionScales";

type Message = {
  id: number;
  role: "user" | "hobson";
  text?: string;
  timeline?: boolean;
};

const question = "Would you like me to summarise the current occupancy?";

function seedMessages(): Message[] {
  return [
    { id: 1, role: "hobson", text: question },
    { id: 2, role: "user", text: "Yes, summarise current occupancy." },
    { id: 3, role: "hobson", timeline: true },
  ];
}

function OccupancyRow({ record, open, onToggle, showGroup }: {
  record: CurrentOccupancy;
  open: boolean;
  onToggle: () => void;
  showGroup: boolean;
}) {
  const detailsId = `occupancy-${record.id}`;
  return (
    <li className="relative pl-5">
      <span className={`absolute left-[2px] top-[19px] h-2 w-2 rounded-full border-2 ${open ? "border-primary bg-primary" : "border-primary/40 bg-background"}`} aria-hidden />
      <div className={`rounded-lg ${open ? "bg-secondary/70" : "hover:bg-secondary/45"}`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "View"} occupancy: ${record.unit}, ${record.groupName}`}
          onClick={onToggle}
          className="flex w-full items-start gap-3 px-3 py-2.5 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <time dateTime={record.startDate} className="text-xs font-medium text-primary">{formatOccupancyDate(record.startDate)}</time>
              {record.status === "Ending confirmed" && <span className="rounded-full bg-warning-bg px-2 py-0.5 text-[10px] font-medium text-warning">Ending confirmed</span>}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-foreground">{record.unit} · {record.occupier}</span>
            <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{showGroup ? `${record.groupName} · ` : ""}{record.use} · {record.papers} papers</span>
          </span>
          {open ? <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /> : <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
        </button>
        {open && (
          <div id={detailsId} className="mx-3 border-t border-border pb-3 pt-3">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs sm:grid-cols-4">
              <div><dt className="text-muted-foreground">Current occupancy from</dt><dd className="mt-1 font-medium text-foreground">{formatOccupancyDate(record.startDate)}</dd></div>
              <div><dt className="text-muted-foreground">Contractual term end</dt><dd className="mt-1 font-medium text-foreground">{formatOccupancyDate(record.termEnd)}</dd></div>
              <div><dt className="text-muted-foreground">Annual rent</dt><dd className="mt-1 font-medium text-foreground">£{record.annualRent.toLocaleString("en-GB")}</dd></div>
              <div><dt className="text-muted-foreground">Source papers</dt><dd className="mt-1 font-medium text-foreground">{record.papers}</dd></div>
            </dl>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{record.note}</p>
          </div>
        )}
      </div>
    </li>
  );
}

function PeriodSummary({ summary, scope, open, onToggle }: {
  summary: OccupancyPeriodSummary;
  scope: DescriptionScale;
  open: boolean;
  onToggle: () => void;
}) {
  const count = summary.occupancies.length;
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={`${open ? "Hide" : "View"} ${count} occupancies started in ${summary.period}`}
      onClick={onToggle}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left ${open ? "bg-secondary/70" : "hover:bg-secondary/45"}`}
    >
      <span className="w-14 shrink-0 text-sm font-semibold text-primary">{summary.period}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">{count} {count === 1 ? "current occupancy" : "current occupancies"}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {scope === "portfolio" ? "Across the portfolio" : "Units in this group"}{summary.ending ? ` · ${summary.ending} ending confirmed` : ""}
        </span>
      </span>
      {open ? <ChevronDown className="h-4 w-4 shrink-0 text-primary" aria-hidden /> : <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />}
    </button>
  );
}

export function DescriptionScaleChat({ scope }: { scope: DescriptionScale }) {
  const isPortfolio = scope === "portfolio";
  const records = isPortfolio ? PORTFOLIO_OCCUPANCIES : UNIT_GROUP_OCCUPANCIES;
  const title = isPortfolio ? "Portfolio" : "Burlington Gardens Estate";
  const subtitle = isPortfolio ? "42 Unit Groups · 1,248 Units" : "Unit Group · 24 Units";
  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [openPeriod, setOpenPeriod] = useState<string | null>("2026");
  const [showAllPeriod, setShowAllPeriod] = useState<string | null>(null);
  const [expandedOccupancy, setExpandedOccupancy] = useState<string | null>(null);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const nextId = useRef(4);
  const periods = useMemo(() => groupOccupanciesByPeriod(records), [records]);
  const matches = useMemo(() => searchOccupancies(records, search), [records, search]);
  const visibleMatches = isPortfolio ? boundedOccupancyMatches(records, search) : matches;
  const endingCount = records.filter((record) => record.status === "Ending confirmed").length;
  const conversation = useAutoFollowScroll([messages, search, openPeriod, showAllPeriod, expandedOccupancy]);

  const resetDetail = () => {
    setSearch("");
    setOpenPeriod("2026");
    setShowAllPeriod(null);
    setExpandedOccupancy(null);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMessage: Message = { id: nextId.current++, role: "user", text };
    const hobsonMessage: Message = /summar|describe|tell me|current occupan/i.test(text)
      ? { id: nextId.current++, role: "hobson", timeline: true }
      : { id: nextId.current++, role: "hobson", text: question };
    setMessages((current) => [...current, userMessage, hobsonMessage]);
    setInput("");
    setSuggestionsOpen(false);
    resetDetail();
  };

  const restart = () => {
    setMessages(seedMessages());
    setInput("");
    setSuggestionsOpen(false);
    resetDetail();
    nextId.current = 4;
  };

  const updateSearch = (value: string) => {
    setSearch(value);
    setShowAllPeriod(null);
    setExpandedOccupancy(null);
  };

  const timeline = (messageId: number) => (
    <article aria-label={`${title} current occupancy timeline`} className="overflow-hidden rounded-xl border border-primary/20 bg-background shadow-sm">
      <div className="border-b border-border bg-secondary/55 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary"><Building2 className="h-3.5 w-3.5" aria-hidden />{isPortfolio ? "Portfolio timeline" : "Unit Group timeline"}</p>
          <p className="text-[11px] text-muted-foreground">{records.length.toLocaleString("en-GB")} Units · {endingCount} ending confirmed</p>
        </div>
        <label className="mt-3 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="sr-only">Search current occupancies</span>
          <input
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder={isPortfolio ? "Find a Unit, Unit Group or occupier" : "Find a Unit or occupier"}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {search && <button type="button" aria-label="Clear occupancy search" onClick={() => updateSearch("")} className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" aria-hidden /></button>}
        </label>
      </div>

      <div className="px-3 py-3 sm:px-5">
        {search.trim() ? (
          <section aria-label="Occupancy search results">
            <div className="mb-2 flex items-center justify-between gap-3 px-1">
              <h3 className="text-xs font-semibold text-foreground">{matches.length.toLocaleString("en-GB")} matching {matches.length === 1 ? "Unit" : "Units"}</h3>
              {isPortfolio && matches.length > visibleMatches.length && <p className="text-[11px] text-muted-foreground">Showing {visibleMatches.length} of {matches.length}</p>}
            </div>
            {visibleMatches.length ? (
              <ul className="relative before:absolute before:bottom-5 before:left-[5px] before:top-5 before:w-px before:bg-primary/20">
                {visibleMatches.map((record) => <OccupancyRow key={record.id} record={record} showGroup={isPortfolio} open={expandedOccupancy === record.id} onToggle={() => setExpandedOccupancy((current) => current === record.id ? null : record.id)} />)}
              </ul>
            ) : <p className="rounded-lg bg-secondary/60 px-3 py-4 text-sm text-muted-foreground">No current occupancy matches that search.</p>}
            {isPortfolio && matches.length > visibleMatches.length && <p className="mt-2 px-1 text-[11px] leading-4 text-muted-foreground">Refine your search to inspect a smaller set; the full portfolio is never rendered as one long list.</p>}
          </section>
        ) : (
          <div className="grid gap-1">
            {periods.map((summary) => {
              const open = openPeriod === summary.period;
              const showAll = showAllPeriod === summary.period;
              const visible = showAll || isPortfolio ? summary.occupancies : summary.occupancies.slice(0, 3);
              const examples = isPortfolio ? visible.slice(0, 3) : visible;
              return (
                <section key={`${messageId}-${summary.period}`} aria-label={`${summary.period} current occupancies`} className="border-b border-border last:border-b-0">
                  <PeriodSummary summary={summary} scope={scope} open={open} onToggle={() => { setOpenPeriod(open ? null : summary.period); setShowAllPeriod(null); setExpandedOccupancy(null); }} />
                  {open && (
                    <div className="pb-3 pl-2 pr-1 sm:pl-16">
                      <ul className="relative before:absolute before:bottom-5 before:left-[5px] before:top-5 before:w-px before:bg-primary/20">
                        {examples.map((record) => <OccupancyRow key={record.id} record={record} showGroup={isPortfolio} open={expandedOccupancy === record.id} onToggle={() => setExpandedOccupancy((current) => current === record.id ? null : record.id)} />)}
                      </ul>
                      {!isPortfolio && summary.occupancies.length > 3 && (
                        <Button type="button" variant="ghost" size="sm" onClick={() => setShowAllPeriod(showAll ? null : summary.period)} className="ml-5 mt-1 h-8 px-2.5 text-xs text-primary">
                          {showAll ? "Show fewer" : `Show all ${summary.occupancies.length} in ${summary.period}`}
                        </Button>
                      )}
                      {isPortfolio && <p className="ml-5 mt-2 text-[11px] leading-4 text-muted-foreground">Three examples only · search above to inspect any of the {summary.occupancies.length} Units.</p>}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
        <p className="mt-3 border-t border-border pt-3 text-[11px] leading-4 text-muted-foreground">Invented current-occupancy records · latest periods first · detail opens only when requested.</p>
      </div>
    </article>
  );

  return (
    <>
      <Helmet><title>{isPortfolio ? "Portfolio description prototype" : "Unit Group description prototype"} | Hobson</title><meta name="description" content="A private illustrative current-occupancy timeline inside Hobson’s conversation." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <main id="main-content" className="flex h-dvh w-full justify-center overflow-hidden bg-secondary/45 text-foreground">
        <section aria-label="Chat with Hobson" className="flex h-full w-full max-w-[960px] flex-col border-x border-border bg-background">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
            <div className="min-w-0"><p className="truncate text-xs text-muted-foreground">{subtitle}</p><h1 className="truncate text-sm font-semibold">{title}</h1></div>
            <Button variant="ghost" size="sm" aria-label="Restart demo" onClick={restart}><RotateCcw className="h-3.5 w-3.5 sm:mr-2" aria-hidden /><span className="max-sm:hidden">Restart</span></Button>
          </header>

          <div ref={conversation.ref} role="log" aria-label="Conversation" className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6">
            <div className="mx-auto flex max-w-[820px] flex-col gap-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex min-w-0 gap-2.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "hobson" && <img src={owlDefault} alt="Hobson" className="h-9 w-9 shrink-0 object-contain" />}
                  {message.role === "user" ? (
                    <p className="max-w-[85%] whitespace-pre-line break-words rounded-xl bg-primary px-3.5 py-2.5 text-sm leading-6 text-primary-foreground">{message.text}</p>
                  ) : message.timeline ? (
                    <div className="min-w-0 flex-1">{timeline(message.id)}</div>
                  ) : (
                    <p className="max-w-[85%] whitespace-pre-line break-words rounded-xl bg-secondary px-3.5 py-2.5 text-sm leading-6 text-foreground">{message.text}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 border-t border-border bg-background px-3 pb-3 pt-2 sm:px-6">
            <div className="mx-auto max-w-[820px]">
              {suggestionsOpen && (
                <div role="group" aria-label="Things you might try" className="mb-2 border-b border-border pb-2">
                  <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">Things you might try</span><Button type="button" variant="ghost" size="icon" aria-label="Close suggestions" onClick={() => setSuggestionsOpen(false)} className="h-7 w-7"><X className="h-3.5 w-3.5" aria-hidden /></Button></div>
                  <button type="button" onClick={() => send("Summarise current occupancy")} className="block w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary">Summarise current occupancy</button>
                  <button type="button" onClick={() => send(`Describe this ${isPortfolio ? "portfolio" : "Unit Group"}`)} className="block w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary">Describe this {isPortfolio ? "portfolio" : "Unit Group"}</button>
                </div>
              )}
              <form onSubmit={(event) => { event.preventDefault(); send(input); }} className="flex items-center gap-1 rounded-full border border-input bg-background px-2 py-1.5 focus-within:ring-2 focus-within:ring-ring">
                <Button type="button" variant="ghost" size="icon" aria-label="Things you might try" aria-expanded={suggestionsOpen} onClick={() => setSuggestionsOpen((open) => !open)} className="h-8 w-8 shrink-0"><Lightbulb className="h-4 w-4" aria-hidden /></Button>
                <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Ask Hobson" placeholder={`Ask about this ${isPortfolio ? "portfolio" : "Unit Group"}`} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
                <Button type="submit" size="icon" variant="ghost" disabled={!input.trim()} aria-label="Send message" className="h-8 w-8 shrink-0 text-primary"><ArrowRight className="h-5 w-5" aria-hidden /></Button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
