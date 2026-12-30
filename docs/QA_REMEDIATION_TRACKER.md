# EBC QA remediation tracker · Packages 1 through 4

Baseline 9d055d3. Titles, severity, priority and report status follow EBC_Bug_Report.pdf, tested 28 December 2026 in Chrome. Report status describes the tested site. Root cause confidence refers to the local source. Implementation records follow the table. Paths are relative to src. See [audit](QA_REMEDIATION_AUDIT.md) for acceptance tests and package order.

| ID | Description | Severity | Priority | Report status | PDF page | Root cause | Relevant files | Package | Business confirmation | Implementation | Verification |
|---|---|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | Contact form cannot be sent without a service category | High | High | Open | 3 | Confirmed | `components/enquiry-form.tsx`, `lib/form-validation.ts` | 1 | No | Implemented | Verified |
| BUG-002 | Preventive Maintenance quote cannot be completed | High | High | Open | 4 | Confirmed | `components/enquiry-form.tsx`, `lib/form-validation.ts`, `routes/request-quote.tsx`, `components/fan-coil-quote-form.tsx`, `routes/request-quote.fan-coil-maintenance.tsx`, `routes/services.$slug.tsx`, `routeTree.gen.ts` | 1 | No | Implemented | Verified |
| BUG-003 | Contact name with only numbers is accepted | Medium | Medium | Open | 5 | Confirmed | `lib/form-validation.ts`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx` | 1 | No | Implemented | Verified |
| BUG-004 | Address with only numbers is accepted | Medium | Medium | Open | 6 | Confirmed | `lib/form-validation.ts`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx` | 1 | Numeric exceptions | Implemented | Verified |
| BUG-005 | Error message is hard to understand | Low | Medium | Open | 7 | Confirmed | `lib/form-validation.ts`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/enquiry-form.tsx`, `components/fan-coil-quote-form.tsx` | 1 | No | Implemented | Verified |
| BUG-006 | Success message is not visible after finishing | Medium | Medium | Open | 8 | Probable | `components/prototype-confirmation.tsx`, `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx` | 1 | No | Implemented | Verified |
| BUG-007 | Quote page does not remember the chosen service | Medium | Medium | Open | 9 | Confirmed | `routes/services.$slug.tsx`, `routes/request-quote.tsx`, `components/enquiry-form.tsx`, `data/content.ts`, `routes/book-service.tsx`, `routes/request-quote.fan-coil-maintenance.tsx`, `components/fan-coil-quote-form.tsx`, `routeTree.gen.ts` | 1 | No | Implemented | Verified |
| BUG-008 | Building view buttons do nothing you can see | Medium | Medium | Open | 10 | Confirmed | `components/building-explorer.tsx`, `components/building-scene.tsx`, `lib/building-systems.ts` | 2 | No | Implemented | Verified |
| BUG-009 | Choosing a floor changes the selected system | Low | Low | Open | 11 | Probable | `components/building-explorer.tsx`, `components/building-scene.tsx`, `lib/building-systems.ts`, `hooks/use-scroll-steps.ts` | 2 | No | Implemented | Verified |
| BUG-010 | Says six services but shows only three | Low | Low | Open | 12 | Confirmed | `components/building-explorer.tsx`, `lib/explorer-chapters.ts` | 2 | No | Implemented | Verified |
| BUG-011 | Electrical option is confusing | Medium | Medium | Open | 13 | Confirmed | `lib/explorer-chapters.ts`, `data/content.ts`, `components/before-after-comparison.tsx`, `routes/faq.tsx`, `components/building-explorer.tsx` | 2 | Electrical scope | Implemented | Awaiting Owner |
| BUG-012 | Slider button is cut off at both ends | Low | Low | Open | 14 | Confirmed | `components/before-after-comparison.tsx`, `styles.css` | 2 | No | Implemented | Verified |
| BUG-013 | Before and After labels are wrong at the ends | Low | Low | Open | 15 | Confirmed | `components/before-after-comparison.tsx`, `styles.css` | 2 | No | Implemented | Verified |
| BUG-014 | Services page shows only 8 of 14 services | Medium | Medium | Open | 16 | Confirmed | `data/content.ts`, `components/service-catalog.tsx`, `components/site.tsx`, `components/reveal.tsx`, `routes/services.index.tsx` | 3 | No | Implemented | Verified |
| BUG-015 | Page path shows "Services" twice | Low | Low | Open | 17 | Confirmed | `lib/breadcrumbs.ts`, `components/site.tsx`, `routes/services.$slug.tsx`, `data/content.ts` | 3 | No | Implemented | Verified |
| BUG-016 | Logo is hard to see in dark mode | Low | Low | Open | 18 | Unknown | `components/site.tsx`, `components/brand-logo.tsx`, `styles.css`, `data/brand.ts`, `routes/__root.tsx` | 4 | Alternate artwork only | Implemented | Verified |
| BUG-017 | Text in the property type box is cut off | Low | Low | Open | 19 | Confirmed | `components/enquiry-form.tsx`, `components/booking-wizard.tsx`, `components/scope-estimator.tsx`, `components/fan-coil-quote-form.tsx`, `styles.css` | 3 | No | Implemented | Verified |
| BUG-018 | Emergency phone number is missing | High | High | Pending owner review | 21 | Confirmed | `data/client-config.ts`, `components/emergency-dispatch.tsx`, `routes/services.$slug.tsx`, `data/content.ts` | 5 | Dispatch number and availability | Not started | Static review only |
| BUG-019 | Business address and map are missing | Medium | High | Pending owner review | 22 | Confirmed | `routes/contact.tsx`, `components/site.tsx`, `routes/privacy-policy.tsx`, `data/client-config.ts` | 5 | Address and map | Not started | Static review only |
| BUG-020 | Email address is missing | Medium | High | Pending owner review | 23 | Confirmed | `data/client-config.ts`, `routes/contact.tsx`, `routes/privacy-policy.tsx` | 5 | Both mailboxes | Not started | Static review only |
| BUG-021 | Message option does not work | Medium | Medium | Pending owner review | 23 | Confirmed | `data/client-config.ts`, `routes/contact.tsx`, `components/site.tsx` | 4 | Activation only | Implemented | Verified |
| BUG-022 | Opening hours are missing | Low | Medium | Pending owner review | 25 | Confirmed | `routes/contact.tsx`, `data/client-config.ts` | 5 | Schedule and zone | Not started | Static review only |
| BUG-023 | Service areas are not listed | Medium | Medium | Pending owner review | 26 | Confirmed | `routes/contact.tsx`, `components/service-catalog.tsx`, `components/site.tsx`, `data/client-config.ts`, `data/content.ts`, `routes/index.tsx` | 5 | Geographic coverage | Not started | Static review only |
| BUG-024 | Client and certificate boxes are empty | Low | Low | Pending owner review | 26 | Confirmed | `data/content.ts`, `routes/about.tsx`, `routes/index.tsx` | 4 | Publication only | Implemented | Verified |
| BUG-025 | Developer note is visible to customers | Medium | Medium | Pending owner review | 27 | Confirmed | `routes/services.$slug.tsx`, `data/content.ts` | 4 | Scope publication only | Implemented | Verified |
| BUG-026 | Preventive Maintenance details are not finished | Medium | Medium | Pending owner review | 29 | Confirmed | `components/service-catalog.tsx`, `data/content.ts`, `routes/services.$slug.tsx`, `components/enquiry-form.tsx`, `components/scope-estimator.tsx`, `components/booking-wizard.tsx`, `routes/maintenance.tsx` | 5 | Scope and exclusions | Not started | Static review only |
| BUG-027 | Terms and Conditions are still a draft | Medium | High | Pending owner review | 30 | Confirmed | `routes/terms.tsx`, `routes/privacy-policy.tsx`, `components/site.tsx` | 5 | Owner and legal approval | Not started | Static review only |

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

## Packages 1 and 2 implementation record (historical)

All 13 changes are implemented. Twelve reproduction checks passed and BUG-011 awaits management confirmation of scope after the neutral wording change. Verification applies to the listed scenarios. Original findings below describe the baseline. Package 3 has not started.

Changed source paths are relative to src. Tests are under src/test with the .test.tsx suffix. Each test listed below passed. Only BUG-011 needs an owner decision for the requested scope.

- **BUG-001** - lib/form-validation.ts. Tests passed in enquiry-reliability. Missing category and service default to empty strings. Blank, disabled, selected and cleared contact submissions passed. Demo only.
- **BUG-002** - lib/form-validation.ts, routes/request-quote.tsx. Tests passed in enquiry-reliability, step-three-forms. Locked preventive service resolves to the catalogue's empty value, retaining the description. Missing required details and invalid pairs failed as expected. No invented preventive offering. See BUG-007 for the separate specialist form.
- **BUG-003** - lib/form-validation.ts. Tests passed in enquiry-reliability. Shared names require a Unicode letter. Numeric, empty and valid international examples passed their expected checks. Existing 2-100 length rule remains.
- **BUG-004** - lib/form-validation.ts. Tests passed in enquiry-reliability. Shared address rejects numbers and whitespace alone. Booking and Scope accepted international and unit formats and rejected 12345. Existing length rule remains. No postal lookup.
- **BUG-005** - lib/form-validation.ts, components/booking-wizard.tsx. Tests passed in enquiry-reliability. Shared booking consent error is linked to the checkbox. Chrome showed the friendly review error and allowed completion after consent. Screen reader speech was not tested.
- **BUG-006** - components/prototype-confirmation.tsx. Tests passed in enquiry-reliability. Focus and center the heading on completion. Chrome measured the heading at about 369 px in a 672 px viewport in both flows. Before remediation Scope was at -243 px. Invalid review did not scroll. Measured in Chrome only.
- **BUG-007** - routes/request-quote.tsx, routes/services.$slug.tsx, components/fan-coil-quote-form.tsx. Tests passed in app-routing, step-three-forms. Child matches render the existing Outlet destination with fixed In-Suite Maintenance and Fan Coil Preventive Maintenance context. Generic links pass the service slug. Direct URL, specialist CTA and generic prefill passed in Chrome. The specialist route uses its dedicated equipment form. No new route or generated code.
- **BUG-008** - components/building-explorer.tsx, components/building-scene.tsx, lib/mobile-3d.ts. Tests passed in explorer-controls. Only ready scenes expose model controls. Static mode explains the restriction. Verified static rendering in Chrome, live toggles and context loss using component tests. No pixel comparison of GPU output or physical mobile device.
- **BUG-009** - components/building-explorer.tsx. Tests passed in explorer-controls. Manual controls take precedence over desktop scroll steps until reset. Mobile choices pause autoplay. Live Chrome retained HVAC on Ground and Plumbing on Roof through scrolling. Timer and observer tests passed. The original trigger was inferred. Mobile timers were simulated.
- **BUG-010** - components/building-explorer.tsx, styles.css. Tests passed in explorer-controls. Overview renders all six unique chapter labels with a derived count and responsive grid. Chrome showed all six at 375 and 1366 pixels. Intermediate widths were not individually inspected.
- **BUG-011** - components/building-explorer.tsx, components/before-after-comparison.tsx. Tests passed in explorer-controls. Electrical is informational, links to the FAQ and directs faults to a qualified provider. Removed the unapproved electrical maintenance claim. Neutral copy test passed. Management must confirm any electrical work EBC may advertise. No general electrical service asserted.
- **BUG-012** - components/before-after-comparison.tsx, styles.css. Tests passed in before-after-comparison. Clamp the handle inside the image independently of the full comparison range. Chrome measured 7 px minimum clearance at 0, 1, 50, 99 and 100 percent on both widths. Keyboard and synthetic pointer checks. No physical touch device.
- **BUG-013** - components/before-after-comparison.tsx. Tests passed in before-after-comparison. Show labels on sides occupying at least a quarter of the image. Chrome showed After at minimum, both at midpoint and Before at maximum at both widths. Other browser engines were not exercised.

Page citations for BUG-001 through BUG-013 were corrected against PDF pages 3-15. The earlier audit used a one-page offset. Entries 014-027 are untouched by request. When consulting those entries, use the bug ID to locate the original report.

### Verification record

- Baseline on new_ebc_design at 9d055d3 had only the two untracked audit files. npm.cmd test passed 116 tests across 17 files. npm.cmd run build passed.
- Package 1 passed 65 tests across four files with npm.cmd test -- src/test/enquiry-reliability.test.tsx src/test/form-validation.test.ts src/test/step-three-forms.test.tsx src/test/app-routing.test.tsx.
- Package 2 passed 38 tests across five files with npm.cmd test -- src/test/explorer-controls.test.tsx src/test/before-after-comparison.test.tsx src/test/building-systems.test.ts src/test/mobile-3d.test.ts src/test/scroll-steps.test.tsx. The first run failed five assertions because jsdom returned an empty inline left value for clamp(). The final implementation uses a CSS custom property and checks rendered bounds in Chrome.
- npm.cmd test initially passed 153 of 154 during concurrent browser work. The existing Explorer stage layout test exceeded 5000 ms. An isolated rerun passed all 154 in 18 files in 13.93 seconds without changing the timeout. Node reported the punycode deprecation.
- .\\node_modules\\.bin\\tsc.cmd --noEmit --pretty false exited 2 with 21 baseline errors and 13 after implementation. An intermediate required search type produced TS2741 on generic quote links. Explicit optional typing resolved it. Remaining baseline errors are TS2379 in reveal.tsx, TS2339 in service-showcase.tsx, TS2375 in site.tsx and services.$slug.tsx, TS4111 in use-scroll-steps.ts and scroll-steps.test.tsx, TS2352 in scroll-steps.test.tsx and TS2322 in motion.test.tsx. No new diagnostics remain. Unrelated type cleanup is outside these packages.
- npm.cmd run build passed after both packages. Vite warned about chunks above 500 kB and an ignored inlineDynamicImports option with code splitting. git diff --check passed with Windows line-ending notices.
- Local Vite and headless Chrome used synthetic data, temporary profiles, blocked external HTTPS and software WebGL for live interaction. Early probes reached pages before hydration or scene readiness. Repeated probes after readiness succeeded. No persistent browser automation dependency was added. No production site was modified.

