# A+ Study — CLAUDE.md

## What this project is
A full-stack web app for studying the CompTIA A+ exams — **Core 1 (220-1201)** and **Core 2 (220-1202)** — inspired by freeCodeCamp:
structured lessons in order, a short quiz after each lesson, and progress tracking.

The owner is a **CS student and beginner developer** aiming to become a software engineer. The project doubles as a
learning exercise in full-stack development and in working with AI coding tools.

## How to work with the owner
- Explain *what* you did and *why* in plain language. Define jargon the first time it appears.
- Prefer simple, readable code over clever code. Small steps, one concept at a time.
- Don't add libraries without explaining what they do and asking first.
- Wait for approval before starting each new phase (see Roadmap).
- After finishing a step, summarize which files changed and what each one does.

### Learning mode (ON)
The owner writes some of the code themselves so they actually learn it. **They had never coded before this project.**
- Break exercises into numbered **Steps** (continuing the numbering across phases), each a tiny function that
  introduces **one new concept** at a time, building on earlier steps.
- Each step's comment must: state the goal with input → output examples, **explain every piece of new syntax**
  in plain words, show a similar (not identical) example, and say how to check it.
- Exercises live in `frontend/src/practice/`, **separate from the app**: the app uses its own working versions in
  `src/lib/`, so unfinished steps never block a phase. The owner works through steps at their own pace.
  (Decided Dec 2026 when the owner asked to finish Phase 1 without waiting on the steps.)
- `src/practice/` is excluded from `npm test`, the TypeScript build, and lint. Every step has its own tests in a
  `describe('Step N: ...')` block, runnable with `npm run practice -- -t "Step N:"` (the colon stops "Step 1" matching "Step 10").
- Claude writes the "glue" code that combines the steps, labeled `Written by Claude`, with comments.
- Progress: Steps 1–2 done; Steps 3–14 open (Steps 11–14, the exam clock, are in `practice/timer.ts`).
- Before committing, verify every step is solvable: temporarily fill in answers, run all tests, then restore the stubs.
  Never commit the answers.
- Concepts covered so far: functions, parameters, types, return, ===, math, if, null, `|` types, arrays,
  for loops, let/const, string methods, &&, slice, Number/NaN, indexOf, trim, chaining (Steps 1–10);
  Math.floor, % (remainder), String()/padStart, template literals (Steps 11–14).
- **Do not fill in `TODO(you)` code** unless the owner explicitly asks for the solution. If they're stuck, give a bigger hint first.
- When the owner finishes, review their code like a friendly senior engineer: what's good, what could be better, and why.
- Good candidates: scoring logic, progress calculations, simple API routes, validation. Bad candidates: build config, boilerplate.

## Tech stack
| Layer | Tool | What it does here |
|---|---|---|
| Frontend | **React** | Builds the UI out of reusable pieces ("components"). |
| Frontend | **TypeScript** | JavaScript with types — catches mistakes before the code runs. |
| Frontend | **Vite** | Dev server and build tool for the frontend. |
| Frontend | **React Router** | Moves between pages (home → domain → lesson → quiz) without reloading. |
| Frontend | **Tailwind CSS** | Styling with small utility classes in the markup. |
| Backend | **Python 3 + FastAPI** | Our server: API endpoints for progress, quiz grading, and accounts. |
| Backend | **SQLModel** | Lets Python code talk to the database using classes instead of raw SQL (built on SQLAlchemy). |
| Database | **SQLite** → **PostgreSQL** | SQLite (a single file) for development; PostgreSQL when deployed. |
| Content | **Markdown + JSON** | Lessons are `.md` files; quizzes are `.json` files. Content lives apart from code. |
| Testing | **Vitest** (frontend), **pytest** (backend) | Automated tests. |
| Linting | **Oxlint** (frontend), **Ruff** (backend) | Catches style problems and common bugs. |

On Windows, Vite's file watcher can miss changes made by `git switch`; if the browser shows old code, touch the
file or restart `npm run dev`.

Requires Node.js LTS and Python 3.12+. On this machine use `py` to call Python (the `python` command is a Windows Store stub)
until a virtual environment is activated.

## Commands
Frontend (run inside `frontend/`):
```
npm install        # install dependencies (first time / after pulling)
npm run dev        # dev server at http://localhost:5173
npm test           # run the app's tests once (npm run test:watch re-runs on save)
npm run practice   # run the learning exercises in src/practice (add -- -t "Step 3:" for one step)
npm run lint       # check code style
npm run build      # production build into dist/
```
Backend (run inside `backend/`):
```
py -m venv .venv                 # create the virtual environment (first time only)
.venv\Scripts\activate           # activate it (PowerShell) — do this each new terminal
pip install -r requirements.txt  # install dependencies
fastapi dev app/main.py          # dev server at http://localhost:8000 (API docs at /docs)
pytest                           # run tests
ruff check .                     # check code style
ruff format .                    # auto-format code (run before committing)
alembic revision --autogenerate -m "describe the change"   # new migration after changing models.py (review it!)
alembic upgrade head             # apply migrations by hand (the server also does this when it starts)
```

