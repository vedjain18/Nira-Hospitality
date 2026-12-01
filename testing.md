# Aurevia — QA, Debugging & Acceptance

> Companion to [master.md](master.md), Revision 4. Run the relevant checks during each phase; save actual evidence. The checklists are requirements, not test results. The master remains authoritative.

## 15 | UX, RESPONSIVENESS AND ACCESSIBILITY

Every applicable screen includes loading/skeleton, empty, validation, error/retry, success, disabled and permission-denied states. Forms include persistent labels, actionable inline messages, clear required fields, safe confirmation dialogs, pending feedback and preserved input after errors. Use proper native semantics and focus management in dialogs. Bulk actions need clearly selected rows and confirmation where destructive. Do not make non-clickable decorative panels look actionable.

### 15A | RESPONSIVE DESIGN CONTRACT — ALL ROUTES, NOT JUST THE HOMEPAGE

Use intrinsic sizing, CSS Grid/Flexbox, minmax(), fluid type/spacing and content-driven breakpoints. Start with a complete narrow-screen experience and progressively enhance for wider screens. Include a correct viewport meta tag, but do not disable browser zoom. Use viewport units with safe mobile fallbacks and respect device safe areas. Do not use fixed desktop page widths, scale transforms to squeeze an entire dashboard into a phone screen, or user-agent sniffing to choose business functionality.

Reference layout ranges (adjust at the point content actually breaks; these are CSS viewport widths, not hardware resolutions):
- 320–479px: compact phones; single-column public sections and forms, roughly 16–20px gutters, compact navigation, prioritized KPIs and stacked workflow panels.
- 480–767px: larger phones and landscape layouts; use a second column only if cards and labels remain comfortably readable.
- 768–1023px: tablets; use two-column content where useful, collapsible/overlay admin navigation and adaptive grids.
- 1024–1279px: compact laptops/tablet landscape; compact or collapsible dashboard sidebar, useful data density and responsive booking summary.
- 1280px and above: laptop/desktop; larger editorial photography, full navigation when it fits, multi-column dashboards and side-by-side workspaces. Constrain maximum reading widths on ultrawide displays.

### 15B | PUBLIC WEBSITE AND CUSTOMER JOURNEY

- Public header: elegant full navigation on sufficiently wide screens; on phones, compact wordmark, prominent booking/account access and a clearly labeled menu with keyboard/focus support and close-on-route-change. Let menu content scroll independently if needed.
- Hero: intentional art direction for portrait and landscape crops, legible text without covering key subject matter, lighter mobile assets and a clear booking action above or near the first fold. Avoid forcing the hero to fill the entire mobile screen if it pushes the booking action out of reach.
- Booking search: horizontal date/guest/property controls on desktop; stacked controls or a compact expandable booking sheet on phones. Accessible single-month mobile calendar with previous/next month and typed-date fallback; multi-month desktop view where space permits. Use readable error messages and date/guest summaries.
- Rooms and experiences: responsive image ratios, one-column room card feed on narrow phones, two/three columns when appropriate, desktop filters and accessible mobile filter sheet with Apply, Reset and active filter count. Preserve search and scroll when returning from room details.
- Checkout: desktop details plus reservation summary; mobile vertical steps with an expandable price summary, clear total and an appropriately positioned Continue/Book action that does not hide validation, content or keyboard input. Preserve state across rotation, viewport changes and sign-in. Do not lose guest details on network failure.
- Photos and galleries: swipe and visible previous/next buttons on touch, keyboard navigation on desktop; no compulsory drag or hover. Guest invoices, bookings, payments, cancellations and service requests must remain actionable on every supported screen.

### 15C | ADMIN AND STAFF — FULL MOBILE FUNCTIONAL PARITY

