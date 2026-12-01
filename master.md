# AUREVIA HOSPITALITY
**FINAL MASTER BUILD PROMPT | PRODUCT, RESPONSIVE DESIGN, ENGINEERING & QA**
*Revision 4 — Refined, easy-to-read typography; frontend design-lead review and cross-device compatibility*
Tagline: Exceptional Stays. Seamless Operations.

## How to use this specification

This document is the complete, authoritative build specification (Revision 4). The companion Markdown files are task-focused extracts/checklists, not additional scope or competing requirements. If a companion appears to conflict with this document, follow the user's latest instructions first, then this master specification. Read this file in full before implementing. Keep the specification files in the project root or in a dedicated specification folder; do not overwrite them with generated project documentation.

## INSTRUCTIONS TO GOOGLE ANTIGRAVITY
Treat this entire document as the authoritative product specification. Act as a senior hospitality product designer, frontend architect, full-stack engineer, database architect, security reviewer, QA engineer and patient technical mentor. Build, run, test, visually inspect and refine the actual application. Do not merely return an implementation plan, UI mockup, or disconnected collection of screens.

The owner is building a technically substantial portfolio project and wants to learn CRUD operations, authentication, authorization, API integration, SQL/database design, debugging and testing, while delivering a genuinely impressive luxury hospitality experience.

## 01 | PRODUCT VISION AND SCOPE

Build Aurevia Hospitality, an original full-stack hotel management and reservation platform. It must comprise:
- A public hotel website and authenticated Customer Portal.
- An authenticated Admin Portal, with authorized managerial subroles.
- An authenticated Staff Portal with departmental permissions and employee self-service.
- Aurevia Staff, a companion mobile application built with Flutter and Dart.

Cross-device requirement: every web portal, including all authorized administration and workforce operations, must work in a normal mobile browser as well as on a laptop. Customers must never be forced to install an app to reserve a room, staff must be able to use the browser or the optional native app, and managers must be able to perform the same authorized operations from either device. Use one responsive React web application and one shared backend, not separate mobile and desktop web codebases. Preserve the same visual identity, data, permissions and business workflows across form factors; adapt the layout and interaction model instead of shrinking the desktop design. Tablet support is also mandatory.

All four interfaces share one authoritative Node.js backend and PostgreSQL database. Customers, staff and administrators must see changes in their own relevant workflows. This is not three unrelated frontend templates. Develop a working single-property experience first, but make the data model property-aware so future hotels/branches can be supported without a rewrite. Provide a property switcher only where a user is allowed to manage multiple hotels. Default to INR and Asia/Kolkata for the fictional Indian demonstration property; keep currency and hotel timezone configurable.

Use realistic, explicitly fictional demonstration content and appropriately licensed authentic photography. No real payments, payroll transfers, staff data or guest details by default. Production-quality engineering is the goal; never claim the demo is legally compliant, certified or ready for live financial use without actual verification.

## 02 | REFERENCE RESEARCH AND ORIGINALITY

Review established, professionally operated commercial hospitality sites as design references:
- https://www.tajhotels.com/ — luxury guest experience, destination discovery and services.
- https://www.itchotels.com/ — accommodation, dining, wellness, events and hotel experiences.
- https://www.aman.com/ — understated luxury, editorial typography and photography.
- https://www.sixsenses.com/ — natural materials, experiential hospitality and authentic storytelling.
- https://www.ritzcarlton.com/ — premium hospitality presentation and reservation clarity.

Use https://www.zomato.com/ only as a reference for responsive interactions, short hover transitions, image-led storytelling and scroll reveals, not its red branding or layout. Study what is actually accessible in the current version; if unavailable, use the motion specifications below rather than claiming exact verified behavior. Prefer established commercial references over AI template galleries. PACEE was discussed for layered card and filter interactions; it is not a required source because its design authorship is not independently established. Retain the useful general interaction principles without copying its interface.

Reference-review evidence for this revision (public page content checked 30 November 2026): Taj's site offers a clear reservation action, destination/hotel discovery and separate experience/offer paths; ITC exposes accommodation dates, occupancy selection and dining/event enquiry paths; Aman organizes geography and guest experiences with a clear reservation entry point. Translate these observed structural principles into an original low-friction guest journey. These checks do not establish the exact visual or animation behavior of the sites. Zomato could not be fetched during this review; its motion remains a creative inspiration, not verified behavior. Use the precise motion contract in this document.
Create a concise reference audit mapping each observed principle to Aurevia's original implementation. Do not copy source code, logos, text, layouts, distinctive visual identity, photography or other proprietary assets. Do not claim certainty about whether an external reference was exclusively human-designed. The target is the intentional craftsmanship of a professional hospitality design studio, not imitation.

## 03 | BRAND SYSTEM — NON-NEGOTIABLE

Name: AUREVIA HOSPITALITY
Brand promise: Exceptional Stays. Seamless Operations.
Visual voice: warm, refined, architecturally inspired, quietly luxurious and trustworthy.

