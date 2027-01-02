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
    title: 'Your documents are the source of truth',
    description: 'How to review paper timelines in Hobson, checking placement, missing links and status to ensure an accurate record.',
    introduction: 'One of our clients has more than 1,000 documents. Finding these issues by opening their papers one by one could take hours. Hobson brings them straight to your attention, turning that manual search into a focused, intelligent review.',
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
          finding: 'The lease’s stated term ended on 23 June 2009, but the evidence does not establish whether occupation ended or continued. A referenced superior lease has not been located among the documents on file.',
          reasoning: ['What the papers show: the Business Lease dated 10 February 2000 states that the term began on 9 February 2000 and ended on 23 June 2009.', 'What we need from you: did the tenant vacate or otherwise end its occupation on or after 23 June 2009? If so, provide the date and any available evidence. If occupation continued, provide details of the continuing arrangement.'],
        },
        actions: ['Check the term dates and any later renewal, extension, variation or evidence that occupation continued.', 'Use Set status to mark the chain Current or No longer current when the papers support that decision.', 'Keep Needs attention while the position remains unclear.'],
      },
    ],
  },
  {
    slug: 'building-instructions-with-hobson',
    title: 'Building workflows with Hobson',
    description: 'Create reusable workflows with Hobson, using building blocks or a suggested flow. A practical guide with a Level 2 CPI/RPI rent review example.',
    introduction: 'Tell me how the work should go, or arrange the building blocks yourself. Together we can turn your process into a workflow you can use again.',
    exampleNotice: 'This guide shows an illustrative work-order workflow and a worked rent-review example. This page does not run work, issue orders or connect to Xero.',
    reviewMessage: {
      title: 'One workflow. Many Responsibilities.',
      text: 'A workflow is a reusable set of steps. A Responsibility is a particular piece of work I am looking after, such as a rent review for one Unit. The same workflow can guide many Responsibilities.',
    },
    sections: [
      {
        id: 'two-ways-to-build', title: 'Two ways to build',
        paragraphs: ['Start with a blank canvas, or describe the outcome in chat and ask me to suggest a first flow. You can move between the two as you review it.'],
        actionTable: [
          { label: 'Build with blocks', description: 'Drag and drop reusable blocks into the workflow panel to build manually. Set the order and choose what each block should do.' },
          { label: 'Hobson’s suggestion', description: 'Describe the outcome in chat. Review the proposed flow, keep discussing it, then switch to blocks for direct changes.' },
          { label: 'Workflow levels', description: 'See what makes a workflow Simple, Guided, Coordinated or Bespoke.', link: { to: '/learn/guides/understanding-workflow-levels', label: 'Understanding workflow levels' } },
        ],
      },
      {
        id: 'start-an-instruction', title: '1. Start a workflow',
        paragraphs: [
          'Open **Instructions** from the left navigation and choose **New Instruction**. Give it a clear name, such as “Upcoming CPI/RPI rent review”, and a short description of the outcome.',
          'Keep chat visible on the left. On the right, choose **Hobson’s suggestion** for a first flow, or **Build with blocks** for an empty canvas.',
          'Review the suggested outline first. Select **Build with blocks** or **Review with blocks** to edit the steps. **Built workflows** takes you back to your saved workflows.',
        ],
        blockFlow: {
          title: 'Example: prepare and issue a work order',
          introduction: 'Your instructions: “Check the repair request, prepare a work order for our chosen contractor, ask me to approve it, then follow up until the work is confirmed complete.”',
          steps: [
            { block: 'Collect details', text: 'Gather the repair request, Unit, reported problem and access details.' },
            { block: 'Find papers', text: 'Find relevant reports and maintenance records.' },
            { block: 'Confirm or correct information', text: 'Ask the responsible person to confirm the scope and chosen contractor.' },
            { block: 'Prepare a draft', text: 'Prepare the work order with the scope, contractor and agreed timing.' },
            { block: 'Approve or reject', text: 'The authorised person checks the draft and decides whether it may be issued.', gate: 'Approved: continue below. Rejected: return to the draft for changes. Nothing is issued without approval.' },
            { block: 'At the same time', text: 'Send both authorised communications in parallel.', parallel: [
              { recipient: 'Contractor', text: 'Send the authorised work order with the scope, timing and access details.' },
              { recipient: 'Tenant', text: 'Send confirmation of the planned work, timing and access arrangements.' },
            ] },
            { block: 'Monitor a date or event', text: 'Follow up at the agreed time and request evidence of completion.' },
            { block: 'Confirm or correct information', text: 'Ask the responsible person to confirm that the work is complete.', gate: 'If work is incomplete, keep following up. A contractor’s report alone does not close the job.' },
            { block: 'Update a record', text: 'Record the confirmed completion and retain the supporting evidence.' },
          ],
          caption: 'Hobson’s completed sequence of your instructions becomes the workflow. The arrows show the order; the decision blocks keep approval and confirmation with you.',
        },
      },
      {
        id: 'shape-the-flow', title: '2. Shape the flow',
        paragraphs: ['Keep the order close to how the work actually happens. Each block should serve the outcome you have described.'],
        actions: [
          'When building manually, **drag and drop** reusable blocks into the **workflow panel** in the order you need.',
          'Use the **+** control between steps to add a block where you need it.',
          'Select a step to review its purpose and settings. Use **…** for the actions available for that step.',
          'Add parallel steps only when tasks can proceed independently. Add a wait or monitor step only when work must resume later.',
          'Check that each connected service is available to the user. Label demo options as examples until the connection is live.',
        ],
      },
      {
        id: 'building-blocks', title: 'The building blocks',
        paragraphs: ['Blocks are reusable actions. The same block can appear in different workflows, with different papers, records, people or services selected for each job.'],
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
          { label: 'At the same time', description: 'Run two or more steps in parallel.' },
          { label: 'Choose a path', description: 'Continue along the appropriate route based on an answer or condition.' },
        ],
      },
      {
        id: 'rent-review-example', title: 'A Level 2 example: CPI/RPI rent review',
        eyebrow: 'Put the blocks to work',
        paragraphs: [
          'This example combines saved lease information, an upcoming review date, confirmation and approval, one service connection to Xero, and a defined rent calculation.',
          'Start it from chat, or bring it forward when the configured date window is reached. Level 2 means a guided flow with a date or event, follow-up or approval, and a straightforward calculation or one standard service connection.',
        ],
        example: {
          title: 'Describe the outcome',
          finding: '“Help us prepare an upcoming CPI/RPI rent review. Find the lease and later rent papers, establish the review mechanism and dates, confirm the rent on file, retrieve the agreed index after approval, calculate the reviewed rent, check rent charges in Xero and prepare a summary for approval.”',
          reasoning: ['The lease determines the method, dates and index period.', 'The responsible person confirms the rent; the authorised reviewer approves the result.', 'Xero is used only if connected and authorised, and only to retrieve rent charges.'],
        },
        actionTable: [
          { label: '1. Monitor a date or event', description: 'Bring the review back within the agreed lead time, or let the user start it.' },
          { label: '2. Find papers', description: 'Find the lease or tenancy agreement, notices, rent changes and rent review memorandums.' },
          { label: '3. Check requirements', description: 'Establish the review method, dates, index period and notice or procedural requirements from the papers.' },
          { label: '4. Confirm or correct information', description: 'Ask the responsible Property Manager to confirm the current rent shown on file.' },
          { label: '5. Approve or reject', description: 'Obtain approval before retrieving or using external index information.' },
          { label: '6. Find external information', description: 'Retrieve the required CPI or RPI figures from the approved official source, such as the ONS, for the period specified by the lease.' },
          { label: '7. Connect to a service', description: 'If connected and authorised, retrieve rent charges only from Xero.' },
          { label: '8. Calculate', description: 'Apply the lease’s review mechanism using confirmed rent and approved index figures. Apportion rent only if the dates require it.' },
          { label: '9. Compare evidence', description: 'Compare the reviewed rent and effective date with the rent charges retrieved from Xero.' },
          { label: '10. Prepare a draft', description: 'Show the source figures, calculation, effective date and any unresolved issue in a concise review summary.' },
          { label: '11. Approve or reject', description: 'Send the summary to the authorised reviewer for a decision.' },
          { label: '12. Update a record', description: 'After approval, save the confirmed reviewed rent with its source and effective date.' },
        ],
      },
      {
        id: 'choose-the-options', title: 'Choose the options for this build',
        paragraphs: ['Set the choices for each block to match this rent review, rather than leaving the scope open-ended.'],
        actionTable: [
          { label: 'Find papers', description: 'Lease or tenancy agreement; notices; rent changes; rent review memorandums.' },
          { label: 'Find external information', description: 'The CPI or RPI series and values from an official source, for the period required by the lease.' },
          { label: 'Connect to a service', description: 'Xero, with rent charges only selected.' },
          { label: 'Calculate', description: 'CPI/RPI rent review, with apportioned rent only where required.' },
          { label: 'Compare evidence', description: 'The calculated rent and effective date against rent charges in Xero.' },
        ],
      },
      {
        id: 'keep-the-flow-reliable', title: 'Keep the flow reliable',
        paragraphs: ['Preparation is mine. The decision is yours. Make the confirmation and approval points explicit before you use the workflow.'],
        actions: [
          'Treat the figure as **rent on file** until the responsible person confirms it.',
          'Do not retrieve or apply index data before the required approval.',
          'Keep Xero to rent charges in this example. Do not add payments, service charges or a final tenant balance.',
          'Show the inputs, index period, formula, rounding and result so the reviewer can check the working.',
          'Do not save the reviewed rent as confirmed until the authorised reviewer approves it.',
          'If a paper, date, rent figure or review mechanism is missing or conflicts with another source, explain what needs resolving and leave the result unconfirmed.',
        ],
      },
      {
        id: 'try-review-and-publish', title: '3. Try, review and publish',
        paragraphs: [
          'Review each step and its side-panel choices. Remove anything that does not serve the outcome.',
          'Use **Try it** with a sample Unit and papers. Check that the flow requests the intended confirmation and approval, and that the calculation can be traced to its sources.',
          'Return to the editor to correct gaps. **Publish** when the steps, service scope, permissions and hand-offs are ready for the intended users.',
          'Return later through **Built workflows**. A published workflow can guide new rent-review Responsibilities. Editing it should not silently change a Responsibility already in progress.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-workflow-levels',
    title: 'Understanding workflow levels',
    description: 'Simple, Guided, Coordinated or Bespoke: what makes each workflow level, with property examples and the building blocks used.',
    introduction: 'A certificate check and an ongoing tenant issue ask different things of me. These four levels explain how the work starts, how it continues and what it needs.',
    exampleNotice: 'The examples illustrate each level. This guide explains the work; it does not start a workflow or connect to a service.',
    reviewMessage: {
      title: 'The level describes the work, not the number of blocks.',
      text: 'Look at the whole flow: its starting point, follow-up, decisions, service connections and any tailored rules. A longer straight-line flow is not automatically a higher level.',
    },
    sections: [
      {
        id: 'simple', title: 'Level 1: Simple',
        paragraphHeading: 'What makes a workflow this level',
        paragraphs: ['You start it. The steps run in a straight line using my own papers and records. There is no external service or ongoing monitoring.'],
        actionTable: [
          { label: 'Example workflow', description: 'Compliance: Check a Certificate.' },
          { label: 'Building blocks', description: 'Find papers · Collect details · Check requirements · Prepare a CSV.' },
          { label: 'Pricing', description: 'Included in your subscription.' },
        ],
      },
      {
        id: 'guided', title: 'Level 2: Guided',
        paragraphHeading: 'What makes a workflow this level',
        paragraphs: ['A date or event can start the work. I follow up and seek confirmation or approval. The flow may use a standard service connection or a straightforward calculation.'],
        actionTable: [
          { label: 'Example workflow', description: 'Termination: Prepare for a Planned Move-Out.' },
          { label: 'Building blocks', description: 'Monitor a date or event · Find papers · Confirm or correct information · Assign an action · Send communication · Wait.' },
        ],
      },
      {
        id: 'coordinated', title: 'Level 3: Coordinated',
        paragraphHeading: 'What makes a workflow this level',
        paragraphs: ['Work continues over time and may branch or run in parallel. It can combine multiple stages, independent approval gates, external information, calculations or multiple standard services. I track progress and exceptions.'],
        actionTable: [
          { label: 'Example workflow', description: 'Tenant Issue: Investigate, Resolve and Follow Up.' },
          { label: 'Client workflow', description: 'A new let: connected stages, email authorisation, reviewer approval and Accounts handover.', link: { to: '/learn/case-studies/new-letting-less-administration#flow-heading', label: 'See the client’s new-letting workflow' } },
          { label: 'Building blocks', description: 'Collect details · Find papers · Check requirements · Compare evidence · Choose a path · At the same time · Assign an action · Approve or reject · Connect to a service · Send communication · Monitor a date or event · Update a record.' },
        ],
      },
      {
        id: 'bespoke', title: 'Level 4: Bespoke',
        paragraphHeading: 'What makes a workflow this level',
        paragraphs: ['The workflow needs a custom integration, unique data handling, special rules or a process outside the standard blocks. We scope and quote it individually.'],
        actionTable: [
          { label: 'Example workflow', description: 'A custom workflow.' },
          { label: 'Building blocks', description: 'Relevant standard blocks, plus any tailored integration or logic required.' },
          { label: 'Pricing', description: 'Scoped and quoted individually.' },
        ],
      },
      {
        id: 'how-to-read-the-levels', title: 'How to read the levels',
        paragraphs: [
          '**Simple:** start it, complete the steps, get the result.',
          '**Guided:** bring work back, follow up and ask for a decision.',
          '**Coordinated:** manage connected stages, different paths and independent decisions over time.',
          '**Bespoke:** tailor what the standard blocks cannot cover.',
          'The same building block can appear at several levels. It is how the blocks work together that matters. A confirmation or a straightforward calculation alone does not make a flow Coordinated.',
          'At every level, make the required approval points explicit. Preparation is mine. The decision is yours.',
        ],
      },
    ],
  },
];
