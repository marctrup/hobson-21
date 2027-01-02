export type LearningGuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  eyebrow?: string;
  paragraphHeading?: string;
  image?: { src: string; alt: string; caption: string };
  blockFlow?: { title: string; introduction: string; steps: { block: string; text: string; gate?: string; parallel?: { recipient: string; text: string }[] }[]; caption: string };
  example?: { title: string; finding: string; reasoning: string[] };
  actions?: string[];
  actionTable?: { label: string; description: string; link?: { to: string; label: string } }[];
};

export type LearningGuide = {
  slug: string;
  title: string;
  description: string;
  introduction: string;
  exampleNotice?: string;
  reviewMessage?: { title: string; text: string };
  sections: LearningGuideSection[];
};

// Published how-to guides, independent of the existing buyer's guides.
export const learningGuides: LearningGuide[] = [
  {
    slug: 'your-documents-are-the-source-of-truth',
    title: 'Your papers are the source of truth',
    description: 'How to review paper timelines in Hobson, checking placement, missing links and status to ensure an accurate record.',
    introduction: 'One of our clients has more than 1,000 papers. Finding these issues by opening their papers one by one could take hours. Hobson brings them straight to your attention, turning that manual search into a focused, intelligent review.',
    reviewMessage: {
      title: 'A reliable record needs your review',
      text: 'To make the paper record a reliable source of truth, you’ll need to confirm or resolve the flagged items. This guide shows you how.',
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
        eyebrow: 'Four situations Hobson may flag', paragraphHeading: 'What Hobson found',
        paragraphs: ['In this fourth-floor example, the check-in report names the same floor and street as the lease and is dated about a month before the lease began. Its postcode differs from the lease, so Hobson flags the placement for a check.'],
        example: {
          title: 'An address match with a postcode mismatch',
          finding: 'A check-in report records an inspection of the fourth floor about a month before the lease began. It gives a different postcode and does not identify the lease.',
          reasoning: ['What matches: the floor and street address match the lease, and the inspection took place about a month before the lease began.', 'What does not match: the postcode in the report differs from the premises postcode in the lease.'],
        },
        actions: ['Compare the addresses and the paper with the chain.', 'Choose Confirm if the report belongs there.', 'Use Move Paper if it belongs elsewhere.'],
      },
      {
        id: 'not-yet-placed', title: '2. Not yet placed', paragraphHeading: 'What Hobson found',
        paragraphs: ['The rent review memoranda in this example refer to a lease dated 24 October 1977. Hobson has not found that lease, and the 1988 ground lease has different parties and premises. The association is therefore unconfirmed and the memoranda remain unplaced.'],
        example: {
          title: 'A missing lease prevents a confirmed link',
          finding: 'The memorandum varies the Lease/Underlease dated 24 October 1977. The Ground Lease dated 23 February 1988 has different parties and premises. The 1977 lease has not been located, so the association is unconfirmed.',
          reasoning: ['The referenced lease is dated 24 October 1977.', 'The ground lease on file is not a confirmed match for the referenced agreement.'],
        },
        actions: ['Look for the 1977 lease and check its date, parties and premises.', 'Choose Place when you can identify the correct chain.', 'Use Move Paper if the memorandum belongs to another Unit.', 'Leave it unplaced while the link remains unclear.'],
      },
      {
        id: 'possibly-wrong-unit', title: '3. Possibly wrong Unit', paragraphHeading: 'What Hobson found',
        paragraphs: ['The licence in this example concerns a Bin Store, not the Restaurant premises recorded for this Unit. A referenced supplemental underlease also describes the Bin Store. Hobson flags a possibly wrong Unit, and the paper remains not yet placed.'],
        example: {
          title: 'A Bin Store paper in a Restaurant Unit',
          finding: 'The licence concerns the Bin Store on the lower ground floor, rather than the Restaurant premises. The referenced supplemental underlease also describes the Bin Store.',
          reasoning: ['This Unit: the paper concerns the Bin Store, not the Restaurant premises recorded for this Unit.', 'Bin Store: the premises described in the paper correspond to the Bin Store Unit.'],
        },
        actions: ['Check the Unit names and premises in the paper.', 'Choose Move Paper if it belongs to the Bin Store Unit.', 'Choose Keep here if it is relevant to the Restaurant Unit despite the difference Hobson identified.'],
      },
      {
        id: 'status-question', title: '4. Status question', paragraphHeading: 'What Hobson found',
        paragraphs: ['The car park lease in this example is marked “Term ended”, so Hobson has raised a status question. That label alone does not establish whether the occupation continued or ended.'],
        example: {
          title: 'A term end is not confirmation that occupation ended',
          finding: 'The lease’s stated term ended on 23 June 2009, but the evidence does not establish whether occupation ended or continued. A referenced superior lease has not been located among the papers on file.',
          reasoning: ['What the papers show: the Business Lease dated 10 February 2000 states that the term began on 9 February 2000 and ended on 23 June 2009.', 'What we need from you: did the tenant vacate or otherwise end its occupation on or after 23 June 2009? If so, provide the date and any available evidence. If occupation continued, provide details of the continuing arrangement.'],
        },
        actions: ['Check the term dates and any later renewal, extension, variation or evidence that occupation continued.', 'Use Set status to mark the chain Current or No longer current when the papers support that decision.', 'Keep Needs attention while the position remains unclear.'],
      },
    ],
  },
  {
    slug: 'building-instructions-with-hobson',
    title: 'Give Hobson Responsibilities',
    description: 'Give Hobson Responsibilities, using Instruction Blocks or Hobson’s suggestion. A practical guide with a Level 2 CPI/RPI rent review example.',
    introduction: 'Tell me what you would like me to look after, or arrange the Instruction Blocks yourself. Together we can turn your instructions into a Responsibility you can use again.',
    exampleNotice: 'This guide shows two example Responsibilities: arranging a repair and preparing a rent review. This page does not start a Responsibility, contact anyone or connect to Xero.',
    reviewMessage: {
      title: 'One Responsibility. Many Instruction Blocks.',
      text: 'A Responsibility is the work you ask me to look after, such as a rent review for one Unit. Its Instruction Blocks are the reusable steps I follow, including the confirmation and approval points.',
    },
    sections: [
      {
        id: 'two-ways-to-build', title: 'Two ways to build a Responsibility',
        paragraphs: ['Start with a blank Responsibility panel, or describe the outcome in chat and ask me to suggest an initial sequence. You can move between the two as you review it.'],
        actionTable: [
          { label: 'Build with Instruction Blocks', description: 'Drag and drop reusable Instruction Blocks into the Responsibility panel to build manually. Set the order and choose what each Instruction Block should do.' },
          { label: 'Hobson’s suggestion', description: 'Describe the outcome in chat. Review the proposed sequence, keep discussing it, then choose Review with Instruction Blocks for direct changes.' },
          { label: 'Responsibility levels', description: 'See what makes a Responsibility Simple, Guided, Coordinated or Bespoke.', link: { to: '/learn/guides/understanding-workflow-levels', label: 'Understanding Responsibility levels' } },
        ],
      },
      {
        id: 'start-an-instruction', title: '1. Create a Responsibility',
        paragraphs: [
          'Open **Instructions** from the left navigation and choose **New Responsibility**. Give it a clear name, such as “Upcoming CPI/RPI rent review”, and a short description of the outcome.',
          'Keep chat visible on the left. On the right, choose **Hobson’s suggestion** for an initial sequence, or **Build with Instruction Blocks** for an empty Responsibility panel.',
          'Review the suggested sequence first. Select **Build with Instruction Blocks** or **Review with Instruction Blocks** to edit the Instruction Blocks. Use **Return to Built Responsibilities** to go back to your saved Responsibilities.',
        ],
        blockFlow: {
          title: 'Example Responsibility: arrange and follow up a repair',
          introduction: 'Your instructions: “Look after this repair. Check the request, prepare the details for our chosen contractor, ask me to approve them, then follow up until the work is confirmed complete.”',
          steps: [
            { block: 'Collect details', text: 'Gather the repair request, Unit, reported problem and access details.' },
            { block: 'Find papers', text: 'Find relevant reports and maintenance records.' },
            { block: 'Confirm or correct information', text: 'Ask the responsible person to confirm the scope and chosen contractor.' },
            { block: 'Prepare a draft', text: 'Prepare the repair details with the scope, contractor and agreed timing.' },
            { block: 'Approve or reject', text: 'The authorised person checks the draft and decides whether it may be sent.', gate: 'Approved: continue below. Rejected: return to the draft for changes. Nothing is sent without approval.' },
            { block: 'At the same time', text: 'Send both authorised communications in parallel.', parallel: [
              { recipient: 'Contractor', text: 'Send the authorised repair details with the scope, timing and access details.' },
              { recipient: 'Tenant', text: 'Send confirmation of the planned work, timing and access arrangements.' },
            ] },
            { block: 'Monitor a date or event', text: 'Follow up at the agreed time and request evidence of completion.' },
            { block: 'Confirm or correct information', text: 'Ask the responsible person to confirm that the work is complete.', gate: 'If work is incomplete, keep following up. A contractor’s report alone does not complete the Responsibility.' },
            { block: 'Update a record', text: 'Record the confirmed completion and retain the supporting evidence.' },
          ],
          caption: 'The repair is the Responsibility you give me. These Instruction Blocks set out the instructions I follow. The arrows show the order; the decision Instruction Blocks keep approval and confirmation with you.',
        },
      },
      {
        id: 'building-blocks', title: '2. Instruction Blocks',
        paragraphs: ['Instruction Blocks are reusable steps within a Responsibility. The same Instruction Block can appear in different Responsibilities, with different papers, records, people or services selected for each Responsibility.'],
        actionTable: [
          { label: 'Find papers', description: 'Find papers relevant to the Responsibility.' },
          { label: 'Collect details', description: 'Gather the information needed to continue.' },
          { label: 'Check requirements', description: 'Identify what must be done, by whom and when.' },
          { label: 'Compare evidence', description: 'Compare papers, records or reported information.' },
          { label: 'Find external information', description: 'Find approved information from an external source.' },
          { label: 'Connect to a service', description: 'Use an available service to retrieve information or carry out an authorised action.' },
          { label: 'Calculate', description: 'Calculate using confirmed information and show the working.' },
          { label: 'Reconcile a balance', description: 'Bring charges, payments and approved adjustments together to show what is due or refundable.' },
          { label: 'Prepare a draft', description: 'Turn gathered information into a summary or draft for review.' },
          { label: 'Build a spreadsheet', description: 'Create or fill a spreadsheet using the gathered information.' },
          { label: 'Update a record', description: 'Save confirmed information and keep its source.' },
          { label: 'Confirm or correct information', description: 'Ask someone to confirm a detail or provide a correction.' },
          { label: 'Assign an action', description: 'Give someone a task and track what needs doing.' },
          { label: 'Send communication', description: 'Prepare or send a message to the right person.' },
          { label: 'Approve or reject', description: 'Ask someone to review and decide.' },
          { label: 'Monitor a date or event', description: 'Bring an upcoming date or event back for attention.' },
          { label: 'Wait', description: 'Pause until a set time or event before continuing.' },
          { label: 'At the same time', description: 'Run two or more Instruction Blocks in parallel.' },
          { label: 'Choose a path', description: 'Continue along the appropriate route based on an answer or condition.' },
        ],
      },
      {
        id: 'shape-the-flow', title: '3. Arrange the Instruction Blocks',
        paragraphs: ['Keep the order close to how the work actually happens. Each Instruction Block should serve the outcome you have described.'],
        actions: [
          'When building manually, **drag and drop** reusable Instruction Blocks into the **Responsibility panel** in the order you need.',
          'Use the **+** control between Instruction Blocks to add another reusable step where you need it.',
          'Select an Instruction Block to review its purpose and **Instruction Block settings**. Use **…** for the actions available for that Instruction Block.',
          'Use **At the same time** only when Instruction Blocks can proceed independently. Use **Wait** or **Monitor a date or event** only when work must resume later.',
          'Check that each connected service is available to the user. Label demo options as examples until the connection is live.',
        ],
      },
      {
        id: 'rent-review-example', title: 'A Level 2 example: CPI/RPI rent review',
        eyebrow: 'Put the Instruction Blocks to work',
        paragraphs: [
          'This example combines saved lease information, an upcoming review date, confirmation and approval, one service connection to Xero, and a defined rent calculation.',
          'Start it from chat, or bring it forward when the configured date window is reached. Level 2, Guided, means a Responsibility can start from a date or event, include follow-up or approval, and use a straightforward calculation or one standard service connection.',
        ],
        blockFlow: {
          title: 'Example Responsibility: prepare a CPI/RPI rent review',
          introduction: 'Your instructions: “Help us prepare an upcoming CPI/RPI rent review. Find the lease and later rent papers, establish the review mechanism and dates, confirm the rent on file, retrieve the agreed index after approval, calculate the reviewed rent, check rent charges in Xero and prepare a summary for approval.”',
          steps: [
            { block: 'Monitor a date or event', text: 'Bring the review back within the agreed lead time, or let the user start it.' },
            { block: 'Find papers', text: 'Find the lease or tenancy agreement, notices, rent changes and rent review memorandums.' },
            { block: 'Check requirements', text: 'Establish the review method, dates, index period and notice or procedural requirements from the papers.' },
            { block: 'Confirm or correct information', text: 'Ask the responsible Property Manager to confirm the current rent shown on file.' },
            { block: 'Approve or reject', text: 'Obtain approval before retrieving or using external index information.', gate: 'Approved: continue. Not approved: pause for further instructions.' },
            { block: 'Find external information', text: 'Retrieve the required CPI or RPI figures from the approved official source, such as the ONS, for the period specified by the lease.' },
            { block: 'Connect to a service', text: 'If connected and authorised, retrieve rent charges only from Xero.' },
            { block: 'Calculate', text: 'Apply the lease’s review mechanism using confirmed rent and approved index figures. Apportion rent only if the dates require it.' },
            { block: 'Compare evidence', text: 'Compare the reviewed rent and effective date with the rent charges retrieved from Xero.' },
            { block: 'Prepare a draft', text: 'Show the source figures, calculation, effective date and any unresolved issue in a concise review summary.' },
            { block: 'Approve or reject', text: 'Send the summary to the authorised reviewer for a decision.', gate: 'Approved: save the confirmed rent. Changes needed: return to the draft. Do not update the confirmed rent without approval.' },
            { block: 'Update a record', text: 'After approval, save the confirmed reviewed rent with its source and effective date.' },
          ],
          caption: 'The rent review is the Responsibility you give me. These Instruction Blocks set out how I carry it out. The rent must be confirmed, external index use approved and Xero connected and authorised. Missing or conflicting evidence leaves the result unconfirmed.',
        },
      },
      {
        id: 'try-review-and-publish', title: '4. Try, review and publish',
        paragraphs: [
          'Review each Instruction Block and its **Instruction Block settings**. Remove anything that does not serve the outcome.',
          'Use **Try it** with a sample Unit and papers. Check that the Responsibility requests the intended confirmation and approval, and that the calculation can be traced to its sources.',
          'Use **Edit Responsibility** to correct gaps. **Publish** when the Instruction Blocks, service scope, permissions and hand-offs are ready for the intended users.',
          'Return later through **Built Responsibilities**. A published Responsibility can be reused for new rent reviews. Editing it should not silently change work already in progress.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-workflow-levels',
    title: 'Understanding Responsibility levels',
    description: 'Simple, Guided, Coordinated or Bespoke: what makes each Responsibility level, with property examples and the Instruction Blocks used.',
    introduction: 'A certificate check and an ongoing tenant issue ask different things of me. These four levels explain how the work starts, how it continues and what it needs.',
    exampleNotice: 'The examples illustrate each level. This guide explains the work; it does not start a Responsibility or connect to a service.',
    reviewMessage: {
      title: 'The level describes the work, not the number of Instruction Blocks.',
      text: 'Look at the whole Responsibility: its starting point, follow-up, decisions, service connections and any tailored rules. A longer straight-line sequence of Instruction Blocks is not automatically a higher level.',
    },
    sections: [
      {
        id: 'simple', title: 'Level 1: Simple',
        paragraphHeading: 'What makes a Responsibility this level',
        paragraphs: ['You start it. Its Instruction Blocks run in a straight line using my own papers and records. There is no external service or ongoing monitoring.'],
        actionTable: [
          { label: 'Example Responsibility', description: 'Compliance: Check a Certificate.' },
          { label: 'Instruction Blocks', description: 'Find papers · Collect details · Check requirements · Prepare a CSV.' },
          { label: 'Pricing', description: 'Included in your subscription.' },
        ],
      },
      {
        id: 'guided', title: 'Level 2: Guided',
        paragraphHeading: 'What makes a Responsibility this level',
        paragraphs: ['A date or event can start the work. I follow up and seek confirmation or approval. The Responsibility may use a standard service connection or a straightforward calculation.'],
        actionTable: [
          { label: 'Example Responsibility', description: 'Termination: Prepare for a Planned Move-Out.' },
          { label: 'Instruction Blocks', description: 'Monitor a date or event · Find papers · Confirm or correct information · Assign an action · Send communication · Wait.' },
        ],
      },
      {
        id: 'coordinated', title: 'Level 3: Coordinated',
        paragraphHeading: 'What makes a Responsibility this level',
        paragraphs: ['Work continues over time and may branch or run in parallel. It can combine multiple stages, independent approval gates, external information, calculations or multiple standard services. I track progress and exceptions.'],
        actionTable: [
          { label: 'Example Responsibility', description: 'Tenant Issue: Investigate, Resolve and Follow Up.' },
          { label: 'Client Responsibility', description: 'A new let: connected stages, email authorisation, reviewer approval and Accounts handover.', link: { to: '/learn/case-studies/new-letting-less-administration#flow-heading', label: 'See the client’s new-letting Responsibility' } },
          { label: 'Instruction Blocks', description: 'Collect details · Find papers · Check requirements · Compare evidence · Choose a path · At the same time · Assign an action · Approve or reject · Connect to a service · Send communication · Monitor a date or event · Update a record.' },
        ],
      },
      {
        id: 'bespoke', title: 'Level 4: Bespoke',
        paragraphHeading: 'What makes a Responsibility this level',
        paragraphs: ['The Responsibility needs a custom integration, unique data handling, special rules or requirements outside the standard Instruction Blocks. We scope and quote it individually.'],
        actionTable: [
          { label: 'Example Responsibility', description: 'A custom Responsibility.' },
          { label: 'Instruction Blocks', description: 'Relevant standard Instruction Blocks, plus any tailored integration or logic required.' },
          { label: 'Pricing', description: 'Scoped and quoted individually.' },
        ],
      },
      {
        id: 'how-to-read-the-levels', title: 'How to read the levels',
        paragraphs: [
          '**Simple:** start it, complete the Instruction Blocks, get the result.',
          '**Guided:** bring work back, follow up and ask for a decision.',
          '**Coordinated:** manage connected stages, different paths and independent decisions over time.',
          '**Bespoke:** tailor what the standard Instruction Blocks cannot cover.',
          'The same Instruction Block can appear at several levels. It is how the Instruction Blocks work together that matters. A confirmation or a straightforward calculation alone does not make a Responsibility Coordinated.',
          'At every level, make the required approval points explicit. Preparation is mine. The decision is yours.',
        ],
      },
    ],
  },
];
