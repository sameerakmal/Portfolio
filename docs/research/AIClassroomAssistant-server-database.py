import sqlite3
import json
import logging
import asyncio
from typing import Dict, List, Any, Optional
from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ServerSelectionTimeoutError
from config import settings

logger = logging.getLogger("database")
logging.basicConfig(level=logging.INFO)

# Dual-Mode Database Handler
class Database:
    def __init__(self):
        self.mode = "sqlite" # default fallback
        self.mongo_client: Optional[AsyncIOMotorClient] = None
        self.mongo_db = None
        self.sqlite_conn = None

    async def init_db(self):
        # Try to connect to MongoDB
        try:
            logger.info(f"Attempting to connect to MongoDB at {settings.MONGODB_URI}...")
            self.mongo_client = AsyncIOMotorClient(settings.MONGODB_URI, serverSelectionTimeoutMS=2000)
            # Trigger connection check
            await self.mongo_client.server_info()
            self.mongo_db = self.mongo_client[settings.DATABASE_NAME]
            self.mode = "mongodb"
            logger.info("Connected to MongoDB successfully!")
        except Exception as e:
            logger.warning(f"MongoDB connection failed: {e}. Falling back to SQLite database at {settings.SQLITE_DB_PATH}...")
            self.mode = "sqlite"
            self._init_sqlite()

    def _init_sqlite(self):
        self.sqlite_conn = sqlite3.connect(settings.SQLITE_DB_PATH, check_same_thread=False)
        self.sqlite_conn.row_factory = sqlite3.Row
        cursor = self.sqlite_conn.cursor()
        
        # Create Users table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                hashed_password TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        
        # Create Lectures table
        # Store JSON data fields (images, ocr_result, summary, flashcards, quiz, export_history) as TEXT
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS lectures (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                title TEXT NOT NULL,
                images TEXT NOT NULL,          -- JSON list of image filenames or paths
                processing_status TEXT DEFAULT 'idle',
                error_message TEXT,
                ocr_result TEXT,              -- JSON structure of raw/clean OCR text
                summary TEXT,                 -- JSON with short/detailed summaries
                flashcards TEXT,              -- JSON list of cards
                quiz TEXT,                    -- JSON list of quiz questions
                export_history TEXT,          -- JSON list of exports
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            )
        """)

        # Backfill columns for databases created before processing_status/error_message existed.
        self._ensure_sqlite_column(cursor, "lectures", "processing_status", "TEXT DEFAULT 'idle'")
        self._ensure_sqlite_column(cursor, "lectures", "error_message", "TEXT")

        self.sqlite_conn.commit()
        logger.info("SQLite database tables initialized successfully!")

    def _ensure_sqlite_column(self, cursor, table_name: str, column_name: str, column_definition: str):
        cursor.execute(f"PRAGMA table_info({table_name})")
        existing_columns = {row[1] for row in cursor.fetchall()}
        if column_name not in existing_columns:
            cursor.execute(f"ALTER TABLE {table_name} ADD COLUMN {column_name} {column_definition}")

    # Helper: Convert SQLite row to Dict
    def _row_to_dict(self, row) -> Dict[str, Any]:
        if not row:
            return {}
        d = dict(row)
        # Parse JSON fields
        for field in ["images", "ocr_result", "summary", "flashcards", "quiz", "export_history"]:
            if field in d and d[field]:
                try:
                    d[field] = json.loads(d[field])
                except Exception:
                    pass
        return d

    # --- USER METRICS / CRUD ---
    async def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        if self.mode == "mongodb":
            user = await self.mongo_db.users.find_one({"email": email})
            if user:
                user["id"] = str(user.pop("_id"))
            return user
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
            row = cursor.fetchone()
            return dict(row) if row else None

    async def get_user_by_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        if self.mode == "mongodb":
            try:
                user = await self.mongo_db.users.find_one({"_id": ObjectId(user_id)})
                if user:
                    user["id"] = str(user.pop("_id"))
                return user
            except Exception:
                return None
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
            row = cursor.fetchone()
            return dict(row) if row else None

    async def create_user(self, user_id: str, email: str, hashed_password: str) -> Dict[str, Any]:
        if self.mode == "mongodb":
            user_doc = {
                "_id": ObjectId(user_id) if ObjectId.is_valid(user_id) else ObjectId(),
                "email": email,
                "hashed_password": hashed_password
            }
            await self.mongo_db.users.insert_one(user_doc)
            user_doc["id"] = str(user_doc.pop("_id"))
            return user_doc
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute(
                "INSERT INTO users (id, email, hashed_password) VALUES (?, ?, ?)",
                (user_id, email, hashed_password)
            )
            self.sqlite_conn.commit()
            return {"id": user_id, "email": email, "hashed_password": hashed_password}

    # --- LECTURE CRUD ---
    async def create_lecture(self, user_id: str, title: str, images: List[str] = None) -> Dict[str, Any]:
        images = images or []
        lecture_id = str(ObjectId())
        
        if self.mode == "mongodb":
            lecture_doc = {
                "_id": ObjectId(lecture_id),
                "user_id": user_id,
                "title": title,
                "images": images,
                "ocr_result": None,
                "summary": None,
                "flashcards": [],
                "quiz": [],
                "export_history": [],
                "created_at": asyncio.get_event_loop().time(),
                "updated_at": asyncio.get_event_loop().time()
            }
            await self.mongo_db.lectures.insert_one(lecture_doc)
            lecture_doc["id"] = str(lecture_doc.pop("_id"))
            return lecture_doc
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute(
                """INSERT INTO lectures 
                (id, user_id, title, images, flashcards, quiz, export_history) 
                VALUES (?, ?, ?, ?, ?, ?, ?)""",
                (lecture_id, user_id, title, json.dumps(images), json.dumps([]), json.dumps([]), json.dumps([]))
            )
            self.sqlite_conn.commit()
            return {
                "id": lecture_id,
                "user_id": user_id,
                "title": title,
                "images": images,
                "ocr_result": None,
                "summary": None,
                "flashcards": [],
                "quiz": [],
                "export_history": []
            }

    async def get_lecture(self, lecture_id: str) -> Optional[Dict[str, Any]]:
        if self.mode == "mongodb":
            try:
                lecture = await self.mongo_db.lectures.find_one({"_id": ObjectId(lecture_id)})
                if lecture:
                    lecture["id"] = str(lecture.pop("_id"))
                return lecture
            except Exception:
                return None
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute("SELECT * FROM lectures WHERE id = ?", (lecture_id,))
            row = cursor.fetchone()
            return self._row_to_dict(row) if row else None

    async def update_lecture(self, lecture_id: str, update_data: Dict[str, Any]) -> bool:
        if self.mode == "mongodb":
            try:
                # Remove id from update if present
                update_data.pop("id", None)
                update_data.pop("_id", None)
                result = await self.mongo_db.lectures.update_one(
                    {"_id": ObjectId(lecture_id)},
                    {"$set": update_data}
                )
                return result.modified_count > 0
            except Exception:
                return False
        else:
            # Map update fields to SQLite statement
            fields = []
            values = []
            for k, v in update_data.items():
                if k in ["id", "_id"]:
                    continue
                fields.append(f"{k} = ?")
                if isinstance(v, (dict, list)):
                    values.append(json.dumps(v))
                else:
                    values.append(v)
            if not fields:
                return False
            values.append(lecture_id)
            cursor = self.sqlite_conn.cursor()
            query = f"UPDATE lectures SET {', '.join(fields)}, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
            cursor.execute(query, tuple(values))
            self.sqlite_conn.commit()
            return cursor.rowcount > 0

    async def delete_lecture(self, lecture_id: str) -> bool:
        if self.mode == "mongodb":
            try:
                result = await self.mongo_db.lectures.delete_one({"_id": ObjectId(lecture_id)})
                return result.deleted_count > 0
            except Exception:
                return False
        else:
            cursor = self.sqlite_conn.cursor()
            cursor.execute("DELETE FROM lectures WHERE id = ?", (lecture_id,))
            self.sqlite_conn.commit()
            return cursor.rowcount > 0

    async def list_lectures(self, user_id: str, search: Optional[str] = None) -> List[Dict[str, Any]]:
        if self.mode == "mongodb":
            query = {"user_id": user_id}
            if search:
                query["title"] = {"$regex": search, "$options": "i"}
            cursor = self.mongo_db.lectures.find(query).sort("created_at", -1)
            lectures = []
            async for doc in cursor:
                doc["id"] = str(doc.pop("_id"))
                lectures.append(doc)
            return lectures
        else:
            cursor = self.sqlite_conn.cursor()
            if search:
                cursor.execute(
                    "SELECT * FROM lectures WHERE user_id = ? AND title LIKE ? ORDER BY created_at DESC",
                    (user_id, f"%{search}%")
                )
            else:
                cursor.execute(
                    "SELECT * FROM lectures WHERE user_id = ? ORDER BY created_at DESC",
                    (user_id,)
                )
            rows = cursor.fetchall()
            return [self._row_to_dict(row) for row in rows]

    async def get_dashboard_metrics(self, user_id: str) -> Dict[str, int]:
        lectures = await self.list_lectures(user_id)
        total_images = 0
        total_flashcards = 0
        total_quizzes = 0
        notes_generated = 0
        
        for lec in lectures:
            total_images += len(lec.get("images") or [])
            if lec.get("ocr_result") or lec.get("summary"):
                notes_generated += 1
            total_flashcards += len(lec.get("flashcards") or [])
            total_quizzes += len(lec.get("quiz") or [])
            
        return {
            "total_lectures": len(lectures),
            "total_images": total_images,
            "notes_generated": notes_generated,
            "total_flashcards": total_flashcards,
            "total_quizzes": total_quizzes
        }

db = Database()
