# SmartAttend AI

[View the project on GitHub](https://github.com/ashraffali/SmartAttend-AI)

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

## 2. Abstract

SmartAttend AI is an intelligent attendance management system designed to automate traditional attendance
using artificial intelligence and facial recognition technology.

The system captures student faces through a laptop webcam or external USB camera and uses computer vision
to detect and recognize enrolled students. After recognition, attendance records are stored in MongoDB
with the date, time, subject, and session information.

The platform provides separate dashboards for administrators, faculty members, and students. Administrators
can manage students, faculty, departments, and subjects. Faculty members can create attendance sessions,
monitor face recognition, and review attendance records. Students can view their attendance percentage,
subject-wise attendance, and attendance history.

The main objective is to reduce manual work, improve attendance management efficiency, and provide
attendance reports through a user-friendly web application.

## 3. Problem statement

Traditional attendance systems depend on manual registers or basic digital entry methods. These methods
consume classroom time, can introduce data-entry errors, and make attendance tracking difficult.

SmartAttend AI addresses these problems with an AI-powered face recognition system that automates attendance
recording and provides centralized attendance management.

## 4. Objectives

1. Develop an automated attendance management system.
2. Implement face detection and recognition using AI.
3. Reduce manual attendance recording.
4. Prevent duplicate attendance entries within a session.
5. Provide separate dashboards for administrators, faculty, and students.
6. Generate attendance reports and analytics.
7. Maintain secure student and faculty information.
8. Support laptop and external USB webcams.

## 5. Main modules

### Module 1: Admin dashboard

- Manage students and faculty.
- Manage departments and subjects.
- View attendance records.
- Generate reports.
- Monitor system activity.

### Module 2: Faculty dashboard

- Create attendance sessions.
- Start webcam attendance.
- View recognized students.
- Manually correct attendance.
- Download attendance reports.

### Module 3: Student dashboard

- View attendance percentage.
- Check subject-wise attendance.
- View attendance history.
- Get low-attendance guidance.

### Module 4: AI face recognition

- Enroll student face data with consent.
- Detect faces through a webcam.
- Compare faces with enrolled student data.
- Match face embeddings.
- Check for duplicate attendance.
- Allow manual review of uncertain results.

The current image-quality check is not liveness detection; see [Limitations](#11-limitations).

### Module 5: Reports and analytics

- Daily and monthly attendance.
- Subject-wise reports.
- Student attendance summaries.
- CSV export for session reports.

## 6. Technology stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Python, FastAPI |
| Database | MongoDB Atlas |
| Face detection | OpenCV, YuNet |
| Face recognition | OpenCV, SFace |
| AI model format | ONNX |
| Authentication | JWT |
| Charts | Recharts |
| API testing | Postman |
| Development | Visual Studio Code |
| Version control | Git, GitHub |

## 7. System architecture

### System workflow

1. An administrator registers students and faculty.
2. Student face enrollment is completed with informed consent.
3. Faculty creates an attendance session.
4. A webcam captures a student's face.
5. The AI detects and compares the face with enrolled face data.
6. The recognition result is presented for attendance processing.
7. Attendance is saved in MongoDB.
8. Students and faculty can view attendance records.
9. Administrators can generate reports.

## 8. Database collections

The MongoDB database uses the following collections:

- `users` — login credentials and roles.
- `students` — student details.
- `faculty` — faculty details.
- `departments` — department information.
- `subjects` — subject information.
- `sessions` — attendance session details.
- `attendance` — attendance records.
- `face_embeddings` — protected face-recognition data.

## 9. Software and hardware requirements

### Software requirements

- Windows 10 or Windows 11.
- Visual Studio Code.
- Python 3.11.
- Node.js and npm.
- MongoDB Atlas account.
- Modern web browser.
- Postman.

### Hardware requirements

- Laptop or desktop computer.
- 8 GB RAM recommended.
- Laptop webcam or external USB webcam.
- Internet connection for MongoDB Atlas access.

## 10. Advantages

- Reduces manual attendance work.
- Saves classroom time.
- Provides centralized records.
- Supports attendance analytics.
- Makes student attendance accessible.
- Helps faculty monitor attendance.
- Supports multiple user roles.

## 11. Limitations

- Recognition accuracy depends on lighting and camera quality.
- Face coverings and major appearance changes may affect recognition.
- Face matching alone does not guarantee a person's identity.
- The current image-quality check is not liveness detection; spoof resistance requires additional validation.
- Internet access is needed for MongoDB Atlas connectivity.

## 12. Future enhancements

- Mobile application integration.
- Advanced liveness detection.
- Multiple classroom camera support.
- Email and SMS notifications.
- Advanced attendance prediction.
- Integration with college ERP systems.
- Cloud-based deployment.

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow, testing requirements, and pull request expectations.
