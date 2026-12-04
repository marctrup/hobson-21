// Illustrative data only: invented Units, papers and figures for the portfolio papers prototype.
export type PortfolioPaper = { id: string; date: string; type: string; summary: string };
export type PortfolioUnit = {
  id: string; name: string; group: string; rent: string; tenant: string; papers: PortfolioPaper[];
  rentSources: string[];
};

export const PORTFOLIO_NAME = "Marlowe Estates Portfolio";

export const PORTFOLIO_UNITS: PortfolioUnit[] = [
  {
    id: "russell-1f", name: "First Floor, Russell Square", group: "Russell Square", tenant: "Brightwell Analytics Limited",
    rent: "The current annual rent for First Floor, Russell Square is £45,000, payable quarterly in advance.",
    rentSources: ["rs-lease", "rs-memo"],
    papers: [
      { id: "rs-lease", date: "2019-03-25", type: "Lease", summary: "Ten-year lease to Brightwell Analytics Limited at £40,000 a year, payable quarterly in advance." },
      { id: "rs-lta", date: "2020-07-14", type: "Licence to Alter", summary: "Consent for internal partitioning and new meeting rooms." },
      { id: "rs-memo", date: "2024-03-25", type: "Rent Review Memorandum", summary: "Rent reviewed upwards to £45,000 a year from 25 March 2024." },
      { id: "rs-epc", date: "2024-09-02", type: "Energy Performance Certificate", summary: "Rating C, valid until September 2034." },
      { id: "rs-sc", date: "2025-04-01", type: "Service Charge Budget", summary: "Annual budget for the 2025/26 service charge year." },
    ],
  },
  {
    id: "russell-gf", name: "Ground Floor, Russell Square", group: "Russell Square", tenant: "Hale & Finch Coffee Limited",
    rent: "The current annual rent for Ground Floor, Russell Square is £62,500, payable quarterly in advance.",
    rentSources: ["rg-lease"],
    papers: [
      { id: "rg-lease", date: "2021-06-24", type: "Lease", summary: "Fifteen-year lease to Hale & Finch Coffee Limited at £62,500 a year." },
      { id: "rg-dov", date: "2023-02-10", type: "Deed of Variation", summary: "Permitted use widened to include evening trading." },
    ],
  },
  {
    id: "camden-2", name: "Unit 2, Camden Yard", group: "Camden Yard", tenant: "Northline Studio LLP",
    rent: "The current annual rent for Unit 2, Camden Yard is £28,750, payable monthly in advance.",
    rentSources: ["cy-lease"],
    papers: [
      { id: "cy-lease", date: "2022-01-17", type: "Lease", summary: "Five-year lease to Northline Studio LLP at £28,750 a year, payable monthly." },
      { id: "cy-side", date: "2022-01-17", type: "Side Letter", summary: "Three-month rent-free period personal to the tenant." },
      { id: "cy-epc", date: "2023-05-30", type: "Energy Performance Certificate", summary: "Rating B, valid until May 2033." },
    ],
  },
  {
    id: "temple-3", name: "Third Floor, 63 Temple Row", group: "63 Temple Row", tenant: "Ashby Recruitment Limited",
    rent: "The current annual rent for Third Floor, 63 Temple Row is £37,200, payable quarterly in advance.",
    rentSources: ["tr-lease", "tr-memo"],
    papers: [
      { id: "tr-lease", date: "2017-09-29", type: "Lease", summary: "Ten-year lease to Ashby Recruitment Limited at £33,000 a year." },
      { id: "tr-memo", date: "2022-09-29", type: "Rent Review Memorandum", summary: "Rent reviewed to £37,200 a year." },
      { id: "tr-lta", date: "2025-01-08", type: "Licence to Assign", summary: "Draft licence awaiting signature; not yet completed." },
    ],
  },
];

export const portfolioPaperCount = () => PORTFOLIO_UNITS.reduce((n, u) => n + u.papers.length, 0);

const tokens = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);

/** Finds the Unit a question refers to. Ambiguous building names (several Units) return null. */
export function findUnit(question: string): PortfolioUnit | null {
  const q = tokens(question);
  const scored = PORTFOLIO_UNITS.map((u) => {
    const words = tokens(u.name).filter((w) => !["floor", "unit", "the"].includes(w) || q.includes(w));
    const floorWord = tokens(u.name)[0];
    const hits = words.filter((w) => q.includes(w)).length;
    const floorHit = q.includes(floorWord) ? 1 : 0;
    return { u, score: hits + floorHit };
  }).sort((a, b) => b.score - a.score);
  if (!scored[0] || scored[0].score < 2) return null;
  if (scored[1] && scored[1].score === scored[0].score) return null;
  return scored[0].u;
}

export type Answer = { text: string; unitId?: string; sourceIds?: string[] };

export function answerAtPortfolio(question: string): Answer {
  const unit = findUnit(question);
  if (!unit) {
    return { text: `I can answer that for any Unit in the portfolio. Which one do you mean? For example: ${PORTFOLIO_UNITS.map((u) => u.name).join("; ")}.` };
  }
  if (/tenant|who|occup/i.test(question)) {
    return { text: `${unit.name} is let to ${unit.tenant}.`, unitId: unit.id, sourceIds: [unit.papers[0].id] };
  }
  return { text: unit.rent, unitId: unit.id, sourceIds: unit.rentSources };
}
