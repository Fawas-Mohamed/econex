# EBC QA remediation audit · Phase 1

## Packages 3 and 4 implementation record

All seven requested customer-facing scenarios passed. Verified refers to the current behavior, including hiding unavailable information. It does not signify business approval. BUG-011 remains Awaiting Owner. Package 5 has not started.

Source paths are relative to src. New tests are in src/test/catalogue-navigation.test.tsx and src/test/public-content.test.tsx. Existing src/test/breadcrumbs.test.ts was extended.

### BUG-014 - Services page shows only 8 of 14 services

**Verified** | Severity Medium | Priority Medium | PDF p. 16

The shared reveal wrapper discarded children after eight. Desktop navigation separately capped each category at four. Render all children, cap the animation delay at the eighth interval and show all menu items. Short heading, trust, capability and solution groups retain their previous timing. Intentional related-service and showcase previews remain limited.

- Files changed - components/reveal.tsx, components/site.tsx
- Passing tests - catalogue-navigation. 14 unique links in both catalogue and desktop menu, matching routes and 5/0/2/7 category counts. Chrome revealed every card across the four widths after scrolling. Desktop menus at 1024 and 1366 stayed in bounds. Mobile CTA opened Fan Coil.
- Limitations and approvals - No owner action. The mobile menu retains its Services landing link.

### BUG-015 - Page path shows "Services" twice

**Verified** | Severity Low | Priority Low | PDF p. 17

Service-only lookup missed category titles. Resolve category first, retain service titles and drop the repeated unknown label. PageHero uses a named navigation landmark.

- Files changed - lib/breadcrumbs.ts, components/site.tsx
- Passing tests - breadcrumbs, catalogue-navigation. Home, Services, all four categories, individual pages and fallback checks passed. Chrome followed the footer to Home / Services / Preventive Maintenance.
- Limitations and approvals - No owner action. Unknown services still use existing route handling.

### BUG-017 - Text in the property type box is cut off

**Verified** | Severity Low | Priority Low | PDF p. 19

Two narrow tracks, padding and the native arrow left insufficient space for a 207 px prompt. At 1366 px the field had 215 px including 30 px padding. The project grid now wraps according to available width, with reduced inline padding on small phones. Other fieldsets retain their layout.

- Files changed - components/enquiry-form.tsx, styles.css
- Passing tests - catalogue-navigation. Chrome screenshots showed the complete prompt at field widths 253, 263, 380 and 452 px respectively. End, ArrowUp and Home selected both values and restored the prompt at all widths. Font size stayed 14 px.
- Limitations and approvals - No owner action. Native rendering may differ outside Chrome.

### BUG-016 - Logo is hard to see in dark mode

**Verified** | Severity Low | Priority Low | PDF p. 18

The historic dark-on-dark header was not reproducible on this checkout. Both variants reference the same white-backed JPEG. Shared explicit white backing and rounded edges protect both placements. The footer now uses the intrinsic ratio.

- Files changed - styles.css
- Passing tests - public-content. Chrome screenshots after theme toggles showed the complete logo in header and footer at all widths. Original 1512 by 773 asset loaded with contain sizing, no filter, normal blending, full opacity and EverBreeze Comfort alt text.
- Limitations and approvals - No alternate artwork used. The historical cause remains unknown.

### BUG-021 - Message option does not work

**Verified** | Severity Medium | Priority Medium | PDF p. 23

The messaging URL is null. Match footer guards by omitting the entire inactive contact card. Let an odd final contact span the row. Keep the approved phone and a semantic external link for future configuration.

- Files changed - routes/contact.tsx, styles.css
- Passing tests - public-content. Chrome showed no message card and retained the telephone link at every width. A test-only configuration verified keyboard focus and external link attributes.
- Limitations and approvals - Owner must approve the platform and destination before activation. No live message was sent.

### BUG-024 - Client and certificate boxes are empty

**Verified** | Severity Low | Priority Low | PDF p. 26

All four arrays were empty but public cards were unconditional. Filter groups once per page, omit the empty About section and its home destination, and reflow the three remaining cards.

- Files changed - data/content.ts, routes/about.tsx, routes/index.tsx, styles.css
- Passing tests - public-content. Empty and single populated group fixtures passed. Chrome showed three home destinations without a dead anchor, pending copy or overlapping card text. About had no empty section.
- Limitations and approvals - Owner must supply authorized names, marks, certifications, memberships and property management relationships before publication.

### BUG-025 - Developer note is visible to customers

**Verified** | Severity Medium | Priority Medium | PDF p. 27

The public FanCoilMaintenance markup contained an internal repository notice. Removed that block and explicitly identified the existing process as illustrative. Kept the customer expectations, guidance and quote link.

- Files changed - routes/services.$slug.tsx
- Passing tests - public-content. Rendered test and source search found no internal checklist note. Chrome confirmed the expectations section and specialist CTA at each width.
- Limitations and approvals - Owner approval of the actual field checklist and service scope is still required. No new procedure was added.

### Combined checks

- The initial checkout matched the previous work at 9d055d3 on new_ebc_design. All 154 tests passed, the production build passed and TypeScript reported 13 errors.
- Package 3 passed 58 tests in 5 files using npm.cmd test -- src/test/catalogue-navigation.test.tsx src/test/breadcrumbs.test.ts src/test/service-catalog.test.ts src/test/motion.test.tsx src/test/enquiry-reliability.test.tsx.
- Package 4 passed 37 tests in 3 files using npm.cmd test -- src/test/public-content.test.tsx src/test/homepage-theme.test.ts src/test/app-routing.test.tsx. The first configured-link test matched the footer too. Scoping the query to the contact grid resolved the multiple-element error.
- npm.cmd test passed 173 of 173 tests in 20 files in 12.31 seconds. npm.cmd run build passed with large-chunk and inlineDynamicImports warnings. git diff --check passed with Windows line-ending notices.
- .\node_modules\.bin\tsc.cmd --noEmit --pretty false exited 2 with the same 13 baseline diagnostics listed in the earlier record. Two interim TS2540 diagnostics in the new messaging test were resolved using an isolated configuration mock. No new type errors remain.
- Headless Chrome used local Vite, 375, 768, 1024 and 1366 px widths and a 900 px viewport height. External HTTPS requests were blocked. Checks used local assets and fallback fonts. An initial rapid scroll sampled 11 visible cards at 375 px. After scrolling each card into view and waiting for transitions, all 14 had opacity 1. No physical devices, additional engines or screen reader output were tested.
- Separate observation outside scope - the 768 px homepage had 761 px of scroll width against 753 px of client width. Hiding the entire destinations section left the same 8 px excess. No unrelated overflow fix was applied.

