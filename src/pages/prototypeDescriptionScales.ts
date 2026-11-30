export type DescriptionScale = "unitgroup" | "portfolio";
export type OccupancyStatus = "Current" | "Ending confirmed";
export type OccupancyPeriod = "2026" | "2025" | "2024" | "2023" | "2022" | "Earlier";

export type CurrentOccupancy = {
  id: string;
  unit: string;
  groupName: string;
  occupier: string;
  use: string;
  startDate: string;
  termEnd: string;
  annualRent: number;
  papers: number;
  status: OccupancyStatus;
  note: string;
};

export type OccupancyPeriodSummary = {
  period: OccupancyPeriod;
  occupancies: CurrentOccupancy[];
  ending: number;
};

export const OCCUPANCY_PERIODS: OccupancyPeriod[] = ["2026", "2025", "2024", "2023", "2022", "Earlier"];
export const PORTFOLIO_SEARCH_LIMIT = 8;

const occupancy = (
  id: string,
  unit: string,
  occupier: string,
  use: string,
  startDate: string,
  termEnd: string,
  annualRent: number,
  papers: number,
  status: OccupancyStatus = "Current",
): CurrentOccupancy => ({
  id,
  unit,
  groupName: "Burlington Gardens Estate",
  occupier,
  use,
  startDate,
  termEnd,
  annualRent,
  papers,
  status,
  note: status === "Ending confirmed"
    ? "An illustrative confirmed ending has been recorded; this is not inferred from the contractual term end."
    : "The supplied papers describe this as the current documented occupancy.",
});

// Twenty-four invented current occupancies used only by the Unit Group prototype.
export const UNIT_GROUP_OCCUPANCIES: CurrentOccupancy[] = [
  occupancy("bg-01", "Soho House", "Soho House UK Limited", "Restaurant", "2014-07-01", "2029-06-30", 1050000, 11),
  occupancy("bg-02", "Unit 1", "North & Pine Coffee Limited", "Café", "2026-02-12", "2031-02-11", 86000, 4),
  occupancy("bg-03", "Unit 2", "Aster Gallery Limited", "Gallery", "2026-04-03", "2036-04-02", 142000, 6),
  occupancy("bg-04", "Unit 3", "Harbour & Finch Menswear Limited", "Retail", "2026-06-21", "2031-06-20", 97500, 5, "Ending confirmed"),
  occupancy("bg-05", "Unit 4", "Cedar Dental Studio Limited", "Clinic", "2026-08-15", "2036-08-14", 118000, 7),
  occupancy("bg-06", "Unit 5", "Burlington Books Limited", "Retail", "2026-10-02", "2031-10-01", 72000, 3),
  occupancy("bg-07", "Unit 6", "Atelier Morrow Limited", "Studio", "2025-01-20", "2030-01-19", 110000, 5),
  occupancy("bg-08", "Unit 7", "Linden & Grey Opticians Limited", "Retail", "2025-03-17", "2035-03-16", 132000, 8),
  occupancy("bg-09", "Unit 8", "Fieldwork Architects LLP", "Office", "2025-07-01", "2030-06-30", 165000, 9),
  occupancy("bg-10", "Unit 9", "Paloma Home Limited", "Showroom", "2025-09-12", "2030-09-11", 124000, 4),
  occupancy("bg-11", "Unit 10", "Sable Wellness Limited", "Wellbeing", "2024-02-05", "2029-02-04", 91000, 5),
  occupancy("bg-12", "Unit 11", "Carter Bloom Florists Limited", "Retail", "2024-05-24", "2029-05-23", 68000, 4, "Ending confirmed"),
  occupancy("bg-13", "Unit 12", "Marlowe Financial Planning Limited", "Office", "2024-11-11", "2034-11-10", 178000, 8),
  occupancy("bg-14", "Unit 13", "Juniper Table Limited", "Restaurant", "2023-03-01", "2028-02-29", 215000, 10),
  occupancy("bg-15", "Unit 14", "Form & Function Furniture Limited", "Showroom", "2023-08-19", "2033-08-18", 149000, 6),
  occupancy("bg-16", "Unit 15", "Oakline Wealth Limited", "Office", "2022-01-10", "2027-01-09", 186000, 7),
  occupancy("bg-17", "Unit 16", "Wren Physiotherapy Limited", "Clinic", "2022-06-06", "2032-06-05", 103000, 5),
  occupancy("bg-18", "Unit 17", "Penny Black Delicatessen Limited", "Retail", "2022-09-26", "2027-09-25", 79500, 4),
  occupancy("bg-19", "Unit 18", "Burlington Tailors Limited", "Retail", "2021-04-12", "2031-04-11", 127000, 8),
  occupancy("bg-20", "Unit 19", "Hale & Sons Watches Limited", "Retail", "2021-10-04", "2026-10-03", 154000, 9, "Ending confirmed"),
  occupancy("bg-21", "Unit 20", "Kite Education Limited", "Education", "2020-02-17", "2030-02-16", 116000, 6),
  occupancy("bg-22", "Unit 21", "Meadow & Moss Interiors Limited", "Studio", "2019-05-07", "2029-05-06", 88000, 5),
  occupancy("bg-23", "Unit 22", "Sterling Chocolatiers Limited", "Retail", "2018-11-01", "2028-10-31", 76000, 4),
  occupancy("bg-24", "Unit 23", "Westbourne Property Partners LLP", "Office", "2017-07-03", "2027-07-02", 172000, 8),
];

