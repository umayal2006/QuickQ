# QuickQ — Architecture & User Flow

## Overview

QuickQ is a **single integrated app** (run from **Slide 1**): Admin first, then Slide 1 landing, then **Customer** and **Merchant Hub** in parallel, with **payment confirmation** (QR + order summary) at the end of the customer flow. One codebase, turquoise + white theme.

---

## Route Structure (order in app)

| Path | Role | Purpose |
|------|------|---------|
| **Admin (first)** | | |
| `/admin` | Admin | Dashboard — stats, module cards |
| `/admin/help-desk` | Admin | Placeholder |
| `/admin/fee-collection` | Admin | Placeholder |
| `/admin/subscriptions` | Admin | Placeholder |
| `/admin/verification` | Admin | Placeholder |
| **Slide 1: Landing & auth** | | |
| `/` | Public | Landing — Admin, Get Started, Customer, Merchant Hub, Login |
| `/enroll` | Public | Role selection (Customer / Merchant) + name |
| `/signup` | Public | Sign up (post-enroll) |
| `/login` | Public | Login |
| `/merchant-onboarding` | Merchant | Merchant onboarding flow |
| **Customer (parallel with Merchant)** | | |
| `/customer` | Customer | Store selection (entry to shopping) |
| `/customer/mode-selection` | Customer | In-Store vs Take Away |
| `/customer/categories` | Customer | Category browse |
| `/customer/products/:categoryId` | Customer | Product listing + add to cart |
| `/customer/cart` | Customer | Cart + bag option |
| `/customer/checkout` | Customer | Order summary + Pay Now |
| `/customer/payment-success` | Customer | **Payment confirmation: QR code + order summary** (real order data from checkout) |
| **Merchant Hub (parallel with Customer)** | | |
| `/merchant` | Merchant | Merchant dashboard (Sales, Inventory, Fees, Subscription) |
| `/merchant/profile` | Merchant | **Merchant profile** — credits, history, personal data |

---

## User Journeys

### Customer: Entry → Action → Confirmation

1. **Entry:** Landing → "Shop as Customer" or "Get Started" → Enroll (name + Customer) → Sign up (optional) or go to `/customer`.
2. **Action:** `/customer` (store + location) → mode (In-Store / Take Away) → categories → products → cart → checkout → **Pay Now**.
3. **Confirmation:** Redirect to `/customer/payment-success` with **order data in location state**. Page shows:
   - Success checkmark  
   - **QR code** (order ID, store, items, total, timestamp) for staff to scan before packing  
   - Order summary  
   - "Shop Next" back to `/customer`.

### Admin

- **Entry:** Landing → "Admin Portal" → `/admin`.
- **Action:** Dashboard with stats (tickets, fees, subscriptions, pending verifications) and module cards linking to Help Desk, Fee Collection, Subscriptions, Verification (placeholders ready for full tables).

### Merchant

- **Entry:** Enroll as Merchant or "Merchant onboarding" → `/merchant-onboarding`.
- **Verification:** Admin Verification Portal (when fully wired) is where staff verify merchant documents; QR verification before packing is the **customer payment-success QR** scanned by store staff.

---

## Technical Decisions

- **Single app:** All routes live in `Slide 1` (main app). Customer app is mounted at `/customer/*`; Admin routes at `/admin` and `/admin/*`.
- **Path alias `@customer`:** Customer-specific code stays under `src/Customer/` (context, data, components, pages) and is imported with `@customer/...` so the rest of the app stays clean.
- **Post-payment QR:** Checkout builds an order payload, clears cart, then `navigate('/customer/payment-success', { state: { orderData } })`. PaymentSuccess reads `location.state.orderData` and passes it to `QRCodeDisplay`; QR payload includes id, store, mode, items, bag, total, status, timestamp for verification before packing.
- **Theme:** Turquoise green primary (`--primary`, `--success`), white/card backgrounds, shared `index.css` with `--info`, gradients, and admin utility classes (e.g. `admin-card`, `stat-card`, `badge-*`).
- **No dead code:** Unused Customer `Index.tsx` removed; single `components.json` (typo `components,json` fixed).

---

## What’s Implemented vs Next Steps

| Feature | Status |
|---------|--------|
| Post-payment QR generation | ✅ Checkout → PaymentSuccess with real order data |
| QR content for verification | ✅ Order ID, store, mode, items, bag, total, timestamp |
| Admin dashboard | ✅ Stats + module cards |
| Customer flow (store → cart → checkout → success) | ✅ Full flow |
| Turquoise + white theme | ✅ Global CSS + Tailwind |
| Merchant/verification view | ⚠️ Admin Verification is a placeholder; extend with table + “scan/verify QR” or document checks |
| Profile (credits, history, personal data) | ❌ Not yet; add e.g. `/customer/profile` and optional auth context |
| Full Help Desk / Fee Collection / Subscriptions | ❌ Placeholder pages; plug in real data and tables |

---

## How to Run

```bash
cd "Slide 1"
npm install
npm run dev
```

Open the app and use: **Landing → Shop as Customer → pick store/location → mode → categories → products → cart → checkout → Pay Now → see QR and order summary on payment-success.**
