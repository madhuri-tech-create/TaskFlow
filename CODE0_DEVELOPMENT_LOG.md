# Code0 Development Log

Tool: **Code0 VS Code Extension** (<https://marketplace.visualstudio.com/items?itemName=frigga.code0>)

> ****Status: 2 activities completed and independently verified; 3 activities pending.*** 



## How to use this log

1. Open the `taskflow` folder in VS Code, install Code0, start MongoDB, run `npm run dev`.
2. For each activity: paste the prompt into Code0, read its answer and proposed changes, apply only what you understand.
3. Do the "independent verification" steps yourself (Postman/curl, MongoDB Compass, browser, `npm test`).
4. Replace each `PENDING` line with what actually happened. Add dates and, ideally, screenshots.
5. Keep at least 3 (maximum 5) completed activities in the final README.

---

## Activity 1 – API creation

- **Prompt to give Code0:**
  > "Read server/src/routes/taskRoutes.js and server/src/controllers/taskController.js and explain each endpoint. Then add a new endpoint `DELETE /api/tasks/completed` that deletes all tasks whose status is `completed` and returns how many were deleted. Follow the existing style (asyncHandler, JSON response shape). Keep it declared before `/:id` routes."
- **How Code0 helped:**Code0 inspected the existing Express routes and controller structure and implemented the DELETE /api/tasks/completed endpoint. It added the route before /:id, created the deleteCompletedTasks controller function, and added an integration test in server/tests/api.test.js.
- **What I independently verified:** I independently ran npm test from the server directory after merging the Code0 changes into my feature branch. All 9 tests passed with 0 failures. I also inspected taskRoutes.js and confirmed that the /completed route is declared before /:id.
- **Final outcome:** Successfully implemented the DELETE /api/tasks/completed API. The endpoint deletes completed tasks and returns the deleted count. The integration test passed as part of the 9/9 backend tests.

## Activity 2 – Database integration (MongoDB + Mongoose)

- **Prompt to give Code0:**
  > "Review server/src/config/db.js and server/src/models/Task.js. Explain how the connection and schema work. Then improve the connection handling: log connection events (connected, disconnected, error) and close the connection gracefully on SIGINT. Do not change the schema."
- **How Code0 helped:**Code0 inspected the existing MongoDB connection setup and implemented connection lifecycle event logging in server/src/config/db.js. It added logs for connection, disconnection and connection errors.
- **What I independently verified:** I independently added graceful shutdown handling in server/src/server.js for SIGINT and SIGTERM. I tested the shutdown process and confirmed that the HTTP server and MongoDB connection closed successfully. I also ran npm test with the backend running. All 9 tests passed with 0 failures.
- **Final outcome:** MongoDB connection lifecycle logging and graceful shutdown handling were added. The backend started successfully, shut down gracefully, and all 9 API tests passed.

##### Activity 3: Debugging and Route Configuration Correction

**Objective:** Identify and correct issues in the Express task routes using Code0.

**What Code0 helped with:**
- Reviewed `server/src/routes/taskRoutes.js`.
- Identified duplicate `/:id` route blocks.
- Identified that the `/stats` route was missing.
- Explained why static routes such as `/stats` and `/completed` must be declared before the dynamic `/:id` route.
- Corrected the route configuration by restoring `/stats`, keeping `/completed` before `/:id`, removing the duplicate route block, and preserving `PATCH /:id/complete`.

**Independent Verification performed:**
- Inspected the updated `taskRoutes.js` file.
- Ran `npm test` in the server directory.
- Verified that all 9 backend tests passed with 0 failures.
- Opened `http://localhost:5000/api/tasks/stats` in the browser and confirmed that the API returned a successful JSON response containing task statistics.

**Final Outcome:**
The duplicate route configuration was removed, the missing statistics endpoint was restored, and the routes were arranged correctly. All 9 backend tests passed, and the live statistics API was verified successfully.

**Status:** Completed and independently verified.

## Activity 4 – Refactoring

- **Prompt to give Code0:**
  > "In server/src/controllers/taskController.js the `getTasks` function builds the filter, validates query parameters and sorts in one long function. Refactor by moving the query parsing and validation into a separate helper file `server/src/utils/buildTaskQuery.js`, keeping behaviour and API responses identical. Do not change any other file's behaviour."
- **How Code0 helped:** PENDING
- **What I independently verified:** PENDING – suggested checks: read the diff line by line; run `npm test` before and after (same results); try search/filter/sort in the UI; try invalid `status`/`sort` values and confirm still 400.
- **Final outcome:** PENDING

## Activity 5 – Testing

- **Prompt to give Code0:**
  > "Read server/tests/api.test.js. Explain what is covered, then suggest and add tests for gaps: pagination (`page`, `limit`), invalid `order` value, creating a task with a 101-character title, and that `PUT` cannot change `_id` or `createdAt`. Use the same node:test style and clean up created data."
- **How Code0 helped:** PENDING
- **What I independently verified:** PENDING – suggested checks: run `npm test` yourself and record the real pass/fail counts; deliberately break one behaviour to confirm a new test fails; confirm test data is removed from MongoDB afterwards.
- **Final outcome:** PENDING