## Decision and evidence boundary

Packages 1 and 2 were approved after the original audit. See the implementation record below. All 27 issue titles, severity and priority pairs were checked against both the summary on pages 1-2 and individual entries on pages 3-29 of EBC_Bug_Report.pdf. V.Arushanth tested the hosted EBC site in Google Chrome on 28 December 2026. Evidence below distinguishes that review from the local checkout. Pages 30-31 supplement BUG-004, BUG-008, BUG-012, BUG-013 and BUG-014. The deployed commit is unspecified.

**Priority** - High 6, Medium 13, Low 8. **Severity** - High 3, Medium 14, Low 10. The report marks 17 open and 10 pending owner review. These are the original report statuses. Source confidence after reconciliation is 23 confirmed, 3 probable and 1 unknown.

Static review at commit 9d055d3. Confirmed means source establishes the described mechanism within the stated scope, including missing data and display conditions. Probable means a plausible path still needs reproduction. Unknown means evidence does not isolate a cause. The initial audit was static. Later verification is recorded separately.

## Packages 1 and 2 implementation record (historical)

All 13 changes are implemented. Twelve reproduction checks passed and BUG-011 awaits management confirmation of scope after the neutral wording change. Verification applies to the listed scenarios. Original findings below describe the baseline. Package 3 has not started.

Changed source paths are relative to src. Tests are under src/test with the .test.tsx suffix. Each test listed below passed. Only BUG-011 needs an owner decision for the requested scope.

| Issue | Status | Changed source | Regression tests | Change and evidence | Limits and decisions |
|---|---|---|---|---|---|
| BUG-001 | Verified | lib/form-validation.ts | enquiry-reliability | Missing category and service default to empty strings. Blank, disabled, selected and cleared contact submissions passed. | Demo only. |
| BUG-002 | Verified | lib/form-validation.ts, routes/request-quote.tsx | enquiry-reliability, step-three-forms | Locked preventive service resolves to the catalogue's empty value, retaining the description. Missing required details and invalid pairs failed as expected. | No invented preventive offering. See BUG-007 for the separate specialist form. |
| BUG-003 | Verified | lib/form-validation.ts | enquiry-reliability | Shared names require a Unicode letter. Numeric, empty and valid international examples passed their expected checks. | Existing 2-100 length rule remains. |
| BUG-004 | Verified | lib/form-validation.ts | enquiry-reliability | Shared address rejects numbers and whitespace alone. Booking and Scope accepted international and unit formats and rejected 12345. | Existing length rule remains. No postal lookup. |
| BUG-005 | Verified | lib/form-validation.ts, components/booking-wizard.tsx | enquiry-reliability | Shared booking consent error is linked to the checkbox. Chrome showed the friendly review error and allowed completion after consent. | Screen reader speech was not tested. |
| BUG-006 | Verified | components/prototype-confirmation.tsx | enquiry-reliability | Focus and center the heading on completion. Chrome measured the heading at about 369 px in a 672 px viewport in both flows. Before remediation Scope was at -243 px. Invalid review did not scroll. | Measured in Chrome only. |
| BUG-007 | Verified | routes/request-quote.tsx, routes/services.$slug.tsx, components/fan-coil-quote-form.tsx | app-routing, step-three-forms | Child matches render the existing Outlet destination with fixed In-Suite Maintenance and Fan Coil Preventive Maintenance context. Generic links pass the service slug. Direct URL, specialist CTA and generic prefill passed in Chrome. | The specialist route uses its dedicated equipment form. No new route or generated code. |
| BUG-008 | Verified | components/building-explorer.tsx, components/building-scene.tsx, lib/mobile-3d.ts | explorer-controls | Only ready scenes expose model controls. Static mode explains the restriction. Verified static rendering in Chrome, live toggles and context loss using component tests. | No pixel comparison of GPU output or physical mobile device. |
| BUG-009 | Verified | components/building-explorer.tsx | explorer-controls | Manual controls take precedence over desktop scroll steps until reset. Mobile choices pause autoplay. Live Chrome retained HVAC on Ground and Plumbing on Roof through scrolling. Timer and observer tests passed. | The original trigger was inferred. Mobile timers were simulated. |
| BUG-010 | Verified | components/building-explorer.tsx, styles.css | explorer-controls | Overview renders all six unique chapter labels with a derived count and responsive grid. Chrome showed all six at 375 and 1366 pixels. | Intermediate widths were not individually inspected. |
| BUG-011 | Awaiting Owner | components/building-explorer.tsx, components/before-after-comparison.tsx | explorer-controls | Electrical is informational, links to the FAQ and directs faults to a qualified provider. Removed the unapproved electrical maintenance claim. Neutral copy test passed. | Management must confirm any electrical work EBC may advertise. No general electrical service asserted. |
| BUG-012 | Verified | components/before-after-comparison.tsx, styles.css | before-after-comparison | Clamp the handle inside the image independently of the full comparison range. Chrome measured 7 px minimum clearance at 0, 1, 50, 99 and 100 percent on both widths. | Keyboard and synthetic pointer checks. No physical touch device. |
| BUG-013 | Verified | components/before-after-comparison.tsx | before-after-comparison | Show labels on sides occupying at least a quarter of the image. Chrome showed After at minimum, both at midpoint and Before at maximum at both widths. | Other browser engines were not exercised. |

Page citations for BUG-001 through BUG-013 were corrected against PDF pages 3-15. The earlier audit used a one-page offset. Entries 014-027 are untouched by request. When consulting those entries, use the bug ID to locate the original report.

### Verification record

