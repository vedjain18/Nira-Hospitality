# Aurevia — Frontend & Design Specification

> Companion to [master.md](master.md), Revision 4. Use this for the React UI, responsive layouts, brand, motion and visual performance. The master remains authoritative.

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

---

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

---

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

---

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

---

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

---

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

## 21 | STRICT FINAL FRONTEND REVIEW

Act as a critical independent reviewer, not merely the author of the interface. Capture desktop, tablet and narrow phone screenshots of public home, room list/detail, booking steps, customer account, admin overview/reservations/attendance/payroll, staff dashboard and other representative complex screens, including at least one long table, edit form, open drawer and error dialog. A mobile screenshot of the homepage alone is not evidence that the application is responsive. Review every route for hierarchy, spacing, consistency, image quality, originality, contrast, real navigation, page-specific information density, focus/touch interaction, motion smoothness and accessibility.

Run a real visual critique cycle: pass 1 — inspect representative screenshots in a browser at 1366×768 and 390×844 plus tablet/narrow edge cases; identify at least the actual issues present, not invented issues to meet a quota. Pass 2 — correct the most consequential findings (hierarchy, booking visibility, imagery, alignment, spacing, responsive behavior, readability or interaction). Pass 3 — re-capture the same screens and compare before/after. Check full-page screenshots as well as initial viewports. Inspect mouse hover, keyboard focus, touch/pointer and reduced-motion states; screenshots alone cannot verify animation quality or functionality. Use screen recording or browser timing where available for critical motion, and disclose unavailable evidence.
Record a visual scorecard with categories: originality/brand consistency, visual hierarchy/composition, type/readability/contrast, photography/art direction, spacing/alignment, reservation usability, admin/staff usability, responsive/touch completeness, interaction/motion quality and component/state consistency. Score each category from 0–10 against visible evidence and list corrective actions; 8 is the minimum acceptable category score, 9+ is the aspirational target, not a guaranteed grade. An untested category is not a passing score. A working product with honest evidence takes precedence over arbitrarily high self-evaluation. Treat security, core functionality, data correctness and severe accessibility defects as mandatory pass/fail gates, not components that can be averaged away. Fix broken links/images, horizontal overflow, overlap, placeholders, invisible text, layout jumps, misleading numbers, generic AI-template styling and console/runtime errors. Re-run affected tests after fixes. Report actual measured results, screenshot paths, and unresolved limitations; never fabricate audit scores.
