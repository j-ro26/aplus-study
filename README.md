# A+ Study

A free, freeCodeCamp-style web app for studying the **CompTIA A+** certification exams:
**Core 1 (220-1201)** and **Core 2 (220-1202)**.

**🔗 Live site: https://aplus-study.onrender.com**

> Hosted on a free plan: if nobody has visited for a while, the first sign-in or saved quiz can take
> about a minute while the server wakes up.

![Home page with progress for each exam domain](docs/screenshots/home.png)

## Features

- **64 lessons** covering every domain of both exams (28 for Core 1, 36 for Core 2), each with
  "How it works" explanations, real-world "On the job" examples, and "Exam tips and traps".
- **A quiz after every lesson** (10–12 scenario-style questions with explanations). Score 80% to complete the lesson.
- **Domain reviews** that mix new questions with questions from across the domain.
- **Timed practice exams** — 30 questions in 30 minutes or 90 in 90 — with questions from each domain in
  proportion to its weight on the real exam, flags for review, and a score breakdown by domain.
- **Missed questions:** practice every question you last got wrong until you get it right.
- **Progress tracking** per domain and exam, "continue where you left off", and quiz history you can print or save as PDF.
- **Accounts are optional:** study as a guest, then sign up to keep your progress across devices.
- **Works on phones**, with a collapsible menu and tables that scroll inside the page.

| Lessons | Practice exams |
|---|---|
| ![A lesson on TCP, UDP, and common ports](docs/screenshots/lesson.png) | ![Choosing a quick or full practice exam](docs/screenshots/practice.png) |

All lessons and questions are written from the official CompTIA exam objectives and fact-checked against
authoritative sources. No real exam questions are used.

## Built with

| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, React Router, Tailwind CSS |
| Backend | Python, FastAPI, SQLModel |
| Database | PostgreSQL ([Neon](https://neon.com)) online, SQLite in development, Alembic migrations |
| Accounts | Argon2 password hashing (pwdlib), JSON Web Tokens (PyJWT) |
| Testing & linting | Vitest, pytest, Oxlint, Ruff |
| Hosting | [Render](https://render.com) (configured in `render.yaml`) |

Some design choices:

- **The server grades every quiz** against the answer files, so a score can't be faked from the browser.
- **Content lives apart from code.** Lessons are Markdown files and quizzes are JSON files in `content/`,
  and an automated test checks every one of them.
- **Saved progress is never lost on updates.** Database changes go through migrations that run when the server starts.

## Running it locally

You'll need [Node.js](https://nodejs.org) (LTS) and [Python](https://www.python.org) 3.12 or newer.
Use two terminals, one for each half of the app.

**Frontend:** http://localhost:5173
```
cd frontend
npm install
npm run dev
```

**Backend:** http://localhost:8000 (interactive API docs at http://localhost:8000/docs)
```
cd backend
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
fastapi dev app/main.py
```
The first three backend lines are one-time setup (on macOS/Linux use `python3 -m venv .venv` and
`source .venv/bin/activate`). Progress is saved in `backend/aplus.db`, a SQLite file created on first start.
Lessons work with just the frontend, but saving progress needs the backend.

## Tests

```
cd frontend
npm test
npm run lint

cd backend
pytest
ruff check .
```

## Project structure

```
content/    lessons (.md) and quizzes (.quiz.json) for each exam domain
frontend/   React app: pages, components, and logic in src/lib
backend/    FastAPI server: routes, grading and progress logic, database migrations
```

## About

I built this as my first full-stack project while studying computer science, working with an AI coding
assistant (Claude Code) and learning each part as I went.

*Not affiliated with or endorsed by CompTIA. CompTIA and A+ are trademarks of CompTIA, Inc.*
