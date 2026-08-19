# QuickQ

Queue-free shopping for customers, a merchant hub, and an admin portal.

The React/TypeScript UI from the original project is preserved. Business logic, persistence, authentication, and APIs now live in a Python FastAPI backend.

```
React + TypeScript (Slide 1)
        |
        | REST /api
        v
Python + FastAPI
        |
        +-- API routes
        +-- Services / business logic
        +-- Pydantic schemas
        +-- SQLAlchemy models
        v
PostgreSQL (SQLite is supported for local/dev)
```

## What this app already did

QuickQ is a three-role product:

- **Customer** — pick a store, browse categories, cart, checkout, QR after a simulated payment
- **Merchant** — sales, inventory, platform fees, subscription calculator, onboarding
- **Admin** — help desk, fee collection, subscriptions, merchant verification

There was no existing server, database, or HTTP API. Data lived in frontend mock files. Checkout created a local order id and marked payment as `PAID` without a payment provider. That simulated payment is now performed by the backend (still no Stripe/PayPal — the original app did not integrate a processor).

Standalone Lovable prototypes in `Admin portal/`, `Merchant-hub/`, and `Payment confirmation/` are unchanged UI copies. The unified app is `Slide 1/`.

## Demo accounts

Seeded on first backend start (password from `DEMO_PASSWORD`, default `QuickQ123!`):

| Email | Role |
| --- | --- |
| `admin@quickq.com` | Admin |
| `merchant@quickq.com` | Merchant |
| `customer@quickq.com` | Customer |

## Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs  
Health: http://127.0.0.1:8000/api/health

For PostgreSQL, set `DATABASE_URL` in `backend/.env`:

```
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/quickq
```

Do not commit `.env`. Use `.env.example` as the template.

### Backend tests

```bash
cd backend
source .venv/bin/activate
pytest
```

## Frontend

```bash
cd "Slide 1"
cp .env.example .env
npm install
npm run dev
```

Vite runs on http://localhost:8080 and proxies `/api` to the FastAPI server on port 8000.

```bash
npm run build
npm test
```

## Environment

Backend (`backend/.env.example`): `SECRET_KEY`, `DATABASE_URL`, `CORS_ORIGINS`, `DEMO_PASSWORD`.

Frontend (`Slide 1/.env.example`): `VITE_API_URL` (leave empty to use the Vite proxy).
