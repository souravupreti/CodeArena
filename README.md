# CodeArena

CodeArena is a full-stack coding practice and competitive programming platform built with the MERN stack, Redis, Judge0, and an AI coding assistant. Users can solve algorithmic problems in C++, Java, and JavaScript inside an integrated Monaco Editor, run code against sample test cases, submit solutions against hidden test suites, review past submissions, watch video editorials, and ask an AI tutor for hints or code reviews.

---

## Features

- **In-Browser Code Editor**: Split-pane workspace powered by Monaco Editor with support for JavaScript, Java, and C++, starter templates per problem, and keyboard-friendly editing.
- **Sandboxed Code Execution**: Uses the Judge0 Batch API to execute user code against visible test cases (`Run`) and hidden test cases (`Submit`), reporting verdicts (`Accepted`, `Wrong Answer`, `Error`), runtime, and memory usage.
- **Unlocked Reference Solutions**: Reference implementations remain hidden while a problem is unsolved and unlock automatically once you submit an accepted solution.
- **AI Coding Tutor & Hints**: Context-aware AI assistant (powered by Groq `llama-3.3-70b-versatile`) that reads the active problem, visible test cases, and your current editor code to provide one-sentence hints, code reviews, dry runs, edge cases, and complexity analysis—protected by a Redis rate limiter (20 requests/hour per user).
- **Authentication & Session Revocation**: Cookie-based JWT authentication with `bcrypt` password hashing and Redis token blacklisting on logout.
- **User Dashboard & Leaderboard**: Tracks solved problems by difficulty (`Easy`, `Medium`, `Hard`), displays personal submission history, and ranks users globally across tiers (`Pupil` to `Grandmaster`).
- **Admin Dashboard**: Role-protected panel to create problems (validating reference solutions against visible and hidden test cases via Judge0 before saving), delete problems with cascading cleanup, and upload video editorials directly to Cloudinary.

---

## Tech Stack

- **Frontend**: React 19, Vite, Redux Toolkit, React Router, Tailwind CSS, DaisyUI, Monaco Editor (`@monaco-editor/react`), Axios
- **Backend**: Node.js, Express 5, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcrypt`
- **Databases**: MongoDB (users, problems, submissions, video metadata), Redis (JWT blacklist and AI rate limiting)
- **External Services**: Judge0 CE via RapidAPI (code execution), Groq SDK (AI chat and hints), Cloudinary (editorial video hosting)

---

## Project Structure

```text
CodeArena/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/          # MongoDB and Redis connection setup
│       ├── controllers/     # Auth, problems, submissions, AI tutor, Cloudinary video handlers
│       ├── middleware/      # JWT user/admin guards and Redis AI rate limiter
│       ├── models/          # Mongoose schemas (User, Problem, Submission, SolutionVideo)
│       ├── routes/          # Express routers (/user, /problem, /submission, /ai, /video)
│       ├── utils/           # Judge0 batch helpers and input validation
│       └── index.js         # Server entry point
└── frontend/
    ├── .env.example
    ├── package.json
    ├── vercel.json          # SPA rewrite rules for Vercel
    └── src/
        ├── components/      # TopNav, ChatAi, Editorial, SubmissionHistory, Admin views
        ├── pages/           # Homepage, ProblemPage, Profile, Leaderboard, Login, Signup, Admin
        ├── store/           # Redux store configuration
        ├── utils/           # Preconfigured Axios client
        ├── App.jsx          # Route definitions and auth bootstrap
        └── authSlice.js     # Auth thunks and state
```

---

## Local Setup

### Prerequisites

- Node.js v18 or higher and npm v9 or higher
- A MongoDB database (local or MongoDB Atlas)
- A Redis instance (local or Upstash Redis)
- A RapidAPI key subscribed to Judge0 CE
- A Groq API key (for the AI tutor and hints)
- A Cloudinary account (optional, required only for uploading video editorials)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd CodeArena
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your credentials:

```env
PORT=3000
CLIENT_URL=http://localhost:5173
DB_CONNECT_STRING=mongodb+srv://<username>:<password>@cluster.mongodb.net/codearena
JWT_KEY=your-secure-random-secret

# Provide REDIS_URL or the individual REDIS_HOST / REDIS_PORT / REDIS_PASS values
REDIS_URL=rediss://default:<password>@<endpoint>.upstash.io:<port>

JUDGE0_KEY=your-rapidapi-judge0-key
GROQ_API_KEY=your-groq-api-key

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal in the `frontend` directory:

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## API Overview

| Prefix | Purpose |
| :--- | :--- |
| `/user` | Registration, login, logout, session check (`/check`), profile deletion, and leaderboard |
| `/problem` | Problem listing (paginated via `page` and `limit`), problem details, solved list, per-problem submissions, and admin CRUD |
| `/submission` | Run code against visible test cases (`/run/:id`), submit against hidden test cases (`/submit/:id`), and fetch user submission history (`/my`) |
| `/ai` | Contextual AI tutor and hint endpoint (`/chat`) |
| `/video` | Admin Cloudinary upload signature generation, video metadata persistence, and deletion |

---

## Deployment

- **Frontend (Vercel)**: Set the root directory to `frontend`, build command to `npm run build`, output directory to `dist`, and configure `VITE_API_BASE_URL` to point to your deployed backend. `vercel.json` handles client-side route fallbacks.
- **Backend (Render or Railway)**: Set the root directory to `backend`, build command to `npm install`, start command to `npm start`, and add all environment variables from `backend/.env`. Make sure `CLIENT_URL` matches your deployed frontend origin so CORS and `httpOnly` cookies work across domains.
- **MongoDB & Redis**: Ensure your database network rules allow connections from your backend host.