## Deployment (Phase 5)
- Free plan: **Render** runs the backend (web service) and frontend (static site) from `render.yaml`;
  **Neon** hosts PostgreSQL (Render's free database is deleted after 30 days, so it isn't used).
- Render's free server sleeps after 15 minutes idle (about a minute to wake), has no pre-deploy step (hence
  migrations at startup), and its files are wiped on restart (hence `JWT_SECRET` from the environment).
- Settings typed into Render's dashboard, never committed: `DATABASE_URL`, `ALLOWED_ORIGINS` (frontend address),
  `VITE_API_URL` (backend address, read at build time — rebuild the frontend after changing it).
  Paste values WITHOUT quotes (the server now strips them, but other settings don't). On Render (`RENDER` is set),
  the server refuses to start without `DATABASE_URL` rather than falling back to a wiped-on-restart SQLite file.
- Neon project `aplus-study` (`raspy-mouse-03764302`, branch `production`) is linked locally via `neon init`:
  `.neon` and `.env.local` (both git-ignored) hold the link and connection strings. Render uses the
  `DATABASE_URL_UNPOOLED` (direct) address. Never print or commit these values.
- Pushing to `main` on GitHub redeploys both Render services automatically.
- Sleep handling (Dec 2026, after a quiz hung on "Grading…"): `useKeepServerAwake` (in `Layout`) pings `/health`
  every 10 minutes while the tab is visible and when it becomes visible again; `api.ts` gives every request a
  90-second limit; `WaitingMessage` explains a wait over 5 seconds. A quiz sends nothing until it ends, so
  without the pings a long quiz let the server fall asleep.
- The repository is **public**: never commit secrets, databases, or personal details.

## Folder structure
```
aplus-study/
├─ CLAUDE.md
├─ README.md
├─ content/                    # study material — no code here
│  ├─ curriculum.json          # exams and domains (titles, objective numbers, exam weights)
│  ├─ core1/
│  │  ├─ 1-mobile-devices/
│  │  │  ├─ 01-laptop-hardware.md
│  │  │  └─ 01-laptop-hardware.quiz.json
│  │  ├─ 2-networking/
│  │  ├─ 3-hardware/
│  │  ├─ 4-virtualization-cloud/
│  │  └─ 5-troubleshooting/
│  └─ core2/
│     ├─ 1-operating-systems/
│     ├─ 2-security/
│     ├─ 3-software-troubleshooting/
│     └─ 4-operational-procedures/
├─ frontend/                   # React app (what users see)
│  ├─ package.json
│  ├─ index.html
│  └─ src/
│     ├─ main.tsx              # entry point, creates the router
│     ├─ routes.tsx            # URL → page mapping
│     ├─ pages/                # one component per screen
│     ├─ components/           # reusable UI pieces
│     ├─ lib/                  # logic with no UI (content loading, API calls, scoring)
│     ├─ practice/             # the owner's step-by-step coding exercises (not used by the app)
│     └─ types/                # shared TypeScript types
└─ backend/                    # Python API (the server)
   ├─ requirements.txt
   ├─ app/
   │  ├─ main.py               # creates the FastAPI app, includes routers
   │  ├─ database.py           # database connection/session
   │  ├─ models.py             # database tables (SQLModel classes)
   │  ├─ routers/              # endpoints grouped by topic (progress.py, quizzes.py, auth.py)
   │  └─ services/             # business logic with no HTTP details (grading, progress math)
   └─ tests/                   # pytest tests (test_*.py)
```

## Conventions
**Frontend (TypeScript)**
- Components: PascalCase file and name (`QuestionCard.tsx`), function components only.
- Other files: camelCase (`progressApi.ts`).
- Frontend tests sit next to the file they test: `scoring.ts` → `scoring.test.ts`.
- All calls to the backend go through `src/lib/api.ts` — components never call `fetch` directly.
- Lesson content is read only through `src/lib/content.ts` (Vite bundles `content/**/*.md` via `import.meta.glob`).
- Lesson URLs are `/:exam/:domain/:lesson`, matching the folder and file names in `content/`.
- Practice exams: `/:exam/practice` (choose a length) and `/:exam/practice/quick|full` (30 or 90 questions, one
  minute each). Quiz id `<exam>-practice-<length>`. `components/ExamRunner.tsx` runs them: timer, flags, no feedback
  until the end, auto-submit at 0, asks before leaving. `lib/practiceExam.ts` picks questions per domain by exam
  weight with `splitByWeight` — the backend's `split_by_weight` must give the same counts (shared test cases).
- Mobile: pages must fit a 390px-wide phone screen (checked Dec 2026 with headless Edge on every page and all 64
  lessons). The top bar collapses into a "☰ Menu" button below `md` (`SiteNav` in `Layout.tsx`). Lesson tables and
  code blocks scroll sideways inside themselves (`.lesson-content` in `index.css`), never widening the page.
- Missed questions: `/missed` (`pages/MissedPage.tsx`) loads the list with `useMissedQuestions` and practices up to 20
  at a time through `QuizRunner` (`canRetry={false}`; "Back to my missed questions" reloads the list).
  Special quiz ids and URLs live in `lib/quizIds.ts` (no imports, so `content.ts` can use it).
- Quiz URLs add `/quiz`; a domain review is at `/:exam/:domain/review`; quiz history is `/history` and
  `/history/:attemptId` (with a "Save as PDF / Print" button that uses the browser's print window).
- Every quiz runs through `components/QuizRunner.tsx`. `lib/quizQuestions.ts` decides which questions are asked.
  Each asked question has a **ref**, `"<quiz id>:<question id>"` (e.g. `core1-2-01:q3`), sent to the server.
  The server grades (pass mark 80%); `PASS_PERCENT` in the frontend is for display only.
- Progress comes from the backend. `<ProgressProvider>` (`src/lib/progress.tsx`, inside `Layout`) loads it once;
  pages read it and submit quizzes with `useProgress()` (`src/lib/useProgress.ts`). The server grades quizzes.
- **Accounts (Phase 4):** guests can still study. `src/lib/learner.ts` keeps the browser's guest learner UUID and the
  sign-in token in localStorage. `<AuthProvider>` (`src/lib/auth.tsx`, outside `ProgressProvider` in `Layout`) checks a
  saved token with `GET /auth/me` at startup; read it with `useAuth()` (`src/lib/useAuth.ts`). Always load and save
  progress with `useAuth().learnerId` (the account's id, or the guest id), never the guest id directly. `api.ts` adds
  `Authorization: Bearer <token>` to every request; `ApiError.status` is the HTTP status (0 = server unreachable).
  A 401 means the sign-in expired: log out and continue as a guest. Pages: `/login` and `/signup` (`AuthPage`).
- Tests never call the real backend: `src/test/setup.ts` mocks `lib/api.ts` with the in-memory `src/test/fakeApi.ts`.
  Keep the fake in step with the real API when endpoints change.

**Backend (Python)**
- Follow PEP 8: `snake_case` for files, functions, variables; `PascalCase` for classes.
- Use type hints on all function parameters and return values.
- Keep routers thin: they handle HTTP in/out and call functions in `services/`, where the real logic lives and is tested.
- Backend tests live in `backend/tests/` named `test_<module>.py`.
- API tests use the `client` fixture from `tests/conftest.py`, which swaps in a fresh in-memory database per test.
- Accounts: `POST /auth/signup` (201), `POST /auth/login`, `GET /auth/me`. Body: `email`, `password`, optional
  `guest_id`, whose attempts move into the account (`services/accounts.py: move_guest_progress`; never from an id that
  belongs to an account). Passwords are hashed with pwdlib/Argon2 and tokens are PyJWT HS256, 7 days
  (`services/auth.py`). Rules: 12–128 characters, not the email. Login errors never say whether the email exists.
- `check_learner_access` (`app/dependencies.py`) runs before every `/learners/{id}` route: an account's learner id
  needs that account's token (401 without, 403 for another account); guest ids stay open. Use `require_user` /
  `optional_user` for new endpoints that need the signed-in user.
- Token secret: `JWT_SECRET` env var when deployed; in development it's generated once into `backend/.secret_key`
  (gitignored). Changing it logs everyone out.
- Endpoints: `POST /learners/{id}/attempts` (grade + save a quiz; body `lesson_id` = quiz id, `question_ids`,
  `answers`), `GET /learners/{id}/progress`, `GET /learners/{id}/attempts` (history) and
  `GET /learners/{id}/attempts/{attempt_id}` (one saved quiz with questions and answers).
  Progress is calculated from `QuizAttempt` rows, not stored separately. Attempts save `question_ids` and `answers`
  (JSON columns) so a quiz can be reviewed later.
- `services/quizzes.py` checks the question set the browser sends (`select_questions`): every required question,
  exactly `pick` from each `Pool`, no repeats or questions from other quizzes. A domain review has one pool (its
  lessons); a practice exam has one pool per domain (lessons + review questions), sized by `split_by_weight`.
  Lengths live in `PRACTICE_EXAM_LENGTHS` (`app/config.py`) and `PRACTICE_LENGTHS` (`lib/quizIds.ts`).
- Missed questions: `GET /learners/{id}/missed` (`services/missed.py`) returns refs whose LATEST answer was wrong or
  skipped. The `missed-review` quiz (`max_questions` = `MISSED_REVIEW_SIZE`, 20) may ask any 1–20 known questions.
  `find_question` looks refs up in that quiz's pool, which holds every question.
- The backend reads quiz answers from `content/` (`app/services/quizzes.py`) — never trust a score sent by the browser.
- Tables are managed by **Alembic** migrations (`backend/migrations/versions/`). `run_migrations()` in
  `app/database.py` runs at startup: it upgrades to the newest migration, and "stamps" a pre-Alembic database
  (tables but no `alembic_version`) as `0001` first, keeping its data. **When a model changes, add a migration**
  (see Commands) and check it with `tests/test_database.py`, which compares migrated tables to the models.
  Tests themselves use `create_all` on an in-memory database (`tests/conftest.py`).
- `DATABASE_URL`: SQLite file in development; a PostgreSQL address online (rewritten to the `postgresql+psycopg`
  driver in `config.py`). With PostgreSQL, `JWT_SECRET` must be set or the server refuses to start.
- SQLite drops time zones; `AttemptSummary.created_at` re-marks times as UTC so browsers show local time correctly.

**Content**
- Numbered kebab-case file names so they sort in order (`03-ram-types.md`).
- Lesson front matter:
  ```yaml
  ---
  id: core1-3-03
  title: RAM Types
  objective: "3.3"        # CompTIA exam objective number
  order: 3
  ---
  ```
- Quiz format: one quiz per lesson, next to it, named after the lesson file (`01-tcp-udp-ports.md` → `01-tcp-udp-ports.quiz.json`).
  `answer` is the 0-based index of the correct choice. Aim for 10–12 scenario-style questions, each with an explanation.
  `src/lib/content.test.ts` validates every lesson and quiz file — run `npm test` after editing content.
- **Lesson style (owner-approved Dec 2026, sample: `core1-5-01`):** teach for the exam, not as a repair guide.
  The owner studies from this app. Structure: intro saying what the objective's questions ask → "What this lesson
  covers" (the objective's bullets in **CompTIA's exact terms**) → concept sections that explain **why** (what each
  part/feature does, so its symptoms or uses follow; cause → effect; comparisons in tables without "What to do"
  columns) → "How the exam asks about this" (question types, clue words) with "Common mix-ups" (likely
  distractors) → "Key takeaways". Prose over numbered procedures; keep numbered lists only where order is the point
  (startup chain, malware removal steps). At most one or two short "Example" boxes, not repair stories.
  Rewrites happen on `content-learning-style` (merged into `main` when a batch is done); keep lesson and question ids; update quiz wording to
  match CompTIA's terms where needed.
- **New content files need both dev servers restarted.** Vite doesn't watch `content/` for new files (it's outside
  `frontend/`), and the backend caches quizzes at startup (`load_quiz_specs`). Edits to existing files show up; new
  files don't until restart. Remind the owner after adding lessons.
  ```json
  {
    "lessonId": "core1-3-03",
    "questions": [
      {
        "id": "q1",
        "type": "single",
        "prompt": "Which RAM type is used in most laptops?",
        "choices": ["DIMM", "SODIMM", "RIMM", "SIMM"],
        "answer": 1,
        "explanation": "SODIMM (small outline DIMM) is the smaller form factor used in laptops."
      }
    ]
  }
  ```
- **Domain review** (optional, one per domain): `domain-review.json` in the domain folder. Id `<exam>-<domain number>-review`
  (e.g. `core1-2-review`), a `title`, `fromLessons` (how many random lesson questions to add, currently 10), and
  ~10 new `questions` in the quiz question format. Review questions must be new — not copies of lesson questions
  (the content test checks prompts). Mix topics from across the domain.
- **Content must be original.** Write questions from the official exam objectives; never copy real exam questions
  ("brain dumps") — that violates CompTIA's policy.
- **Lesson ids are permanent.** Saved progress is keyed by lesson id, so never change or reuse an id, even when a
  lesson is renamed, renumbered, or moved. New lessons take the next unused number (e.g. `core1-2-09`), so ids
  don't always match file order — that's fine.
- Follow the official **220-1201 / 220-1202 (V15)** objectives, **Exam Objectives Document Version 4.0** for both
  exams (final; Core 2 was first written from a draft v1.1). The PDFs are in `docs/objectives/` (git-ignored:
  CompTIA's copyrighted files stay on the owner's computer). Weights: Core 1 13/23/25/11/28%, Core 2 28/28/23/21%.
  Notes: Core 1 2.2 still lists "802.11 standards" (keep the 802.11 table); SNMP is not on the 2.1 port list;
  Core 1 has no troubleshooting-methodology objective (the PDF says it won't be tested).
- **Coverage check (Dec 2026):** every objective in both v4.0 documents has a lesson, and every bullet's key terms
  appear in its lesson. Re-check after rewriting lessons: extract with `pdftotext` (Git Bash), compare bullets to
  lesson text. Use CompTIA's exact terms (e.g. "Blank screen", "Random shutdown") so lessons match exam wording.
- **Verify before publishing content.** Check every lesson against the official objective bullets (cover each one),
  fact-check specific claims (numbers, standards, commands, limits) against authoritative sources (CompTIA, IEEE,
  Microsoft, manufacturers), label theoretical maximums as such, and review each quiz question so exactly one answer
  is correct and every distractor is clearly wrong. Prefer "check the manual" over guessing vendor-specific details
  (e.g. POST beep codes). Note anything unverified for the owner rather than presenting it as fact.

## Git
- Commit small, working steps with clear messages: `Add quiz scoring logic`, not `stuff`.
- Use a branch per phase (`phase-1-lessons`), merge into `main` when the phase works.
- Never commit `node_modules/`, `.venv/`, `dist/`, database files, or `.env` files (see `.gitignore`).

## Roadmap
**Status (Dec 2026):** Phases 0–5 done and merged. **The site is live** at https://aplus-study.onrender.com
(API: https://aplus-study-api.onrender.com), code at https://github.com/j-ro26/aplus-study (public).
The app stays dark-only: the owner chose not to add a light mode (Dec 2026). Content: **all of Core 1 and Core 2 complete** — Core 1: 5 domains, 28 lessons; Core 2: 4 domains, 36 lessons (11/11/4/10). Every domain has a 20-question review. Quiz history with print/PDF done.
**Exam-focused rewrite (in progress, branch `content-learning-style`, not yet merged or live):** the owner is taking
**Core 1 first**, so Core 1 goes first, starting with Domain 5 (Troubleshooting). Done: **Core 1 Domain 5 (6 lessons) and Domain 1 (4 lessons), both approved by the owner**
(Dec 2026; approved, merged, and live). **Next session: rewrite ALL remaining lessons in one go** (the owner's
request, Dec 2026): Core 1 Domains 2, 3, 4, then all of Core 2, without stopping for approval between domains.
Still check every lesson against the official bullets, keep quizzes consistent, and commit per lesson.
**Content depth pass (complete, Dec 2026):** the owner asked for deeper lessons. Each lesson gets "How it works"
explanations, "On the job" examples, an "Exam tips and traps" section, and a quiz of 10–12 questions (new question ids
continue from the old ones). Done: **all 64 lessons in Core 1 and Core 2** (Dec 2026, one branch per domain, `content-depth-<exam>-d<n>`).
- **Phase 0 — Setup:** scaffold `frontend/` (Vite + React + TS + Tailwind + Router + Vitest) and `backend/` (FastAPI + pytest).
  Frontend shows "Hello A+"; backend `/health` returns `{"status": "ok"}`.
- **Phase 1 — Lessons (frontend):** load content, home page listing Core 1/Core 2 domains, lesson page rendering Markdown,
  next/previous navigation. 2–3 sample lessons.
- **Phase 2 — Quizzes (frontend):** quiz page, answer checking, score + explanations, pass mark (80%) to complete a lesson.
  Progress kept in memory/localStorage for now.
- **Phase 3 — Backend + database:** FastAPI endpoints and SQLite tables for progress and quiz attempts; frontend saves
  progress through the API. Progress bars per domain and exam, "continue where you left off".
- **Phase 4 — Accounts:** sign up / log in in FastAPI (hashed passwords, tokens); progress tied to each user.
  Not done yet (needs an email service or deployment): password reset, email verification, rate-limiting login
  attempts. Do these before launch.
- **Phase 5 — Practice exams & launch:** timed mixed-question practice exams, review missed questions, mobile layout,
  dark mode, deploy (frontend + backend + PostgreSQL).
- **Ongoing:** write lesson + quiz content for every exam objective.