- Baseline on new_ebc_design at 9d055d3 had only the two untracked audit files. npm.cmd test passed 116 tests across 17 files. npm.cmd run build passed.
- Package 1 passed 65 tests across four files with npm.cmd test -- src/test/enquiry-reliability.test.tsx src/test/form-validation.test.ts src/test/step-three-forms.test.tsx src/test/app-routing.test.tsx.
- Package 2 passed 38 tests across five files with npm.cmd test -- src/test/explorer-controls.test.tsx src/test/before-after-comparison.test.tsx src/test/building-systems.test.ts src/test/mobile-3d.test.ts src/test/scroll-steps.test.tsx. The first run failed five assertions because jsdom returned an empty inline left value for clamp(). The final implementation uses a CSS custom property and checks rendered bounds in Chrome.
- npm.cmd test initially passed 153 of 154 during concurrent browser work. The existing Explorer stage layout test exceeded 5000 ms. An isolated rerun passed all 154 in 18 files in 13.93 seconds without changing the timeout. Node reported the punycode deprecation.
- .\\node_modules\\.bin\\tsc.cmd --noEmit --pretty false exited 2 with 21 baseline errors and 13 after implementation. An intermediate required search type produced TS2741 on generic quote links. Explicit optional typing resolved it. Remaining baseline errors are TS2379 in reveal.tsx, TS2339 in service-showcase.tsx, TS2375 in site.tsx and services.$slug.tsx, TS4111 in use-scroll-steps.ts and scroll-steps.test.tsx, TS2352 in scroll-steps.test.tsx and TS2322 in motion.test.tsx. No new diagnostics remain. Unrelated type cleanup is outside these packages.
- npm.cmd run build passed after both packages. Vite warned about chunks above 500 kB and an ignored inlineDynamicImports option with code splitting. git diff --check passed with Windows line-ending notices.
- Local Vite and headless Chrome used synthetic data, temporary profiles, blocked external HTTPS and software WebGL for live interaction. Early probes reached pages before hydration or scene readiness. Repeated probes after readiness succeeded. No persistent browser automation dependency was added. No production site was modified.

## Repository and architecture at baseline

- Git root `D:/screenshot-perfect-main/screenshot-perfect-main`, branch `new_ebc_design`, HEAD `9d055d3 logo update`. Initial status with all untracked files showed no staged, unstaged or untracked paths. Only the two requested audit documents are authorized additions.
- README uses the generic Screenshot Perfect name and links Lovable project cca1fbf6-f061-4ff6-a3d8-c1f36f799097. AGENTS.md, roadmap.md, src/data/brand.ts, the active EBC artwork, catalogue and routes establish this as the supplied EverBreeze Comfort checkout. Historical asset names and preference keys remain. No separate project was accessed.
- React 19, TypeScript, TanStack Start and React Router, Vite 8 with Lovable configuration, Tailwind 4 and shared CSS. src/routes/README.md and src/router.tsx govern file routing. src/routes/__root.tsx owns Navbar, Outlet and Footer. The generated route tree is read-only. Nitro builds SSR, src/server.ts wraps request handling. No enquiry API, persistence or delivery was found.
- React Hook Form and resolvers are dependencies. These flows use native controls, React state and Zod 4 safeParse directly. Contact and generic quote use FormData. BookingWizard has seven steps, ScopeEstimator five and FanCoilQuoteForm details and review. Step errors are keyed by first issue path and later issues can overwrite earlier ones. Booking image previews use local object URLs revoked on removal, restart and unmount. Keep personal data out of URLs, logs and storage.
- Routes under src/routes map contact.tsx, request-quote.tsx, request-quote.fan-coil-maintenance.tsx, book-service.tsx and scope-estimator.tsx to /contact, /request-quote, /request-quote/fan-coil-maintenance, /book-service and /scope-estimator respectively. For the issue entries, “all five” means these routes. The contact flow has no building address field.
- **Additional route risk for BUG-002 and BUG-007.** src/routeTree.gen.ts lines 108–110 assigns the Fan Coil route to RequestQuoteRoute. Its parent renders the generic form without an Outlet. The child form may never mount through routing even if isolated component tests pass. Verify a direct URL and client navigation first. If confirmed, use a parent outlet and index route for the generic form, preserving both URLs. Let the router regenerate its tree. This is independent of the disabled-select defect.
- Homepage index.tsx combines HeroStory, category showcase, BuildingExplorer and BeforeAfterComparison. Shared site.tsx supplies navigation, PageHero, ServiceGrid and footer. Theme initialization reads econex-theme or OS preference, toggles the root dark class and uses styles.css. The active public/EBC-Logo-ligkht.jpeg was inspected visually. Preserve approved proportions and project media conventions.
- Desktop tour starts at 701px. Seven observed steps represent overview and six chapters. Mobile uses TapExplorer with gated opt-in 3D. Maintain ClientOnly, lazy scene, error boundary, constrained OrbitControls and demand rendering. Mobile inactive rendering can stop. View is focus or overview based on selected system. No new 3D engine is needed.
- Four categories contain 5 in-suite, 0 preventive, 2 project and 7 repair services. All 14 individual slugs are unique, numbered 01–14, with no publication flag. The lost cards 09–14 are actuator replacement, heat pump repair/replacement, drain pan restoration, HVAC mold remediation, thermostat installation/replacement and emergency HVAC repair. The mega menu uses the same data with a separate four-per-category preview. Footer and home showcase emphasize categories. The home trust count uses services.length. The Explorer has its own six illustrative mappings.

## Baseline investigations and acceptance tests

File paths are relative to src. Dependencies are related BUG numbers for coordinated testing, not necessarily blocking work. Business decisions marked “only” do not block safe interim cleanup. Reported outcomes are transcribed from the PDF. Changes and additional regression tests are proposals.

### BUG-001 — Contact form cannot be sent without a service category

**Confirmed** · /contact · Package 1

`components/enquiry-form.tsx`, `lib/form-validation.ts`

**Report p. 3** - Severity High / Priority High / Open

**Reported result** - The form shows a strange error on the Service box, even though that box is locked: "Invalid input: expected string, received undefined".

**Expected by QA** - The category is optional, so the form should work without it.

EnquiryForm starts both selects at an empty string. Clearing category resets and disables service. FormData omits disabled fields. contactSchema accepts an empty category but service must be a string, so undefined fails before the optional pairing check. The error is attached to a disabled input.

**Expected behavior and proposed change** — Allow an uncategorized contact. Normalize only absent service to an empty string at the form boundary. Keep mismatched nonempty pairs invalid.

**Regression** — Submit the rendered form with neither selection, then with a cleared selection, category only and a stale mismatched pair. Assert completion only for valid cases.

**Business confirmation** — No. **Related issues** — 002.

### BUG-002 — Preventive Maintenance quote cannot be completed

**Confirmed** · /request-quote/fan-coil-maintenance and /request-quote · Package 1

