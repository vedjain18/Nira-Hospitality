# Aurevia Hospitality — Setup, Architecture & Operations Guide

> **Exceptional Stays. Seamless Operations.**  
> Full-stack hotel management platform built with React, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, Prisma ORM, PostgreSQL, and a companion Flutter/Dart mobile app (`/mobile`).

## 1. Repository Structure

```text
apps/
  api/          # Express 5 + TypeScript REST API, Prisma schema & deterministic seed
  web/          # Responsive React + Vite + Tailwind + Framer Motion web portals
mobile/         # Aurevia Staff Flutter/Dart companion application
packages/
  shared/       # Shared Zod validation schemas, RBAC constants, date/money domain helpers
tests/e2e/      # Playwright end-to-end & multi-viewport test suite
docs/           # ERD, API contract, design system, learning guide, responsive & device guides
```

## 2. Local Prerequisites & Database Setup

- Node.js `>= 20` and npm
- PostgreSQL `17` (or Docker Compose via `docker compose up -d`)
- Optional for native mobile execution: Flutter SDK `>= 3.22`

### Environment Configuration
Copy `.env.example` to `.env` and set your PostgreSQL connection strings (`DATABASE_URL` and `TEST_DATABASE_URL`):

```env
DATABASE_URL=postgresql://aurevia:YOUR_PASSWORD@127.0.0.1:5433/aurevia_dev?schema=public
TEST_DATABASE_URL=postgresql://aurevia:YOUR_PASSWORD@127.0.0.1:5433/aurevia_test?schema=public
```

### Install, Migrate, Seed & Run
```bash
npm install
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

- **Web App**: `http://localhost:5173`
- **REST API**: `http://127.0.0.1:4000/api/v1`
- **OpenAPI Spec**: `http://127.0.0.1:4000/api/v1/docs`

## 3. Demonstration Accounts (Development Only)

All seeded accounts share the development password configured via `DEMO_USER_PASSWORD` (default `AureviaDemo!2026`). Demo credentials are disabled when `NODE_ENV=production`.

| Portal | Email | Role |
|---|---|---|
| **Customer Portal** | `ananya.guest@aurevia-demo.in` | `CUSTOMER` |
| **Customer Portal (2nd guest)** | `rohan.guest@aurevia-demo.in` | `CUSTOMER` |
| **Admin Portal (Full)** | `admin@aurevia-demo.in` | `ADMIN` |
| **Super Admin (Multi-property)** | `superadmin@aurevia-demo.in` | `SUPER_ADMIN` |
| **HR & Finance Manager** | `hr.finance@aurevia-demo.in` | `HR_MANAGER`, `FINANCE_MANAGER` |
| **Finance Controller** | `finance@aurevia-demo.in` | `FINANCE_MANAGER` |
| **Staff — Housekeeping** | `kavya.housekeeping@aurevia-demo.in` | `STAFF_HOUSEKEEPING` |
| **Staff — Reception** | `aarav.reception@aurevia-demo.in` | `STAFF_RECEPTION` |
| **Staff — Maintenance** | `rahul.maintenance@aurevia-demo.in` | `STAFF_MAINTENANCE` |
| **Staff — F&B** | `priya.dining@aurevia-demo.in` | `STAFF_FB` |

## 4. Test & Quality Commands

```bash
npm run typecheck
npm run build
npm run test
npm run test:e2e
```

## 5. Flutter Mobile Setup (`/mobile`)
```bash
cd mobile
flutter pub get
flutter test
flutter run --dart-define=AUREVIA_API_URL=http://10.0.2.2:4000/api/v1
```

## 6. Database Backup & Restore
```bash
pg_dump -h 127.0.0.1 -p 5433 -U aurevia -Fc aurevia_dev > aurevia_backup.dump
pg_restore -h 127.0.0.1 -p 5433 -U aurevia -d aurevia_dev --clean aurevia_backup.dump
```
