# A+ Study

A freeCodeCamp-style web app for studying CompTIA A+ Core 1 (220-1201) and Core 2 (220-1202):
structured lessons, quizzes, and progress tracking.

**Stack:** React + TypeScript (frontend) · Python + FastAPI (backend) · SQLite/PostgreSQL (database)

## Running it locally

Use two terminals, one for each half of the app.

**Frontend** — http://localhost:5173
```
cd frontend
npm install
npm run dev
```

**Backend** — http://localhost:8000 (interactive API docs at http://localhost:8000/docs)
```
cd backend
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
fastapi dev app/main.py
```

## Tests
```
cd frontend; npm test
cd backend;  pytest
```

See `CLAUDE.md` for project conventions and the roadmap.
