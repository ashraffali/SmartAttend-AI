import asyncio
import os
from pathlib import Path

from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[1] / "backend" / ".env")

MONGO_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DATABASE = os.getenv("MONGODB_DB", "smartattend")
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


async def seed():
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[DATABASE]

    users = [
        {
            "_id": "admin-1",
            "name": "Amelia King",
            "email": "admin@smartattend.ai",
            "passwordHash": pwd_context.hash("Admin@123"),
            "role": "admin",
        },
        {
            "_id": "faculty-1",
            "name": "Dr. Sarah Miller",
            "email": "faculty@smartattend.ai",
            "passwordHash": pwd_context.hash("Faculty@123"),
            "role": "faculty",
            "department": "Computer Science",
        },
        {
            "_id": "student-1",
            "name": "Sharif",
            "email": "student@smartattend.ai",
            "passwordHash": pwd_context.hash("Student@123"),
            "role": "student",
            "rollNumber": "SA24001",
            "department": "Computer Science",
            "faceEmbedding": None,
        },
        {
            "_id": "student-2",
            "name": "Mehar",
            "email": "mehar@smartattend.ai",
            "passwordHash": pwd_context.hash("Student@123"),
            "role": "student",
            "rollNumber": "SA24002",
            "department": "Computer Science",
            "faceEmbedding": None,
        },
        {
            "_id": "student-3",
            "name": "Taslim",
            "email": "taslim@smartattend.ai",
            "passwordHash": pwd_context.hash("Student@123"),
            "role": "student",
            "rollNumber": "SA24003",
            "department": "Computer Science",
            "faceEmbedding": None,
        },
        {
            "_id": "student-4",
            "name": "Sammer",
            "email": "sammer@smartattend.ai",
            "passwordHash": pwd_context.hash("Student@123"),
            "role": "student",
            "rollNumber": "SA24004",
            "department": "Computer Science",
            "faceEmbedding": None,
        },
    ]
    for user in users:
        await db.users.update_one({"_id": user["_id"]}, {"$set": user}, upsert=True)

    departments = [
        {"name": "Computer Science", "code": "CSE"},
        {"name": "Information Technology", "code": "IT"},
        {"name": "Data Science", "code": "DS"},
    ]
    for department in departments:
        await db.departments.update_one({"code": department["code"]}, {"$set": department}, upsert=True)

    subjects = [
        {"name": "Data Structures", "code": "CS-305", "department": "Computer Science", "facultyId": "faculty-1"},
        {"name": "Database Systems", "code": "CS-310", "department": "Information Technology", "facultyId": "faculty-1"},
    ]
    for subject in subjects:
        await db.subjects.update_one({"code": subject["code"]}, {"$set": subject}, upsert=True)

    print("Seeded SmartAttend database")
    client.close()


if __name__ == "__main__":
    asyncio.run(seed())
