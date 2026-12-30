from datetime import datetime, timezone
from bson import ObjectId
from bson.errors import InvalidId

from fastapi import Depends, FastAPI, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware

from .auth import create_access_token, get_current_user, hash_password, require_role, verify_password
from .config import get_settings
from .database import db
from .face_service import FaceService, decode_image
from .models import (
    DepartmentCreate,
    FacultyCreate,
    LoginRequest,
    ManualAttendance,
    SessionCreate,
    StudentCreate,
    SubjectCreate,
)

settings = get_settings()
face_service = FaceService()
app = FastAPI(title="SmartAttend AI", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {"status": "ok", "face_models_ready": face_service.is_ready()}


@app.post("/api/auth/login")
async def login(payload: LoginRequest):
    user = await db.users.find_one({"email": payload.email.lower()})
    if not user or not verify_password(payload.password, user["passwordHash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(str(user["_id"]), user["role"])
    return {
        "accessToken": token,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
        },
    }


@app.post("/api/auth/bootstrap")
async def bootstrap():
    if await db.users.count_documents({"role": "admin"}) == 0:
        admin = {
            "_id": "admin-1",
            "name": "SmartAttend Admin",
            "email": "admin@smartattend.ai",
            "passwordHash": hash_password("Admin@123"),
            "role": "admin",
            "createdAt": datetime.now(timezone.utc),
        }
        await db.users.insert_one(admin)
        return {"created": True, "email": admin["email"], "password": "Admin@123"}
    return {"created": False}


@app.get("/api/dashboard")
async def dashboard(user=Depends(get_current_user)):
    today = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    user_count = await db.users.count_documents({"role": "student"})
    sessions = await db.attendance_sessions.count_documents({"status": "active"})
    present = await db.attendance_records.count_documents({
        "status": {"$in": ["present", "late"]},
        "markedAt": {"$gte": today},
    })
    absent = await db.attendance_records.count_documents({
        "status": "absent",
        "markedAt": {"$gte": today},
    })
    return {
        "totalStudents": user_count,
        "activeSessions": sessions,
        "presentToday": present,
        "absentToday": absent,
        "attendanceRate": round((present / max(present + absent, 1)) * 100, 1),
    }


@app.get("/api/attendance/mine")
async def my_attendance(student=Depends(require_role("student"))):
    records = []
    async for record in db.attendance_records.find({"studentId": str(student["_id"])}).sort("markedAt", -1):
        try:
            session_key = ObjectId(record["sessionId"])
        except (InvalidId, TypeError):
            session_key = record["sessionId"]
        session = await db.attendance_sessions.find_one({"_id": session_key})
        subject = None
        if session:
            subject = await db.subjects.find_one({"_id": session.get("subjectId")})
        records.append({
            "sessionId": record["sessionId"],
            "subject": subject.get("name", "Class session") if subject else "Class session",
            "status": record["status"],
            "markedAt": record.get("markedAt"),
        })
    return records


@app.get("/api/sessions")
async def list_sessions(user=Depends(require_role("admin", "faculty"))):
    query = {} if user["role"] == "admin" else {"facultyId": str(user["_id"])}
    return [
        {**session, "_id": str(session["_id"])}
        async for session in db.attendance_sessions.find(query).sort("createdAt", -1)
    ]


@app.get("/api/sessions/{session_id}/attendance")
async def session_attendance(session_id: str, user=Depends(require_role("admin", "faculty"))):
    records = []
    async for record in db.attendance_records.find({"sessionId": session_id}).sort("markedAt", -1):
        student = await db.users.find_one({"_id": record["studentId"]})
        records.append({
            "studentId": record["studentId"],
            "name": student.get("name", "Unknown student") if student else "Unknown student",
            "rollNumber": student.get("rollNumber", "") if student else "",
            "status": record["status"],
            "markedAt": record.get("markedAt"),
            "source": record.get("source", "manual"),
        })
    return records


@app.get("/api/reports")
async def attendance_reports(user=Depends(require_role("admin", "faculty"))):
    query = {} if user["role"] == "admin" else {"facultyId": str(user["_id"])}
    sessions = [session async for session in db.attendance_sessions.find(query)]
    reports = []
    for session in sessions:
        records = [record async for record in db.attendance_records.find({"sessionId": str(session["_id"])})]
        present = sum(record["status"] in {"present", "late"} for record in records)
        subject = await db.subjects.find_one({"_id": session.get("subjectId")})
        reports.append({
            "sessionId": str(session["_id"]),
            "subject": subject.get("name", "Class session") if subject else "Class session",
            "department": session.get("department", ""),
            "date": session.get("startsAt", ""),
            "present": present,
            "recorded": len(records),
            "attendanceRate": round(present / len(records) * 100, 1) if records else 0,
        })
    return reports


@app.post("/api/students")
async def create_student(payload: StudentCreate, admin=Depends(require_role("admin"))):
    if await db.users.find_one({"email": payload.email.lower()}):
        raise HTTPException(status_code=409, detail="Email already exists")
    student_id = f"student-{await db.users.count_documents({}) + 1}"
    document = payload.model_dump()
    document.update({
        "_id": student_id,
        "email": payload.email.lower(),
        "passwordHash": hash_password(payload.password),
        "role": "student",
        "faceEmbedding": None,
        "createdAt": datetime.now(timezone.utc),
    })
    document.pop("password")
    await db.users.insert_one(document)
    document.pop("passwordHash")
    document["faceRegistered"] = False
    document["_id"] = student_id
    return document


@app.get("/api/students")
async def list_students(user=Depends(require_role("admin", "faculty"))):
    cursor = db.users.find(
        {"role": "student"},
        {"passwordHash": 0, "faceEmbedding": 0},
    ).sort("name", 1)
    return [
        {
            **student,
            "_id": str(student["_id"]),
            "faceRegistered": bool(student.get("faceRegisteredAt")),
        }
        async for student in cursor
    ]


@app.post("/api/faculty")
async def create_faculty(payload: FacultyCreate, admin=Depends(require_role("admin"))):
    faculty_id = f"faculty-{await db.users.count_documents({}) + 1}"
    document = payload.model_dump()
    document.update({
        "_id": faculty_id,
        "email": payload.email.lower(),
        "passwordHash": hash_password(payload.password),
        "role": "faculty",
        "createdAt": datetime.now(timezone.utc),
    })
    document.pop("password")
    await db.users.insert_one(document)
    document.pop("passwordHash")
    return document


@app.get("/api/faculty")
async def list_faculty(admin=Depends(require_role("admin"))):
    cursor = db.users.find({"role": "faculty"}, {"passwordHash": 0}).sort("name", 1)
    return [{**member, "_id": str(member["_id"])} async for member in cursor]


@app.post("/api/departments")
async def create_department(payload: DepartmentCreate, admin=Depends(require_role("admin"))):
    document = payload.model_dump()
    await db.departments.insert_one(document)
    return document


@app.get("/api/departments")
async def list_departments(user=Depends(get_current_user)):
    return [{**item, "_id": str(item["_id"])} async for item in db.departments.find({})]


@app.post("/api/subjects")
async def create_subject(payload: SubjectCreate, admin=Depends(require_role("admin"))):
    document = payload.model_dump()
    document["_id"] = payload.code
    await db.subjects.insert_one(document)
    return document


@app.get("/api/subjects")
async def list_subjects(user=Depends(get_current_user)):
    return [{**item, "_id": str(item["_id"])} async for item in db.subjects.find({})]


@app.post("/api/sessions")
async def create_session(payload: SessionCreate, faculty=Depends(require_role("faculty", "admin"))):
    document = payload.model_dump()
    document.update({
        "facultyId": str(faculty["_id"]),
        "status": "active",
        "createdAt": datetime.now(timezone.utc),
    })
    result = await db.attendance_sessions.insert_one(document)
    document["_id"] = str(result.inserted_id)
    return document


@app.post("/api/attendance/manual")
async def mark_manual(payload: ManualAttendance, sessionId: str, faculty=Depends(require_role("faculty", "admin"))):
    if payload.status not in {"present", "late", "absent"}:
        raise HTTPException(status_code=422, detail="Invalid attendance status")
    record = {
        "sessionId": sessionId,
        "studentId": payload.studentId,
        "status": payload.status,
        "source": "manual",
        "markedBy": str(faculty["_id"]),
        "markedAt": datetime.now(timezone.utc),
    }
    await db.attendance_records.update_one(
        {"sessionId": sessionId, "studentId": payload.studentId},
        {"$set": record},
        upsert=True,
    )
    return record


@app.post("/api/students/{student_id}/face")
async def register_face(student_id: str, image: str = Form(...), admin=Depends(require_role("admin", "faculty"))):
    image_data = decode_image(image)
    if image_data is None:
        raise HTTPException(status_code=400, detail="Invalid image")
    embedding = face_service.detect_and_embed(image_data)
    if embedding is None:
        raise HTTPException(
            status_code=422,
            detail="No clear face found. Use the ONNX models and a bright, front-facing photo.",
        )
    result = await db.users.update_one(
        {"_id": student_id},
        {"$set": {"faceEmbedding": embedding.tolist(), "faceRegisteredAt": datetime.now(timezone.utc)}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"registered": True}


@app.post("/api/attendance/recognize")
async def recognize_attendance(
    sessionId: str = Form(...),
    image: str = Form(...),
    faculty=Depends(require_role("faculty", "admin")),
):
    if not face_service.is_ready():
        raise HTTPException(
            status_code=503,
            detail="YuNet and SFace models are not installed. Run scripts/download_models.py.",
        )
    image_data = decode_image(image)
    if image_data is None:
        raise HTTPException(status_code=400, detail="Invalid image")
    embedding = face_service.detect_and_embed(image_data)
    if embedding is None:
        return {"recognized": False, "reason": "No clear face detected"}

    async for student in db.users.find({"role": "student", "faceEmbedding": {"$ne": None}}):
        if face_service.match(embedding, student["faceEmbedding"]):
            existing = await db.attendance_records.find_one({
                "sessionId": sessionId,
                "studentId": str(student["_id"]),
            })
            if existing:
                return {"recognized": True, "duplicate": True, "studentId": str(student["_id"]), "name": student["name"]}
            record = {
                "sessionId": sessionId,
                "studentId": str(student["_id"]),
                "status": "present",
                "source": "face-recognition",
                "markedAt": datetime.now(timezone.utc),
            }
            await db.attendance_records.insert_one(record)
            return {"recognized": True, "duplicate": False, "studentId": str(student["_id"]), "name": student["name"]}
    return {"recognized": False, "reason": "Unknown student"}
