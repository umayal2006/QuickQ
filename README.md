# QuickQ

**Skip the wait. Step into flow.**

Full-stack queue-free shopping platform for **customers**, **merchants**, and **admins**.

Built by **Umayal Saravanan** as a software engineering portfolio project.

> **GitHub profile blurb:** QuickQ is a full-stack grocery checkout app — React + TypeScript on the frontend, Python FastAPI + PostgreSQL on the backend. Customers browse and pay from their phone, then show a QR code at packing. Merchants manage inventory, sales, and fees. Admins verify shops and track platform revenue.

---

## Why QuickQ

Supermarket billing queues waste time. QuickQ lets a shopper pick a store, add items, pay on their device, and present a **QR code** so staff can pack the order without a checkout line.

This repository is the **main QuickQ product**: one React app and one FastAPI API, designed and documented as a student/professional portfolio piece — not four disconnected UI prototypes.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router |
| Backend | Python 3.12, FastAPI, Pydantic, SQLAlchemy |
| Database | PostgreSQL (SQLite for local/dev without Docker) |
| Auth | JWT (email/phone + password), role-based access |
| Tests | pytest (API), Vitest (frontend) |

```
Customer / Merchant / Admin UI   (frontend/)
              |
              |  REST  /api
              v
         FastAPI app             (backend/)
              |
              +-- routes, services, schemas, models
              v
         PostgreSQL
```

## What you can do in the app

**Customer**
- Enroll / sign up / log in
- Choose store and location, in-store or take-away
- Browse categories, cart, checkout
- Simulated **Pay Now** (no Stripe — payment is marked `PAID` on the server, matching the original product)
- QR + order summary for packing

**Merchant**
- Onboarding (store, documents, banking, subscription)
- Dashboard: sales, inventory, platform fees, subscription quote
- Profile: credits and history

**Admin**
- Dashboard metrics
- Help desk tickets
- Fee collection by shop
- Customer and merchant subscriptions
- Merchant verification documents

## Project structure

```
QuickQ/
├── frontend/          React + TypeScript UI (the product)
├── backend/           FastAPI API, business logic, database
├── scripts/dev.sh     Start frontend + backend together
├── docker-compose.yml Optional local PostgreSQL
├── prototypes/        Earlier standalone UI copies (not the live app)
└── README.md
```

## Run the full stack (frontend + backend)

```bash
# from the repo root
make install    # once: venv, pip, npm, .env files
make dev        # FastAPI :8000 + Vite :8080
```

Or:

```bash
chmod +x scripts/dev.sh
./scripts/dev.sh
```

Open **http://localhost:8080** — the Vite dev server proxies `/api` to FastAPI, so the UI and API run as one local product.

### Demo accounts

Password: `QuickQ123!` (override with `DEMO_PASSWORD` in `backend/.env` **before** the first seed)

| Email | Role |
| --- | --- |
| `admin@quickq.com` | Admin portal |
| `merchant@quickq.com` | Merchant hub |
| `customer@quickq.com` | Shopping |

### Optional PostgreSQL

```bash
docker compose up -d
```

Set in `backend/.env`:

```
DATABASE_URL=postgresql+psycopg://quickq:quickq@localhost:5432/quickq
```

Then restart the backend. Without Docker, SQLite (`sqlite:///./quickq.db`) is used so the project still runs on a laptop.

## Run each side separately

**Backend**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

- API: http://127.0.0.1:8000  
- Docs: http://127.0.0.1:8000/docs  
- Health: http://127.0.0.1:8000/api/health  

**Frontend**

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Leave `VITE_API_URL` empty to use the `/api` proxy.

## Tests

```bash
make test-backend    # pytest
make test-frontend   # vitest
```

## Configuration

Never commit secrets. Copy examples only:

- `backend/.env.example` — `SECRET_KEY`, `DATABASE_URL`, `CORS_ORIGINS`, `DEMO_PASSWORD`
- `frontend/.env.example` — `VITE_API_URL`

## Engineering notes

- Business rules (GST, bag, handling, platform fee, merchant points, subscription quotes) live in Python services, not copied line-by-line from TypeScript.
- Cart stays in the browser; **Pay Now** persists an order on the server.
- Document uploads store **file names** only (the original UI never uploaded bytes to a server).
- `prototypes/` holds older Lovable screens that are **not** wired to the API. The product to demo is `frontend/` + `backend/`.

## License

Personal portfolio project.
