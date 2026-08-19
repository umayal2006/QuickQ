.PHONY: dev backend frontend test-backend test-frontend install

dev:
	bash scripts/dev.sh

backend:
	cd backend && .venv/bin/uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

frontend:
	cd frontend && npm run dev -- --host 0.0.0.0 --port 8080

install:
	python3 -m venv backend/.venv
	backend/.venv/bin/pip install -r backend/requirements.txt
	cd frontend && npm install
	test -f backend/.env || cp backend/.env.example backend/.env
	test -f frontend/.env || cp frontend/.env.example frontend/.env

test-backend:
	cd backend && .venv/bin/pytest

test-frontend:
	cd frontend && npm test
