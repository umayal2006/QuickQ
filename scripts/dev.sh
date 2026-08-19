#!/usr/bin/env bash
# Start QuickQ backend + frontend together for local development.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND="$ROOT/backend"
FRONTEND="$ROOT/frontend"

if [[ ! -x "$BACKEND/.venv/bin/uvicorn" ]]; then
  echo "Creating Python virtualenv and installing backend dependencies..."
  python3 -m venv "$BACKEND/.venv"
  "$BACKEND/.venv/bin/pip" install -r "$BACKEND/requirements.txt"
fi

if [[ ! -f "$BACKEND/.env" ]]; then
  cp "$BACKEND/.env.example" "$BACKEND/.env"
  echo "Wrote backend/.env from .env.example — change SECRET_KEY before deploying."
fi

if [[ ! -d "$FRONTEND/node_modules" ]]; then
  echo "Installing frontend dependencies..."
  (cd "$FRONTEND" && npm install)
fi

if [[ ! -f "$FRONTEND/.env" ]]; then
  cp "$FRONTEND/.env.example" "$FRONTEND/.env"
fi

echo "Starting FastAPI on http://127.0.0.1:8000"
echo "Starting React app on http://127.0.0.1:8080"
echo "API docs: http://127.0.0.1:8000/docs"

cleanup() {
  kill 0 2>/dev/null || true
}
trap cleanup EXIT INT TERM

(
  cd "$BACKEND"
  .venv/bin/uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
) &

(
  cd "$FRONTEND"
  npm run dev -- --host 0.0.0.0 --port 8080
) &

wait
