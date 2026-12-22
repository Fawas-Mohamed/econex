# EcoNex Website — Project Discovery & Technical Audit

**Audit basis:** `screenshot-perfect-main.zip` supplied on 21 December 2026, plus the owner's discovery answers.

**Confirmed business direction**

- Company name: EcoNex.
- Operating country: Canada.
- Service scope: retain all eight existing service categories.
- Primary objective: improve the existing website and customer experience, not replace the application wholesale.

> This is a source-code audit. It does not establish the live website's current deployed behaviour, real business credentials, actual service coverage, or whether the repository builds successfully in the owner's environment.

## 1. Executive summary

The repository contains a substantial React/TanStack Start marketing website with 17 route files, eight service records, six industry/property segments, three explicitly illustrative project scenarios, a seven-step booking demonstration, contact and quotation demonstrations, a shared component system, a custom design system, an interactive Three.js building explorer, and 65 automated test cases.

The current application is primarily a frontend demonstration. Booking, contact and quotation forms validate data locally and show a demo confirmation; they do not deliver enquiries to EcoNex, store submissions, reserve appointments, or notify staff.

The existing architecture is a reasonable foundation for iterative improvements. A full rewrite is not recommended based on the inspected source. First resolve the business-content inconsistencies and protect the existing working tree; then conduct page-by-page UX work and agree the real enquiry workflow.

## 2. Technology and architecture

### Runtime and framework

- React 19 + TypeScript.
- TanStack Start and TanStack Router file-based routes.
- Vite 8.
- Tailwind CSS 4, with a large custom stylesheet.
- TanStack Query provider is configured in the router/root layout; no live business API usage was identified in the inspected page flows.
- Radix UI primitives and custom components.
- Three.js, React Three Fiber and Drei for the building explorer.
- Zod for form validation.
- Vitest, Testing Library and jsdom for tests.
- npm and Bun lock/config files are present.

### Main source organisation

- `src/routes/` — page routes and dynamic service/project details.
- `src/components/` — shared site components, customer forms, animation and 3D features.
- `src/components/ui/` — reusable Radix-based UI primitives.
- `src/data/content.ts` — service, project, FAQ, industry and district data.
- `src/lib/` — validation, breadcrumbs, 3D system definitions, error handling and utilities.
- `src/hooks/` — responsive and scroll hooks.
- `src/styles.css` — theme tokens and the majority of application styling (9,993 lines; approximately 185.5 KB).
- `src/test/` — 14 test files plus setup.

### Rendering and shared layout

- The root route provides the shared Navbar, main Outlet and Footer.
- TanStack Start server entry and request middleware are present.
- The router creates a QueryClient per router instance, with a comment explaining SSR isolation.
- The 3D explorer is designed for client-only lazy rendering with fallback/error handling.
- The source includes custom SSR error response handling and CSRF middleware for server functions.

No implemented EcoNex business database, CRM, enquiry API or server-side submission workflow was identified in this source tree. This should be reconfirmed if external infrastructure exists outside the repository.

## 3. Route and page inventory

There are 17 route files. The main visitor-facing destinations are:

| URL               | Purpose                    | Notes                                                                        |
| ----------------- | -------------------------- | ---------------------------------------------------------------------------- |
| `/`               | Homepage                   | Hero story, building explorer, services, value propositions, process and CTA |
| `/about`          | Company introduction       | Company positioning and approach                                             |
| `/services`       | Service catalogue          | Parent route / index route arrangement                                       |
| `/services/$slug` | Service detail             | Dynamic detail, capabilities, support, related services and CTAs             |
| `/projects`       | Project portfolio          | Parent route / index route arrangement                                       |
| `/projects/$slug` | Project detail             | Dynamic detail, scope and related navigation                                 |
| `/maintenance`    | Maintenance offering       | Preventive/property care narrative                                           |
| `/industries`     | Customer/property segments | Six property/industry segments and related service links                     |
| `/book-service`   | Booking demonstration      | Seven-step local-only wizard                                                 |
| `/request-quote`  | Quote request              | Local-only quotation form                                                    |
| `/contact`        | Contact page               | Contact methods, location block and local-only enquiry form                  |
| `/faq`            | FAQ                        | FAQ content and search/filter interaction                                    |
| `/privacy-policy` | Privacy                    | Draft demonstration-site policy; owner/legal review required                 |
| `/terms`          | Terms                      | Draft demonstration-site terms; owner/legal review required                  |

