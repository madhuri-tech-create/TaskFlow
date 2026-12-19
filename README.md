# TaskFlow – MERN Stack Task Management System

**Plan it. Track it. Finish it.**

TaskFlow is a full-stack task management application developed using the MERN stack. It provides a simple way to organize daily tasks, manage priorities, track deadlines and monitor overall progress through a dashboard.

The application was developed as part of the Frigga Cloud Labs Software Developer Intern technical assessment.

## 1. Key Features

- **Dashboard:** Displays task progress, completion status and priority information.
- **Task Management:** Create, view, update and delete tasks.
- **Task Completion:** Mark tasks as completed and reopen them when required.
- **Status Management:** Organize tasks into To Do, In Progress and Completed.
- **Priority Management:** Assign Low, Medium or High priority.
- **Search:** Find tasks using their title.
- **Filtering:** Filter tasks according to their status and priority.
- **Sorting:** Organize tasks using available sorting options.
- **Validation:** Validate task information before saving.
- **Error Handling:** Display appropriate messages for invalid requests and application errors.
- **Responsive Interface:** Simple light-theme interface with task forms, confirmation dialogs and notifications.

## 2. Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API |
| Testing | Node.js built-in test runner |
| Development Tools | VS Code, Git, GitHub, Code0 |

## 3. System Architecture

The application follows a three-layer architecture.

```text
              React Frontend
                (Port 5173)
                    |
                    | REST API Requests
                    |
              Express Backend
                (Port 5000)
                    |
                    | Mongoose
                    |
                MongoDB
```

### Project Folder Structure

```text
taskflow/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   └── api.test.js
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── CODE0_DEVELOPMENT_LOG.md
├── INTERVIEW_NOTES.md
├── package.json
└── README.md
```

## 4. Application Setup

### Prerequisites

Install the following:

- Node.js (LTS version)
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code

### Step 1: Clone the Repository

```powershell
git clone https://github.com/madhuri-tech-create/TaskFlow.git
cd TaskFlow
```

### Step 2: Install Dependencies

```powershell
npm run install:all
```

### Step 3: Configure Environment Variables

Create the environment file:

```powershell
copy server\.env.example server\.env
```

Configure the MongoDB connection string in `server/.env`.

Example for local MongoDB:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, use your own connection string.

**Security:** Do not upload `.env` files, database passwords or other credentials to GitHub.

### Step 4: Start the Application

Run both frontend and backend:

```powershell
npm run dev
```

Open the application:

- Frontend: http://localhost:5173
- Backend health check: http://localhost:5000/api/health

The backend health endpoint should report a successful database connection.

## 5. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server and database status |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/stats` | Retrieve dashboard statistics |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/complete` | Update completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## 6. Testing and Verification

The backend includes API integration tests using Node.js's built-in test runner.

Run the tests:

```powershell
cd server
npm test
```

### Initial Testing Results

The existing backend test suite was executed with the backend and database running.

**Recorded baseline result: 8 tests passed.**

The tested areas included:

- Backend health and database connection.
- Task creation and default values.
- Input validation.
- Invalid and unknown task IDs.
- Task CRUD and completion workflow.
- Task search, filtering and sorting.
- Dashboard statistics.
- Unknown API route handling.

### Manual Frontend Verification

The following operations were manually checked during development:

- Creating a task.
- Editing task information.
- Marking a task as completed.
- Deleting a task.
- Searching for a task.
- Filtering tasks by priority.

Additional testing will be recorded after completion.

## 7. Screenshots and Demo

Application screenshots and a demonstration video will be maintained in the repository.

### Screenshots

The following screenshots are planned:

1. TaskFlow dashboard.
2. Create task form.
3. Task list with priority and status.
4. Search and filter functionality.
5. Task completion and progress dashboard.

**Screenshot folder:** `docs/screenshots/`

### Demo Video

A short demonstration video will show:

- Opening the application.
- Creating and editing a task.
- Changing task priority and status.
- Searching and filtering tasks.
- Completing and deleting tasks.
- Viewing dashboard progress.

**Demo video link:** To be added after recording and uploading.

## 8. AI-Assisted Development – Code0

Code0 VS Code Extension is the required AI development tool for the assessment.

The initial TaskFlow application scaffold was generated with assistance from Claude AI. The existing application was then reviewed and tested during setup.

Code0 is being used for additional development activities on top of the initial application.

Planned activities include:

1. API development and endpoint improvements.
2. MongoDB connection handling.
3. Debugging and error resolution.
4. Backend code refactoring.
5. API test coverage improvements.

The actual prompts, Code0 contributions, independent verification steps and outcomes are documented in:

`CODE0_DEVELOPMENT_LOG.md`

Only activities actually performed and independently verified will be reported as completed.

## 9. Known Limitations

- The current application does not include user authentication.
- All users share the same task collection.
- Integration tests require a running backend and database.
- Automated frontend tests are not currently included.
- The frontend does not currently provide a dedicated pagination interface.

## 10. Future Enhancements

- User registration and login.
- Personal task lists for different users.
- Task reminders and notifications.
- Calendar-based task management.
- Improved reporting and analytics.
- Automated frontend testing.

## 11. Developer

**Project:** TaskFlow – Task Management System  
**Development Type:** Full Stack Web Application  
**Technology:** MERN Stack  
**Repository:** https://github.com/madhuri-tech-create/TaskFlow

---

*Developed as part of the Frigga Cloud Labs Software Developer Intern technical assessment.*
