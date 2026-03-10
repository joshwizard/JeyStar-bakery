# FastAPI Backend

## 1) Install dependencies

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
```

## 2) Configure environment

```bash
cp backend/.env.example backend/.env
```

Set `DATABASE_URL` to your PostgreSQL instance.

## 3) Run server

```bash
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.
