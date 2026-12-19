# TaskFlow – MERN Stack Task Management System

**Plan it. Track it. Finish it.**

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize daily tasks, manage priorities, track deadlines and monitor progress through a simple dashboard.

This project was developed as part of the **Frigga Cloud Labs Software Developer Intern Technical Assessment**.

---

## 1. Key Features

- **Dashboard:** Displays overall task progress, completed tasks, pending tasks and priority statistics.
- **Task Management:** Create, view, update and delete tasks.
- **Task Completion:** Mark tasks as completed and reopen them when required.
- **Status Management:** Organize tasks into To Do, In Progress and Completed.
- **Priority Management:** Assign Low, Medium or High priority.
- **Search:** Search tasks using their title.
- **Filtering:** Filter tasks according to status and priority.
- **Sorting:** Organize tasks using available sorting options.
- **Due Dates:** Assign deadlines to tasks.
- **Validation:** Validate task information before saving.
- **Error Handling:** Handle invalid requests and application errors.
- **Responsive Interface:** Simple and clean light-theme interface.

## 2. Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API |
| Testing | Node.js Built-in Test Runner |
| Development Tools | VS Code, Git, GitHub, Code0 |

## 3. System Architecture

TaskFlow follows a three-layer architecture.

```text
       React Frontend
         (Port 5173)
              |
       REST API Requests
              |
       Express Backend
         (Port 5000)
              |
           Mongoose
              |
           MongoDB
```

### Project Folder Structure

```text
taskflow/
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
├── docs/
│   └── screenshots/
├── CODE0_DEVELOPMENT_LOG.md
├── INTERVIEW_NOTES.md
├── package.json
└── README.md
```

## 4. Application Setup and Installation

### Prerequisites

Install the following:
- Node.js (LTS version)
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code
- Git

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

Example:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, use your own connection string.

**Security:** Never upload `.env` files, database passwords or credentials to GitHub.

### Step 4: Run the Application

Start the frontend and backend:

```powershell
npm run dev
```

Open the application in your browser:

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
| DELETE | `/api/tasks/:id` | Delete a specific task |
| DELETE | `/api/tasks/completed` | Delete all completed tasks |

## 6. Testing and Verification

The backend includes API integration tests using the Node.js built-in test runner.

### Run Tests

Make sure the backend and database are running, then open another terminal:

```powershell
cd server
npm test
```

### Recorded Testing Result

**9 backend tests passed with 0 failures.**

The tests covered:

1. Backend health check and database connection.
2. Task creation and default values.
3. Input validation.
4. Invalid and unknown task IDs.
5. Complete CRUD and task completion workflow.
6. Task search, filtering and sorting.
7. Dashboard statistics.
8. Unknown API route handling.
9. Deletion of all completed tasks.

### Manual Frontend Verification

The following operations were manually verified:

- Creating a new task.
- Editing task information.
- Changing task priority.
- Marking a task as completed.
- Deleting a task.
- Searching for a task.
- Filtering tasks by priority.

MongoDB connection logging and graceful shutdown were also tested independently.

## 7. Screenshots and Demo Video

### Application Screenshots

Screenshots of the actual TaskFlow application are available in:

`docs/screenshots/`

They include the dashboard, task creation, search and filtering, task editing and task completion.

### Demo Video

**[Watch TaskFlow Demo Video](https://drive.google.com/file/d/1YHyUD6fO4hBZXJFH0x3uE-wCR1FS_xOz/view?usp=drive_link)**

The video demonstrates the dashboard and task management workflow, including creating, editing, searching, filtering, completing and deleting tasks.

## 8. AI-Assisted Development – Code0

Code0 VS Code Extension was used as an AI development tool during the technical assessment.

The initial TaskFlow application scaffold was generated with assistance from Claude AI.

Code0 was used for additional development activities, including:

- Understanding the existing application structure.
- API development and improvements.
- MongoDB connection lifecycle logging.
- Backend testing and verification.

The actual Code0 prompts, contributions, independent verification steps and outcomes are documented in `CODE0_DEVELOPMENT_LOG.md`.

Only activities actually performed and independently verified are reported as completed.

## 9. Known Limitations

- The application does not currently include user authentication.
- All users share the same task collection.
- Integration tests require a running backend and database.
- Automated frontend tests are not currently included.
- A dedicated pagination interface is not currently included.

## 10. Future Enhancements

- User registration and login.
- Personal task lists for different users.
- Task reminders and notifications.
- Calendar-based task management.
- Improved reporting and analytics.
- Automated frontend testing.

## 11. Developer and Repository

**Project:** TaskFlow – Task Management System

**Development Type:** Full Stack Web Application

**Technology:** MERN Stack

**GitHub Repository:**  
https://github.com/madhuri-tech-create/TaskFlow

**Demo Video:**  
https://drive.google.com/file/d/1YHyUD6fO4hBZXJFH0x3uE-wCR1FS_xOz/view?usp=drive_link

---

Developed as part of the **Frigga Cloud Labs Software Developer Intern Technical Assessment**.