`components/enquiry-form.tsx`, `lib/form-validation.ts`, `routes/request-quote.tsx`, `components/fan-coil-quote-form.tsx`, `routes/request-quote.fan-coil-maintenance.tsx`, `routes/services.$slug.tsx`, `routeTree.gen.ts`

**Report p. 4** - Severity High / Priority High / Open

**Reported result** - The Service box is locked but still shows an error. The form cannot be completed.

**Expected by QA** - The form should work with only a description, as the page says.

Page 4 shows generic EnquiryForm controls reached in the Fan Coil context. FanCoilQuoteForm has equipment and suite fields and no category selector. Test the actual routed page before attributing this to the specialist schema. The same serialization defect as 001 occurs with preventive-maintenance. The disabled service is absent, while serviceMatchesCategory explicitly permits only an empty string for this exception. The quote inherits the contact string constraint. Booking and Scope use state with an explicit empty service.

**Expected behavior and proposed change** — Use the same normalization. Require a valid category, property, address and details, and an existing service for ordinary categories. Keep the separate Fan Coil path distinct.

**Regression** — Switch from a populated category to Preventive Maintenance and finish. Reject missing details and normal quotes without service. Test both wizard paths and deep-link the specialist form.

**Business confirmation** — No. **Related issues** — 001, 007, 026.

### BUG-003 — Contact name with only numbers is accepted

**Confirmed** · /contact and all enquiry flows · Package 1

`lib/form-validation.ts`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx`

**Report p. 5** - Severity Medium / Priority Medium / Open

**Reported result** - I typed 12 as the name and the form went through.

**Expected by QA** - A name with only numbers should not be allowed.

Shared name trims and checks length 2–100 only. Numeric strings pass as name or contactName.

**Expected behavior and proposed change** — Reject purely numeric input using Unicode numeric characters after trimming and handling spaces. Preserve accents, non-Latin scripts, apostrophes, hyphens and mixed names. Review the existing two-character minimum separately for single-character names.

**Regression** — Reject ASCII, full-width and Arabic-Indic digit strings. Accept O’Neil, Jean-Luc and 李明 in each applicable schema and verify inline errors.

**Business confirmation** — No. **Related issues** — None.

### BUG-004 — Address with only numbers is accepted

**Confirmed** · /request-quote, /book-service, /scope-estimator and Fan Coil quote · Package 1

`lib/form-validation.ts`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx`

**Report p. 6** - Severity Medium / Priority Medium / Open

**Reported result** - 12345 was accepted as the full address.

**Expected by QA** - The site should ask for a full address.

Shared address only trims and enforces 5–300 characters. Five digits pass for address and buildingAddress.

**Expected behavior and proposed change** — Flag numeric-only input and request additional location context. Avoid mandatory street suffixes, Latin-only rules and country-specific postal patterns. Agree how to handle valid numeric location systems.

**Regression** — Reject digit-only examples including spaces and Unicode digits. Accept mixed unit numbers, hyphenated blocks, rural and multilingual addresses. Recheck both step and final parsing.

**Business confirmation** — Numeric exceptions. **Related issues** — None.

### BUG-005 — Error message is hard to understand

**Confirmed** · /book-service review, compare all forms · Package 1

`lib/form-validation.ts`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/enquiry-form.tsx`, `components/fan-coil-quote-form.tsx`

**Report p. 7** - Severity Low / Priority Medium / Open

**Reported result** - The error says "Invalid input: expected true".

**Expected by QA** - A simple message like "Please tick the box".

BookingWizard.next uses bookingSchema at step 6, bypassing the friendly bookingSteps[6] message. Its bare literal true produces a Zod default displayed via issue.message in the error summary. Scope checks its friendly step first even though its final schema also has a bare literal. Contact, quote and Fan Coil define messages.

**Expected behavior and proposed change** — Use a shared explicit acknowledgement error across final and step schemas. Associate it with the checkbox, announce once and focus the invalid control. Keep the no-send disclosure.

**Regression** — Leave each acknowledgement unchecked, verify actionable text without literal/type diagnostics, then check and retry. Check summary and screen-reader association.

**Business confirmation** — No. **Related issues** — 006.

### BUG-006 — Success message is not visible after finishing

**Probable** · All five demo flows · Package 1

`components/prototype-confirmation.tsx`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx`

**Report p. 8** - Severity Medium / Priority Medium / Open

**Reported result** - The page stays near the bottom. The success message is higher up, out of view.

**Expected by QA** - The page should move to the success message.

The report concerns Book a Service and Scope Estimator on final review. The other flows share the component and warrant regression testing. Valid transitions replace forms with PrototypeConfirmation, a role=status section. It has no focus or scroll action. Step heading focus does not transfer to it. A tall form can collapse while the viewport stays below the heading. Validation failures are a separate path.

**Expected behavior and proposed change** — On mount focus a programmatically focusable completion heading, ensure it clears the pinned header and scroll only when needed. Respect reduced motion and retain the explicit no-send message.

**Regression** — Complete from the bottom on mobile and desktop. Check viewport bounds, active element, announcement, no network delivery and restart. Confirm invalid submissions never show completion.

**Business confirmation** — No. **Related issues** — 001, 002, 005.

### BUG-007 — Quote page does not remember the chosen service

**Confirmed** · /services/$slug → /request-quote/fan-coil-maintenance and /request-quote · Package 1

`routes/services.$slug.tsx`, `routes/request-quote.tsx`, `components/enquiry-form.tsx`, `data/content.ts`, `routes/book-service.tsx`, `routes/request-quote.fan-coil-maintenance.tsx`, `components/fan-coil-quote-form.tsx`, `routeTree.gen.ts`

**Report p. 9** - Severity Medium / Priority Medium / Open

**Reported result** - Both boxes are empty.

**Expected by QA** - The service should already be selected.

The reported button is in FanCoilMaintenance below Standard maintenance scope (services.$slug.tsx lines 303-306). It links to /request-quote/fan-coil-maintenance. Page 9 shows the generic quote controls with empty selections. The parent lacks an Outlet and provides no defaults. The specialist form itself has no category or service selects. Both service-specific booking links supply service search. Desktop and mobile quote links omit it. Quote neither validates search nor passes the existing initialCategory and initialService props.

**Expected behavior and proposed change** — First test Request a maintenance quote via direct load and client navigation. Preserve the dedicated destination and show its fixed Fan Coil service and In-Suite Maintenance category explicitly. If using the generic form for this path, initialize both values from fan-coil-preventive-maintenance. For ordinary quote links pass a typed service slug, resolve it against services, derive its category and initialize both selects. Handle changes on same-route navigation and restart. Leave generic or unknown links blank and preserve emergency exclusions.