Route files `services.tsx` and `projects.tsx` are parent Outlet routes, while `services.index.tsx` and `projects.index.tsx` provide the index content. Keep this route convention and typed links when modifying navigation.

## 4. Business content inventory

### Eight existing service categories

1. HVAC & Air Conditioning
2. Plumbing
3. Electrical
4. Building Maintenance
5. Ventilation
6. Refrigeration
7. Installation & Repair
8. Other Services

Service records include slug, number, title, short description, longer description, image, icon, category, features, problems and benefit copy. This is a useful data-driven catalogue structure.

### Other content

- Six industry/property segments: Homes & apartments; Offices & workplaces; Retail & commercial; Hospitality properties; Facilities & warehouses; Food & beverage spaces.
- Five value proposition records.
- Three project records. Each is explicitly labelled in source copy as an illustrative scenario, not a verified completed EcoNex project.
- FAQ content is stored in the shared content data and FAQ helper.
- District list currently contains 25 Sri Lankan districts. This conflicts with the confirmed Canadian operating country and must be replaced only after the actual Canadian service-area structure is confirmed.

Do not invent Canadian cities, provinces, licences, certifications, guarantees, years of experience, staff profiles, project outcomes, client names, testimonials or coverage claims. Obtain owner-approved facts first.

## 5. Customer journey and interaction audit

### Booking wizard

`src/components/booking-wizard.tsx`

Seven steps: service; property type; issue description and optional image previews; district/address; preferred date/time; customer details; review/consent. It validates each step and provides local image previews (up to four JPG/PNG/WebP images, 5 MB each). It does not upload attachments or transmit the booking. The completion state explicitly says no appointment is reserved.

### Contact and quote forms

`src/components/enquiry-form.tsx`

Contact form collects name, phone, email, service and message. Quote mode adds company, property type, district, budget and timing. Submission validates locally and sets a local demo-success state. No email, CRM, API or database delivery is implemented.

### Trust and expectation management

The UI does disclose that forms are demonstrations. This is honest for a prototype, but it is not an adequate final customer journey for a live service-company website. Decide whether to implement a real enquiry channel or keep a clearly labelled prototype until one is ready.

### UX audit still required

A source inspection cannot confirm actual visual quality or interaction usability at runtime. The next hands-on audit should test desktop, tablet and mobile widths, keyboard-only navigation, focus order, menu behaviour, field errors, form completion, date selection, image previews, dynamic routes, 404/error states, theme switching and reduced-motion behaviour.

## 6. Confirmed inconsistencies and risks

### P0 — Current working-tree asset deletion appears to break the hero import

The uploaded ZIP's Git working tree marks `src/assets/econex_hero.mp4` as deleted, while `src/components/hero-story.tsx` still imports that exact path. This is a likely build-blocking unresolved module. The mobile video file remains present. Do not simply restore/delete/replace assets without checking the owner's intended recent changes. First determine whether the desktop hero video deletion was intentional and either restore the asset or update the component to use a verified fallback safely.

### P0 — Canadian identity and Sri Lankan content are mixed

The owner confirms Canada, but:

- `src/data/content.ts` contains Sri Lankan districts.
- `src/routes/contact.tsx` has a page description referring to Kandy Road, Colombo.
- The contact page says “Find us in Colombo” while showing “Toranto” (misspelling) as the address/city label.
- Contact and legal pages refer to Kandy Road, Colombo.
- Contact UI has a Canadian phone number, while some form copy mentions a Sri Lankan phone number.
- Form validation uses a Sri Lankan number regex but its error message says “Canada number”.

These must be consolidated around owner-confirmed Canadian business information. Country alone is not enough to invent a city, province, address, phone, email or service-area list.

### P0 — Phone validation and instructions contradict one another

`src/lib/form-validation.ts` accepts `0` + 9 digits or `+94` + 9 digits, while the error message says “Canada number”. The input placeholder is a Sri Lankan-style number. Booking inputs have a 13-character maximum. Define accepted Canadian phone formats and a consistent normalisation/display strategy with the owner before changing validation.

### P1 — Contact actions are incomplete or inconsistent