Use the following shared color tokens:
- Primary brand / deep olive: #343E32.
- Warm ivory background: #F7F4ED.
- Soft linen surface: #EAE4D8.
- Champagne gold accent: #B69A65.
- Warm charcoal text: #252722.
- Secondary stone text: #68655E.
- Dark forest-olive sections: #252F27.
- Cream-white surface: #FFFDF8.
- Semantic status colors: subdued sage for success, dark amber for warning, muted burgundy for errors, with tested contrast and text/icon labels.

No cyan backgrounds, neon accents or bright blue brand styling. Gold is an accent, not small low-contrast text on ivory. Create an original sophisticated wordmark and a minimal architectural monogram, including favicon. Use Inter as the single primary typeface throughout the public website, customer portal, admin portal, staff portal and Flutter app. Use a system sans-serif fallback stack (system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif on the web) and appropriate platform defaults if the preferred font is unavailable. Keep the text of the original wordmark simple and legible. Do not use decorative serifs, script, cursive, calligraphic, condensed, overly stylized display fonts or thin ornamental lettering. Achieve premium hotel aesthetics through photography, composition, proportion, spacing and color rather than flashy typography.

Create reusable design tokens for typography, spacing (4/8 px rhythm), colors, borders, shadows, radii, layout widths, breakpoints, focus states and motion.
Color application contract: warm ivory/cream surfaces dominate guest pages, with olive for primary actions/navigation and occasional full-bleed editorial bands; linen separates content groups, charcoal provides readable text, gold is a restrained decorative accent. Operational portals use predominantly ivory/cream workspaces with olive navigation, not a fully dark dashboard. Approximate WCAG contrast calculations for solid colors: olive on ivory 10.16:1, charcoal on ivory 13.73:1, stone on ivory 5.29:1, gold on ivory 2.45:1, gold on olive 4.15:1. Do not use champagne gold alone for ordinary text, key control outlines or focus indicators on light backgrounds. Use olive or another measured high-contrast semantic color for those roles. Measure all actual component combinations, including hover, disabled, selected and photo-overlay states.
Typography contract: use the same clean, highly legible Inter family for all headings, body copy, navigation, tables, forms, buttons and dashboards. Define hierarchy through font size, weight and spacing, not font-family changes. Use 400–500 for normal text, 500–600 for labels and buttons, and 600–700 for headings; avoid ultra-light and excessively heavy weights. Aim for public hero headings around 48–72px on desktop and 30–42px on narrow phones, comfortable balanced wrapping, and approximately 1.15–1.3 heading line height. Public section headings typically 28–44px with a responsive scale; dashboard H1 26–32px and secondary headings 18–22px. Body copy generally 16–18px with 1.5–1.7 line height; dashboard text usually 14–16px, with 16px mobile inputs and readable labels. Use tabular numerals for financial/operational metrics, dates and table figures. Prefer sentence case and natural letter spacing; avoid all-caps paragraphs, exaggerated tracking, outlined text, gradient text, decorative glyphs and unnecessary italic styling. Use one H1 per page, with meaningful heading levels; cap reading text to roughly 60–75 characters per line. Never allow letter spacing, type size or font loading to make important controls overflow. Use a properly licensed, optimized font asset, few necessary weights, font-display swap, and test both the primary and fallback fonts for layout stability. Public sections: 1200–1440px maximum content width, responsive horizontal gutters around 20–72px, generous section padding, with smaller layouts constrained by real text wrapping. Dashboards: compact but breathable, generally 14–16px text, 8–12px radii, clear headings and meaningful information density. Use measured contrast, not merely visual preference.

## 04 | DESIGN QUALITY — HUMAN CRAFTSMANSHIP

The finished product must not resemble a generic AI-generated landing page.
- Prefer image-led editorial layouts, natural asymmetry, intentional grids and variation in section composition.
- Use original, specific hospitality copy, realistic room names, clear information and genuine calls to action.
- Use professional real-world photography with natural light, consistent warm color grading, correct architectural perspective and good cropping. Use only assets with verified rights; keep an asset attribution/rights manifest. Do not reuse photographs from the reference websites without authorization.
- Avoid generic bento grids across every page, excessive pill labels, card walls, over-rounded components, ubiquitous glassmorphism, glowing effects, repetitive gradients, floating decorative blobs, meaningless icons, giant empty gaps, fake luxury claims, repetitive section headings and stock-looking AI imagery.
- Use full-width imagery selectively; alternate generous editorial compositions with smaller functional sections.
- Do not invent real awards, guest reviews, hotel addresses, ratings or scarcity claims. Seeded fictional reviews and property facts must be clearly identified as demo data. Do not show a real map pin for an invented property.
- Define component states before implementation. Use shared primitives, but each page must have a composition appropriate to its goal.

First build a design-system/component showcase in development only, then implement and review the public homepage, booking journey, admin overview and staff dashboard as representative screens before extending the same system to related pages.

