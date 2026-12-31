export type LearningGuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  example?: { title: string; finding: string; reasoning: string[] };
  actions?: string[];
  actionTable?: { label: string; description: string }[];
};

export type LearningGuide = {
  slug: string;
  title: string;
  description: string;
  introduction: string;
  reviewMessage?: { title: string; text: string };
  sections: LearningGuideSection[];
};

// Published how-to guides, independent of the existing buyer's guides.
export const learningGuides: LearningGuide[] = [
  {
    slug: 'your-documents-are-the-source-of-truth',
    title: 'Your documents are the source of truth',
    description: 'How to review paper timelines in Hobson, checking placement, missing links and status to ensure an accurate record.',
    introduction: 'One of our clients has more than 1,000 documents. Finding these issues by opening their papers one by one could take hours. Hobson brings them straight to your attention, turning that manual search into a focused, intelligent review, whether you have a handful of papers or thousands.',
    reviewMessage: {
      title: 'A reliable record needs your review',
      text: 'To make the document record a reliable source of truth, you’ll need to confirm or resolve the flagged items. This guide shows you how.',
    },
    sections: [
      {
        id: 'find-the-checks', title: 'Find the checks you want to review',
        paragraphs: [
          'In Papers, select filter **Chains to check** to focus on items Hobson has flagged. Open **Check** and select one or more categories: **Check placement, Not yet placed, Possibly wrong Unit or Status question**.',
          'Use **Paper type** or **Date** to narrow the results further. Search can help you find a particular paper. All Papers shows the full collection; No papers shows Units with no papers recorded.',
        ],
      },
      {
        id: 'conclusion-and-reasoning', title: 'Read Hobson’s conclusion and reasoning',
        paragraphs: [
          'The conclusion is the short statement in Hobson’s purple card. Read it first to see what Hobson found and which paper or chain needs a check. Select Show reasoning to open the dropdown and see the evidence Hobson used. The expanded reasoning may show what matches, what does not match, or why the paper remains unconfirmed.',
          'Compare the explanation with the source paper. Use View to inspect it, or Download if you need a copy. The conclusion and reasoning explain Hobson’s finding; they do not confirm the placement or status for you.',
        ],
      },
      {
        id: 'actions', title: 'Actions you can take',
        paragraphs: ['The buttons available depend on the check Hobson has raised.'],
        actionTable: [
          { label: 'Confirm', description: 'Confirm the paper’s current placement in the suggested chain.' },
          { label: 'Place', description: 'Assign a paper that is not yet placed to the chain you have identified.' },
          { label: 'Keep here', description: 'Keep the paper with this Unit when you decide Hobson’s possible wrong Unit flag is mistaken.' },
          { label: 'Move Paper', description: 'Move the paper to the correct Unit or chain.' },
          { label: 'Set status', description: 'Set the chain to the status supported by the papers, such as Current, No longer current, Future or Needs attention.' },
        ],
      },
      {
        id: 'check-placement', title: '1. Check placement',
        paragraphs: ['In this fourth-floor example, the check-in report names the same floor and street as the lease and is dated about a month before the lease began. Its postcode differs from the lease, so Hobson flags the placement for a check.'],
        example: {
          title: 'An address match with a postcode mismatch',
          finding: 'A check-in report records an inspection of the fourth floor about a month before the lease began. It gives a different postcode and does not identify the lease.',
          reasoning: ['What matches: the floor and street address match the lease, and the inspection took place about a month before the lease began.', 'What does not match: the postcode in the report differs from the premises postcode in the lease.'],
        },
        actions: ['Compare the addresses and the paper with the chain.', 'Choose Confirm if the report belongs there.', 'Use Move Paper if it belongs elsewhere.'],
      },
      {
        id: 'not-yet-placed', title: '2. Not yet placed',
        paragraphs: ['The rent review memoranda in this example refer to a lease dated 24 October 1977. Hobson has not found that lease, and the 1988 ground lease has different parties and premises. The association is therefore unconfirmed and the memoranda remain unplaced.'],
        example: {
          title: 'A missing lease prevents a confirmed link',
          finding: 'The memorandum varies the Lease/Underlease dated 24 October 1977. The Ground Lease dated 23 February 1988 has different parties and premises. The 1977 lease has not been located, so the association is unconfirmed.',
          reasoning: ['The referenced lease is dated 24 October 1977.', 'The ground lease on file is not a confirmed match for the referenced agreement.'],
        },
        actions: ['Look for the 1977 lease and check its date, parties and premises.', 'Choose Place when you can identify the correct chain.', 'Use Move Paper if the memorandum belongs to another Unit.', 'Leave it unplaced while the link remains unclear.'],
      },
      {
        id: 'possibly-wrong-unit', title: '3. Possibly wrong Unit',
        paragraphs: ['The licence in this example concerns a Bin Store, not the Restaurant premises recorded for this Unit. A referenced supplemental underlease also describes the Bin Store. Hobson flags a possibly wrong Unit, and the paper remains not yet placed.'],
        example: {
          title: 'A Bin Store paper in a Restaurant Unit',
          finding: 'The licence concerns the Bin Store on the lower ground floor, rather than the Restaurant premises. The referenced supplemental underlease also describes the Bin Store.',
          reasoning: ['This Unit: the paper concerns the Bin Store, not the Restaurant premises recorded for this Unit.', 'Bin Store: the premises described in the paper correspond to the Bin Store Unit.'],
        },
        actions: ['Check the Unit names and premises in the paper.', 'Choose Move Paper if it belongs to the Bin Store Unit.', 'Choose Keep here if it is relevant to the Restaurant Unit despite the difference Hobson identified.'],
      },
      {
        id: 'status-question', title: '4. Status question',
        paragraphs: ['The car park lease in this example is marked “Term ended”, so Hobson has raised a status question. That label alone does not establish whether the occupation continued or ended.'],
        example: {
          title: 'A term end is not confirmation that occupation ended',
          finding: 'The lease’s stated term ended on 23 June 2009, but the evidence does not establish whether occupation ended or continued. A referenced superior lease has not been located among the documents on file.',
          reasoning: ['What the papers show: the Business Lease dated 10 February 2000 states that the term began on 9 February 2000 and ended on 23 June 2009.', 'What we need from you: did the tenant vacate or otherwise end its occupation on or after 23 June 2009? If so, provide the date and any available evidence. If occupation continued, provide details of the continuing arrangement.'],
        },
        actions: ['Check the term dates and any later renewal, extension, variation or evidence that occupation continued.', 'Use Set status to mark the chain Current or No longer current when the papers support that decision.', 'Keep Needs attention while the position remains unclear.'],
      },
    ],
  },
];
