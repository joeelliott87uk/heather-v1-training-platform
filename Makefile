.PHONY: dev-api dev-web build-web lint format test

dev-api:
	uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

dev-web:
	cd frontend && npm run dev

build-web:
	cd frontend && npm run build

lint:
	ruff check backend tests

format:
	ruff format backend tests

test:
	pytest
