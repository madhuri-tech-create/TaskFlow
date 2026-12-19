# TaskFlow – Task Management System

TaskFlow is a full-stack MERN application for planning and tracking personal or team tasks. It solves a simple, practical problem: tasks scattered across notes and chats. TaskFlow keeps them in one place with priorities, due dates, statuses and a live progress dashboard.

> Built for the Frigga Cloud Software Developer Intern technical assessment.

## Features

- **Dashboard** – progress bar, completion rate, overdue tasks, open high-priority tasks and priority breakdown. Every number is calculated by MongoDB (aggregation), nothing is hard-coded.
- **Create / view / update / delete** tasks (full CRUD).
- **Mark as completed** with one click (checkbox) and reopen again; `completedAt` is stored automatically.
- **Status management**: To do, In progress, Completed (change inline from the task card).
- **Priority management**: Low, Medium, High.
- **Search** by title or description (debounced), **filter** by status and priority, **sort** by date created, due date, priority or title.
- **Validation** on both client (instant feedback) and server (Mongoose schema), with field-level error messages.
- **Error handling**: consistent JSON errors, invalid IDs, unknown routes, bad JSON, server-down message in the UI.
- Responsive light-theme UI, keyboard accessible dialogs, toast notifications, delete confirmation.

## Technologies

| Layer | Tech |
|---|---|
| Database | MongoDB (local Community Server or Atlas) |
| Backend | Node.js 18+, Express 4, Mongoose 8, cors, morgan, dotenv |
| Frontend | React 18, Vite 5, plain CSS (no UI framework) |
| Testing | Node's built-in test runner (`node --test`) calling the live API |

## Architecture

```
React (Vite, :5173)  --/api proxy-->  Express (:5000)  --Mongoose-->  MongoDB
```

```
taskflow/
├── package.json              root scripts (run both apps together)
├── README.md
├── CODE0_DEVELOPMENT_LOG.md  Code0 activities (to be completed by the author)
├── INTERVIEW_NOTES.md        how the code works, for explaining it
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── src/
│   │   ├── server.js         loads env, connects DB, starts listening
│   │   ├── app.js            Express app: middleware, routes, error handlers
│   │   ├── config/db.js      MongoDB connection
│   │   ├── models/Task.js    Mongoose schema + validation
│   │   ├── controllers/taskController.js   request handling / business logic
│   │   ├── routes/taskRoutes.js            URL -> controller mapping
│   │   ├── middleware/       errorHandler.js, validateObjectId.js
│   │   └── utils/            AppError.js, asyncHandler.js
│   └── tests/api.test.js     API + database integration tests
└── client/
    ├── package.json, vite.config.js, index.html
    └── src/
        ├── main.jsx, App.jsx, styles.css
        ├── api/client.js     fetch wrapper
        ├── components/       StatsPanel, FilterBar, TaskCard, TaskForm, ConfirmDialog, Toast
        └── utils/format.js   labels, date helpers
```

### REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server + database connection status |
| GET | `/api/tasks` | List tasks. Query: `search`, `status`, `priority`, `sort` (createdAt, dueDate, priority, title), `order` (asc/desc), `page`, `limit` |
| GET | `/api/tasks/stats` | Dashboard statistics (MongoDB aggregation) |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/complete` | Mark completed (`{"completed": false}` reopens it) |
| DELETE | `/api/tasks/:id` | Delete a task |

Task fields: `title` (3–100 chars, required), `description` (max 500), `status` (`todo` / `in-progress` / `completed`), `priority` (`low` / `medium` / `high`), `dueDate` (optional).

## Setup on Windows

### 1. Install the prerequisites (one time)

1. **Node.js LTS** (v20 or newer) from <https://nodejs.org>. Check in PowerShell: `node -v` and `npm -v`.
2. **MongoDB** – choose ONE:
   - **Local**: install *MongoDB Community Server* from <https://www.mongodb.com/try/download/community>. Keep "Install MongoDB as a Service" ticked so it runs automatically on `mongodb://127.0.0.1:27017`.
   - **Cloud (Atlas, free)**: create a free M0 cluster at <https://www.mongodb.com/atlas>, add a database user, allow your IP under *Network Access*, and copy the connection string.

### 2. Install dependencies

Open PowerShell in the project folder:

```powershell
npm run install:all
```

(This installs the root, `server` and `client` packages.)

### 3. Configure the environment

```powershell
copy server\.env.example server\.env
```

Open `server\.env`. For local MongoDB the default works as-is. For Atlas, replace `MONGODB_URI` with your connection string (include the database name, e.g. `.../taskflow?...`). Never commit `.env`.

### 4. Run the application

Easiest (one terminal, runs both):

```powershell
npm run dev
```

Or use two terminals:

```powershell
# Terminal 1 - API on http://localhost:5000
cd server
npm run dev

# Terminal 2 - React app on http://localhost:5173
cd client
npm run dev
```

Open **http://localhost:5173**. Check the API at http://localhost:5000/api/health – it should show `"database":"connected"`.

### 5. Production build (optional)

```powershell
npm run build
```

## Testing

With the server running (and MongoDB connected), open a second terminal:

```powershell
cd server
npm test
```

The tests call the live API and therefore the real database. They cover health/DB status, create with defaults, validation errors (400), invalid/unknown IDs (400/404), full create → read → update → complete → reopen → delete flow, search/filter/sort, dashboard statistics consistency and the JSON 404 for unknown routes. Test data is deleted afterwards.

**Manual checklist (frontend):** create a task with an empty/short title (inline error), create a valid task, edit it, change its status, tick the checkbox, search, filter, sort, delete with confirmation, resize the window to mobile width, stop the backend and refresh (friendly error with *Try again*).

> Test results: _add your own results here after running the commands above (e.g. "8 passed, 0 failed")._

## Screenshots

_Add screenshots to `docs/screenshots/` and link them here: dashboard, new-task dialog, validation error, mobile view._

## AI development experience – Code0

See [`CODE0_DEVELOPMENT_LOG.md`](CODE0_DEVELOPMENT_LOG.md) for the Code0 activities (prompt, how Code0 helped, what I verified independently, outcome).

_Summary of 3–5 tasks where Code0 was used: **to be completed by the author after performing the activities.**_

**Disclosure:** the initial project scaffold was generated with an AI assistant (Claude). I reviewed it, ran it, and use Code0 for the activities listed in the log.

## Known limitations

- No user accounts or authentication: all visitors share one task list.
- Dashboard "overdue" uses UTC dates, so around midnight in other time zones it can differ by a day.
- Search uses a case-insensitive pattern match (fine for small data, not a full-text index).
- The list loads at most 100 tasks per request (API supports pagination; UI has no pager yet).
- Integration tests need a running server and database; there are no automated frontend tests.
- Sorting by due date places tasks without a due date first when ascending.

## License

MIT (add a LICENSE file if you want to publish under it).
