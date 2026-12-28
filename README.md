# BusinessFlow AI

Full-stack business operations workspace with CRM, order management, task tracking, real-time analytics, and a Gemini-powered AI business assistant.

Built with pure JavaScript and JSX across cleanly separated `/frontend` and `/backend` directories.

## Project Structure

```text
.
├── frontend/
│   ├── public/                 # Static public assets
│   ├── src/
│   │   ├── assets/             # Bundled images and media
│   │   ├── components/
│   │   │   ├── common/         # Shared UI, motion primitives, skeletons, theme toggle
│   │   │   ├── dashboard/      # Hero background & interactive workspace preview
│   │   │   └── layout/         # Authenticated app shell & navigation
│   │   ├── config/             # Frontend env & Firebase client config
│   │   ├── context/            # Auth & workspace React contexts
│   │   ├── data/               # Workspace seed/reference helpers
│   │   ├── hooks/              # Theme & Firestore data hooks
│   │   ├── layouts/            # Auth layout wrapper
│   │   ├── pages/              # Landing, auth, and dashboard pages
│   │   ├── services/           # Centralized API client & assistant service
│   │   ├── styles/             # Tailwind CSS v4 entry stylesheet
│   │   ├── utils/              # Formatting utilities
│   │   ├── App.jsx             # Router & animated route shell
│   │   └── main.jsx            # React entrypoint
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── config/             # Env parsing & origin-allowlist CORS config
│   │   ├── controllers/        # HTTP request/response handlers
│   │   ├── integrations/
│   │   │   ├── firebase/       # Server-side Firebase ID token verification
│   │   │   ├── gemini/         # Gemini SDK client
│   │   │   └── n8n/            # Optional n8n webhook dispatcher
│   │   ├── middleware/         # Auth, Zod validation, 404, error handlers
│   │   ├── routes/             # API routers (/api/health, /api/assistant)
│   │   ├── services/           # Gemini assistant business logic
│   │   ├── utils/              # API errors, async wrapper, context formatter
│   │   ├── validators/         # Zod request schemas
│   │   ├── app.js              # Express app factory
│   │   └── server.js           # Server entrypoint (API + optional frontend host)
│   ├── package.json
│   └── .env.example
│
├── firebase-applet-config.json # Firebase client configuration (shared at root)
├── firebase-blueprint.json     # Firestore data model blueprint
├── firestore.rules             # Firestore security rules
├── package.json                # Root orchestration scripts
└── .env.example
```

## Quick Start

### 1. Install Dependencies

From the project root:

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` (or the app-specific templates in `frontend/.env.example` and `backend/.env.example`) and fill in your values:

- **Backend (`backend/.env` or root `.env`)**:
  - `GEMINI_API_KEY` — Gemini API key (server-side only; never exposed to the browser)
  - `PORT` — Server port (`3000` in single-port mode, `5000` in decoupled backend mode)
  - `SERVE_FRONTEND` — Set to `false` to run the backend API-only
  - `ALLOWED_ORIGINS` — Comma-separated browser origins allowed by CORS when running decoupled
  - `FIREBASE_PROJECT_ID` — Optional override (defaults to `firebase-applet-config.json`)
  - `FIREBASE_SERVICE_ACCOUNT` — Optional service account configuration
  - `N8N_WEBHOOK_URL` / `N8N_WEBHOOK_SECRET` — Optional automation webhook integration
- **Frontend (`frontend/.env`)**:
  - `VITE_API_URL` — Leave empty in single-port mode; set to `http://localhost:5000` when running frontend and backend separately

### 3. Run in Development

**Single-port mode (default — Express serves `/api/*` and Vite serves `frontend/` on port 3000):**

```bash
npm run dev
```

**Decoupled mode (separate backend API and frontend dev server):**

```bash
# Terminal 1 — Backend API on http://localhost:5000
npm run dev:backend

# Terminal 2 — Frontend Vite dev server on http://localhost:5173
npm run dev:frontend
```

You can also run each package standalone from inside `/backend` or `/frontend` after installing dependencies inside those folders.

## API Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/assistant/chat` | Bearer Firebase ID token | Context-aware AI business chat |
| `POST` | `/api/assistant/insights` | Bearer Firebase ID token | Structured workspace insights |

Protected endpoints expect `Authorization: Bearer <Firebase ID token>`, which `frontend/src/services/api.js` attaches automatically for signed-in users.

## Production Build

```bash
npm run build   # Builds frontend/dist via Vite
npm start       # Serves /api/* and frontend/dist on PORT (default 3000)
```

To check syntax without building:

```bash
npm run lint
```
