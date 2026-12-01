"""
Abroad Scholarship - SQLite Database Layer (database/db.py)
Manages schema creation, seed data, secure password hashing, sessions,
saved scholarships, document readiness checklist, and newsletter subscriptions.
"""

import hashlib
import hmac
import json
import os
import secrets
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "database" / "scholarships.db"
SCHOLARSHIPS_JSON_PATH = BASE_DIR / "api" / "scholarships.json"

DEFAULT_CHECKLIST_ITEMS = [
    ("passport", "Valid International Passport", "Validity: Expiry 2030 (Verified)", 1),
    ("transcripts", "Attested Academic Transcripts", "HEC / Notarized Official Copy", 1),
    ("sop", "Statement of Purpose (SOP)", "Targeted 800-Word Essay", 1),
    ("lor", "Letters of Recommendation (x2)", "Professors Confirmed & Signed", 1),
    ("cv", "Standardized Academic CV", "Europass Standard Format", 1),
    ("english", "English Proficiency / MOI Letter", "IELTS 7.0 or University Waiver", 0),
    ("proposal", "Research Proposal Outline", "Required for PhD & Research Master", 0),
]


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def get_connection() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH), timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


def hash_password(password: str, salt: str | None = None) -> str:
    if salt is None:
        salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        120_000,
    ).hex()
    return f"{salt}${digest}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        salt, expected_digest = stored_hash.split("$", 1)
    except ValueError:
        return False
    candidate = hash_password(password, salt).split("$", 1)[1]
    return hmac.compare_digest(candidate, expected_digest)


def init_db() -> None:
    """Create all required tables and seed initial scholarships catalog."""
    with get_connection() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                full_name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                target_country TEXT DEFAULT 'United Kingdom',
                target_degree TEXT DEFAULT 'Master''s Degree',
                field_of_study TEXT DEFAULT 'General',
                auth_provider TEXT NOT NULL DEFAULT 'email',
                google_sub TEXT,
                created_at TEXT NOT NULL,
                last_login TEXT
            );

            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TEXT NOT NULL,
                expires_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS scholarships (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                country TEXT NOT NULL,
                host TEXT NOT NULL,
                official_ministry TEXT,
                funding_type TEXT,
                annual_value_usd INTEGER DEFAULT 0,
                deadline TEXT,
                data_json TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS saved_scholarships (
                user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                scholarship_id TEXT NOT NULL,
                saved_at TEXT NOT NULL,
                PRIMARY KEY (user_id, scholarship_id)
            );

            CREATE TABLE IF NOT EXISTS user_checklist (
                user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                item_key TEXT NOT NULL,
                completed INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (user_id, item_key)
            );

            CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                subscribed_at TEXT NOT NULL
            );
            """
        )

        # Ensure OAuth columns exist on previously created databases
        cols = {r["name"] for r in conn.execute("PRAGMA table_info(users)").fetchall()}
        if "auth_provider" not in cols:
            conn.execute("ALTER TABLE users ADD COLUMN auth_provider TEXT NOT NULL DEFAULT 'email'")
        if "google_sub" not in cols:
            conn.execute("ALTER TABLE users ADD COLUMN google_sub TEXT")

        # Remove legacy seeded sample user if present
        conn.execute("DELETE FROM users WHERE id = 'usr_demo_101' OR email = 'ali.scholar@example.com'")

        # Seed scholarships from api/scholarships.json if empty
        sch_count = conn.execute("SELECT COUNT(*) FROM scholarships").fetchone()[0]
        if sch_count == 0 and SCHOLARSHIPS_JSON_PATH.exists():
            payload = json.loads(SCHOLARSHIPS_JSON_PATH.read_text(encoding="utf-8"))
            for item in payload.get("scholarships", []):
                conn.execute(
                    """
                    INSERT OR IGNORE INTO scholarships
                    (id, title, country, host, official_ministry, funding_type, annual_value_usd, deadline, data_json)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        item["id"],
                        item["title"],
                        item["country"],
                        item["host"],
                        item.get("officialMinistry") or item.get("host"),
                        item.get("fundingType", "Fully Funded"),
                        int(item.get("annualValueUSD", 0) or 0),
                        item.get("deadline", ""),
                        json.dumps(item, ensure_ascii=False),
                    ),
                )

        conn.commit()