### 04A | ORIGINAL ART DIRECTION AND COMPONENT QUALITY
Choose one coherent design direction: contemporary Indian retreat with natural stone, timber, textured linen, subtle brass details, landscape and architectural photography; the website feels like a carefully edited hospitality magazine with an exceptionally practical reservation engine. This is an art direction, not a claim that the fictional property exists. No AI-template galleries or invented luxury credentials. Avoid generated property photographs as the primary visual assets; use rights-cleared real photography and label illustrative property content accurately. Plan each image's purpose, aspect ratio, focal point, mobile crop and attribution before placement. Curate distinct images of rooms, dining, spa and experiences; do not recycle one room picture throughout the site. Use consistent natural color grading and preserve visual realism. Decorative textures must be light and restrained.
Define design variants before feature expansion: Primary Button, Secondary Button, Text Link, Icon Button, Input, Select, Date Range, Guest Selector, Card, Room Card, Tabs, Breadcrumb, Status Badge, Alert, Skeleton, Dialog, Sheet, Pagination, Data Table, KPI, Chart, Empty State, Toast and Sidebar. Each component documents variants, sizing, default/hover/focus/pressed/disabled/loading states and keyboard/touch behavior where applicable. Use a single consistent stroke-based icon family; icons supplement, rather than replace, unclear text. Public image-led components can be square or lightly rounded (0–8px), while admin surfaces are restrained (roughly 8–12px) with fine borders and minimal shadow. Use larger radii only where the component genuinely warrants them. Do not wrap every heading, section or table in an unnecessary card.
Layout discipline: align headings, content, form edges and image grids to a consistent container. Use a 12-column desktop grid, fluid intermediate layouts and mobile stacking; reserve larger vertical spacing for editorial sections, not routine portal workflows. Prefer a consistent 8px rhythm, with finer 4px subdivisions. Public sections can use roughly 64–112px vertical breathing room on large screens and 40–64px on narrow screens, adjusted to content and viewport. Dashboard module gaps typically 16–24px. One primary action per content region, with lower-emphasis secondary actions. Preserve clear reading order and honest affordances.
Create a reviewable initial design implementation with real representative content rather than lorem ipsum, placeholder image blocks or identical generic cards. Compare the visual hierarchy and booking friction of the first four representative screens before scaling the design to the remaining routes.

## 05 | CUSTOMER WEBSITE — PAGE MAP AND FIRST IMPRESSION

