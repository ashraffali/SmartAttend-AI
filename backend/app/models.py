from pydantic import BaseModel, Field
from typing import Optional


class LoginRequest(BaseModel):
    email: str
    password: str


class StudentCreate(BaseModel):
    name: str
    email: str
    rollNumber: str
    department: str
    password: str = "Student@123"


class FacultyCreate(BaseModel):
    name: str
    email: str
    department: str
    password: str = "Faculty@123"


class DepartmentCreate(BaseModel):
    name: str
    code: str


class SubjectCreate(BaseModel):
    name: str
    code: str
    department: str
    facultyId: Optional[str] = None


class SessionCreate(BaseModel):
    subjectId: str
    department: str
    startsAt: str
    durationMinutes: int = Field(default=60, ge=15, le=240)


class ManualAttendance(BaseModel):
    studentId: str
    status: str