**Regression** — Follow both CTAs, reload and navigate back or between slugs. Test unknown input, manual changes, plain quote, emergency exclusions and dedicated Fan Coil navigation.

**Business confirmation** — No. **Related issues** — 002, 014.

### BUG-008 — Building view buttons do nothing you can see

**Confirmed** · / · Package 2

`components/building-explorer.tsx`, `components/building-scene.tsx`, `lib/building-systems.ts`

**Report p. 10** - Severity Medium / Priority Medium / Open

**Reported result** - The buttons look selected but the picture stays the same.

**Expected by QA** - The picture should change, or the buttons should be turned off with a reason.

ModelControls remains mounted beside static BuildingFallback on desktop without WebGL and mobile in image mode. The image receives no model state. Live Architecture uses shell and floorOffset, Systems uses isolation and the camera uses floorTarget. Isolation needs a selection. Explore building resets the view.

**Expected behavior and proposed change** — Enable model-only controls only when live, provide a clear static explanation and keep chapter navigation usable. Check loading, context loss and retry. Investigate live rendering separately if reproduced there.

**Regression** — Force fallback, loading and live states. Toggle glazing, separation, isolation and reset. Assert state and actual canvas changes, including after failure and recovery.

**Business confirmation** — No. **Related issues** — 009, 010.

### BUG-009 — Choosing a floor changes the selected system

**Probable** · / · Package 2

`components/building-explorer.tsx`, `components/building-scene.tsx`, `lib/building-systems.ts`, `hooks/use-scroll-steps.ts`

**Report p. 11** - Severity Low / Priority Low / Open

**Reported result** - It changed to Plumbing.

**Expected by QA** - HVAC should stay selected.

Floor change calls setFloor only. Selected system derives from selectedChapterId. Desktop observer steps select chapters or reset at zero. TapExplorer advances every six seconds unless paused or reduced motion is active. Floor interaction does not itself pause that timer. No direct assignment links the two.

**Expected behavior and proposed change** — Pages 11 and 31 show the desktop rail. Select HVAC, toggle glazing, separation and isolation, then choose Ground floor. Trace smooth scrolling and observer steps before and after the select. Prioritize desktop transitions over the mobile timer, since explicit mobile chapter selection pauses autoplay. If automation overrides manual input, pause it during manual exploration and resume only by an explicit tour action. Keep intentional reset semantics.

**Regression** — Use fake timers past six seconds, simulate observer transitions, then test native select, touch, mouse and keyboard for all floors. Verify retained system, isolation and intentional reset.

**Business confirmation** — No. **Related issues** — 008.

### BUG-010 — Says six services but shows only three

**Confirmed** · / · Package 2

`components/building-explorer.tsx`, `lib/explorer-chapters.ts`

**Report p. 12** - Severity Low / Priority Low / Open

**Reported result** - Only HVAC, Plumbing and Electrical are listed.

**Expected by QA** - Show all six, or say these are examples.

SystemInformationPanel hard-codes six but maps explorerChapters.slice(0, 3) in overview. The separate selected-chapter capability preview also limits to three.

**Expected behavior and proposed change** — Derive the overview count and entries from the same approved list. Fit all six or expose an accessible expansion. Keep capability previews separate.

**Regression** — Compare overview entries to unique chapter labels on desktop and mobile, including reset and narrow layouts.

**Business confirmation** — No. **Related issues** — 011.

### BUG-011 — Electrical option is confusing

**Confirmed** · / and /faq · Package 2

`lib/explorer-chapters.ts`, `data/content.ts`, `components/before-after-comparison.tsx`, `routes/faq.tsx`, `components/building-explorer.tsx`

**Report p. 13** - Severity Medium / Priority Medium / Open

**Reported result** - The explorer shows "Electrical", but the FAQ says to contact another qualified provider for electrical problems.

**Expected by QA** - Clearly say whether this is only HVAC parts or general electrical work.

Electrical maps to actuator-replacement. The comparison also advertises Electrical maintenance. The FAQ directs electrical faults to an appropriate provider. There is no standalone electrical service record. A project scenario is illustrative.

**Expected behavior and proposed change** — Confirm whether the model is educational or describes approved work. Suppress unsupported service promises and links pending approval. Align FAQ, comparison, model and catalogue without inventing services.

**Regression** — Check every chapter destination and visible claim against signed scope. Search FAQ for electrical and check project disclaimers. Recheck counts and tour steps.

**Business confirmation** — Electrical scope. **Related issues** — 010, 026.

### BUG-012 — Slider button is cut off at both ends

**Confirmed** · / · Package 2

`components/before-after-comparison.tsx`, `styles.css`

**Report p. 14** - Severity Low / Priority Low / Open

**Reported result** - About half of the button is hidden.

**Expected by QA** - The full round button should be visible.

Pointer input clamps to 0–100. Home and End set those endpoints. The handle center follows the percentage with translate(-50%, -50%) inside overflow hidden. Half the 58px or 54px handle crosses the edge.

**Expected behavior and proposed change** — Keep the image split and ARIA range intact. Inset the visual handle center by its responsive radius plus hover and focus clearance or separate the control from image clipping.

**Regression** — Drag past each edge, use Home, End, arrows and Shift arrows. Check full handle and focus outline bounds at both sizes, touch and zoom.

**Business confirmation** — No. **Related issues** — 013.

### BUG-013 — Before and After labels are wrong at the ends

**Confirmed** · / · Package 2

`components/before-after-comparison.tsx`, `styles.css`

**Report p. 15** - Severity Low / Priority Low / Open

**Reported result** - Both labels stay on the screen.

**Expected by QA** - Only the label for the visible picture should show.

The after overlay is inset from the left by position. At 0 only After is visible and at 100 only Before. Both labels render unconditionally, although the ARIA percentages follow the split.

**Expected behavior and proposed change** — Tie each label to available visible image width. Hide labels on absent or too narrow sides and keep accessible values consistent.

**Regression** — Check 0, 1, 50, 99 and 100 by pointer and keyboard. Verify visible side, text, ARIA percentages and no overlapping labels.

**Business confirmation** — No. **Related issues** — 012.

### BUG-014 — Services page shows only 8 of 14 services

**Confirmed** · /services · Package 3