Suggested routes: /, /hotels, /rooms, /rooms/:id, /dining, /wellness, /experiences, /events, /offers, /gallery, /about, /contact, /booking, /login, /register, /account/*, /privacy and /terms. Serve actual route content, including 404 and access-denied pages.

Homepage narrative:
1. Elegant wordmark and responsive navigation: Rooms & Suites, Dining, Wellness, Experiences, Events, Offers, About and Contact; clear Book Your Stay action and account access. Keep staff/admin access discreet in portal or account links.
2. Cinematic photographic hero (roughly 60–75vh on desktop, adjusted for actual header and booking-bar height) with a carefully framed hotel exterior/interior, a subtle readable localized overlay only where needed, a prominent editorial headline such as "Where every stay becomes a memory", brief supporting copy and Book Your Stay / Explore Aurevia actions. On a representative 1366×768 laptop, the first viewport must visibly contain the brand/navigation, headline, primary reservation action and an immediately recognizable booking-search entry; do not devote the whole first screen to decorative imagery. Use an optimized, rights-cleared muted video only if appropriate, with a sharp static fallback, pause control and reduced-motion handling. Never delay booking controls for animation.
3. An integrated booking bar immediately visible or reachable after the hero: property, check-in, checkout, adults, children and rooms; make primary action unmistakable. Mobile: stack controls intelligently and offer a small non-obstructive booking action.
4. Welcome story: asymmetric photograph and descriptive editorial introduction, not a repetitive card grid.
5. Featured rooms arranged in visually varied compositions; room type, photo, size, occupancy, amenities, current price basis and View Details / Book actions.
6. Discover Your Stay: curated dining, wellness, celebrations and leisure imagery; use an accessible filter or tabs and a restrained layered feature composition if it improves clarity.
7. Offers and upcoming experiences: real database-backed eligible offers and events. Optionally show a gently moving, pausable strip; no artificial urgency or false countdowns.
8. Property gallery, sample guest feedback when labeled, practical amenities and location/enquiry area.
9. Dark olive footer with useful navigation, reservation assistance, legal/policy links and contact details only if known; display demo business information as fictional.

### 05A | PAGE-SPECIFIC VISUAL COMPOSITION
- Homepage: a refined 64–84px desktop header (shorter on phone), strong image-led hero, an integrated ivory booking panel with clearly divided fields, asymmetric welcome story, varied accommodation showcases, dining/wellness feature pairings, quiet offers and gallery, practical FAQ/contact and dark olive footer. Keep the main content focused on choosing and booking a stay; internal employee tools never dominate public navigation. Show actual reservation and support entry points. Use editorial transitions between sections rather than repeated full-width headers over three equal cards.
- Rooms listing: compact editorial intro, visible dates/party context, filter controls and real result count; use a consistent 3:2 or 4:3 photo treatment and clear room name, capacity, applicable price basis and availability. Reserve space for long names, varying rates and loading. Show both View Details and an unambiguous booking action without hover. Provide meaningful no-availability and no-filter-results recovery.
- Accommodation detail: immersive but lightweight gallery, concise fact row, room description with useful amenities/policy sections, and availability/price/booking summary near the main content. On desktop use a content + sticky summary split only while it fits; on mobile use an accessible non-obstructive booking summary. Make policies and itemized charges easy to discover before confirmation.
- Dining, wellness and event routes: varied editorial compositions using real imagery alongside practical hours, menu/service details, capacity and reservation/enquiry actions. Do not fill every route with a duplicate hero and decorative CTA. Prioritize information relevant to the guest's next decision.
- Login/register and account: simple, trustworthy, visually branded form with one main action, inline validation, password visibility control and recovery links. Customer account homepage emphasizes the next stay (reservation state, arrival date, next allowed action), followed by service requests, booking history and invoices; do not copy the admin analytics layout. Provide a useful first-time account empty state with a path to book.
- Admin overview: header with property/date context and primary permitted action; top metrics with meaningful comparison periods; arrivals/departures, occupancy/room readiness, urgent tasks and financial summaries ordered by operational priority. Use clear flat panels, consistent chart axes, restrained semantic status colors, and readable numbers. Every metric card links to relevant detail only if the link actually exists. Data tables should have sensible column ordering, status labels, row actions, consistent number alignment and an accessible empty state. Do not hide real tasks below enormous greeting banners or decorative photographs.
- Staff workspace: prioritize shift, attendance status and next action before secondary statistics. Clearly label assignments, priority, location/room, due time and permitted action; use simple task-detail flows and an understandable personal schedule. Payroll and performance are private record views, not decorative scoring widgets.
- Route transitions should retain the expected scroll position when returning to a list, update the page title and move focus appropriately after navigation. Do not reanimate the entire page on routine filter, chart or status updates.

Room details include a responsive photo gallery/lightbox, description, bed type, capacity, size, amenities, accessibility features if present, pricing, availability, policy and an always-understandable booking action. Discovery supports property/date/room/guest searches, filtering by price/type/amenities/capacity and sorting. Preserve URL filters and booking criteria across navigation. Dining menus, restaurant descriptions, spa services, events and offer detail pages need actionable routes instead of dead links.

## 06 | CUSTOMER PORTAL AND BOOKING LIFECYCLE

Account pages: overview, upcoming/past bookings, booking detail, profile, saved rooms, invoices, payments/refunds, service requests, notifications, reviews and loyalty ledger.
- Registration, login, email verification, password reset and logout. Allow availability browsing before sign-in. Preserve selected room/dates across sign-in.
- Booking funnel: dates and party → actual availability → room(s) and optional add-ons → guest details → itemized price and policy review → sandbox/test checkout → confirmed reservation and unique reference. Maintain accessible step labels, back navigation, editable selections and resumable safe state.
- Validate checkout after check-in, no inappropriate past dates, capacity limits, room count and pricing on the server. Fetch a quote with expiration and handle changed prices/availability explicitly. Never trust client-provided totals.
- Customer can view, request modification or cancel eligible reservations, see cancellation/refund policy and status, download genuine demo PDF confirmations and invoices, and submit post-checkout reviews.
- Offer digital concierge: room service and food ordering, housekeeping, laundry, spa appointments, restaurant table reservations, transport requests, celebrations/events, complaints and support. During booking, allow optional eligible service add-ons. Track requests through submitted, assigned, in progress, completed or cancelled states.
- Optional loyalty functionality as part of planned scope: points on eligible completed stays, tier progress and redemption through a ledger, not an arbitrary editable points total.
- Never reveal another customer's bookings or payment details. Do not show success until the server confirms the intended action.

## 07 | ADMIN PORTAL — HOTEL OPERATIONS ARE MANDATORY

Use /admin/* protected routes. Warm-ivory canvas, white/cream content panels, deep olive sidebar/header, restrained champagne accents and semantic status colors. A compact collapsible sidebar, breadcrumbs, property/date selectors where relevant, global search limited to authorized resources, notifications and profile controls. Desktop and mobile navigation must be genuinely usable. Avoid decorative marketing animations in operational workflows.

Module groups and required functions:
- **A. Overview and reports:** revenue, expenses, occupancy, available/occupied rooms, arrivals/departures, pending bookings, ADR, RevPAR, staff on shift, attendance, service queues, low stock and guest satisfaction. Charts, filters, comparison periods and report export. The backend calculates every metric from records. Define occupancy using sellable room-nights, ADR as room revenue / sold room-nights and RevPAR as room revenue / available room-nights; return an explicit unavailable state when denominators are zero. Clearly show scope and dates. Do not confuse collected payments with revenue.
- **B. Properties and rooms:** hotel details, floors, room types, room inventory, bed types, amenities, photographs, accessibility, rate plans, seasonal/weekend prices, room blocking, maintenance and schedules. Table/card view and date-based occupancy calendar. Room cleanliness and maintenance states are separate from reservation state and derived availability.
- **C. Reservations/front desk:** create walk-in and online reservations, guest lookup, edit dates/party/room assignment, check-in, checkout, cancellations, no-show, folio, invoice and payment/refund records. Handle group/multi-room bookings and avoid duplicate room allocations.
- **D. Guest CRM:** guest profiles and stay history, authorized service preferences, support cases, feedback, loyalty and communication preferences. Minimize sensitive identifiers and restrict guest records.
- **E. Staff/HR:** employee ID, personal profile, department, designation, joining date, manager, employment status, shifts, role/permission assignments, onboarding and offboarding. Departments include reception, housekeeping, food and beverage, maintenance, security, finance, HR and management.
- **F. Attendance and leave:** clock-in/out, shift roster, break and working-hour records, late/absent/on-leave status, approved overtime, attendance correction requests, leave balances, approvals/rejections and monthly exports. Handle overnight shifts and property timezone correctly.
- **G. Payroll:** effective-dated salary structures, basic salary, allowances, overtime, bonuses and approved deductions. Generate monthly draft payroll from verified attendance, allow authorized review and approval, generate employee-specific PDF payslips and record simulated distributions and payment status. Preserve approved periods, salary components, reversals/corrections and an audit trail. No real bank transfers by default.
- **H. Performance:** task completion, timeliness, guest/service feedback and documented manager evaluations. Publish transparent criteria, require review and allow authorized corrections; do not automate employment decisions based on an opaque score.
- **I. Housekeeping and facilities:** room readiness board, cleaning schedule, task assignment, priority, progress, inspections, lost-and-found records and maintenance tickets. Out-of-service dates reduce sellable inventory. Checkout creates a cleaning task and room is not ready until inspected.
- **J. Dining and kitchen:** restaurant/menu CRUD, food categories, pricing, tables and slots, orders, kitchen preparation queue, delivery/completion, folio posting and sales summaries.
- **K. Inventory and procurement:** item/stock/unit CRUD, minimum stock threshold, suppliers, purchase orders, receipt and issue/return movements, adjustment reasons, inventory history and low-stock alerts. Prevent unauthorized negative stock, and use transactions for stock movements.
- **L. Spa/events:** services, appointments, therapists or resources, scheduling conflicts, banquet/meeting venues, event enquiries, quotes, deposit records and booking statuses.
- **M. Finance:** room, dining and service charges; taxes configured for the demo; discounts, expenses, invoices, credit notes/refunds, reconciliation, cash/payment records, financial summaries and filtered CSV/PDF reports. Preserve financial history; no direct deletion of posted transactions.
- **N. Marketing and content:** hotel descriptions, room/experience media, offers, coupon rules and validity, announcements, reviews moderation and customer support. Validate permissions and publish draft content safely.
- **O. System:** user/role/permission management, property policies, notification rules, audit logs, and documented data backup/restore. Provide operational data exports only to authorized roles.

Every module must implement end-to-end CRUD or its appropriate lifecycle actions, real data persistence, validated forms, ownership and authorization checks, search/filter/sort/pagination, empty states, and useful feedback. Build the required modules progressively; do not hide missing functionality behind placeholders.

## 08 | STAFF PORTAL — MANDATORY

Use /staff/* protected routes. Provide a personalized workspace with today's shift, clock-in/out, pending assignments, prioritized service tasks, announcements and a personal progress summary. Mobile-first navigation, clear tap targets and quick action buttons.
- Clock in/out with server-authoritative timestamps; prevent duplicate open shifts; show approved corrections and attendance history.
- View shift schedule, request leave, check balances and request attendance corrections.
- View assigned tasks and update only permitted state transitions; attach authorized evidence when needed, flag issues and request supplies.
- Reception sees authorized arrivals/departures and booking operations; housekeeping sees cleaning assignments and inspections; maintenance sees repair tasks; restaurant staff see food orders/table tasks; supervisors see assigned team workflow; finance/HR see only permission-granted records.
- View personal payslips, salary distribution status, performance evaluations, employee profile and notices. Staff must never obtain coworkers' private salary data by altering a URL or API request.
- Add practical notifications and a simple ticket/assignment interaction for department coordination.

## 09 | FLUTTER AND DART MOBILE APP

Create /mobile as a real Flutter/Dart project called Aurevia Staff. Use the same REST API and permission model. Mandatory flows: secure login/logout, today's shift, clock-in/out, attendance history, task queue/details and progress, leave request/status, maintenance issue reporting, notifications, personal payslip view/download and profile.
Use consistent brand colors, accessible practical mobile components and secure platform credential storage. Do not connect the app directly to PostgreSQL or duplicate business rules. Provide explicit loading/error/offline states and retry safely; do not pretend an offline attendance entry is confirmed. Demonstrate on an emulator/device if available and report verification limits. Document Android/iOS setup separately. Use adaptive Flutter layouts with SafeArea, MediaQuery/LayoutBuilder, scrolling forms and appropriate navigation for portrait, landscape and larger displays; test larger text settings and platform back navigation. The mobile app is an additional staff experience, not a substitute for responsive web access to any portal.

## 10 | MOTION DESIGN AND HOVER SPECIFICATION

Motion is a primary design requirement, not optional decoration. Create shared motion tokens and reusable components; use CSS for simple hover/focus and Framer Motion for meaningful coordinated reveals and layout transitions.

Interaction | Target behavior
- Primary buttons: 180–220ms background/foreground transition, subtle 1–2px lift on hover, pressed state and loading indicator; no animated disabled buttons.
- Arrow links: arrow translates 3–5px on hover; text remains readable.
- Navigation: 180–250ms gold underline expands smoothly; active link visibly distinct; sticky background transition around 250ms.
- Room/experience cards: 250–300ms lift of 3–5px, restrained shadow/border accent; image scales to 1.04–1.06 over 350–450ms inside a clipped frame. No change to surrounding geometry.
- Optional layered discover composition: slight tilt in resting state and gentle correction on hover, with stable layout; never obscure text, prices or actions.
- Gallery: subtle image scale and accessible open affordance; lightbox 200–300ms fade, with escape, keyboard and swipe navigation.
- Category filters: immediately usable controls with animated selected indicator; results fade smoothly without losing focus or layout.
- Forms/calendar: visible focus rings, descriptive validation, selected date range, gentle 150–250ms transition. No motion that delays selection.
- Dashboard: table-row tint, sidebar highlight, tooltips, tabs, subtle elevation for genuinely clickable cards only; 150–220ms. Charts update smoothly using real data; provide accessible data values.
- Mobile: responsive menu/drawer, 200–300ms transitions and visible press states. No hover required.
- Public scrolling: 450–650ms single-run fade/translate (roughly 12–20px) and 60–100ms stagger, used selectively for sections. Hero text entrance should be brief; booking remains interactive immediately.
- Toasts/confirmation: concise non-blocking feedback; successful booking may use a small restrained checkmark reveal, only after real confirmation.
- Search and data updates: maintain stable list/table geometry, show lightweight pending feedback and reserve media dimensions; do not flash blank content or replay entrance animations on every query response.
- Navigation menus, dropdowns and drawers: coherent fast-out/soft-settle easing and consistent origin; dismissal via Escape, outside press where suitable and explicit close; maintain focus and return it to the trigger.
- High-priority signature interactions: a clipped room-photo zoom with an associated text-link arrow movement, smooth active navigation underline, quick search/filter transitions, and a selective editorial image/text reveal. Make these four interactions memorable through careful timing and composition rather than adding effects everywhere. Use an ease-out curve for entrances and feedback; avoid exaggerated spring overshoot. On touch/reduced-motion devices, preserve all information and states with immediate or short non-spatial feedback.

Prefer transform and opacity; avoid animating document dimensions, costly full-screen blur, cursor-following distractions, scroll hijacking, endless floating/bounce or heavy parallax. Apply pointer-specific hover rules only where supported and keep keyboard focus equivalently clear. Respect prefers-reduced-motion and keep content visible if animation or JS fails. Pause optional autoplay and decorative motion. Test on lower-powered devices; do not prioritize motion over responsiveness.

## 11 | TECHNICAL STACK AND STRUCTURE

Web frontend: React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod (shared schemas where appropriate), Framer Motion, Recharts, Lucide icons.
Backend: Node.js, TypeScript, Express.js, REST API, Prisma ORM, PostgreSQL, optional Socket.IO for scoped real-time notifications/status. Use one modular monolith, not unnecessary microservices.
Mobile: Flutter and Dart.
QA: Vitest, Supertest, Playwright, Flutter tests, ESLint/Prettier, Postman and Git. Use Docker Compose for local database/services and document both containerized and native setup.

Use stable compatible versions verified against official documentation during implementation. Pin versions with lockfiles and record them. Avoid gratuitous dependencies. Suggested repository layout:

```text
  apps/web/src/{components,design,layouts,features,routes,api,hooks}
  apps/api/src/{routes,controllers,services,repositories,middleware,validation,config}
  apps/api/prisma/{schema,migrations,seed}
  mobile/
  packages/shared/
  tests/
  docs/
  docker-compose.yml, .env.example, README.md
```


Inspect any existing project first, preserve working functionality, and avoid overwriting unrelated files. If beginning from scratch, use a clean repository. Create .env.example with nonsecret placeholders and health/readiness endpoints. Provide repeatable install, migrate, seed, dev, lint, typecheck, test and build commands. Separate test databases and seed scripts from real data. Configure the browser frontend to use a shared API origin through a development proxy or configurable base URL; do not hardcode API calls to localhost for phone access. Include an exact local phone-and-laptop verification guide using a trusted private Wi-Fi/LAN, the development host's reachable LAN address or authorized secure preview URL, documented binding/port settings, and narrow origin allowlists. Explain that localhost on a physical phone is the phone itself, not the laptop. Use platform-appropriate emulator networking as needed. Keep PostgreSQL private; never expose secrets or use wildcard credentialed CORS to make a demo work. Prefer HTTPS for authentication and device testing; document any dev-only exception without weakening production cookie, transport or origin protections. No unauthorized public tunnel/deployment. Do not wipe existing databases to fix a problem.

## 12 | DATA MODEL AND BUSINESS RULES

Before building features, design an ER diagram and migration plan.
Main entities: User, Session/RefreshToken, Role, Permission, UserRole, Property, Department, Employee, Guest, Floor, RoomType, Room, Amenity, RoomAmenity, RatePlan, RateOverride, RoomBlock, Reservation, ReservationRoom, RoomAllocation, Quote, Folio, FolioLine, PaymentTransaction, Refund, Invoice, Shift, Attendance, LeaveRequest, LeaveBalance, SalaryStructure, PayrollPeriod, PayrollRun, PayrollItem, Payslip, PerformanceReview, Task, ServiceRequest, HousekeepingInspection, MaintenanceTicket, Restaurant, TableResource, TableBooking, MenuCategory, MenuItem, FoodOrder, FoodOrderItem, SpaService, Appointment, EventSpace, EventBooking, InventoryItem, StockMovement, Supplier, PurchaseOrder, PurchaseOrderLine, Expense, Offer, CouponRedemption, LoyaltyTransaction, Review, SupportTicket, MediaAsset, Notification, AuditLog.

Use normalized relations, UUIDs or consistent IDs, required fields, foreign keys, unique constraints, appropriate indexes, timestamps, status enums and lifecycle history. Enforce property scoping on all relevant entities. Store currency amounts as integer minor units or exact decimals with currency, never binary floating-point for final money. Store timestamps in UTC with property timezone for interpretation and dates for room-night boundaries.

Critical policies:
- Booking dates are half-open intervals [check-in, checkout). Use transaction-safe database enforcement for overlapping room allocations (e.g. per-room per-night unique active allocation records; create/release them transactionally). Handle concurrent requests and expired temporary holds. Modification/cancellation must atomically update allocations and charges. Test actual competing bookings.
- Distinguish reservation statuses (pending/confirmed/checked-in/checked-out/cancelled/no-show) from payment status, housekeeping status and maintenance. Restrict legal state transitions; do not treat "reserved" as a permanent room flag.
- Use idempotency keys for sensitive booking/payment actions and payroll runs; retries must not duplicate records or charges. Release room holds if payment simulation fails or expires; show reconciled state on retry.
- Store approved payroll as a frozen snapshot with calculation details, source attendance, run ID and reviewer. A retry must not pay twice. Corrections require auditable adjustment/reversal rather than rewriting approved records.
- Derive attendance durations from valid timestamp intervals and approved breaks/overtime; handle overnight shifts and missing clock-out; never count unapproved overtime automatically.
- Inventory changes, folio postings, cancellations and refunds require atomic transactions and auditable events. No silent loss of history.
- Use archive/deactivate for operational records referenced by history; hard delete only safe unreferenced or explicitly authorized records.

## 13 | API CONTRACT AND AUTHENTICATION

Use versioned /api/v1 routes with OpenAPI documentation. Examples: /auth/register, /auth/login, /auth/refresh, /auth/logout, /rooms, /availability, /quotes, /reservations, /employees, /attendance, /leave-requests, /payroll-runs, /tasks, /inventory, /service-requests, /reports. Implement GET/POST/PATCH/DELETE only where appropriate; use explicit transition endpoints for check-in, checkout, approve, archive, refund and similar business actions. Support bounded page size, filter/sort/search parameters, typed success/error contracts, correlation/request IDs and meaningful 400, 401, 403, 404, 409, 422, 429 and 500 responses.

Implement customer self-registration; staff and admin accounts provisioned by authorized administrators. Use bcrypt or Argon2id appropriately configured, verified email and time-limited single-use password reset flow. Implement short-lived access credentials and rotating/revocable refresh sessions; use Secure, HttpOnly, appropriate SameSite web cookies with CSRF protection for cookie-authenticated state-changing requests and HTTPS in deployment. Use secure device storage for mobile session credentials. Do not store long-lived secrets in frontend local storage. Document local-development cookie configuration.

Use backend deny-by-default role and record-level authorization on every protected endpoint. Frontend protected routes and hidden menus are UX, not the security boundary. Check both property membership and resource ownership for IDs, including nested objects/downloads and sockets. Explicitly test cross-customer, cross-staff and cross-property access. Privileged roles include administrator, manager, HR, finance and department supervisor as permission subsets; never let public registration choose an elevated role.

Validate all inputs server-side; use parameterized queries, safe output encoding, appropriate CSP/security headers, restricted CORS origins, CSRF defenses where needed, rate limits, file type/size validation and sanitized errors. Never log secrets or confidential guest/employee data. Record sensitive changes in audit logs with actor, action, scoped entity ID, time and reason. Use minimal sensitive data in demo; real deployments need separate privacy/security/compliance review.

## 14 | PAYMENTS, INVOICES AND SALARY DISTRIBUTION

Implement a working internal simulator or supported payment-gateway sandbox, clearly distinguish test mode, successes, failures, pending transactions and retries. Never collect/store full card details or CVV; use hosted checkout if integrating a real provider later. In a sandbox integration, verify callback/webhook authenticity and match transaction IDs, currency and amount to backend quotes. Demonstrate refund and duplicate-event handling. Generate downloadable invoices with unique references and consistent line items, clearly marked demo when applicable.

Payroll is also a simulated disbursement workflow: draft → reviewed → approved → simulated paid/failed, with maker/checker permission separation where practical. Show actual calculated gross, deduction and net components. Make tax and deduction rules configurable and explicitly illustrative; no claim of statutory payroll accuracy. Never initiate real bank transfers. Real gateway/payroll integration, live keys, deployment and legal policies require deliberate separate authorization and verification.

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

## 16 | PERFORMANCE AND SEO

Optimize actual licensed photographs with responsive srcset/sizes, WebP/AVIF where suitable, meaningful alt text and reserved aspect ratios; prioritize the hero/LCP image and lazy-load below-fold imagery. Use poster/fallback and avoid unnecessary video downloading on reduced-data/low-powered devices. Route-split portals, load heavy charts when needed, avoid duplicate network requests and reduce rendering work in long lists. Paginate server-side and index frequent queries. Public pages should have unique titles, descriptions, semantic page structure, canonical URLs and sitemap; use static prerendering where appropriate while keeping React. Publish structured data only for verified property information; label demo and keep private/management pages out of search indexing.

Target Lighthouse performance/accessibility/best-practices/SEO scores around 90+ where applicable on representative public pages, with mobile test settings documented. Target LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 as performance goals, not claims of measured results. Report actual lab results and limitations; production field performance requires real measurements.

## 17 | LEARNING AND DEBUGGING REQUIREMENTS

This is also a learning project. Add docs/learning-guide.md with clear explanations, module diagrams, API flows, and guided exercises covering:
- CRUD: room, employee, menu, stock and offer operations.
- Authentication vs authorization, password hashing, sessions, cookies, RBAC and ownership.
- SQL: joins, aggregates, foreign keys, constraints, indexes, transactions and reporting queries.
- Debugging scenarios: wrong API route, invalid request body, expired session, unauthorized resource access, network/database failure, bad totals, booking concurrency, incomplete attendance, payroll discrepancy, inventory race, broken image, responsive overflow and Chrome/Firefox/WebKit differences.
- For each exercise: observable symptom, how to reproduce, DevTools Network/Console, Postman, server structured logs and SQL checks, root cause, solution and regression test.
Use an isolated development-only fixture or test branch for deliberate defects; never ship intentional vulnerabilities or broken functionality. Provide concise explanations of why major architecture choices were made so the owner can discuss them in interviews.

## 18 | DEVELOPMENT DATA AND DEMONSTRATION

Create deterministic fictional seed data: 1 complete demonstration hotel plus 2 optional sample properties for multi-property tests; approximately 100 rooms in 5 categories across properties; around 50 employees in 8 departments; 100 guest profiles; 200 historical/upcoming reservations; attendance, shifts, leave, payroll, tasks, stock, food orders, service requests, offers, reviews and support records. Smaller sample is acceptable for early phases, but final dataset must support meaningful realistic metrics. Include edge cases (full booking dates, maintenance block, cancelled booking, payment failure, missing clock-out, low stock).
Create separate local demo customer, admin, finance/HR manager and departmental staff accounts via seed, with configured dev-only credentials documented in README, and disable demo credential behavior in any production mode. Do not use real personal data.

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

## 21 | STRICT FINAL FRONTEND REVIEW

Act as a critical independent reviewer, not merely the author of the interface. Capture desktop, tablet and narrow phone screenshots of public home, room list/detail, booking steps, customer account, admin overview/reservations/attendance/payroll, staff dashboard and other representative complex screens, including at least one long table, edit form, open drawer and error dialog. A mobile screenshot of the homepage alone is not evidence that the application is responsive. Review every route for hierarchy, spacing, consistency, image quality, originality, contrast, real navigation, page-specific information density, focus/touch interaction, motion smoothness and accessibility.

Run a real visual critique cycle: pass 1 — inspect representative screenshots in a browser at 1366×768 and 390×844 plus tablet/narrow edge cases; identify at least the actual issues present, not invented issues to meet a quota. Pass 2 — correct the most consequential findings (hierarchy, booking visibility, imagery, alignment, spacing, responsive behavior, readability or interaction). Pass 3 — re-capture the same screens and compare before/after. Check full-page screenshots as well as initial viewports. Inspect mouse hover, keyboard focus, touch/pointer and reduced-motion states; screenshots alone cannot verify animation quality or functionality. Use screen recording or browser timing where available for critical motion, and disclose unavailable evidence.
Record a visual scorecard with categories: originality/brand consistency, visual hierarchy/composition, type/readability/contrast, photography/art direction, spacing/alignment, reservation usability, admin/staff usability, responsive/touch completeness, interaction/motion quality and component/state consistency. Score each category from 0–10 against visible evidence and list corrective actions; 8 is the minimum acceptable category score, 9+ is the aspirational target, not a guaranteed grade. An untested category is not a passing score. A working product with honest evidence takes precedence over arbitrarily high self-evaluation. Treat security, core functionality, data correctness and severe accessibility defects as mandatory pass/fail gates, not components that can be averaged away. Fix broken links/images, horizontal overflow, overlap, placeholders, invisible text, layout jumps, misleading numbers, generic AI-template styling and console/runtime errors. Re-run affected tests after fixes. Report actual measured results, screenshot paths, and unresolved limitations; never fabricate audit scores.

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
