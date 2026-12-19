# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps users organize their daily work by creating, updating, tracking, searching, and deleting tasks through a clean and user-friendly dashboard.

The application provides task priorities, status tracking, due dates, and dashboard statistics to make task management simple and efficient.
## Features

- Create new tasks with a title and description.
- View all tasks in a dashboard.
- Edit existing task details.
- Delete tasks.
- Set task priority: Low, Medium, or High.
- Track task status: Pending, In Progress, or Completed.
- Assign due dates to tasks.
- Search tasks by title.
- Filter tasks based on their status.
- View dashboard statistics for total, pending, in-progress, and completed tasks.
- Responsive user interface for different screen sizes.
- Backend API with input validation and error handling.
## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- Code0 VS Code Extension
## Project Structure

```text
taskflow-mern/
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                  # Node.js and Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```
## Prerequisites

Before running the project, make sure you have installed:

- Node.js (v20 or later recommended)
- npm
- MongoDB Atlas account
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Gnanu-08/taskflow-mern.git
cd taskflow-mern
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add the following variables:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your own MongoDB Atlas connection string.

### 4. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5001`

### 5. Install frontend dependencies

Open a new Terminal window and run:

```bash
cd taskflow-mern/client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`
## API Documentation

Base URL (local):

`http://localhost:5001/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example: Create a Task

**POST** `/api/tasks`

Request body:

```json
{
  "title": "Complete project",
  "description": "Finish the TaskFlow assessment",
  "priority": "High",
  "status": "Pending"
}
```

### Task Fields

- `title`: Required task title (maximum 100 characters).
- `description`: Optional task description.
- `priority`: Low, Medium, or High.
- `status`: Pending, In Progress, or Completed.
- `dueDate`: Optional due date.

### Response

The API returns JSON responses with success information and task data. Errors are returned with appropriate HTTP status codes.
## Testing

The backend API was manually tested using Postman.

The following operations were tested successfully:

- **Create Task:** Verified that a new task can be created successfully.
- **Get All Tasks:** Verified that all tasks are returned.
- **Get Single Task:** Verified that a task can be retrieved using its ID.
- **Update Task:** Verified that task details and status can be updated.
- **Delete Task:** Verified that a task can be deleted successfully.
- **Invalid Task ID:** Verified that requesting a deleted task returns a 404 Not Found response.

### Validation and Error Handling

- Task title is required.
- Task title cannot exceed 100 characters.
- Priority accepts only Low, Medium, or High.
- Status accepts only Pending, In Progress, or Completed.
- Invalid task IDs and validation errors are handled by backend middleware.

**Note:** These are manual API tests performed using Postman. Automated test coverage has not yet been added.
## Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### Task List
![Task List](screenshots/task-list.png)

### Add Task
![Add Task Form](screenshots/add-task.png)