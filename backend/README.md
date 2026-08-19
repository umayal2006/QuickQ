# QuickQ backend

FastAPI application: auth, catalog, orders, admin, and merchant APIs.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
pytest
```

Layout:

```
app/
  main.py
  core/       config, security, logging, errors
  api/        FastAPI routes
  models/     SQLAlchemy
  schemas/    Pydantic
  services/   business logic
  db/         session + seed
tests/
```
