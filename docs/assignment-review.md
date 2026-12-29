# CA II — Agricultural Information System: AgriNova review

**Assignment:** Agriculture_API_Assignment.pdf  
**Submission deadline:** 14 January 2027  
**Scope:** Rebrand AgriLanka to AgriNova, improve presentation, audit assignment requirements, and add only the missing result-caching bonus. Original official data remains fetched from the existing DOA API, with the same endpoints, fields, page routes and data transformations.

## Requirements

| PDF instruction | Status in this source | Evidence |
|---|---|---|
| Retrieve data from at least two API endpoints | Implemented (seven) | `src/services/apiClient.ts`, `geographyService.ts`, `cropService.ts`, `seasonService.ts` |
| Display the data clearly | Implemented | Crop cards, region and explorer tables, charts in dashboard and analytics |
| At least one search, filter or sort | Implemented (all three) | Crops, Regions, Seasons, Data Explorer |
| Loading message | Implemented | Hook loading states, PageLoader, localized page-specific status |
| Friendly API error message | Implemented | Page-specific error and retry states |
| Desktop and phone screens | Responsive implementation present | Tailwind responsive layout, mobile menu/sidebar, adaptive hero, scrollable tables; final browser check still needed |
| Keep API keys out of public code | Implemented | No API credentials required or included in current source; .env files ignored |
| Show "Data source: Department of Agriculture, Sri Lanka" | Implemented | Public and dashboard footers; existing page-level source information; localized labels |
| Avoid excessive API requests | Improved | Sequential pagination, 2-minute cache, no background polling; explicit Refresh invalidates relevant cache |
| Work must be your own | Student must review | Use uploaded original project and logo; understand and be able to explain your code, changes and cache. Follow the course's rules for AI assistance. |

## Optional bonus

| Bonus | Status |
|---|---|
| Chart | Implemented with Recharts |
| Sinhala, Tamil and English | Implemented UI dictionaries, language switching, stored preferences and fonts; live official records are not invented or automatically translated |
| Cache API results | Added 2-minute memory cache. Validated successful responses only; failed/cancelled requests are not cached; no persistent data changes. Refresh bypasses the relevant cache. |

## Marking scheme evidence (not a promised mark)

| Marks | Criterion | Evidence and remaining action |
|---:|---|---|
| 25 | Correct API use and error handling | Seven implemented routes and service-level checks with mock responses. Verify the real DOA API after deploying. |
| 25 | Interface and ease of use | Updated brand, new homepage, consistent sidebar/card/table styling, responsive CSS and existing accessibility controls. Verify visual layout on real desktop and mobile browsers. |
| 20 | Features | Search, filtering, sorting, charts, three languages, caching, exports |
| 15 | Code quality and README | README, typed services and components, production build, lint, cache tests |
| 15 | Published system and demo | Original project links and previous-release evidence exist; publish updated source and create updated submission screenshots or demo. |

## Verification in this update

- TypeScript + Vite production build.
- ESLint.
- Six automated tests covering successful caching, explicit invalidation, errors/abort, concurrent deduplication, invalidated requests, and expiry.
- Service-level smoke test with controlled HTTP responses: seven distinct API routes, encoded crop detail identifier, cache reuse, refresh and failure recovery.
- API data source, URL, public routes, existing official data values and data display logic retained.
- Current live API and the deployed version could not be verified in this environment. A full interactive browser/visual check was unavailable; verify responsive layout, dark theme and all three languages before submitting.
- Previous README screenshots, video and documented production checks are retained as historical evidence, not proof that the updated design is published.

## Final submission checklist

1. Back up your current project. Extract the updated source over the existing project files, keeping the existing `.git` directory.
2. Run `npm ci`, `npm run build`, `npm run lint`, and `npm test`.
3. Run `npm run dev` and open the local website. Check crops, regions, seasons, analytics and data explorer against the official API. Check search/filters, details, refresh, the mobile navigation, and language switching.
4. Commit/push the updated source to your existing GitHub repository and check Vercel deployment.
5. Replace prior README screenshots with 2–3 updated screenshots or record a new 1–2 minute demo.
6. Submit the GitHub repository, live website URL, and updated screenshots or demo link by 14 January 2027.

Existing repository: https://github.com/Lakshan-2005/agrilanka  
Existing previous-release website: https://agrilanka-snowy.vercel.app  
Existing previous-release demo: https://youtu.be/ensYEAuDL3w

No marks are guaranteed. The project owner must verify the live deployment and follow the assignment's own-work requirement.