`data/content.ts`, `components/service-catalog.tsx`, `components/site.tsx`, `components/reveal.tsx`, `routes/services.index.tsx`

**Report p. 16** - Severity Medium / Priority Medium / Open

**Reported result** - Only 8 are shown.

**Expected by QA** - Show all 14, or add a "View all" button.

ServiceCatalog passes all services into ServiceGrid. RevealGroup at reveal.tsx:134 drops children after eight using slice(0, 8). Six records never reach the DOM.

**Expected behavior and proposed change** — Render every child and cap only the stagger delay. Inspect other RevealGroup callers and retain intentional previews.

**Regression** — Assert 14 unique rendered detail links matching the source plus four category cards, with motion enabled and reduced. Visit every link and verify category totals.

**Business confirmation** — No. **Related issues** — 007, 015.

**Menu evidence (p. 31)** - The ten desktop links are 4 + 0 + 2 + 4 from the per-category cap in Navbar. This is independent of the eight-card grid cap. Verify Explore all services and category links expose every record.

### BUG-015 — Page path shows "Services" twice

**Confirmed** · /services/$slug for categories · Package 3

`lib/breadcrumbs.ts`, `components/site.tsx`, `routes/services.$slug.tsx`, `data/content.ts`

**Report p. 17** - Severity Low / Priority Low / Open

**Reported result** - It shows Home / Services / Services.

**Expected by QA** - Home / Services / Preventive Maintenance

PageHero uses buildBreadcrumbs. getDynamicTitle searches individual services only. For a category the fallback repeats the parent section label. Detail pages also have a separate All services link.

**Expected behavior and proposed change** — Resolve categories alongside services using loader precedence. Avoid a duplicate fallback for unknown slugs and handle nested quote titles separately.

**Regression** — Check all four categories, service and project details, trailing slashes, unknown routes and the maintenance redirect. Verify parent link and current item.

**Business confirmation** — No. **Related issues** — 014, 026.

### BUG-016 — Logo is hard to see in dark mode

**Unknown** · Shared header and footer · Package 4

`components/site.tsx`, `components/brand-logo.tsx`, `styles.css`, `data/brand.ts`, `routes/__root.tsx`

**Report p. 18** - Severity Low / Priority Low / Open

**Reported result** - The dark blue letters are hard to see.

**Expected by QA** - The logo should be clear in both light and dark mode.

Navbar forces light and Footer forces dark. Both brand keys point to the same white-backed navy and teal JPEG. Header CSS adds a white plate and contain sizing. The existing theme test expects the light header in every theme. Page 18 shows dark blue lettering blending into the Contact header. The current white-backed file and header styles differ visibly from that capture. Check the deployed asset, applied styles and footer before assigning a cause to this revision.

**Expected behavior and proposed change** — Compare the reported surface with this logo revision before changing it. Preserve proportions and use approved contrast backing or an approved alternate asset if needed. Update the fixed-variant test only with an agreed change.

**Regression** — Inspect home, internal pages and footer with OS preference, persisted theme, live toggle and narrow widths. Check actual bitmap, legibility, alt text and hydration.

**Business confirmation** — Alternate artwork only. **Related issues** — None.

### BUG-017 — Text in the property type box is cut off

**Probable** · /request-quote, Fan Coil quote, /book-service and /scope-estimator · Package 3

`components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx`, `styles.css`

**Report p. 19** - Severity Low / Priority Low / Open

**Reported result** - It shows only "Select a property classif".

**Expected by QA** - The full text should be visible.

Quote uses a native select inside a two-column form grid with padded controls. Booking uses a two-column choice grid. Scope uses wrapping radio labels with a narrow-screen grid change. Page 19 isolates the desktop /request-quote Project Context placeholder before selection. The native arrow and padding likely leave insufficient text width in the half-width column. Exact viewport, font metrics and zoom remain unverified.

**Expected behavior and proposed change** — Reproduce using both labels and the placeholder. Measure available content width, arrow space, fieldset minimum and computed overflow. Stack constrained fields earlier or allow wrapping on choice cards as indicated.

**Regression** — Check 320, 375, 768 and desktop widths at 100% and 200% zoom in multiple browsers. Verify selected and unselected text, focus and back navigation.

**Business confirmation** — No. **Related issues** — 007.

### BUG-018 — Emergency phone number is missing

**Confirmed** · / and /services/emergency-hvac-repair · Package 5

`data/client-config.ts`, `components/emergency-dispatch.tsx`, `routes/services.$slug.tsx`, `data/content.ts`

**Report p. 21** - Severity High / Priority High / Pending owner review

**Reported result** - It says the number is not confirmed yet.

**Expected by QA** - Show an emergency number, or explain what to do.

emergencyDispatchPhone is null. EmergencyDispatch opens a status portal. The repair page independently hard-codes pending copy. The configured general line is explicitly separate.

**Expected behavior and proposed change** — Withhold the dispatch action until approved. Keep the warning about unmonitored forms. Drive both surfaces from one confirmed value.

**Regression** — Test absent and configured states on both pages, tel target, keyboard dismissal and absence of general-number substitution or emergency demo CTAs.

**Business confirmation** — Dispatch number and availability. **Related issues** — 023.

### BUG-019 — Business address and map are missing

**Confirmed** · /contact, footer and /privacy-policy · Package 5

`routes/contact.tsx`, `components/site.tsx`, `routes/privacy-policy.tsx`, `data/client-config.ts`

**Report p. 22** - Severity Medium / Priority High / Pending owner review

**Reported result** - It says they are not confirmed yet.

**Expected by QA** - Show the correct address and map, or hide this box.

Contact renders address and location placeholders with decorative rings. Footer and privacy repeat pending text. No approved address or pin is configured.

**Expected behavior and proposed change** — Hide empty location surfaces. Bind approved public address and separately verified map destination, with a text alternative.

**Regression** — Check absent, address-only and full states, address consistency, accessible destination and exact pin with owner.

**Business confirmation** — Address and map. **Related issues** — 020, 023.

### BUG-020 — Email address is missing

**Confirmed** · /contact and /privacy-policy · Package 5

`data/client-config.ts`, `routes/contact.tsx`, `routes/privacy-policy.tsx`

**Report p. 23** - Severity Medium / Priority High / Pending owner review

**Reported result** - Both are not confirmed yet.

**Expected by QA** - Show a contact email and a privacy email.