- Admin desktop: collapsible navigation rail/sidebar, KPI grids, useful tables, side-by-side details and filters. On smaller screens: a labeled menu/drawer, compact top bar, stacked KPIs and chart panels, single-column forms, summary cards and accessible overflow menus. Search, property selection, notifications and account/logout remain reachable. Keep the mobile admin experience calm and efficient rather than squeezing a dense desktop table.
- Tables: display identifiers, important statuses and primary actions in responsive row summaries; open a complete details/edit view for remaining authorized data. For genuinely two-dimensional records (occupancy calendars, payroll registers, complex inventory matrices), use an explicitly labeled scrollable region with sticky headers/identifiers where suitable, plus a usable daily/weekly/list summary and accessible actions. No global page-level horizontal scroll. Do not silently remove a field or an essential operation on mobile.
- Forms and approvals: sensible input types and input modes, date/time pickers that work with touch and keyboard, editable line items that wrap, confirmations for sensitive actions, server-validated totals, and full-screen/drawer forms on mobile when needed. Do not hide Create, Edit, Archive, Assign, Approve, Check-in, Check-out, Export or other permitted operations behind hover.
- Staff phone workspace: prioritized Today view, easy clock-in/out, large task and status controls, shift/leave/payroll access, compact navigation (e.g., Today, Tasks, Attendance, More). Provide a clear route to every remaining staff module; desktop uses the same workflows in workspace/sidebar layouts.
- Charts: responsive containers, simplified labels at narrow widths, readable legends, no required mouse-only tooltips; expose exact values and an accessible table or summary. Preserve filtering and corresponding metric meaning across devices.
- Ensure modals, sheets, calendars, menus, toasts and sticky booking/submit controls never render outside the visible viewport or collide with phone safe areas, browser bars or on-screen keyboards.

### 15D | TOUCH, ACCESSIBILITY AND DEVICE CONTINUITY

- Aim for at least 44 x 44 CSS px touch targets for interactive controls, with adequate separation; do not rely on tiny icons. Use explicit tap/press feedback, visible keyboard focus and hover effects only on hover-capable inputs. Support phones with attached keyboards and touchscreen laptops. All content and actions revealed on hover must also be available by tap or keyboard. Do not simulate hover that traps a touch user on the first tap.
- Give mobile form inputs comfortable readable typography (generally at least 16px), persistent accessible labels, correct autofill and input types, error recovery, and appropriate keyboard behavior. Preserve typed data during layout changes; avoid sticky overlays that obscure focused fields. Test portrait and landscape.
- Test browser text enlargement and 200% zoom; support reflow at 320 CSS px without loss of content or functionality, except genuinely two-dimensional content in a labeled region. Provide skip links, semantic headings, accessible names, meaningful alt text and status indicators not relying on color alone. Target WCAG 2.2 AA; test rather than claim compliance. Core booking, dialogs and administrative operations must be keyboard operable.
- Shared API/database means a booking made on a phone appears in the laptop admin portal, and task/attendance/payroll changes made by authorized personnel are visible to relevant users across devices after appropriate data refresh or authorized live updates. Authenticate each device independently, scope refresh and logout correctly and handle session expiration without losing safe form data. Never transfer credentials between devices to simulate continuity.
- Provide reliable slow-network, offline, loading and retry states; never claim a payment, attendance clock-in or booking was saved before server confirmation. Prevent duplicate submissions after retries, double taps or rotation. Avoid caching private salary, employee, payment and guest information in shared device storage. Browser installation/PWA behavior is optional and must not be a requirement for mobile browser access.

### 15E | CROSS-DEVICE ACCEPTANCE WIDTHS

Test 320, 360, 375, 390, 414, 480, 768, 820, 1024, 1280, 1366, 1440 and 1920 CSS px widths, including small-screen portrait and landscape. Test representative real device/browser combinations: Android Chrome, iPhone Safari, desktop Chrome and Firefox, Edge and Safari where available. Use Playwright mobile emulation for repeatable regression tests, but do not describe emulation as physical-device verification. Explicitly record unavailable OS/browser/device coverage. Verify actual interactions, not just visual snapshots. Do not claim a route is phone-ready while its controls, tables, error dialogs or checkout are unusable.

---

## 16 | PERFORMANCE AND SEO

Optimize actual licensed photographs with responsive srcset/sizes, WebP/AVIF where suitable, meaningful alt text and reserved aspect ratios; prioritize the hero/LCP image and lazy-load below-fold imagery. Use poster/fallback and avoid unnecessary video downloading on reduced-data/low-powered devices. Route-split portals, load heavy charts when needed, avoid duplicate network requests and reduce rendering work in long lists. Paginate server-side and index frequent queries. Public pages should have unique titles, descriptions, semantic page structure, canonical URLs and sitemap; use static prerendering where appropriate while keeping React. Publish structured data only for verified property information; label demo and keep private/management pages out of search indexing.

