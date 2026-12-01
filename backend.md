# Aurevia — Backend, Database & Operations

> Companion to [master.md](master.md), Revision 4. Use this for business workflows, persistence, security and API contracts. Do not substitute mocks for working features. The master remains authoritative.

## 06 | CUSTOMER PORTAL AND BOOKING LIFECYCLE

Account pages: overview, upcoming/past bookings, booking detail, profile, saved rooms, invoices, payments/refunds, service requests, notifications, reviews and loyalty ledger.
- Registration, login, email verification, password reset and logout. Allow availability browsing before sign-in. Preserve selected room/dates across sign-in.
- Booking funnel: dates and party → actual availability → room(s) and optional add-ons → guest details → itemized price and policy review → sandbox/test checkout → confirmed reservation and unique reference. Maintain accessible step labels, back navigation, editable selections and resumable safe state.
- Validate checkout after check-in, no inappropriate past dates, capacity limits, room count and pricing on the server. Fetch a quote with expiration and handle changed prices/availability explicitly. Never trust client-provided totals.
- Customer can view, request modification or cancel eligible reservations, see cancellation/refund policy and status, download genuine demo PDF confirmations and invoices, and submit post-checkout reviews.
- Offer digital concierge: room service and food ordering, housekeeping, laundry, spa appointments, restaurant table reservations, transport requests, celebrations/events, complaints and support. During booking, allow optional eligible service add-ons. Track requests through submitted, assigned, in progress, completed or cancelled states.
- Optional loyalty functionality as part of planned scope: points on eligible completed stays, tier progress and redemption through a ledger, not an arbitrary editable points total.
- Never reveal another customer's bookings or payment details. Do not show success until the server confirms the intended action.

---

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

---

## 08 | STAFF PORTAL — MANDATORY

Use /staff/* protected routes. Provide a personalized workspace with today's shift, clock-in/out, pending assignments, prioritized service tasks, announcements and a personal progress summary. Mobile-first navigation, clear tap targets and quick action buttons.
- Clock in/out with server-authoritative timestamps; prevent duplicate open shifts; show approved corrections and attendance history.
- View shift schedule, request leave, check balances and request attendance corrections.
- View assigned tasks and update only permitted state transitions; attach authorized evidence when needed, flag issues and request supplies.
- Reception sees authorized arrivals/departures and booking operations; housekeeping sees cleaning assignments and inspections; maintenance sees repair tasks; restaurant staff see food orders/table tasks; supervisors see assigned team workflow; finance/HR see only permission-granted records.
- View personal payslips, salary distribution status, performance evaluations, employee profile and notices. Staff must never obtain coworkers' private salary data by altering a URL or API request.
- Add practical notifications and a simple ticket/assignment interaction for department coordination.

---

## 09 | FLUTTER AND DART MOBILE APP

Create /mobile as a real Flutter/Dart project called Aurevia Staff. Use the same REST API and permission model. Mandatory flows: secure login/logout, today's shift, clock-in/out, attendance history, task queue/details and progress, leave request/status, maintenance issue reporting, notifications, personal payslip view/download and profile.
Use consistent brand colors, accessible practical mobile components and secure platform credential storage. Do not connect the app directly to PostgreSQL or duplicate business rules. Provide explicit loading/error/offline states and retry safely; do not pretend an offline attendance entry is confirmed. Demonstrate on an emulator/device if available and report verification limits. Document Android/iOS setup separately. Use adaptive Flutter layouts with SafeArea, MediaQuery/LayoutBuilder, scrolling forms and appropriate navigation for portrait, landscape and larger displays; test larger text settings and platform back navigation. The mobile app is an additional staff experience, not a substitute for responsive web access to any portal.

---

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

---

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

---

## 13 | API CONTRACT AND AUTHENTICATION

Use versioned /api/v1 routes with OpenAPI documentation. Examples: /auth/register, /auth/login, /auth/refresh, /auth/logout, /rooms, /availability, /quotes, /reservations, /employees, /attendance, /leave-requests, /payroll-runs, /tasks, /inventory, /service-requests, /reports. Implement GET/POST/PATCH/DELETE only where appropriate; use explicit transition endpoints for check-in, checkout, approve, archive, refund and similar business actions. Support bounded page size, filter/sort/search parameters, typed success/error contracts, correlation/request IDs and meaningful 400, 401, 403, 404, 409, 422, 429 and 500 responses.

Implement customer self-registration; staff and admin accounts provisioned by authorized administrators. Use bcrypt or Argon2id appropriately configured, verified email and time-limited single-use password reset flow. Implement short-lived access credentials and rotating/revocable refresh sessions; use Secure, HttpOnly, appropriate SameSite web cookies with CSRF protection for cookie-authenticated state-changing requests and HTTPS in deployment. Use secure device storage for mobile session credentials. Do not store long-lived secrets in frontend local storage. Document local-development cookie configuration.

Use backend deny-by-default role and record-level authorization on every protected endpoint. Frontend protected routes and hidden menus are UX, not the security boundary. Check both property membership and resource ownership for IDs, including nested objects/downloads and sockets. Explicitly test cross-customer, cross-staff and cross-property access. Privileged roles include administrator, manager, HR, finance and department supervisor as permission subsets; never let public registration choose an elevated role.

Validate all inputs server-side; use parameterized queries, safe output encoding, appropriate CSP/security headers, restricted CORS origins, CSRF defenses where needed, rate limits, file type/size validation and sanitized errors. Never log secrets or confidential guest/employee data. Record sensitive changes in audit logs with actor, action, scoped entity ID, time and reason. Use minimal sensitive data in demo; real deployments need separate privacy/security/compliance review.

---

## 14 | PAYMENTS, INVOICES AND SALARY DISTRIBUTION

Implement a working internal simulator or supported payment-gateway sandbox, clearly distinguish test mode, successes, failures, pending transactions and retries. Never collect/store full card details or CVV; use hosted checkout if integrating a real provider later. In a sandbox integration, verify callback/webhook authenticity and match transaction IDs, currency and amount to backend quotes. Demonstrate refund and duplicate-event handling. Generate downloadable invoices with unique references and consistent line items, clearly marked demo when applicable.

Payroll is also a simulated disbursement workflow: draft → reviewed → approved → simulated paid/failed, with maker/checker permission separation where practical. Show actual calculated gross, deduction and net components. Make tax and deduction rules configurable and explicitly illustrative; no claim of statutory payroll accuracy. Never initiate real bank transfers. Real gateway/payroll integration, live keys, deployment and legal policies require deliberate separate authorization and verification.

---

## 18 | DEVELOPMENT DATA AND DEMONSTRATION

Create deterministic fictional seed data: 1 complete demonstration hotel plus 2 optional sample properties for multi-property tests; approximately 100 rooms in 5 categories across properties; around 50 employees in 8 departments; 100 guest profiles; 200 historical/upcoming reservations; attendance, shifts, leave, payroll, tasks, stock, food orders, service requests, offers, reviews and support records. Smaller sample is acceptable for early phases, but final dataset must support meaningful realistic metrics. Include edge cases (full booking dates, maintenance block, cancelled booking, payment failure, missing clock-out, low stock).
Create separate local demo customer, admin, finance/HR manager and departmental staff accounts via seed, with configured dev-only credentials documented in README, and disable demo credential behavior in any production mode. Do not use real personal data.