const PORTFOLIO_PLACES = [
  "Burlington Gardens Estate", "Temple Row", "Linear Park", "King Street Manchester", "Deansgate Arcade", "Bristol Harbourside",
  "Leeds Dock", "Spinningfields", "Glasgow Merchant City", "Edinburgh George Street", "Birmingham Colmore Row", "Oxford Westgate",
  "Reading Station Hill", "Cambridge Station Road", "Brighton Lanes", "Southampton Harbour", "Cardiff Central Square", "Newcastle Quayside",
  "Liverpool ONE", "Sheffield Kelham", "Nottingham Lace Market", "Leicester Cultural Quarter", "Coventry Friargate", "Milton Keynes Centre",
  "Watford Clarendon Road", "Croydon Ruskin Square", "Canary Wharf East", "Stratford East Village", "Hammersmith Broadway", "Richmond Riverside",
  "Kingston Ancient Market", "Guildford High Street", "Cheltenham Promenade", "Bath SouthGate", "Exeter Princesshay", "Plymouth Armada Way",
  "Norwich Chantry Place", "York Coppergate", "Durham Riverwalk", "Harrogate Station Parade", "Chester Northgate", "Aberdeen Union Square",
];

const OPERATORS = [
  "North & Pine Coffee Limited", "Aster Gallery Limited", "Harbour & Finch Menswear Limited", "Cedar Dental Studio Limited",
  "Burlington Books Limited", "Atelier Morrow Limited", "Linden & Grey Opticians Limited", "Fieldwork Architects LLP",
  "Paloma Home Limited", "Sable Wellness Limited", "Carter Bloom Florists Limited", "Marlowe Financial Planning Limited",
  "Juniper Table Limited", "Form & Function Furniture Limited", "Oakline Wealth Limited", "Wren Physiotherapy Limited",
  "Penny Black Delicatessen Limited", "Burlington Tailors Limited", "Hale & Sons Watches Limited", "Kite Education Limited",
  "Meadow & Moss Interiors Limited", "Sterling Chocolatiers Limited", "Westbourne Property Partners LLP", "Orchard Workspace Limited",
];

const USES = ["Office", "Retail", "Restaurant", "Studio", "Clinic", "Showroom"];

export function buildPortfolioOccupancies(): CurrentOccupancy[] {
  let sequence = 0;
  return PORTFOLIO_PLACES.flatMap((groupName, groupIndex) => {
    // 24 groups of 31 plus 18 groups of 28 = exactly 1,248 Units.
    const unitCount = groupIndex < 24 ? 31 : 28;
    return Array.from({ length: unitCount }, (_, unitIndex) => {
      const index = sequence++;
      const year = 2012 + (index % 15);
      const month = 1 + ((index * 5) % 12);
      const day = 1 + ((index * 7) % 28);
      const startDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const status: OccupancyStatus = index % 19 === 0 ? "Ending confirmed" : "Current";
      return {
        id: `portfolio-${groupIndex + 1}-${unitIndex + 1}`,
        unit: `Unit ${String(unitIndex + 1).padStart(2, "0")}`,
        groupName,
        occupier: OPERATORS[(index + groupIndex) % OPERATORS.length],
        use: USES[(index + unitIndex) % USES.length],
        startDate,
        termEnd: `${year + (index % 2 === 0 ? 5 : 10)}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        annualRent: 48000 + ((index * 17500) % 420000),
        papers: 2 + (index % 9),
        status,
        note: status === "Ending confirmed"
          ? "An illustrative confirmed ending has been recorded; this is not inferred from the contractual term end."
          : "The supplied papers describe this as the current documented occupancy.",
      };
    });
  });
}

// One deterministic local collection: no backend, uploads or production records.
export const PORTFOLIO_OCCUPANCIES = buildPortfolioOccupancies();

export function periodFor(startDate: string): OccupancyPeriod {
  const year = startDate.slice(0, 4);
  return (["2026", "2025", "2024", "2023", "2022"] as const).includes(year as "2026") ? year as OccupancyPeriod : "Earlier";
}

export function groupOccupanciesByPeriod(records: CurrentOccupancy[]): OccupancyPeriodSummary[] {
  return OCCUPANCY_PERIODS.map((period) => {
    const occupancies = records
      .filter((record) => periodFor(record.startDate) === period)
      .sort((a, b) => b.startDate.localeCompare(a.startDate));
    return { period, occupancies, ending: occupancies.filter((record) => record.status === "Ending confirmed").length };
  }).filter((summary) => summary.occupancies.length > 0);
}

export function searchOccupancies(records: CurrentOccupancy[], query: string): CurrentOccupancy[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return records;
  return records.filter((record) => [record.unit, record.groupName, record.occupier, record.use]
    .some((value) => value.toLowerCase().includes(needle)));
}

export function boundedOccupancyMatches(records: CurrentOccupancy[], query: string, limit = PORTFOLIO_SEARCH_LIMIT): CurrentOccupancy[] {
  return searchOccupancies(records, query).slice(0, limit);
}

export function formatOccupancyDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, day)));
}