def seed_user_checklist(conn: sqlite3.Connection, user_id: str, defaults_completed: bool = False) -> None:
    now = utc_now_iso()
    for key, _title, _sub, default_done in DEFAULT_CHECKLIST_ITEMS:
        done = default_done if defaults_completed else 0
        conn.execute(
            """
            INSERT OR IGNORE INTO user_checklist (user_id, item_key, completed, updated_at)
            VALUES (?, ?, ?, ?)
            """,
            (user_id, key, done, now),
        )


def serialize_user(row: sqlite3.Row) -> dict:
    keys = row.keys()
    return {
        "id": row["id"],
        "fullName": row["full_name"],
        "email": row["email"],
        "targetCountry": row["target_country"],
        "targetDegree": row["target_degree"],
        "fieldOfStudy": row["field_of_study"],
        "authProvider": row["auth_provider"] if "auth_provider" in keys else "email",
        "createdAt": row["created_at"],
        "lastLogin": row["last_login"],
    }


def register_user(full_name: str, email: str, password: str, target_country: str = "United Kingdom",
                  target_degree: str = "Master's Degree", field_of_study: str = "General") -> dict:
    clean_name = (full_name or "").strip()
    clean_email = (email or "").strip().lower()

    if len(clean_name) < 2:
        return {"success": False, "message": "Please enter your full name (at least 2 characters)."}
    if not clean_email or "@" not in clean_email or "." not in clean_email.split("@")[-1]:
        return {"success": False, "message": "Please enter a valid email address."}
    if not password or len(password) < 6:
        return {"success": False, "message": "Password must be at least 6 characters long."}

    with get_connection() as conn:
        existing = conn.execute("SELECT id FROM users WHERE email = ?", (clean_email,)).fetchone()
        if existing:
            return {
                "success": False,
                "isExistingUser": True,
                "message": "An account with this email already exists. Please log in.",
            }

        user_id = f"usr_{int(datetime.now(timezone.utc).timestamp() * 1000)}_{secrets.token_hex(2)}"
        now = utc_now_iso()
        conn.execute(
            """
            INSERT INTO users
            (id, full_name, email, password_hash, target_country, target_degree, field_of_study, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user_id,
                clean_name,
                clean_email,
                hash_password(password),
                target_country or "United Kingdom",
                target_degree or "Master's Degree",
                field_of_study or "General",
                now,
            ),
        )
        # Starter saved grant and checklist for new students
        conn.execute(
            "INSERT OR IGNORE INTO saved_scholarships (user_id, scholarship_id, saved_at) VALUES (?, ?, ?)",
            (user_id, "chevening-uk-2026", now),
        )
        seed_user_checklist(conn, user_id, defaults_completed=False)
        row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        conn.commit()

    return {"success": True, "user": serialize_user(row)}


def _create_session(conn: sqlite3.Connection, user_id: str) -> str:
    now_dt = datetime.now(timezone.utc)
    now = now_dt.isoformat()
    expires = (now_dt + timedelta(days=14)).isoformat()
    token = secrets.token_urlsafe(32)
    conn.execute("UPDATE users SET last_login = ? WHERE id = ?", (now, user_id))
    conn.execute(
        "INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)",
        (token, user_id, now, expires),
    )
    return token


def login_user(email: str, password: str) -> dict:
    clean_email = (email or "").strip().lower()
    if not clean_email:
        return {"success": False, "message": "Please enter your email address."}
    if not password:
        return {"success": False, "message": "Please enter your password."}

    with get_connection() as conn:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (clean_email,)).fetchone()
        if not row:
            return {
                "success": False,
                "notRegistered": True,
                "message": "No account found with this email. Please register first.",
            }
        if not row["password_hash"] or not verify_password(password, row["password_hash"]):
            auth_provider = row["auth_provider"] if "auth_provider" in row.keys() else "email"
            if auth_provider == "google" and not row["password_hash"]:
                return {
                    "success": False,
                    "message": "This account uses Google Sign-In. Please click 'Continue with Google' below.",
                }
            return {"success": False, "message": "Incorrect password. Please verify and try again."}

        token = _create_session(conn, row["id"])

        saved_rows = conn.execute(
            "SELECT scholarship_id FROM saved_scholarships WHERE user_id = ? ORDER BY saved_at DESC",
            (row["id"],),
        ).fetchall()
        updated_row = conn.execute("SELECT * FROM users WHERE id = ?", (row["id"],)).fetchone()
        conn.commit()

    return {
        "success": True,
        "token": token,
        "user": serialize_user(updated_row),
        "savedScholarshipIds": [r["scholarship_id"] for r in saved_rows],
    }


def login_or_register_google_user(email: str, full_name: str, google_sub: str) -> dict:
    """Authenticate or create a student account verified by Google OAuth."""
    clean_email = (email or "").strip().lower()
    clean_name = (full_name or "").strip() or clean_email.split("@")[0]
    if not clean_email:
        return {"success": False, "message": "Google account did not return an email address."}

    now = utc_now_iso()
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (clean_email,)).fetchone()
        if row:
            conn.execute(
                "UPDATE users SET google_sub = COALESCE(google_sub, ?), full_name = COALESCE(NULLIF(full_name, ''), ?) WHERE id = ?",
                (google_sub, clean_name, row["id"]),
            )
            user_id = row["id"]
        else:
            user_id = f"usr_{int(datetime.now(timezone.utc).timestamp() * 1000)}_{secrets.token_hex(2)}"
            conn.execute(
                """
                INSERT INTO users
                (id, full_name, email, password_hash, target_country, target_degree, field_of_study, auth_provider, google_sub, created_at)
                VALUES (?, ?, ?, '', 'United Kingdom', 'Master''s Degree', 'General', 'google', ?, ?)
                """,
                (user_id, clean_name, clean_email, google_sub, now),
            )
            seed_user_checklist(conn, user_id, defaults_completed=False)

        token = _create_session(conn, user_id)
        updated_row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        conn.commit()

    return {"success": True, "token": token, "user": serialize_user(updated_row)}


def logout_session(token: str | None) -> None:
    if not token:
        return
    with get_connection() as conn:
        conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
        conn.commit()


def get_user_by_token(token: str | None) -> dict | None:
    if not token:
        return None
    with get_connection() as conn:
        row = conn.execute(
            """
            SELECT u.*, s.expires_at
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
        if not row:
            return None
        if row["expires_at"] < utc_now_iso():
            conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
            conn.commit()
            return None
        return serialize_user(row)


def get_all_scholarships() -> list[dict]:
    with get_connection() as conn:
        rows = conn.execute("SELECT data_json FROM scholarships ORDER BY deadline ASC").fetchall()
    return [json.loads(r["data_json"]) for r in rows]


def get_user_dashboard_data(user_id: str) -> dict | None:
    with get_connection() as conn:
        user_row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        if not user_row:
            return None

        saved_rows = conn.execute(
            """
            SELECT s.data_json, sv.saved_at
            FROM saved_scholarships sv
            JOIN scholarships s ON s.id = sv.scholarship_id
            WHERE sv.user_id = ?
            ORDER BY sv.saved_at DESC
            """,
            (user_id,),
        ).fetchall()

        seed_user_checklist(conn, user_id, defaults_completed=False)
        checklist_rows = conn.execute(
            "SELECT item_key, completed, updated_at FROM user_checklist WHERE user_id = ?",
            (user_id,),
        ).fetchall()
        conn.commit()

    checklist_map = {r["item_key"]: bool(r["completed"]) for r in checklist_rows}
    checklist = [
        {
            "key": key,
            "title": title,
            "subtitle": subtitle,
            "completed": checklist_map.get(key, False),
        }
        for key, title, subtitle, _default in DEFAULT_CHECKLIST_ITEMS
    ]
    saved_scholarships = [json.loads(r["data_json"]) for r in saved_rows]

    return {
        "user": serialize_user(user_row),
        "savedScholarshipIds": [s["id"] for s in saved_scholarships],
        "savedScholarships": saved_scholarships,
        "checklist": checklist,
    }


def toggle_saved_scholarship(user_id: str, scholarship_id: str) -> dict:
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT 1 FROM saved_scholarships WHERE user_id = ? AND scholarship_id = ?",
            (user_id, scholarship_id),
        ).fetchone()
        if existing:
            conn.execute(
                "DELETE FROM saved_scholarships WHERE user_id = ? AND scholarship_id = ?",
                (user_id, scholarship_id),
            )
            saved = False
        else:
            conn.execute(
                "INSERT INTO saved_scholarships (user_id, scholarship_id, saved_at) VALUES (?, ?, ?)",
                (user_id, scholarship_id, utc_now_iso()),
            )
            saved = True

        rows = conn.execute(
            "SELECT scholarship_id FROM saved_scholarships WHERE user_id = ? ORDER BY saved_at DESC",
            (user_id,),
        ).fetchall()
        conn.commit()

    return {"saved": saved, "savedScholarshipIds": [r["scholarship_id"] for r in rows]}