- Google Maps link in `src/routes/contact.tsx` has an empty/blank href.
- Email and business hours are awaiting confirmation.
- Contact page description and location copy are inconsistent with the confirmed country.
- Phone number is duplicated in several components/routes rather than centralised.

### P1 — Enquiry forms are demonstrations only

No customer enquiry reaches the company. The interface should not be made to imply a real booking/quote until a delivery mechanism is implemented and tested.

### P1 — Project portfolio is illustrative

The three project records are not evidence of actual completed work. Keep the disclosure or replace with owner-verified projects and approved images before marketing them as case studies.

### P1 — Legal pages are drafts

Privacy and terms pages explicitly state that they are drafts/demonstration content. The final policy needs to match actual data processing and applicable Canadian business operations; obtain qualified review rather than generating legal claims from assumptions.

### P2 — SEO/social metadata needs cleanup

- Root metadata contains `twitter:site` set to `@Lovable`, which is platform scaffolding and should not represent EcoNex.
- Check every route's title/description, canonical URL, Open Graph metadata and social image after the real domain is confirmed.
- Ensure metadata does not repeat wrong address/phone/service-area information.

### P2 — Asset and performance budget

- `src/assets/` is approximately 69 MB in the supplied checkout.
- The mobile hero MP4 is approximately 8.15 MB.
- Many original PNG images are approximately 2–3 MB each, while several WebP variants are substantially smaller and already used by the service cards.
- `src/styles.css` is approximately 185.5 KB and 9,993 lines.
- Some images use lazy loading and first-view media has priority hints, but no Lighthouse/Core Web Vitals measurement was performed in this audit.

Optimise based on actual usage and measurements; do not mass-convert or remove assets before checking imports, visual quality and fallback requirements.

## 7. Existing 3D and animation system

The homepage includes a building explorer with React Three Fiber/Three.js/Drei. Related modules include:

- `building-explorer.tsx`
- `building-scene.tsx`
- `building-moment.tsx`
- `src/lib/building-systems.ts`
- `src/lib/explorer-chapters.ts`
- `src/lib/mobile-3d.ts`
- `src/lib/webgl.ts`

The implementation includes client-only rendering, lazy loading, reduced-motion awareness, WebGL/fallback handling and mobile quality controls. This is a high-complexity area. Avoid rewriting it as part of general page styling. Test desktop/mobile, low-power devices, WebGL unavailable, reduced motion, keyboard and touch interactions independently.

## 8. Test and verification status

- 14 test files (plus setup) are present.
- 65 test declarations were counted in the source.
- Coverage includes routing, form validation, breadcrumbs, building systems, explorer controls, header pinning, mobile 3D, motion, page motion, scroll steps, service showcase, trust bar and why showcase.
- The uploaded checkout has no `node_modules` directory, so tests, lint and build were not executed in this audit.
- Test presence does not prove current tests pass.

Required commands in the owner's clean local environment:

```bash
npm ci
npm run lint
npm test
npm run build
```

Run them after preserving the current working tree and resolving the missing hero asset. Record exact output and environment versions. Do not use `npm run format` as a blanket operation because it may rewrite many files.

## 9. Git and change-preservation warning

The ZIP includes a `.git` repository with a non-clean working tree. It contains deletions of:

- `.lovable/project.json`
- `README.md`
- `src/assets/econex_hero.mp4`
- `src/assets/econex_lhero.mp4`

It also records modifications to:

- `src/hooks/use-media-query.ts`
- `src/lib/building-systems.ts`
- `src/lib/explorer-chapters.ts`
- `src/lib/mobile-3d.ts`
- four test files

After ignoring line-ending-only differences, the substantive remaining changes in the uploaded snapshot are the deletions above. Treat these as pre-existing user changes. Do not reset, checkout, clean, restore or overwrite them without explicit approval. Create a backup/commit or inspect the user's actual working tree before any code changes.

## 10. Recommended development stages

### Stage 0 — Preserve and establish baseline (first)

1. Inspect the actual local Git status and diff.
2. Back up or commit the current work according to the owner's workflow.
3. Resolve the deleted desktop hero import deliberately.
4. Install from lockfile and run lint, tests and production build.
5. Capture the current site on desktop/mobile and list runtime errors.

**Exit criteria:** working tree is understood; build/lint/tests have recorded results; no unknown asset-import failures remain.

### Stage 1 — Business identity and content correctness

