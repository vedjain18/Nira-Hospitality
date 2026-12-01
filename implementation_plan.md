# Aurevia — Implementation & Handover

> Companion to [master.md](master.md), Revision 4. Use this as the build sequence; complete and verify each phase before marking it done. The master remains authoritative.

## 19 | IMPLEMENTATION ORDER — EXECUTE, DO NOT JUST PLAN

- **Phase 0:** Inspect environment, requirements, references, assets/rights, existing repository and dependencies. Create tasks/checklist, route map, ERD, authorization matrix, API contracts, design system and a test strategy. Record reasonable assumptions; continue autonomously for reversible choices.
- **Phase 1:** Scaffold web/API/mobile, database migrations/seed, environment setup, auth and permissions, health checks and shared responsive UI primitives. Establish desktop and narrow-screen layout shells for all three portals; test them before adding features. Run build and tests.
- **Phase 2:** Create public website and functional availability/booking screens; connect actual database-backed rooms and reservations, sandbox payment and invoices; verify customer isolation.
- **Phase 3:** Admin property/room, reservation/front-desk and guest CRM modules; verify check-in/checkout/room state, reports and concurrent booking protection.
- **Phase 4:** Employee, attendance, shifts, leave, tasks, performance, payroll, staff portal and appropriate approval flows; verify privacy and salary calculations.
- **Phase 5:** Dining, housekeeping, maintenance, inventory, suppliers, spa/events, finance, marketing, reviews, loyalty and customer concierge; connect cross-module workflows.
- **Phase 6:** Flutter/Dart companion app and backend integrations; test on available targets.
- **Phase 7:** Refine original visual design, hover/scroll behavior and mobile layouts across ALL portals; check touch, keyboard, orientation changes, compact admin tables/forms, device continuity, performance and usability. Responsiveness must be implemented and regression-tested in each earlier phase too, not postponed to Phase 7.
- **Phase 8:** End-to-end tests, security and frontend audit, bug fixes, documentation, demo run, reproducible clean build and handover.

At each phase run relevant automated checks, open the rendered application, inspect screenshots and console/network failures, fix regressions and record evidence before starting the next phase. Continue until all required features are implemented and verified or honestly mark remaining blockers. Never silently replace a database with hardcoded data, downgrade a required portal to a placeholder, or claim completion from screenshots alone. Ask only for genuinely blocking decisions or external credentials; use local/sandbox alternatives where authorized. Do not deploy publicly or perform external financial actions without explicit approval.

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


## Progress tracker (initial state)

- [x] Phase 0 — Requirements, reference review, design system, ERD and API contracts.
- [x] Phase 1 — Scaffold, authentication, database migrations/seed and responsive shells.
- [x] Phase 2 — Customer site and booking lifecycle.
- [x] Phase 3 — Admin property, room and front-desk modules.
- [x] Phase 4 — HR, attendance, payroll, staff and approvals.
- [x] Phase 5 — Connected hotel operation modules.
- [ ] Phase 6 — Flutter/Dart companion app (Source code & widget test written in `/mobile`; Flutter SDK not installed on this Windows host so `flutter test` / emulator run remains pending).
- [x] Phase 7 — Visual polish, responsive and accessibility review.
- [x] Phase 8 — Integration tests, security review and handover.

For each phase record: implementation summary, affected files, commands, actual test results, screenshots where relevant, defects, fixes and blockers. Never check an item merely because a page renders.

### Scroll regression verification

- Playwright passed all 15 tests on Chromium at 1366, 390 and 320 CSS px. The suite checks scroll reset after customer, admin and staff sign-in, admin navigation and browser Back restoration on the room list.
- The desktop test now targets the admin navigation explicitly and waits for the route's scroll effect to settle. Browser coverage is limited to the configured Chromium projects.
- All 17 shared, API and web tests passed via `npm run test`.