Target Lighthouse performance/accessibility/best-practices/SEO scores around 90+ where applicable on representative public pages, with mobile test settings documented. Target LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 as performance goals, not claims of measured results. Report actual lab results and limitations; production field performance requires real measurements.

---

## 17 | LEARNING AND DEBUGGING REQUIREMENTS

This is also a learning project. Add docs/learning-guide.md with clear explanations, module diagrams, API flows, and guided exercises covering:
- CRUD: room, employee, menu, stock and offer operations.
- Authentication vs authorization, password hashing, sessions, cookies, RBAC and ownership.
- SQL: joins, aggregates, foreign keys, constraints, indexes, transactions and reporting queries.
- Debugging scenarios: wrong API route, invalid request body, expired session, unauthorized resource access, network/database failure, bad totals, booking concurrency, incomplete attendance, payroll discrepancy, inventory race, broken image, responsive overflow and Chrome/Firefox/WebKit differences.
- For each exercise: observable symptom, how to reproduce, DevTools Network/Console, Postman, server structured logs and SQL checks, root cause, solution and regression test.
Use an isolated development-only fixture or test branch for deliberate defects; never ship intentional vulnerabilities or broken functionality. Provide concise explanations of why major architecture choices were made so the owner can discuss them in interviews.

---

## 20 | MANDATORY QUALITY TEST MATRIX

Unit tests: date overlap and half-open boundaries, price/tax/discount calculations, total and capacity validation, attendance hours and overnight shifts, payroll components, stock movement, permissions and state transitions.
API/integration tests with test PostgreSQL: registration/login/refresh/logout, password reset, 401/403 checks, ownership, cross-property access, invalid payloads, duplicate accounts, conflict-safe concurrent bookings, transaction rollback, simulated payment idempotency, payroll approval/idempotency, inventory transactions, protected invoices/payslips.
End-to-end Playwright tests:
1. Guest searches available dates, reserves a room, completes simulated checkout, sees persisted booking and invoice after reload.
2. Admin sees confirmed booking, checks guest in and out; housekeeping task appears; staff completes it; room readiness updates.
3. Staff clocks in/out, requests leave and completes tasks; admin approves leave and generates payroll; staff sees only their own payslip.
4. Admin creates, edits, filters and archives room/employee/menu/inventory records without losing history.
5. Customer requests service; assigned employee updates it; customer sees resulting status; completed service posts applicable charge.
6. Payment fails then retries safely; double booking is rejected with useful UI recovery.
7. Direct unauthorized route or manipulated resource IDs return 403/404 without leaking data.
8. Responsive forms, mobile navigation, keyboard booking, reduced motion, empty/error states and key hover states work; compare Chromium, Firefox and WebKit where installed.
9. Execute the main reservation flow in a touch-capable narrow mobile viewport; verify successful booking and payment simulation in a separately authenticated laptop admin session against the same backend. Confirm that cancellations and room status update correctly across both views.
10. Use a phone viewport to create/edit a room, staff member or menu item, approve leave, inspect attendance, handle reservations and review/approve payroll with the right administrative role. Verify complete access to every permitted action on compact layouts, protected sensitive fields and non-destructive error recovery.
11. Clock in, complete a staff task and request leave using mobile browser (and native Flutter where available); see updates in authorized desktop admin view and correct personal attendance/payslip state after refresh. Verify customer/admin/staff authorization remains identical at every viewport.
12. Test keyboard open/close behavior on phone-sized screens, touch menus, modal dismissal/focus, landscape rotation, phone safe areas, long content, zoom, slow-network retries and duplicate taps. Assert no unintended document horizontal overflow and no clipped or inaccessible controls across the supported widths. Test real Android/iOS browsers when available and label emulation separately.
13. Open the same running application on both a laptop and a physical phone using the documented local or secure preview setup where the environment permits. Verify login, API calls and persistence. If hardware or networking is unavailable, report this exact limitation instead of claiming physical verification.
Flutter tests: login state, attendance validation, task transitions, API success/failure, secure logout and responsive mobile layouts.

