export type DescriptionView = "unit" | "occupancy";
export type TimelineGroup = "Earlier occupancy" | "Current occupancy" | "Future arrangement";

export type SourceDescription = {
  id: string;
  title: string;
  date: string;
  group: TimelineGroup;
  summary: string;
  description: string;
  duplicateOf?: string;
};

export type DescriptionIntent = {
  view: DescriptionView;
  showChecks?: boolean;
};

export const SOHO_ADDRESS = "3–5 Burlington Gardens, London W1S 3EP";

export const SOHO_DESCRIPTIONS: SourceDescription[] = [
  {
    id: "original-lease-1993",
    title: "Original restaurant lease",
    date: "1993",
    group: "Earlier occupancy",
    summary: "A 15-year term commenced on 1 July 1992, with staged rents, five-yearly reviews and tenant break options.",
    description: "Lease of restaurant unit at 3-5 Burlington Gardens, London W1, made in 1993 (handwritten date, \"18 Oct...\" partly illegible). Landlord: Pensions Management (SWF) Limited. Tenant: Cecconi Restaurateurs Limited. Guarantor: Guiseppe Enzo Cecconi. Term 15 years from 1 July 1992 to 30 June 2007. Basic rent £43,500 (Forty Three Thousand Five Hundred Pounds) to 30 September 1993; £100,000 (One Hundred Thousand Pounds) from 1 October 1993 to 30 September 1996; £120,000 (One Hundred and Twenty Thousand Pounds) from 1 October 1996. Rent payable quarterly. Open market rent reviews on 1 July 1997 and 1 July 2002, upward only. Tenant break on 1 July 1997 and 1 July 2002 on 12 months' notice.",
  },
  {
    id: "reversionary-lease-2000",
    title: "Following lease agreed",
    date: "26 June 2000",
    group: "Earlier occupancy",
    summary: "A seven-year reversionary lease was agreed for 1 July 2007 to 30 June 2014, including the parking space.",
    description: "Reversionary lease dated 26 June 2000 between The Equitable Life Assurance Society (landlord), Cecconi Restaurateurs Limited (tenant) and Guiseppe Enzo Cecconi (guarantor). It covers the restaurant unit at 3-5 Burlington Gardens, London W1, with the parking space. Term is 7 years, commencing 1 July 2007 and expiring 30 June 2014. Basic Rent is set under the Second Schedule, starting at the Original Lease rent payable at 30 June 2007. Reviews fall on 1 July 2007 and 1 July 2012 (every five years), to open market rent. The Original Lease is dated 18 October 1993.",
  },
  {
    id: "supplemental-agreement-2013",
    title: "Earlier agreement varied",
    date: "3 January 2013",
    group: "Current occupancy",
    summary: "The 2008 Agreement for Lease was varied to remove the landlord’s termination right and amend the permitted-use wording.",
    description: "Supplemental Agreement dated 3 January 2013 between Bedell Corporate Trustees Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited (Tenant). It varies the Agreement for Lease dated 11 January 2008 for the restaurant unit at Ground Floor and Basement, 3-5 Burlington Gardens, London W1. Clause 7 (Landlord's right to terminate) is deleted, and clause 3.17.2 is amended to add \"A1 or\" before \"A3 of\". Titles: NGL860956 and 268177.",
  },
  {
    id: "current-lease-2014",
    title: "Current lease",
    date: "17 September 2014",
    group: "Current occupancy",
    summary: "Soho House UK Limited took a 15-year term from 1 July 2014, initially at £640,000 a year.",
    description: "Reversionary lease dated 17 September 2014 of the restaurant unit at 3-5 Burlington Gardens, London W1, between Bedell Corporate Trustees Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited trading as Cecconi's (Tenant). Term is 15 years from 1 July 2014 to 30 June 2029. Rent is £640,000 per annum (six hundred and forty thousand pounds), payable quarterly. Rent is reviewed on 1 July 2017, then every subsequent five years, to open market rent. No premium. It reverses the Original Lease dated 26 June 2000, which is the existing lease it follows.",
  },
  {
    id: "assignment-variation-2018",
    title: "Assignment restriction added",
    date: "2018 · day and month blank",
    group: "Current occupancy",
    summary: "Assignment of the restaurant premises was linked to assignment of the agreement for the future lease.",
    description: "Deed of Variation dated 2018 (day and month left blank) between Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited, trading as Cecconi's (Tenant). It varies the lease dated 17 September 2014 of Restaurant Unit, 3-5 Burlington Gardens, London W1, for 15 years from 1 July 2014. Clause 3.21.7 is varied to add a restriction on assigning the demised premises without also assigning the agreement for reversionary lease. Title numbers are 268177 and NGL957771.",
  },
  {
    id: "rent-variation-2021",
    title: "Basic rent revised",
    date: "4 August 2021",
    group: "Current occupancy",
    summary: "The basic rent was set at £1,050,000 a year plus VAT from 1 July 2022, and the rent-review provisions were amended.",
    description: "Deed of Variation dated 2021-08-04 between Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited (Tenant). It varies the lease dated 17 September 2014 of the Basement and Ground Floor Restaurant, 3-5 Burlington Gardens, London W1S 3EP. It amends Schedule 2 rent review provisions, setting Basic Rent from 1 July 2022 at £1,050,000 (One Million and Fifty Thousand Pounds) per annum exclusive of VAT.",
  },
  {
    id: "rent-variation-2021-duplicate",
    title: "Basic rent revised — repeated description",
    date: "4 August 2021",
    group: "Current occupancy",
    summary: "A second extraction repeats the same rent and rent-review amendments.",
    duplicateOf: "rent-variation-2021",
    description: "Deed of Variation dated 2021-08-04 between Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited (Tenant). It varies the Lease dated 17 September 2014 of the Basement and Ground Floor Restaurant, 3-5 Burlington Gardens, London W1S 3EP. It sets the Basic Rent from 1 July 2022 at £1,050,000 per annum (One Million and Fifty Thousand Pounds) exclusive of VAT and amends the Schedule 2 rent review provisions.",
  },
  {
    id: "rent-concession-2021",
    title: "Rent concession agreed",
    date: "4 August 2021",
    group: "Current occupancy",
    summary: "A personal side letter granted a £350,000 credit against arrears, subject to its stated conditions.",
    description: "Side letter dated 2021-08-04 from Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust, to Soho House UK Limited. It grants a rent concession credit of £350,000 exclusive of VAT against arrears of £1,080,466.72 for the basement and ground floor restaurant, 3-5 Burlington Gardens, London W1S 3EP. The tenant pays £1 consideration. The settlement amount of £660,466.72 is due by 2021-07-30. The concession terminates on assignment, underletting or breach. The letter is personal to the parties and confidential. The Lease is dated 2014-09-17.",
  },
  {
    id: "sitting-out-licence-2021",
    title: "Outdoor seating licensed",
    date: "4 August 2021",
    group: "Current occupancy",
    summary: "A personal, non-assignable licence covers the adjacent pavement for outdoor seating from 12 April 2021.",
    description: "Sitting-out licence dated 4 August 2021 between Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Licensor), and Soho House UK Limited (Licensee). It covers the pavement area adjacent to the restaurant unit at 3-5 Burlington Gardens, London, W1, for use as an outdoor seating area. The Licence Period runs from and including 12 April 2021 until the licence is determined under clause 4. No licence fee is stated. The Property is held under a lease dated 17 September 2014. It is personal, non-assignable and ends on uncured repeated breach or when the Licensee ceases to be tenant.",
  },
  {
    id: "alterations-licence-2021",
    title: "Outdoor heaters approved retrospectively",
    date: "4 August 2021",
    group: "Current occupancy",
    summary: "Retrospective consent was granted for outdoor heaters, with costs and possible reinstatement obligations.",
    description: "Retrospective licence for alterations dated 2021-08-04 under which Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the Epic (Burlington Gardens) Unit Trust (Landlord), grant the Tenant, Soho House UK Limited, retrospective consent for the installation of outdoor heaters at Restaurant Unit, 3-5 Burlington Gardens, London, W1. It is supplemental to the lease dated 2014-09-17. The Tenant pays the Landlord's costs and may be required to reinstate the Property.",
  },
  {
    id: "future-lease-agreement-2018",
    title: "Future lease agreed",
    date: "7 September 2018",
    group: "Future arrangement",
    summary: "A five-year reversionary lease was agreed for 1 July 2029 to 30 June 2034, following the current lease.",
    description: "Agreement for Reversionary Lease dated 7 September 2018 between Ocorian Corporate Trustees (Jersey) Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited (Tenant). It covers the restaurant premises at 3-5 Burlington Gardens, London W1. Completion Date is 30 June 2029. Rent Commencement Date is 1 July 2029. The attached Reversionary Lease is for 5 years from 1 July 2029, expiring 30 June 2034, with a rent review date of 1 July 2029 and five-yearly thereafter. It follows the Existing Lease dated 17 September 2014, a 15-year term from 1 July 2014.",
  },
  {
    id: "statutory-declaration-2021",
    title: "Security of tenure declaration",
    date: "2 August 2021",
    group: "Future arrangement",
    summary: "A statutory declaration supported excluding security of tenure from the proposed future tenancy.",
    description: "Statutory declaration under the Statutory Declarations Act 1835 made by Ed Cusitt of Withers LLP, 20 Old Bailey, London EC4M 7AN, on behalf of Soho House UK Limited (Tenant). It states the Tenant proposes to take 7-year tenancies from 1 July 2029 of a restaurant unit, car parking/basement storage and part of the basement at 3-5 Burlington Gardens, London W1S 3EP. It confirms the landlord's notice was served and security of tenure under sections 24 to 28 of the Landlord and Tenant Act 1954 is to be excluded. Declared 2 August 2021 before Neil Merchandani, solicitor.",
  },
];