contactEmail is null. Contact hard-codes combined pending copy and privacy has separate pending prose. Customer email inputs supply no business mailbox.

**Expected behavior and proposed change** — Render approved general and privacy mailboxes independently with mailto links. Keep general phone usable in the interim.

**Regression** — Test each field independently, display and destination equality, missing values and no accidental reuse of customer data.

**Business confirmation** — Both mailboxes. **Related issues** — 019, 022.

### BUG-021 — Message option does not work

**Confirmed** · /contact and shared footer · Package 4

`data/client-config.ts`, `routes/contact.tsx`, `components/site.tsx`

**Report p. 23** - Severity Medium / Priority Medium / Pending owner review

**Reported result** - There is no link.

**Expected by QA** - Add a message link, or remove the box.

whatsappHref is null. Contact still shows a Message us card with fallback text. Footer and floating links already guard on the URL.

**Expected behavior and proposed change** — Hide the inactive card and match existing guards. Confirm the channel before enabling a validated destination. Do not infer it from the phone.

**Regression** — Check unset and configured states across Contact, footer and floating action. Verify accessible name, safe target and mobile handoff without sending a message.

**Business confirmation** — Activation only. **Related issues** — 020.

### BUG-022 — Opening hours are missing

**Confirmed** · /contact · Package 5

`routes/contact.tsx`, `data/client-config.ts`

**Report p. 25** - Severity Low / Priority Medium / Pending owner review

**Reported result** - Hours are not confirmed yet.

**Expected by QA** - Show the hours, or explain how to contact.

The combined email and hours card has static pending text and no schedule source.

**Expected behavior and proposed change** — Render hours independently after approval. Include time zone and confirmed exceptions. Avoid suggesting continuous dispatch.

**Regression** — Check hours with and without email, closed days, narrow layout and distinction from emergency hours.

**Business confirmation** — Schedule and zone. **Related issues** — 018, 020.

### BUG-023 — Service areas are not listed

**Confirmed** · /, /contact, /services/preventive-maintenance and footer · Package 5

`routes/contact.tsx`, `components/service-catalog.tsx`, `components/site.tsx`, `data/client-config.ts`, `data/content.ts`, `routes/index.tsx`

**Report p. 26** - Severity Medium / Priority Medium / Pending owner review

**Reported result** - Only Canada is confirmed.

**Expected by QA** - Show the areas served.

Country-level Canada copy and a property availability prompt exist. No approved regional coverage is configured. The unused districts array includes Colombo and other unrelated places.

**Expected behavior and proposed change** — Retain country-level wording and enquiry guidance. Publish only approved boundaries and exceptions from one source. Do not infer coverage from a phone prefix, map or districts.

**Regression** — Compare all coverage surfaces, missing and populated lists, border cases and geographic exclusions. Verify that address entry does not promise coverage.

**Business confirmation** — Geographic coverage. **Related issues** — 018, 019, 026.

### BUG-024 — Client and certificate boxes are empty

**Confirmed** · /about#clients and / · Package 4

`data/content.ts`, `routes/about.tsx`, `routes/index.tsx`

**Report p. 26** - Severity Low / Priority Low / Pending owner review

**Reported result** - All four say approval is pending.

**Expected by QA** - Show confirmed details, or remove the boxes.

clientInformation has four empty lists for major clients, certifications, memberships and property management companies. About renders pending cards. Home links to the empty section on both card faces.

**Expected behavior and proposed change** — Filter empty groups and suppress the whole section and dependent links when empty. Publish only authorized names, marks and claims.

**Regression** — Exercise zero, partial and full fixtures. Check anchor integrity, both home card faces, accessible logo names and approved entries only.

**Business confirmation** — Publication only. **Related issues** — 025.

### BUG-025 — Developer note is visible to customers

**Confirmed** · /services/fan-coil-preventive-maintenance · Package 4

`routes/services.$slug.tsx`, `data/content.ts`

**Report p. 27** - Severity Medium / Priority Medium / Pending owner review

**Reported result** - A note about a missing file in the "repository" is shown.

**Expected by QA** - Show only text meant for customers.

FanCoilMaintenance in routes/services.$slug.tsx lines 298–302 renders a draft-notice after What customers can expect and before Request a maintenance quote. It says the original checklist and scope were absent from the supplied repository.

**Expected behavior and proposed change** — Remove the public internal paragraph and keep the approval task in the tracker. Withhold unverified checklist or standard-scope claims pending review. Preserve the quote link and genuine demonstration guidance.

**Regression** — Assert the repository wording is absent from SSR and hydrated output. Verify quote navigation, no implied procedure approval and no loss of demo warnings. Scan home and category copy too.

**Business confirmation** — Scope publication only. **Related issues** — 026.

### BUG-026 — Preventive Maintenance details are not finished

**Confirmed** · /maintenance → /services/preventive-maintenance · Package 5

`components/service-catalog.tsx`, `data/content.ts`, `routes/services.$slug.tsx`, `components/enquiry-form.tsx`, `components/scope-estimator.tsx`, `components/booking-wizard.tsx`, `routes/maintenance.tsx`

**Report p. 29** - Severity Medium / Priority Medium / Pending owner review

**Reported result** - The page says details are still waiting for confirmation.

**Expected by QA** - Explain what this category includes.

CategoryLanding shows generic planning copy, internal confirmation paragraphs and a no-items notice. Zero records belong to this category. Named preventive equipment services belong to In-Suite Maintenance.

**Expected behavior and proposed change** — Keep existing classifications, remove internal status copy and retain a neutral property enquiry path. Add agreed scope, exclusions and only approved offerings. Coordinate the empty-service rule if records are added.

**Regression** — Check redirect, category content, empty and approved states, no duplicates, unchanged in-suite links, breadcrumbs and all relevant forms.

**Business confirmation** — Scope and exclusions. **Related issues** — 002, 011, 015, 023, 025.

### BUG-027 — Terms and Conditions are still a draft

**Confirmed** · /terms and related /privacy-policy · Package 5

`routes/terms.tsx`, `routes/privacy-policy.tsx`, `components/site.tsx`

**Report p. 30** - Severity Medium / Priority High / Pending owner review

**Reported result** - The page says it is a draft.

**Expected by QA** - Add final approved terms before launch.

Terms explicitly says Draft for owner review. It describes demo limitations, illustrative material, dates, safe use and links. Final service terms, guarantees and cancellation policies are absent. Privacy separately declares draft status.

