# Heather v1 — Multimodal LLM Training System

Training control plane, multimodal data preparation pipeline, and PyTorch trainer for **Heather v1** (10B-token foundation run).

## Stack

- **ML & Data Pipeline:** PyTorch (`bf16`, `safetensors`), Pillow, `tokenizers`, PyArrow (packed shards + dataset manifests)
- **Backend & Auth:** FastAPI, SQLite (WAL mode), Argon2 + signed `HttpOnly` session cookies, SSE live metrics
- **Frontend:** Vite, React, TypeScript, Tailwind CSS (built to static assets and served by FastAPI)

## Repository Layout

```text
heather-training-system/
├── backend/
│   ├── main.py              # FastAPI entry point (/api/health + static frontend serving)
│   ├── config.py            # Environment-backed settings (.env)
│   ├── requirements.txt     # Python dependencies (FastAPI, PyTorch, tooling)
│   ├── api/                 # Routes, auth, SSE metrics stream
│   ├── data/                # Multimodal ingestion, filtering, sharding, manifests
│   ├── db/                  # SQLite schema & persistence helpers
│   ├── model/               # Heather v1 architecture (LLM + vision projector)
│   └── train/               # Training loop, checkpointing, metric emitter
├── frontend/                # Vite + React + TypeScript + Tailwind frontend
├── configs/                 # Run & model presets (10B foundation + local micro)
├── scripts/                 # CLI helpers for prep, inspection & evaluation
├── tests/                   # Pytest suite
├── data/                    # Local raw/sharded datasets & SQLite DB (gitignored)
└── checkpoints/             # Model checkpoints (gitignored)
```

## Quickstart

### 1. Run Backend & Frontend in Development

```bash
# Terminal 1 — FastAPI backend (http://127.0.0.1:8000)
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

# Terminal 2 — React + Vite frontend (http://localhost:5173, proxies /api -> :8000)
cd frontend && npm run dev
```

Or build the frontend once and serve everything from FastAPI on port `8000`:

```bash
npm --prefix frontend run build
uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

### 2. Local Environment Setup (if cloning fresh)

```bash
# Python
python -m venv .venv
# PowerShell: .\.venv\Scripts\Activate.ps1   |   bash/zsh: source .venv/bin/activate
pip install -r backend/requirements.txt

# Frontend
cd frontend && npm install
```

### 3. Checks

```bash
ruff check backend tests
pytest
cd frontend && npm run build
```
