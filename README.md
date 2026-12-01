# StyleShift: Bridging Versions with Custom Web Aesthetics (StyleForge)

Full-stack AI-driven website intelligence, dual-pathway UI aesthetic transformation, parameter locking, consent-based versioning, and rollback platform built with **React.js + Python + Django + SQLite**.

---

## Project Architecture (Aligned with Major Project Report)

### `backend/` — Python, Django & SQLite
- **Database Models (`backend/core/models.py`)**: Relational SQLite (`db.sqlite3`) schema modeling `Project`, `Analysis`, `Generation`, `Style`, `Lock`, and `Deployment` linked to Django `User`.
- **Website Analysis Engine (`backend/core/services/analyzer.py`)**: `AnalysisService` & `WebsiteClassifier` supporting 12 website categories (`music`, `video`, `ecommerce`, `social`, `news`, `saas`, `portfolio`, `corporate`, `education`, `health`, `travel`, `food`), brand logo detection, palette extraction, page mapping, UX score, and user journey flow.
- **Prompt Interpreter (`backend/core/services/prompt_interpreter.py`)**: Extracts structured intent (`mood`, `colors`, `layout`, `typography`, `elements`, `constraints`, `confidence`) and auto-lock hints from natural language prompts.
- **Style Generator & Parameter Locks (`backend/core/services/style_generator.py`)**: `StyleGenerationService` generates purpose-matched rankings (`purposeMatch / 5` + rationale) and lock-aware CSS (`background`, `font`, `logo`, `components`) for live proxy injection and ZIP export.
- **Exporter (`backend/core/services/exporter.py`)**: Generates downloadable `.zip` packages containing `styles.css`, `tokens.json`, `tailwind.config.js`, `index.html`, `HeroComponent.jsx`, and `README.md`.
- **REST APIs (`backend/core/views.py`, `backend/core/urls.py`)**:
  - `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
  - `POST /api/analyze`, `POST /api/transform`, `POST /api/generate`
  - `POST /api/verify`, `POST /api/deploy`, `POST /api/rollback/<deployment_id>`
  - `GET /api/deployments`, `GET /api/history`, `POST /api/export`, `GET /api/proxy`

### `frontend/` — React.js, Vite, Tailwind CSS & Framer Motion
- **Attached Website Preview Studio (`/preview-studio`)**: Live responsive iframe preview (`Desktop` / `Tablet` / `Mobile`), `RealLogo` fallback chain, AI Intelligence Report, 4 Parameter Locking toggles, 6 purpose-matched themes, live comparison, consent modal, SQLite deployment, and ZIP download.
- **Prompt Studio (`/prompt-studio`)**: Natural language prompt input, structured `PromptInterpreter` breakdown, lock controls, live preview, and version deployment.
- **Versions & Rollback (`/deployments`)**: Version ledger (`v1.0.0`, `v1.1.0`, ...) persisted in SQLite with 1-click rollback.
- **Core Pages**: `/` (Home), `/product`, `/how-ai-thinks` (live cognition trace), `/security`, `/integrations`, `/docs`, plus global Login/Register authentication modal.

---

## How to Run the React.js + Django + SQLite Stack

### 1. Start the Python / Django Backend (`http://127.0.0.1:8000`)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver 8000
```

### 2. Start the React.js Vite Frontend (`http://localhost:5173`)
```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Vite proxies `/api/*` directly to Django on `127.0.0.1:8000`.

### 3. Run Automated Django Tests
```powershell
cd backend
.\.venv\Scripts\python.exe manage.py test core -v 2
```