def toggle_checklist_item(user_id: str, item_key: str, completed: bool) -> dict:
    valid_keys = {k for k, *_ in DEFAULT_CHECKLIST_ITEMS}
    if item_key not in valid_keys:
        return {"success": False, "message": "Invalid checklist item."}
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO user_checklist (user_id, item_key, completed, updated_at)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(user_id, item_key) DO UPDATE SET
              completed = excluded.completed,
              updated_at = excluded.updated_at
            """,
            (user_id, item_key, 1 if completed else 0, utc_now_iso()),
        )
        conn.commit()
    return {"success": True, "itemKey": item_key, "completed": bool(completed)}


def subscribe_newsletter(email: str) -> dict:
    clean_email = (email or "").strip().lower()
    if not clean_email or "@" not in clean_email:
        return {"success": False, "message": "Please enter a valid email address."}
    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO newsletter_subscribers (email, subscribed_at) VALUES (?, ?)",
            (clean_email, utc_now_iso()),
        )
        conn.commit()
    return {"success": True, "email": clean_email}


def get_health_stats() -> dict:
    with get_connection() as conn:
        users_count = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
        scholarships_count = conn.execute("SELECT COUNT(*) FROM scholarships").fetchone()[0]
        sessions_count = conn.execute("SELECT COUNT(*) FROM sessions").fetchone()[0]
    return {
        "ok": True,
        "database": str(DB_PATH.name),
        "usersCount": users_count,
        "scholarshipsCount": scholarships_count,
        "activeSessions": sessions_count,
    }


def list_users_summary() -> list[dict]:
    with get_connection() as conn:
        rows = conn.execute(
            """
            SELECT u.id, u.full_name, u.email, u.target_country, u.target_degree, u.last_login,
                   (SELECT COUNT(*) FROM saved_scholarships sv WHERE sv.user_id = u.id) AS saved_count
            FROM users u
            ORDER BY u.created_at DESC
            """
        ).fetchall()
    return [dict(r) for r in rows]


if __name__ == "__main__":
    init_db()
    print("SQLite database ready:", DB_PATH)
    print("Stats:", get_health_stats())
    print("Registered users:")
    for u in list_users_summary():
        print(f" - {u['full_name']} ({u['email']}) | {u['target_degree']} -> {u['target_country']} | Saved: {u['saved_count']} | Last login: {u['last_login']}")

