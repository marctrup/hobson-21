import { FileText, Map as MapIcon, MessageCircle, Send, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import owl from "@/assets/owl-mascot-chat.png";
import { MAP_LAND } from "@/components/homepage/portfolioMapGeometry";

export const MARKETING_SAMPLE_ENTRIES = [
  { date: "1993", group: "Earlier occupancy", title: "Lease of restaurant unit", label: "Lease", detail: "The original lease begins the Unit’s documented occupancy story." },
  { date: "26 June 2000", group: "Earlier occupancy", title: "Licence to Alter dated 26 June", label: "Licence to Alter", detail: "Alteration works are permitted under the lease." },
  { date: "4 August 2021", group: "Current occupancy", title: "Deed of Variation dated 2021", label: "Deed of Variation", detail: "The rent review provisions and basic rent are varied." },
  { date: "25 December 2023", group: "Current occupancy", title: "Rent Review Memorandum dated 2023", label: "Rent Review Memorandum", detail: "The reviewed rent is agreed and recorded against the current occupancy." },
  { date: "12 June 2025", group: "Current occupancy", title: "Licence to Assign dated 12 June", label: "Licence to Assign", detail: "The occupier’s interest is assigned with the landlord’s consent." },
] as const;

export function MarketingTimeline() {
  return (
    <div className="mt-6" aria-label="Illustrative document timeline">
      <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground" aria-hidden="true">2</span>
        <span className="font-semibold text-primary">Knowledge</span>
        <span>Example · Evans House</span>
      </p>
      <ol className="grid grid-cols-2 gap-y-4 sm:grid-cols-5">
        {MARKETING_SAMPLE_ENTRIES.map((entry) => (
          <li key={entry.date} className="min-w-0">
            <div className="relative mb-2 border-t border-primary/30" aria-hidden="true">
              <span className="absolute -top-1 h-2 w-2 rounded-full bg-primary" />
            </div>
            <p className="pr-3 text-[10px] text-muted-foreground">{entry.date}</p>
            <p className="mt-1 pr-3 text-xs font-medium">{entry.label}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function MarketingWorkspace() {
  const [view, setView] = useState("map");
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setView((v) => (v === "map" ? "papers" : "map")), 3500);
    return () => window.clearInterval(id);
  }, [auto]);
  return (
    <div id="preview" className="scroll-mt-24 overflow-hidden rounded-lg border bg-card shadow-xl" aria-label="Illustrative Evans House workspace">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold">Evans House</p>
          <p className="truncate text-[11px] text-muted-foreground">3–5 Burless Gardens · Ground Floor &amp; Basement</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-primary">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground" aria-hidden="true">3</span>
          Work
        </span>
      </div>
      <div className="grid min-h-[440px] grid-cols-[1.05fr_1fr]">
        <div className="flex min-w-0 flex-col border-r">
          <div className="flex items-center gap-2 border-b px-3 py-3 text-xs font-medium text-primary"><MessageCircle className="h-3.5 w-3.5" /> Conversation</div>
          <div className="flex-1 overflow-y-auto p-3">
            <div className="flex items-start gap-2">
              <img src={owl} alt="Hobson" className="h-9 w-8 shrink-0 object-contain" />
              <p className="rounded-lg bg-accent p-2.5 text-xs leading-relaxed">You’re at Evans House. What would you like to know?</p>
            </div>
          </div>
          <div className="mx-3 mb-3 flex items-center gap-2 rounded-md border px-2 py-2 text-[10px] text-muted-foreground"><span className="flex-1">Ask me about this property…</span><Send className="h-3.5 w-3.5" /></div>
        </div>
        <Tabs value={view} onValueChange={(v) => { setAuto(false); setView(v); }} className="flex min-w-0 flex-col">
          <TabsList aria-label="Sample workspace" className="h-[41px] w-full shrink-0 rounded-none border-b bg-background p-1">
            <TabsTrigger value="papers" className="gap-1 px-2 text-[11px] data-[state=active]:bg-accent data-[state=active]:text-primary"><FileText className="h-3 w-3" /> Papers</TabsTrigger>
            <TabsTrigger value="map" className="gap-1 px-2 text-[11px] data-[state=active]:bg-accent data-[state=active]:text-primary"><MapIcon className="h-3 w-3" /> Map</TabsTrigger>
          </TabsList>
          <TabsContent value="map" className="relative m-0 animate-in fade-in-0 duration-500 min-h-[400px] flex-1 overflow-hidden bg-muted">
            <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrative map of Britain and Ireland with Evans House in London">
              {MAP_LAND.map((path, i) => <path key={i} d={path} className="fill-background stroke-border" strokeWidth="0.3" />)}
              <text x="53" y="36" textAnchor="middle" className="fill-muted-foreground" fontSize="3">SCOTLAND</text>
              <text x="23" y="78" textAnchor="middle" className="fill-muted-foreground" fontSize="3">IRELAND</text>
              <text x="73" y="81" textAnchor="middle" className="fill-muted-foreground" fontSize="3">ENGLAND</text>
              <circle cx="80.5" cy="101" r="4" className="fill-primary stroke-background" strokeWidth="1" />
              <circle cx="80.5" cy="101" r="1" className="fill-primary-foreground" />
            </svg>
            <div className="absolute bottom-4 left-3 right-3 flex items-center gap-2 rounded-md border bg-background px-2 py-2 text-[10px] shadow-sm"><MapPin className="h-3 w-3 shrink-0 text-primary" /><span>Evans House · London</span></div>
          </TabsContent>
          <TabsContent value="papers" className="m-0 animate-in fade-in-0 duration-500 min-h-[400px] flex-1 p-3">
            <p className="mb-3 text-[11px] text-muted-foreground">5 documents</p>
            <ol className="relative">
              <span className="absolute bottom-4 left-[7px] top-4 w-px bg-primary/30" aria-hidden="true" />
              {MARKETING_SAMPLE_ENTRIES.map((entry) => (
                <li key={entry.title} className="relative flex gap-3 py-2.5">
                  <span className="relative z-10 mt-0.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
                  <div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-medium"><FileText className="h-3.5 w-3.5 shrink-0 text-primary" />{entry.title}</p><p className="mt-1 text-[10px] text-muted-foreground">{entry.date}</p></div>
                </li>
              ))}
            </ol>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}