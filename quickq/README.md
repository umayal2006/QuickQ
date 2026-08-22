# QuickQ — Smart QR-Based Queue & Billing Management System

QuickQ digitizes the entire ordering experience for canteens, restaurants, food courts and
similar high-footfall service points: **scan → order → pay → track → validate → collect** —
no physical queue, no manual billing, no duplicate-bill fraud.

## The problem

Traditional counters rely on physical queues and manual order-taking, which brings slow
billing during peak hours, order errors, no visibility into order status for the customer,
and paper/manual bills that can be reused or duplicated.

## How QuickQ solves it

Each counter/table gets a unique QR code. A customer scans it with any phone camera, lands
straight on that counter's live menu, places an order, and gets a digital bill with a unique
order ID. Staff manage the order through a fixed pipeline (`NEW → ACCEPTED → PREPARING →
READY → COMPLETED`) from a live kitchen dashboard, and the customer sees the same status
update in real time. On collection, staff validate the order ID once — the same order can
never be validated a second time, which is what actually stops a reused screenshot or a
stale bill from being honoured twice at the counter.

## Architecture

```text
        CUSTOMER (scans QR)              ADMIN                    STAFF / KITCHEN
              │                            │                            │
              ▼                            ▼                            ▼
      ┌───────────────────────────────────────────────────────────────────────┐
      │                     React + TypeScript + Tailwind (client)            │
      └───────────────────────────────────────────────────────────────────────┘
                                        │  REST (axios) + WebSockets (Socket.io)
                                        ▼
      ┌───────────────────────────────────────────────────────────────────────┐
      │              Node.js + Express + TypeScript (server)                  │
      │   Auth (JWT)   Menu   Counters/QR   Orders   Server-side billing      │
      │   Socket.io broadcasts order:new / order:updated to all clients       │
      └───────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
                              MongoDB (Mongoose)
```

**Why this stack:** a single TypeScript codebase end-to-end, MongoDB's flexible schema fits
a menu/order domain that evolves fast, and Socket.io gives real order-status pushes instead
of clunky polling — all in-demand, easy to defend in an interview, and enough moving parts
(auth, roles, real-time, security) to talk through system design.

## Key design decisions worth mentioning in interviews

- **Server-side pricing, always.** The client only ever sends a menu item ID and a quantity —
  `server/src/routes/order.routes.ts` re-fetches the authoritative price and availability
  from the database before computing the bill, so a tampered request can never change what
  gets charged.
- **One-time order validation.** Every order gets an opaque `orderToken` (uuid) at creation.
  Collection requires a staff member to explicitly validate the order ID; `isValidated` flips
  once and is checked before allowing a second validation — this is the fraud-prevention
  layer described in the original spec.
- **Role-based access control.** JWT-based auth with three roles (`customer`, `admin`,
  `staff`); admin/staff routes are gated with role-checking middleware.
- **Real-time without polling.** Socket.io broadcasts `order:new` and `order:updated` so the
  customer's tracker, the kitchen queue, and the admin dashboard all stay in sync live.

## Project structure

```text
quickq/
├── server/     Node + Express + TypeScript API, MongoDB models, Socket.io
└── client/     React + TypeScript + Vite + Tailwind frontend
```

## Getting started

### Prerequisites
- Node.js 18+
- A MongoDB connection string — either install MongoDB locally, or use a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (easiest for a quick demo).

### 1. Backend

```bash
cd server
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET
npm install
npm run seed               # creates demo admin/staff users, counters, and a sample menu
npm run dev                # starts on http://localhost:5000
```

Demo logins after seeding:
- Admin: `admin@quickq.dev` / `password123`
- Staff: `staff@quickq.dev` / `password123`
- Demo counter codes: `cnt-001`, `tbl-004`

### 2. Frontend

```bash
cd client
cp .env.example .env      # VITE_API_URL=http://localhost:5000
npm install
npm run dev                # starts on http://localhost:5173
```

### 3. Try it

- Visit `http://localhost:5173` → **Try demo counter** to walk through the customer ordering
  flow (or go straight to `/order/cnt-001`).
- Visit `/login` and sign in as admin to manage the menu, generate QR codes for new
  counters, and view all orders.
- Sign in as staff to see the live kitchen queue, advance order status, and validate orders
  at collection.

## Core modules

| Module | What it does |
| --- | --- |
| Customer | Scan QR → menu → cart → order → digital bill → live status tracking |
| QR | Every counter/table gets a unique QR encoding a deep link into the ordering flow |
| Menu | Admin-managed catalogue with availability toggling |
| Cart & Order | Unique human-readable order IDs (`QQ-2026-08124`) plus an internal validation token |
| Billing | Server-side price lookup and total calculation — never trusts client-sent prices |
| Fraud prevention | One-time order token validation at collection |
| Admin | Menu CRUD, counter/QR management, order + basic revenue overview |
| Staff/Kitchen | Live order queue, status pipeline, validate-and-collect |

## Future enhancements

- Real payment gateway integration (Razorpay/UPI) in place of the simulated "Pay Now" step
- AI-based demand prediction and estimated wait times
- Push/SMS notifications on status change
- Multi-location support for chains with several outlets
- Analytics dashboard (peak hours, top items, average prep time)

## Tech stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Socket.io-client, Axios
**Backend:** Node.js, Express, TypeScript, Mongoose (MongoDB), Socket.io, JWT, bcrypt, qrcode