1. Establish a single source of truth for company name, phone, email, address, business hours, time zone and service coverage.
2. Confirm Canadian provinces/cities/regions actually served.
3. Update all contact links, form labels, placeholders, validation and legal contact references consistently.
4. Remove Sri Lankan districts/address copy from the Canadian customer journey once replacement service-area data is approved.
5. Keep project scenarios clearly illustrative until verified evidence is supplied.

**Exit criteria:** no contradictory country/phone/address references; all company facts owner-approved.

### Stage 2 — Page-by-page UX review and redesign plan

Audit each route at mobile/tablet/desktop. For each section record: purpose, audience, hierarchy, CTA, interaction, responsive behaviour, accessibility issue, content issue and proposed change. Prioritise navigation, homepage hero, service discovery, service details, booking/contact and quote conversion. Keep route paths and typed navigation stable unless a change is explicitly approved.

**Exit criteria:** signed-off page/section change list and design direction before implementation.

### Stage 3 — Customer enquiry journey

Agree the intended operating model: phone/WhatsApp/email only, a real form-to-email workflow, or an enquiry dashboard/CRM. Define required fields, consent, privacy notice, attachment handling, spam protection, confirmation, staff notifications and retention. Only then implement and test real delivery.

**Exit criteria:** real enquiry path is demonstrably delivered end-to-end, or the site clearly remains a prototype.

### Stage 4 — Performance, accessibility and SEO

Measure before optimising. Audit LCP/CLS/INP, image/video loading, JS bundles, 3D loading, contrast, keyboard access, labels/errors, reduced motion, headings, metadata, sitemap, robots and structured data. Avoid unmeasured changes to the 3D explorer.

**Exit criteria:** recorded before/after metrics and repeatable accessibility/route checks.

### Stage 5 — Production readiness

Review real content, legal documents, privacy/data flow, analytics/consent, security headers, hosting configuration, error monitoring, domain/SSL, backups and deployment smoke tests.

**Exit criteria:** owner-approved content and verified production customer journeys.

## 11. Safe change rules

- Do not rebuild the app from scratch.
- Preserve TanStack Start, file-based routing, typed links and the shared root layout.
- Preserve the existing service slugs unless a redirect/migration plan is approved.
- Keep content data-driven in `src/data/content.ts` (or a deliberately agreed content module).
- Keep business contact/service-area values centralised; avoid repeating literals across components.
- Do not invent company facts, certifications, guarantees, reviews, project results or coverage.
- Keep booking/contact/quote copy truthful about whether submissions are delivered.
- Do not change the 3D explorer as collateral damage from global styling work.
- Avoid broad stylesheet rewrites; use tokens and scoped components, then test all affected routes.
- Preserve existing user changes and inspect Git diffs before/after every task.
- Make one bounded stage at a time; run lint, tests and build after meaningful changes.

## 12. Owner information still required

The country and company name are confirmed. The following are not established by the supplied source and must not be invented:

- Canadian business address and city/province.
- Canadian phone number and whether WhatsApp is a supported contact channel.
- Official business email and opening hours/time zone.
- Actual Canadian service coverage.
- Whether EcoNex performs all eight categories directly or uses subcontractors/partners.
- Real company history, staff, qualifications, licences, insurance, warranties and guarantees.
- Verified completed projects and permission to publish project/customer images.
- Whether live website forms should be connected and where enquiries should be delivered.
- Final privacy policy and terms approved for the real business.

---

**Audit conclusion:** EcoNex has a substantial and reusable frontend foundation. The immediate priority is not a visual rewrite. Preserve the existing working tree, fix/verify the current build baseline, correct Canadian business identity and contact data, then perform a measured page-by-page UX review before implementing improvements.

## 13. Step 1 implementation record — 21 December 2026

The following bounded Step 1 changes have been implemented after the source inspection:

- Desktop and mobile navigation now use Home, About Us, Services, Scope Estimator and Contact, with a distinct Projects button. The Book a Service navigation button was removed; the booking route and homepage CTAs remain available.
- `/scope-estimator` provides a clearly labelled coming-soon destination and contact link.
- About Us now groups Who We Are, Why EcoNex and Our Approach. The existing Why showcase is reused with service/process copy grounded in the current content; its independent homepage placement was removed.
- The homepage has a full-width dark service-request row and teal moving strip featuring Same-Day Repair, 24/7 Emergency Service, HVAC and building maintenance. The emergency link goes to Contact; no unverified phone number is displayed.
- `heroSlogans` accepts five client-provided strings and falls back to the existing “Your space. Our expertise.” message while approved slogans are pending.
- Four homepage cards link to About Us, Why EcoNex, Contact for service-area confirmation and the Our Clients section. Client categories are structured in `src/data/content.ts`; no client names, logos or credentials are displayed.
- Scoped responsive card, ticker, focus and logo sizing styles were added. The building explorer, service/project routes and form components were not changed.

