# SmartAttend AI

AI-powered student attendance system built with React, FastAPI, MongoDB Atlas, OpenCV YuNet, and SFace.

## Features

- Admin, faculty, and student JWT login
- Role-based admin, faculty, and student workspaces
- Student and faculty management, including face-profile enrollment
- Department and subject management
- Faculty attendance-session creation
- Webcam-based face recognition and attendance correction
- Duplicate attendance prevention
- Student attendance history and low-attendance guidance
- Session analytics with CSV export
- Responsive desktop and mobile layouts
- Admin tools for faculty, departments, and subjects

The demo account is a UI preview using browser-local state. Database-backed functions require a running
FastAPI backend and MongoDB connection. Face recognition requires the downloaded YuNet and SFace models.
The current image-quality check is not liveness detection; always supervise attendance and correct uncertain
results manually.

The live API includes endpoints for account login, student/faculty/department/subject management, sessions,
manual and face attendance, student attendance history, and session reports. The React demo preview works
without a database but does not persist data.

## Project structure

```text
SmartAttend/
  backend/       FastAPI API, MongoDB integration, and face recognition
  src/           React dashboard
  models/        Downloaded YuNet and SFace ONNX models
  scripts/       Model download and database seed helpers
```

## Local setup

### Windows (recommended)

PowerShell is not required. Open Command Prompt in this folder and run:

```bat
setup.bat
start.bat
```

`setup.bat` verifies Node.js and Python, installs dependencies, creates the backend virtual environment,
and copies `backend\.env.example` to `backend\.env`.

`start.bat` opens the FastAPI and React terminals and launches the frontend in your browser.

### 1. Frontend

```bat
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

### 2. Backend

```bat
cd backend
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
copy .env.example .env
.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Update `backend/.env` with your MongoDB Atlas connection string and a long random JWT secret.

Download AI models:

```bat
.venv\Scripts\python.exe ..\scripts\download_models.py
```

The API documentation is available at `http://localhost:8000/docs`.

Seed demo accounts and sample departments:

```bat
cd ..
backend\.venv\Scripts\python.exe scripts\seed_database.py
```

Demo accounts:

| Role | Email | Password |
|---|---|---|
| Admin | admin@smartattend.ai | Admin@123 |
| Faculty | faculty@smartattend.ai | Faculty@123 |
| Student | student@smartattend.ai | Student@123 |

## Tests

```bat
cd backend
.venv\Scripts\python.exe -m pytest
cd ..
npm run build
```
