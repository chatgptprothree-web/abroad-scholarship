"""
Abroad Scholarship - Full-Stack Web & SQLite REST API Server (server.py)
Serves the frontend static site and REST endpoints backed by database/scholarships.db.

Usage:
    python server.py
    python server.py --port 8000
    python server.py --users
"""

import argparse
import http.cookies
import json
import os
import secrets
import time
import urllib.error
import urllib.parse
import urllib.request
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from database import db

BASE_DIR = Path(__file__).resolve().parent
SESSION_COOKIE_NAME = "abroad_session"
GOOGLE_OAUTH_STATES: dict[str, tuple[str, float]] = {}


def get_google_oauth_config() -> tuple[str, str]:
    client_id = os.environ.get("GOOGLE_CLIENT_ID", "").strip()
    client_secret = os.environ.get("GOOGLE_CLIENT_SECRET", "").strip()
    return client_id, client_secret


class AbroadRequestHandler(SimpleHTTPRequestHandler):
    """Serves static portal assets and SQLite-backed JSON API routes."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _get_base_url(self) -> str:
        env_base = os.environ.get("BASE_URL", "").strip().rstrip("/")
        if env_base:
            return env_base
        host = self.headers.get("Host") or "localhost:8000"
        proto = self.headers.get("X-Forwarded-Proto") or "http"
        return f"{proto}://{host}"

    def _send_redirect(self, location: str, cookies: list[str] | None = None) -> None:
        self.send_response(HTTPStatus.FOUND)
        self.send_header("Location", location)
        if cookies:
            for c in cookies:
                self.send_header("Set-Cookie", c)
        self.end_headers()

    def _read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except json.JSONDecodeError:
            return {}

    def _send_json(self, status: int, payload: dict, cookies: list[str] | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if cookies:
            for c in cookies:
                self.send_header("Set-Cookie", c)
        self.end_headers()
        self.wfile.write(body)

    def _get_session_token(self) -> str | None:
        auth_header = self.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            return auth_header[7:].strip()

        cookie_header = self.headers.get("Cookie", "")
        if cookie_header:
            parsed = http.cookies.SimpleCookie()
            parsed.load(cookie_header)
            morsel = parsed.get(SESSION_COOKIE_NAME)
            if morsel:
                return morsel.value
        return None

    def _is_blocked_path(self, url_path: str) -> bool:
        clean = url_path.lstrip("/").lower()
        return (
            clean.startswith("database/")
            or clean.endswith(".py")
            or clean.endswith(".db")
            or clean.endswith(".db-wal")
            or clean.endswith(".db-shm")
            or clean.startswith("__pycache__/")
        )

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if self._is_blocked_path(path):
            self.send_error(HTTPStatus.FORBIDDEN, "Access denied")
            return

        if path == "/api/health":
            client_id, client_secret = get_google_oauth_config()
            self._send_json(
                HTTPStatus.OK,
                {
                    **db.get_health_stats(),
                    "googleOAuthConfigured": bool(client_id and client_secret),
                },
            )
            return

        if path == "/api/auth/google/config":
            client_id, client_secret = get_google_oauth_config()
            self._send_json(
                HTTPStatus.OK,
                {
                    "configured": bool(client_id and client_secret),
                    "redirectUri": f"{self._get_base_url()}/auth/google/callback",
                },
            )
            return

        if path == "/auth/google/start":
            client_id, client_secret = get_google_oauth_config()
            qs = parse_qs(parsed.query)
            mode = (qs.get("mode", ["login"])[0] or "login").lower()
            fallback_page = "/signup.html" if mode == "signup" else "/login.html"
            if not client_id or not client_secret:
                msg = urllib.parse.quote(
                    "Google OAuth is not configured on this server yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET."
                )
                self._send_redirect(f"{fallback_page}?oauth_error={msg}")
                return

            state = secrets.token_urlsafe(24)
            now = time.time()
            # Prune expired OAuth states
            for k in [k for k, (_m, exp) in GOOGLE_OAUTH_STATES.items() if exp < now]:
                GOOGLE_OAUTH_STATES.pop(k, None)
            GOOGLE_OAUTH_STATES[state] = (mode, now + 600)

            redirect_uri = f"{self._get_base_url()}/auth/google/callback"
            params = urllib.parse.urlencode(
                {
                    "client_id": client_id,
                    "redirect_uri": redirect_uri,
                    "response_type": "code",
                    "scope": "openid email profile",
                    "state": state,
                    "prompt": "select_account",
                }
            )
            self._send_redirect(f"https://accounts.google.com/o/oauth2/v2/auth?{params}")
            return

        if path == "/auth/google/callback":
            qs = parse_qs(parsed.query)
            state = qs.get("state", [""])[0]
            code = qs.get("code", [""])[0]
            error = qs.get("error", [""])[0]
            saved_state = GOOGLE_OAUTH_STATES.pop(state, None)
            mode = saved_state[0] if saved_state else "login"
            fallback_page = "/signup.html" if mode == "signup" else "/login.html"

            if error or not code or not saved_state or saved_state[1] < time.time():
                msg = urllib.parse.quote("Google sign-in was cancelled or expired. Please try again.")
                self._send_redirect(f"{fallback_page}?oauth_error={msg}")
                return

            client_id, client_secret = get_google_oauth_config()
            redirect_uri = f"{self._get_base_url()}/auth/google/callback"
            try:
                token_payload = urllib.parse.urlencode(
                    {
                        "code": code,
                        "client_id": client_id,
                        "client_secret": client_secret,
                        "redirect_uri": redirect_uri,
                        "grant_type": "authorization_code",
                    }
                ).encode("utf-8")
                token_req = urllib.request.Request(
                    "https://oauth2.googleapis.com/token",
                    data=token_payload,
                    headers={"Content-Type": "application/x-www-form-urlencoded"},
                    method="POST",
                )
                with urllib.request.urlopen(token_req, timeout=15) as resp:
                    token_data = json.loads(resp.read().decode("utf-8"))

                access_token = token_data.get("access_token")
                if not access_token:
                    raise ValueError("Missing access token from Google")

                info_req = urllib.request.Request(
                    "https://openidconnect.googleapis.com/v1/userinfo",
                    headers={"Authorization": f"Bearer {access_token}"},
                )
                with urllib.request.urlopen(info_req, timeout=15) as resp:
                    profile = json.loads(resp.read().decode("utf-8"))

                result = db.login_or_register_google_user(
                    email=profile.get("email", ""),
                    full_name=profile.get("name", ""),
                    google_sub=profile.get("sub", ""),
                )
                if not result.get("success"):
                    raise ValueError(result.get("message", "Google sign-in failed"))

                cookie = (
                    f"{SESSION_COOKIE_NAME}={result['token']}; Path=/; HttpOnly; SameSite=Lax; Max-Age=1209600"
                )
                self._send_redirect("/dashboard.html", cookies=[cookie])
                return
            except Exception as exc:
                msg = urllib.parse.quote(f"Google sign-in failed: {exc}")
                self._send_redirect(f"{fallback_page}?oauth_error={msg}")
                return

        if path == "/api/scholarships":
            items = db.get_all_scholarships()
            self._send_json(
                HTTPStatus.OK,
                {
                    "source": "SQLite Database (database/scholarships.db)",
                    "count": len(items),
                    "scholarships": items,
                },
            )
            return

        if path == "/api/auth/me":
            token = self._get_session_token()
            user = db.get_user_by_token(token)
            if not user:
                self._send_json(HTTPStatus.UNAUTHORIZED, {"authenticated": False, "user": None})
                return
            dash = db.get_user_dashboard_data(user["id"])
            self._send_json(
                HTTPStatus.OK,
                {
                    "authenticated": True,
                    "user": user,
                    "savedScholarshipIds": dash["savedScholarshipIds"] if dash else [],
                },
            )
            return

        if path == "/api/user/dashboard":
            token = self._get_session_token()
            user = db.get_user_by_token(token)
            if not user:
                self._send_json(HTTPStatus.UNAUTHORIZED, {"authenticated": False, "message": "Please sign in first."})
                return
            dash = db.get_user_dashboard_data(user["id"])
            self._send_json(HTTPStatus.OK, {"authenticated": True, **dash})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        body = self._read_json_body()

        if path == "/api/auth/register":
            result = db.register_user(
                full_name=body.get("fullName", ""),
                email=body.get("email", ""),
                password=body.get("password", ""),
                target_country=body.get("targetCountry", "United Kingdom"),
                target_degree=body.get("targetDegree", "Master's Degree"),
                field_of_study=body.get("fieldOfStudy", "General"),
            )
            status = HTTPStatus.CREATED if result.get("success") else HTTPStatus.BAD_REQUEST
            self._send_json(status, result)
            return

        if path == "/api/auth/login":
            result = db.login_user(body.get("email", ""), body.get("password", ""))
            if not result.get("success"):
                self._send_json(HTTPStatus.UNAUTHORIZED, result)
                return
            cookie = (
                f"{SESSION_COOKIE_NAME}={result['token']}; Path=/; HttpOnly; SameSite=Lax; Max-Age=1209600"
            )
            self._send_json(HTTPStatus.OK, result, cookies=[cookie])
            return

        if path == "/api/auth/logout":
            token = self._get_session_token()
            db.logout_session(token)
            clear_cookie = f"{SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
            self._send_json(HTTPStatus.OK, {"success": True}, cookies=[clear_cookie])
            return

        if path == "/api/user/saved/toggle":
            token = self._get_session_token()
            user = db.get_user_by_token(token)
            if not user:
                self._send_json(HTTPStatus.UNAUTHORIZED, {"success": False, "message": "Not authenticated."})
                return
            scholarship_id = (body.get("scholarshipId") or "").strip()
            if not scholarship_id:
                self._send_json(HTTPStatus.BAD_REQUEST, {"success": False, "message": "Missing scholarshipId."})
                return
            res = db.toggle_saved_scholarship(user["id"], scholarship_id)
            self._send_json(HTTPStatus.OK, {"success": True, **res})
            return

        if path == "/api/user/checklist/toggle":
            token = self._get_session_token()
            user = db.get_user_by_token(token)
            if not user:
                self._send_json(HTTPStatus.UNAUTHORIZED, {"success": False, "message": "Not authenticated."})
                return
            item_key = (body.get("itemKey") or "").strip()
            completed = bool(body.get("completed", False))
            res = db.toggle_checklist_item(user["id"], item_key, completed)
            status = HTTPStatus.OK if res.get("success") else HTTPStatus.BAD_REQUEST
            self._send_json(status, res)
            return

        if path == "/api/newsletter":
            res = db.subscribe_newsletter(body.get("email", ""))
            status = HTTPStatus.OK if res.get("success") else HTTPStatus.BAD_REQUEST
            self._send_json(status, res)
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": "API endpoint not found"})


def main():
    parser = argparse.ArgumentParser(description="Abroad Scholarship SQLite Server")
    default_port = int(os.environ.get("PORT", 8000))
    default_host = os.environ.get("HOST") or ("0.0.0.0" if os.environ.get("PORT") else "127.0.0.1")
    parser.add_argument("--host", default=default_host)
    parser.add_argument("--port", type=int, default=default_port)
    parser.add_argument("--users", action="store_true", help="Print registered users in database and exit")
    args = parser.parse_args()

    db.init_db()

    if args.users:
        print("Database:", db.DB_PATH)
        for u in db.list_users_summary():
            print(
                f" - {u['full_name']} <{u['email']}> | {u['target_degree']} ({u['target_country']}) "
                f"| Saved: {u['saved_count']} | Last Login: {u['last_login'] or 'Never'}"
            )
        return

    server = ThreadingHTTPServer((args.host, args.port), AbroadRequestHandler)
    print(f"Abroad Scholarship live server running at http://{args.host}:{args.port}")
    print(f"SQLite Database: {db.DB_PATH}")
    print(f"Student Dashboard URL: http://localhost:{args.port}/dashboard.html")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.server_close()


if __name__ == "__main__":
    main()