Initial implementation verification (before the final QA re-review): `npm run lint` passed with nine React Fast Refresh warnings, `npm run build` passed, and `npm test` reported 90 passing and one failing test. The current QA results and the one pre-existing phone-format failure are recorded below. The six initial Why Showcase assertion failures were tied to the prior placeholder titles and five-item labels; those test expectations were updated to the grounded copy and now pass. Visual checks at the specified viewport widths were not performed in a browser during implementation.

Still required from EcoNex: five approved hero slogans, confirmed service-area coverage, and approved client/property-management/certification/membership details. The EverBreeze reference page was inaccessible to the browsing tool; Hudson HVAC was reviewed for service-navigation clarity only. No Hudson branding or company claims were used.

## 14. Final Step 1 QA review

- Desktop/mobile destinations and the four card links were inspected in source. HTTP requests to `/`, `/about`, `/scope-estimator`, `/projects`, `/services/electrical` and `/contact` each returned 200. The Scope Estimator route was added to the app-routing test. The logo remains a typed link to `/`.
- A local SSR check exposed a missing React key warning in the shared `PageHero` title animation. The renderer now assigns keys to transformed array children. Rechecking the same routes returned 200 without that warning.
- No browser, Playwright or Puppeteer executable is installed in this environment. Screenshots and viewport checks at 320, 375, 390, 768, 1024, 1366 and 1440 pixels, including keyboard navigation, remain unverified.
- `npm run lint` currently exits 1 on the unchanged `src/routes/contact.tsx` Google Maps anchor formatting at line 92; the file matches `HEAD`. It also reports nine existing React Fast Refresh warnings. No Step 1 source lint errors were reported.
- `npm test` reports 91 passed and one failed (92 total). The failing test and validator both exist unchanged in `HEAD`: the test expects `+1712345678`, while the schema allows `0` plus nine digits or `+94` plus nine digits. A Canadian international number requires `+1` plus ten NANP digits, so this test value is also one digit short and the current rule is inconsistent with the confirmed Canadian market. Local formats/separators still need an owner-approved normalization rule; validation was not changed in Step 1. The new Scope Estimator route match and all Why EcoNex tests pass.
- `npm run build` passes. Largest browser chunks are `building-scene` at 930.9 KB and `index` at 420.9 KB; the Scope Estimator route chunk is 0.6 KB. The largest server chunks are `@react-three/drei` at 2,204.5 KB and TanStack React Router at 696.6 KB. `building-scene` is still behind `lazy(() => import(...))`, `Suspense` and `ClientOnly`; no new dependencies were added. Step 1 adds small icon imports and a small route, but no controlled pre-Step-1 bundle baseline was built.

**Readiness:** Step 1 is implemented and the key route/build checks pass, but it is not fully verified. Responsive browser evidence is unavailable, and the existing lint and phone-validation failures remain unresolved.

## 15. Step 2 service catalogue implementation — 21 December 2026

### Architecture and routes

- Replaced the eight broad active service records with four category records and 14 individual HVAC service records in `src/data/content.ts`.
- `/services` now presents the four category landings and the service list. Category and individual pages use the existing typed `/services/$slug` route. The shared route returns a category landing for the four approved category slugs, a detail page for an approved service slug, and the existing controlled not-found view for retired/unknown slugs.
- `/maintenance` redirects to the new Preventive Maintenance category. Existing project routes and explicitly illustrative project scenarios are preserved.
- The desktop mega menu groups category links and exposes individual service links. The homepage service showcase now displays the four categories, while each category page exposes its individual service links. The mobile menu retains the catalogue entry point.
- Shared booking and quote service choices now use the 14 approved service records. The building explorer remains in place and its existing visual systems point to current HVAC service records.
- The fan coil repair page has a known-work path and a symptom-guided path. Symptoms are explicitly not presented as diagnosis. The selections and notes remain local to the page and are not submitted or transferred, consistent with the existing frontend demonstration scope.

