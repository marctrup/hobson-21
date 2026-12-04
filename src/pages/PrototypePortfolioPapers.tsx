import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, Building2, FileText, Layers, RotateCcw, X } from "lucide-react";
import owlDefault from "@/assets/prototype/owl-default.png";
import { Button } from "@/components/ui/button";
import { useAutoFollowScroll } from "@/pages/prototype/useAutoFollowScroll";
import {
  answerAtPortfolio, PORTFOLIO_NAME, PORTFOLIO_UNITS, portfolioPaperCount, type PortfolioUnit,
} from "@/pages/prototypePortfolioPapers";

type Message = { id: number; role: "user" | "hobson"; text: string; unitId?: string; sourceIds?: string[] };
type PapersView = { unitId: string; highlight: string[] } | null;

const OPENING = "Tell me what the rent is at First Floor, Russell Square.";
const seed = (): Message[] => [
  { id: 1, role: "user", text: OPENING },
  { id: 2, role: "hobson", ...answerAtPortfolio(OPENING) },
];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const unitById = (id?: string) => PORTFOLIO_UNITS.find((u) => u.id === id);

function UnitPapers({ unit, highlight }: { unit: PortfolioUnit; highlight: string[] }) {
  return (
    <ol className="relative ml-1 before:absolute before:bottom-4 before:left-[5px] before:top-4 before:w-px before:bg-primary/25" aria-label={`Papers for ${unit.name}`}>
      {unit.papers.map((p) => {
        const used = highlight.includes(p.id);
        return (
          <li key={p.id} className="relative py-2 pl-6">
            <span className={`absolute left-0 top-[18px] h-[11px] w-[11px] rounded-full border-2 ${used ? "border-primary bg-primary" : "border-primary/40 bg-background"}`} aria-hidden />
            <div className="rounded-lg border border-border bg-background px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold">{p.type}</p>
                <p className="shrink-0 text-xs text-muted-foreground">{fmt(p.date)}</p>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{p.summary}</p>
              {used && <p className="mt-1.5 text-[11px] font-medium text-primary">Used in my answer</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function PapersPanel({ view, onOpenUnit, onReturn, onClose }: {
  view: PapersView; onOpenUnit: (id: string) => void; onReturn: () => void; onClose?: () => void;
}) {
  const unit = view ? unitById(view.unitId) : undefined;
  return (
    <aside aria-label="Papers" className="flex h-full min-h-0 flex-col bg-secondary/40">
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <h2 className="text-sm font-semibold">Papers</h2>
        </div>
        {onClose && <Button variant="ghost" size="icon" aria-label="Close Papers" onClick={onClose} className="h-8 w-8"><X className="h-4 w-4" aria-hidden /></Button>}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {unit ? (
          <>
            <button type="button" onClick={onReturn} className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Portfolio papers
            </button>
            <div className="mb-3 rounded-lg border border-primary/25 bg-background px-3 py-2.5">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Viewing papers for</p>
              <p className="text-sm font-semibold">{unit.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{unit.papers.length} papers · oldest first · our conversation stays with the whole portfolio</p>
            </div>
            <UnitPapers unit={unit} highlight={view!.highlight} />
          </>
        ) : (
          <>
            <p className="mb-3 text-xs text-muted-foreground">{PORTFOLIO_NAME} · {PORTFOLIO_UNITS.length} Units · {portfolioPaperCount()} papers</p>
            <ul className="space-y-2">
              {PORTFOLIO_UNITS.map((u) => (
                <li key={u.id}>
                  <button type="button" onClick={() => onOpenUnit(u.id)} className="flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-left hover:border-primary/40">
                    <span className="min-w-0"><span className="block truncate text-sm font-medium">{u.name}</span><span className="block text-xs text-muted-foreground">{u.tenant}</span></span>
                    <span className="shrink-0 text-xs text-muted-foreground">{u.papers.length} papers</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <p className="shrink-0 border-t border-border px-4 py-2 text-[11px] text-muted-foreground">Illustrative papers and figures.</p>
    </aside>
  );
}

function RailItem({ icon, label, active }: { icon: "pin" | "doc" | "clock" | "chat"; label: string; active?: boolean }) {
  return (
    <button type="button" aria-label={label} aria-current={active ? "page" : undefined}
      className={`flex w-12 flex-col items-center gap-0.5 rounded-lg py-2 transition focus:outline-none focus:ring-2 focus:ring-primary/40 ${active ? "bg-secondary" : "hover:bg-secondary/60"}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground" aria-hidden>
        {icon === "pin" && (<><path d="M12 22s-7-6.5-7-12a7 7 0 1114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/></>)}
        {icon === "doc" && (<><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></>)}
        {icon === "clock" && (<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>)}
        {icon === "chat" && (<path d="M21 12a8 8 0 11-3-6.2L21 3v6h-6"/>)}
      </svg>
      <span className={`text-center text-[10px] leading-tight ${active ? "font-medium text-primary" : "text-muted-foreground"}`}>{label}</span>
    </button>
  );
}

function LeftRail() {
  return (
    <aside aria-label="Main menu" className="hidden w-[68px] shrink-0 flex-col items-center gap-2 border-r border-border bg-background py-4 md:flex">
      <img src={owlDefault} alt="Hobson" className="mb-2 h-10 w-10 object-contain" />
      <RailItem icon="pin" label="Portfolio" active />
      <RailItem icon="doc" label="Documents" />
      <RailItem icon="clock" label={"What I'm Up To"} />
      <RailItem icon="chat" label="Chat History" />
      <div className="mt-auto flex flex-col items-center gap-3 pb-2">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-md" aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </span>
        <span className="text-center text-[10px] leading-tight text-muted-foreground">A new conversation</span>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-semibold">MT</div>
      </div>
    </aside>
  );
}

export default function PrototypePortfolioPapers() {
  const [messages, setMessages] = useState<Message[]>(seed);
  const [input, setInput] = useState("");
  const [view, setView] = useState<PapersView>(null);
  const [mobilePapers, setMobilePapers] = useState(false);
  const nextId = useRef(3);
  const conversation = useAutoFollowScroll([messages.length]);
  const viewingUnit = view ? unitById(view.unitId) : undefined;

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text }, { id: nextId.current++, role: "hobson", ...answerAtPortfolio(text) }]);
    setInput("");
  };
  const openUnit = (unitId: string, highlight: string[] = []) => { setView({ unitId, highlight }); setMobilePapers(true); };
  const restart = () => { setMessages(seed()); setView(null); setMobilePapers(false); setInput(""); nextId.current = 3; };

  const panel = (close?: () => void) => <PapersPanel view={view} onOpenUnit={(id) => openUnit(id)} onReturn={() => setView(null)} onClose={close} />;

  return (
    <>
      <Helmet><title>Portfolio papers prototype | Hobson</title><meta name="description" content="Viewing a Unit's papers without leaving portfolio scope." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <main id="main-content" className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
        <LeftRail />
        <section aria-label="Chat with Hobson" className="flex h-full min-w-0 flex-1 flex-col border-r border-border">
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <Layers className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              <div className="min-w-0"><p className="text-[11px] text-muted-foreground">Talking about</p><h1 className="truncate text-sm font-semibold">{PORTFOLIO_NAME}</h1></div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobilePapers(true)}><FileText className="mr-1.5 h-3.5 w-3.5" aria-hidden />Papers</Button>
              <Button variant="ghost" size="sm" aria-label="Restart demo" onClick={restart}><RotateCcw className="h-3.5 w-3.5 sm:mr-2" aria-hidden /><span className="max-sm:hidden">Restart</span></Button>
            </div>
          </header>

          <div ref={conversation.ref} role="log" aria-label="Conversation" className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6">
            <div className="mx-auto flex max-w-[720px] flex-col gap-4">
              {messages.map((m) => {
                const unit = unitById(m.unitId);
                const isViewing = !!unit && view?.unitId === unit.id;
                return (
                  <div key={m.id} className={`flex min-w-0 gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    {m.role === "hobson" && <img src={owlDefault} alt="Hobson" className="h-9 w-9 shrink-0 object-contain" />}
                    {m.role === "user" ? (
                      <p className="max-w-[85%] break-words rounded-xl bg-primary px-3.5 py-2.5 text-sm leading-6 text-primary-foreground">{m.text}</p>
                    ) : (
                      <div className="max-w-[85%] rounded-xl bg-secondary px-3.5 py-2.5 text-sm leading-6">
                        <p>{m.text}</p>
                        {unit && (
                          <button type="button" onClick={() => openUnit(unit.id, m.sourceIds ?? [])} aria-pressed={isViewing}
                            className="mt-2 inline-flex items-center gap-1.5 border-t border-border pt-2 text-xs text-primary hover:underline">
                            <FileText className="h-3.5 w-3.5" aria-hidden />
                            {isViewing ? "Showing" : "View"} all Papers — {unit.name}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="shrink-0 border-t border-border bg-background px-3 pb-3 pt-2 sm:px-6">
            <div className="mx-auto max-w-[720px]">
              <p className="mb-1.5 flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
                <Building2 className="h-3 w-3" aria-hidden /> Asking across the whole portfolio
                {viewingUnit && <span>· viewing {viewingUnit.name} papers</span>}
              </p>
              <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-1 rounded-full border border-input bg-background py-1.5 pl-4 pr-2 focus-within:ring-2 focus-within:ring-ring">
                <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Ask Hobson" placeholder="Ask about any Unit, e.g. rent at Unit 2, Camden Yard" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
                <Button type="submit" size="icon" variant="ghost" disabled={!input.trim()} aria-label="Send message" className="h-8 w-8 shrink-0 text-primary"><ArrowRight className="h-5 w-5" aria-hidden /></Button>
              </form>
            </div>
          </div>
        </section>

        <div className="hidden h-full w-[400px] shrink-0 lg:block">{panel()}</div>
        {mobilePapers && <div className="fixed inset-0 z-40 lg:hidden">{panel(() => setMobilePapers(false))}</div>}
      </main>
    </>
  );
}
