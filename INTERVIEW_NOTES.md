# Interview notes – how TaskFlow works

Read this once, then open the files and trace a request yourself.

## One request, end to end (create a task)
1. `TaskForm.jsx` validates the fields and calls `onSubmit`.
2. `App.jsx → saveTask` calls `api.createTask` (`client/src/api/client.js`) → `POST /api/tasks`.
3. In dev, Vite's proxy (`vite.config.js`) forwards `/api` to Express on port 5000.
4. `app.js` parses JSON → `taskRoutes.js` matches `POST /` → `taskController.createTask`.
5. `pick()` copies only allowed fields (stops clients setting `_id` etc.), `Task.create()` runs Mongoose validation (`models/Task.js`) and saves to MongoDB.
6. Success → `201` with the task. Validation failure → Mongoose `ValidationError` → `errorHandler.js` → `400` with `details` → the form shows the message under the right field.
7. `App.jsx` reloads the list and `/api/tasks/stats`.

## Likely questions
- **Why `asyncHandler`?** Express 4 doesn't catch rejected promises; it forwards them to the error middleware.
- **Why is `/stats` before `/:id`?** Otherwise Express treats "stats" as an id.
- **Why load → set → save in `updateTask`?** So validators and the `pre('validate')` hook (priorityRank, completedAt) always run.
- **What is `priorityRank`?** A number (1–3) so MongoDB can sort priority correctly; sorting the strings alphabetically would give high, low, medium.
- **How are the stats computed?** One `aggregate` with `$facet` (several counts in a single query), see `getStats`.
- **How is search safe?** User text is regex-escaped before building the query, so it can't inject a pattern.
- **Where is validation?** Client (fast feedback) and server/Mongoose (the real protection).
- **Why debounce search?** Avoids a request per keystroke (300 ms timer in `App.jsx`).
- **Limitations?** See README: no auth, UTC due dates, no pager UI.

## Run-through to practise
Create a task → open MongoDB Compass and find it → change status in the UI → refresh Compass → `GET /api/tasks/stats` in the browser → delete it.
