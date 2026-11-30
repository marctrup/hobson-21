# Description answers at three scales

## What changes
- Keep `/prototype-description` as the detailed Unit timeline and use the consistent offer: “Would you like me to summarise the current occupancy?”
- Add `/prototype-descriptionunitgroup`: an invented 24-Unit Burlington Gardens group. Its chat timeline groups current occupancies by period, with search, collapsed groups and expandable Unit details instead of one long wall of entries.
- Add `/prototype-descriptionportfolio`: an invented 1,248-Unit portfolio across 42 Unit Groups. Its chat timeline aggregates occupancy movements by period, showing totals and representative examples; search returns bounded matches rather than rendering all Units.
- Keep every answer inside Hobson’s conversation, with no right-hand panel and no introductory response paragraph before the timeline.

## Technical approach
- Add typed local occupancy records and pure grouping/filtering functions for the two larger scopes.
- Reuse a chat-only scale workspace for the two new routes, with scope-specific timeline presentation and local-only state.
- Register both routes behind the existing Unit prototype gate and exclude them from search indexing.
- Add focused tests for record counts, grouping, filtering and bounded portfolio results, plus component checks for each scope’s interactions.
- Verify all three scopes on desktop and phone, then update the prototype rules and roadmap. No publishing unless requested.
