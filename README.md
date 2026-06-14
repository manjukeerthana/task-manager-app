# TaskFlow — Task Manager App

A full-stack Task Management application built with React (Vite) and Python (Flask).

## Features

- Create, view, edit, and delete tasks
- Priority levels: Low / Medium / High
- Status tracking: To Do / In Progress / Done
- Filter tasks by status
- Responsive design (mobile-friendly)
- All data persisted via REST API

## Project Structure

```
task-manager/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## How to Run

### Backend (Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs at: **http://localhost:5000**

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks (supports `?status=` filter) |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/:id | Update a task by ID |
| DELETE | /api/tasks/:id | Delete a task by ID |

### Sample Task Object

```json
{
  "id": "uuid-string",
  "title": "Fix login bug",
  "description": "Users can't log in with Google SSO",
  "status": "In Progress",
  "priority": "High"
}
```