### Retired records and client dependencies

- General building maintenance, broad electrical, plumbing, refrigeration, generic installation/repair and “other services” records are no longer active, linked or selectable as service offerings. No unrelated record was moved into the new HVAC catalogue. The illustrative residential electrical project remains labelled as illustrative and is not an active service.
- The Preventive Maintenance category intentionally has no additional service cards until EcoNex confirms which offerings belong there.
- The EcoNex/EBC field checklist and the approved EverBreeze change request summary dated December 16, 2026 were not available in the repository or supplied attachment text. The fan coil page therefore labels its adapted maintenance scope as pending checklist confirmation.
- The fan coil process and ERV structure were adapted in original EcoNex wording from Hudson reference pages: [Fan Coil Maintenance](https://hudsonhvac.ca/fan-coil-maintenance) and [ERV Maintenance](https://hudsonhvac.ca/erv-maintenance). Hudson claims, branding, photos, pricing, coverage, service guarantees and business details were not imported. Humidifier maintenance was excluded.
- Exact Canadian service areas and the classification of additional preventive offerings remain client decisions.

### Verification notes

- Added catalogue integrity coverage for the exact four categories, all 14 service titles, category counts, removed active service slugs, ERV scope and eight fan coil maintenance steps. Existing route and showcase tests were updated for the new catalogue.
- Browser automation and screenshot capture were unavailable in this environment. The requested 320, 375, 390, 768, 1024, 1366 and 1440px visual checks, keyboard review and overflow inspection are therefore not claimed as complete.
- A Vite development SSR smoke check returned 200 for `/services`, each category, fan coil and ERV maintenance, fan coil repair and Scope Estimator. `/services/electrical` returned the controlled 404; `/maintenance` redirected (307); and `/projects` used its existing index redirect (307). The `vite preview` script could not serve this Cloudflare-module build because its plugin looked for `dist/server/server.js`; this was not treated as a product-route failure.
- The existing Canadian phone validation failure (`+1712345678`) remains unrelated to Step 2 and unchanged. The same short-number test failed during the Step 1 baseline; the validator still uses Sri Lankan formats.
- `npm run lint` still fails on the pre-existing Prettier issue in unchanged `src/routes/contact.tsx` line 92 and reports existing Fast Refresh warnings. The Step 2 catalogue changes have no remaining lint errors after targeted formatting.
- `npm test`: 102 passed, one failed (103 total). The only failure is the pre-existing phone-validation test; all new catalogue tests pass.
- The production build passes. The catalogue adds no dependencies. The largest browser chunk is the lazy `building-scene` at 930.9 KB; `index` is 425.7 KB (about 4.8 KB over the recorded Step 1 build), and the service detail chunk is about 11.6 KB. The largest server chunks remain `@react-three/drei` at 2,257.4 KB and TanStack React Router at 713.3 KB. The building scene remains behind lazy import, Suspense and ClientOnly.
- `git diff --check` is reported with the final verification run.

**Step 2 readiness:** The catalogue and route implementation are complete, but Step 2 is not fully verified until the client supplies the EBC checklist and category/service-area decisions and responsive browser checks can be performed. The existing form-validation failure also remains open.

## 16. Step 3 scope estimator and enquiry experience — 21 December 2026

### Implemented journeys

- Replaced the coming-soon Scope Estimator with a five-step local flow: approved property classification, service category/service, relevant project details, contact details, and review/consent. Back navigation preserves entered state. Categories and service choices come from `src/data/content.ts`; the Preventive Maintenance category remains open for clarification and does not show invented offerings.
- Added `/request-quote/fan-coil-maintenance`, with the two approved property classifications and the eight required details: building address, contact name, contact email, contact number, floors, equipment type, total suites and total in-suite HVAC units. It validates and reviews entries before showing the common prototype completion screen. It deliberately does not require one unit per suite.
- Updated the existing quote/contact form and seven-step booking wizard to use service categories and category-matched services. Booking retains local-only image previews and does not imply that images are uploaded or that dates are available/reserved.
- Added shared prototype completion wording and a local restart action for the Scope Estimator, Fan Coil quote, standard quote/contact form and booking journey. No form calls an API, saves form values to browser storage, sends email or claims to create a real request.
- Added `src/data/client-config.ts`. It distinguishes the existing general contact number from an unconfigured emergency dispatch number. Emergency controls stay on the current page, and emergency service pages do not offer ordinary quote/booking CTAs.
- Replaced the dark homepage request/ticker band with a responsive, theme-aware four-item service strip, then added a teal auto-moving ticker beneath it. The ticker uses canonical service titles, pauses on hover/focus and becomes static for reduced-motion preferences. The emergency dispatch control remains available beside the hero actions.

### Client dependencies and unavailable source form

- No Targeted Preventative Maintenance Program form or Emergency Coverage field exists in the repository. Per the change request, none was invented; there was no Emergency Coverage choice, validation, conditional logic or summary to remove. Implementing that separate program form still needs its approved field specification.
- No emergency dispatch number or approved 24/7 arrangement was identified. The dispatch interaction says the phone number awaits confirmation; no `tel:` link is rendered while unconfigured. The general phone number is not reused for dispatch.
- Fan Coil equipment options are marked provisional because the approved equipment list was not supplied. The floor input uses a configurable technical ceiling of 200, clearly described as an input bound rather than company policy.
- Official Canadian business address, email, messaging channel, service coverage, approved equipment choices and any additional client-required fields remain to be confirmed. Contact/map and WhatsApp UI use pending states when those values are unset.

### Validation and verification status

- International phone validation now normalizes separators, accepts complete NANP formats and E.164-style international numbers, and rejects incomplete NANP values. The former `+1712345678` fixture contains only nine digits after `+1`; it is now correctly treated as invalid. A valid Canadian example is covered by tests. The prior failure was present before Step 3; the validator was Sri Lankan-specific and inconsistent with the confirmed Canadian business market.
- Added tests for approved property options, service filtering, empty Preventive Maintenance selections, preservation across steps, Fan Coil review/completion, multiple units per suite, and the emergency unconfigured state. Browser automation is unavailable in this environment, so responsive screenshots and hands-on keyboard/overflow checks are not claimed as complete.
- Final lint, test, build and diff-check outcomes are recorded below after the final run. SSR route responses are source-level smoke evidence only, not visual browser verification.

**Step 3 readiness:** Functional flows and automated validation are implemented. Full responsive/accessibility verification remains incomplete without browser automation, and emergency/contact/equipment decisions still need owner confirmation. Do not begin Step 4 until those checks and client dependencies are addressed.

### Final Step 3 command results

- `npm run lint`: passed with 0 errors and 9 React Fast Refresh warnings in shared component files.
- `npm test`: passed, 110 tests across 16 files. (Step 3 added 7 checks; the prior short Canadian number case is now rejected as invalid and a complete formatted Canadian number is accepted.)
- `npm run build`: passed. The production build still reports a chunk above Vite's 500 kB warning threshold.
- `git diff --check`: passed; Git only reported line-ending conversion notices for files using LF in this Windows checkout.
- Built client chunks: lazy `building-scene` 953.24 kB (252.83 kB gzip), shared `index` 436.70 kB (135.21 kB gzip), `scope-estimator` 10.54 kB (2.93 kB gzip), and `request-quote.fan-coil-maintenance` 8.08 kB (2.30 kB gzip). The scene remains a separate on-demand chunk; Step 3's two new form routes are also separate chunks. The largest server chunks are `@react-three/drei` 2,257.42 kB and TanStack React Router 713.28 kB. Step 3 added no dependencies; `index` is 11.00 kB larger than the Step 2 recorded 425.7 kB build, and the building scene increased from 930.9 kB to 953.24 kB. The reported large-chunk warning is the existing deferred scene, not the new form routes. No risky optimization was made.
- Local Vite SSR smoke: `/scope-estimator`, `/request-quote/fan-coil-maintenance`, and `/services/emergency-hvac-repair` each returned HTTP 200. This does not establish browser layout or keyboard behavior.
- Responsive screenshots at 320, 375, 390, 768, 1024, 1366 and 1440 px, screen-reader interaction and hands-on overflow checks remain unavailable because this environment has no browser automation executable.

**Final readiness decision:** Step 3 is functionally implemented and automated checks pass, but it is **not fully verified**. Responsive browser evidence and owner confirmation of emergency arrangements, equipment options, contact details and any targeted-program fields are outstanding. Step 4 has not started.