**Expected behavior and proposed change** — Keep draft status transparent pending review. Publish only owner-approved final text and supplied effective information. Retain accurate demo limitations. No replacement terms proposed.

**Regression** — Compare approved version and headings verbatim, check footer and consent navigation, phone link and separate privacy status. Prevent removing draft status before sign-off.

**Business confirmation** — Owner and legal approval. **Related issues** — 019, 020, 026.

## Management dependency register

Repository-supported facts are the EBC identity, Canada at country level, configured general phone +1 (416) 453-8380, current catalogue and demonstration behavior. These were verified against project files only. The phone has no verified dispatch role. Each input below is missing or unapproved. Hide the indicated placeholders temporarily. The interim column identifies safe improvements that need no invented facts.

| Management input | Where used | Interim action |
|---|---|---|
| Emergency phone, monitored hours and dispatch availability | HeroStory and emergency HVAC detail | Suppress unconfigured dial action, retain urgent limitations |
| Public business address and permission to display | Contact, Footer, Privacy | Hide empty address blocks, retain general phone |
| Verified map URL or pin and visitor location | Contact location card | Hide decorative map placeholder, keep map independent of address |
| General business mailbox | Contact | Omit unconfigured mail link |
| Privacy mailbox | Privacy | Keep general contact identified as general only |
| Messaging channel, destination and approved URL | Contact, Footer, floating link | Guard all three surfaces |
| Opening days, hours, time zone and holiday exceptions | Contact | Omit schedule and avoid availability claims |
| Provinces, municipalities and exclusions | Home, Contact, category and Footer | Keep Canada and ask visitors to check availability |
| Electrical scope and educational model labels | Explorer, comparison, FAQ and illustrative project | Remove unconfirmed offers, preserve safety guidance |
| Building-wide maintenance inclusions, exclusions, scheduling criteria and service assignments | Category, quote, booking, Scope | Preserve free-text path and in-suite assignments |
| Approved Fan Coil checklist and technical scope | Fan Coil detail and quote | Remove repository note and withhold unapproved procedure claims |
| Authorized clients, property managers and mark permissions | About and home clients link | Hide empty groups and dead links |
| Certifications, issuers, validity, memberships and permission to display | About | Suppress unverified credentials |
| Team information, project evidence and review permissions | About, projects and related marketing | Keep scenarios explicitly illustrative, omit unverified endorsements |
| Final service terms, guarantees, cancellation policy and effective version | Terms and Footer | Preserve draft label and demo limits |
| Final privacy policy and approved contact details | Privacy and consent links | Preserve draft disclosure, review external links and current local-only handling |

## Existing coverage and verification plan

17 test files under src/test. package.json provides Vitest run and watch scripts. vitest.config.ts uses React, jsdom, Testing Library and jest-dom setup. setup.ts stubs scrolling, media queries and IntersectionObserver. No configured Playwright, Puppeteer, Cypress or responsive screenshot suite was found. Unit tests cannot establish rendered pixel bounds, browser-native select behavior or WebGL output. No test results or coverage percentages are claimed.

- form-validation.test.ts checks phones, consent rejection, invalid selections, past dates, image constraints and conditional Other equipment. The contact fixture always includes service. The unknown-service booking case also omits category. Add isolated pair cases and actual DOM submission.
- step-three-forms.test.tsx covers Scope choices and back navigation, empty preventive options, standalone Fan Coil completion and unconfigured dispatch. page-motion.test.tsx checks wizard progression, FAQ, filtering, tilt and fallback. Test exact consent messages and routed completion.
- app-routing.test.tsx checks root matching. breadcrumbs.test.ts covers static routes and individual project/service titles. service-catalog.test.ts validates records, groupings, maintenance steps and repair paths. service-showcase.test.tsx covers category panels. Add rendered grid, category and specialist child-route assertions.
- building-systems, explorer-controls, scroll-steps and mobile-3d suites exercise system helpers, controls, navigation, mocked scene, observer and capability gates. before-after-comparison checks midpoint and keyboard values. Add timing and live/fallback behavior plus real viewport checks.
- header-pinned, homepage-theme, motion, trust-bar and why-showcase cover layout contracts, theme rules, motion and navigation. Update tests that deliberately expect existing placeholder behavior only once the approved behavior changes.
- After implementation approval, establish a baseline and repeat relevant suites for each package. Use real browser checks for keyboard, touch, reduced motion, 320–1440px widths, 200% zoom, both themes, SSR hydration and WebGL loss. Capture route, browser, viewport, build and before/after evidence. Use synthetic data and verify no submission, upload, appointment or quote creation.

## Original proposed implementation order and risks

Start with high-priority BUG-001 and BUG-002 after approval. In parallel, seek owner decisions for high-priority BUG-018, BUG-019, BUG-020 and BUG-027. Treat emergency guidance and approved Terms as release checks. Bring approved high-priority content forward as soon as available. The package sequence below groups engineering dependencies, while the tracker preserves each original priority. Begin only after explicit Package 1 approval.

1. **Package 1 · Forms and enquiry reliability** — BUG-001 through BUG-007. Start with serialization tests and specialist routing verification, then conditional checks, names and addresses, acknowledgement, completion focus and typed prefill. Avoid weakening ordinary quote requirements or exposing personal data.
2. **Package 2 · Interactive components** — BUG-008 through BUG-013. Reproduce fallback and automation separately. Coordinate chapter scope with management before changing counts, sentinel steps or destinations. Test slider geometry and labels together.
3. **Package 3 · Services and navigation** — BUG-014, BUG-015, BUG-017. Remove the shared render cap after checking every RevealGroup consumer. Verify all service links, breadcrumbs and responsive fields after prefill. Preserve intentional previews.
4. **Package 4 · Branding and content cleanup** — BUG-016, BUG-021, BUG-024, BUG-025. Verify current artwork, guard incomplete surfaces and remove public internal notes without turning tentative procedures into claims. Recheck links and anchor targets.
5. **Package 5 · Business information and legal content** — BUG-018, BUG-019, BUG-020, BUG-022, BUG-023, BUG-026, BUG-027. Publish only approved inputs after checking absent and populated states. Retest dispatch, messaging, geographic guidance, category logic and legal links together.

Keep the branch deployable for Lovable. Preserve typed SSR navigation, existing user changes, generated-file boundaries and frontend-only scope. No source, configuration, dependencies, database, history or deployment changes belong to this audit.