export const distinctDescriptions = () => SOHO_DESCRIPTIONS.filter((item) => !item.duplicateOf);

export function timelineFor(view: DescriptionView): SourceDescription[] {
  return distinctDescriptions().filter((item) => view === "unit" || item.group !== "Earlier occupancy");
}

export const SOHO_GROUPS: TimelineGroup[] = ["Earlier occupancy", "Current occupancy", "Future arrangement"];

export const SOHO_FACTS = [
  { label: "Current occupier", value: "Soho House UK Limited, trading as Cecconi’s" },
  { label: "Current documented term", value: "1 July 2014 – 30 June 2029" },
  { label: "Basic rent", value: "£1,050,000 a year, exclusive of VAT" },
  { label: "Future arrangement", value: "Five-year lease agreed for 2029–2034" },
  { label: "Landlord", value: "Joint trustees of the EPIC (Burlington Gardens) Unit Trust" },
  { label: "Related rights", value: "Pavement seating and consent for outdoor heaters" },
];

export const SOHO_CHECKS = [
  {
    title: "The future term is inconsistent",
    detail: "The reversionary lease agreement describes five years, ending 30 June 2034; the statutory declaration describes seven years from 1 July 2029. The executed future lease is needed before relying on either end date.",
  },
  {
    title: "A referenced agreement is missing",
    detail: "The 2013 supplemental agreement varies an Agreement for Lease dated 11 January 2008, but that agreement is not among the supplied descriptions.",
  },
  {
    title: "One description appears twice",
    detail: "Two supplied entries describe the same 4 August 2021 rent variation. The timeline shows one entry; the source records should be checked before treating them as separate papers.",
  },
];

export function interpretDescriptionQuestion(text: string): DescriptionIntent | null {
  const t = text.toLowerCase().trim();
  if (/points? (?:to check|worth checking)|what needs checking|inconsisten|missing documents?/.test(t)) {
    return { view: "unit", showChecks: true };
  }
  if (!/summar|describe|tell me about|current occupancy|occupancy history/.test(t)) return null;
  return { view: /occupancy|occupation/.test(t) && !/\bunit\b|\bproperty\b/.test(t) ? "occupancy" : "unit" };
}