---

## 21 | STRICT FINAL FRONTEND REVIEW

Act as a critical independent reviewer, not merely the author of the interface. Capture desktop, tablet and narrow phone screenshots of public home, room list/detail, booking steps, customer account, admin overview/reservations/attendance/payroll, staff dashboard and other representative complex screens, including at least one long table, edit form, open drawer and error dialog. A mobile screenshot of the homepage alone is not evidence that the application is responsive. Review every route for hierarchy, spacing, consistency, image quality, originality, contrast, real navigation, page-specific information density, focus/touch interaction, motion smoothness and accessibility.

Run a real visual critique cycle: pass 1 — inspect representative screenshots in a browser at 1366×768 and 390×844 plus tablet/narrow edge cases; identify at least the actual issues present, not invented issues to meet a quota. Pass 2 — correct the most consequential findings (hierarchy, booking visibility, imagery, alignment, spacing, responsive behavior, readability or interaction). Pass 3 — re-capture the same screens and compare before/after. Check full-page screenshots as well as initial viewports. Inspect mouse hover, keyboard focus, touch/pointer and reduced-motion states; screenshots alone cannot verify animation quality or functionality. Use screen recording or browser timing where available for critical motion, and disclose unavailable evidence.
Record a visual scorecard with categories: originality/brand consistency, visual hierarchy/composition, type/readability/contrast, photography/art direction, spacing/alignment, reservation usability, admin/staff usability, responsive/touch completeness, interaction/motion quality and component/state consistency. Score each category from 0–10 against visible evidence and list corrective actions; 8 is the minimum acceptable category score, 9+ is the aspirational target, not a guaranteed grade. An untested category is not a passing score. A working product with honest evidence takes precedence over arbitrarily high self-evaluation. Treat security, core functionality, data correctness and severe accessibility defects as mandatory pass/fail gates, not components that can be averaged away. Fix broken links/images, horizontal overflow, overlap, placeholders, invisible text, layout jumps, misleading numbers, generic AI-template styling and console/runtime errors. Re-run affected tests after fixes. Report actual measured results, screenshot paths, and unresolved limitations; never fabricate audit scores.

---

## 22 | DEFINITION OF DONE AND HANDOVER

The product is complete only when the three web portals and staff mobile app are implemented; database-backed core workflows persist across refresh/restart; booking allocations prevent conflicts; payroll simulation and attendance are correct and auditable; data isolation is tested; real functionality replaces dummy controls; and responsive, accessible UI and automated regression tests are verified across all supported portal layouts, with documented physical-device or emulation coverage. The mobile browser must support the same authorized core workflows as the laptop browser; a separate Flutter app alone does not fulfill this requirement. No public production-readiness claim without a deployment-specific audit.

Deliver:
- Full organized source code for React web, Node.js API, PostgreSQL/Prisma and Flutter/Dart mobile.
- Design tokens, original logo, component documentation, asset rights manifest and a frontend design-review report with representative before/after screenshots, measured color contrast and a motion/interaction verification checklist.
- ER diagram, schema/migrations, seed script, authorization matrix, API/OpenAPI docs and Postman collection.
- Environment template, setup and Docker instructions, demo credentials and database backup/restore instructions.
- Test commands, automated tests, actual test results, representative screenshot evidence, frontend and security review report.
- Learning/debugging guide, sample SQL queries and explanation of key workflows.
- README with exact commands, URLs/ports, dependencies, known limitations and next steps for production hardening.
- docs/responsive-design.md covering responsive components, touch/keyboard behavior, viewport test matrix and before/after findings; docs/device-testing.md explaining laptop-to-phone connectivity, web-browser verification, Flutter device setup, and measured device/browser coverage.

Final instruction: Build Aurevia as one coherent original hospitality product. Do not settle for a beautiful landing page or a basic CRUD demo. Deliver a working booking experience, real hotel operations, staff management and a premium human-crafted visual standard. Implement in verified phases, correct weaknesses as you discover them, and report what truly works.
