"""Run with Python 3. Orders are stored outside the public site directory."""
from datetime import date
import argparse
import admin
import json
import os
import re
import sqlite3
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DATABASE = Path(os.getenv("UNDARGA_DB", Path.home() / ".undarga" / "orders.sqlite3"))
FILES = {"index.html": "text/html; charset=utf-8", "style.css": "text/css",
         "app.js": "text/javascript", "assets/optimh2o.webp": "image/webp",
         "assets/kitchen.webp": "image/webp", "assets/claryum.webp": "image/webp"}

class Handler(BaseHTTPRequestHandler):
    def reply(self, status, content_type, content):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        path = urlsplit(self.path).path.lstrip("/") or "index.html"
        if path.split("/")[0] == "admin":
            return admin.handle(self, DATABASE, "/" + path)
        if path == "config.js":
            self.reply(200, "text/javascript", b'window.ORDER_API="/api/orders";')
        elif path in FILES:
            self.reply(200, FILES[path], (ROOT / path).read_bytes())
        else:
            self.send_error(404)

    def do_POST(self):
        if self.path.startswith("/admin/"):
            return admin.handle(self, DATABASE, self.path)
        if self.path != "/api/orders":
            return self.send_error(404)
        if self.headers.get_content_type() != "application/json":
            return self.send_error(415)
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 4096:
                return self.send_error(413)
            order = json.loads(self.rfile.read(size))
            if not isinstance(order, dict):
                raise ValueError
            key = str(uuid.UUID(order["key"]))
            model = order["model"]
            name = order["customer"].strip()
            address = order["address"].strip()
            visit = order.get("visit", "")
            note = order.get("note", "").strip()
            if not isinstance(visit, str) or len(note) > 400 or (visit and date.fromisoformat(visit) < date.today()):
                raise ValueError
            phone = order["phone"]
            if (model not in ("ro", "cl") or not 2 <= len(name) <= 80 or
                    not 10 <= len(address) <= 300 or not re.fullmatch(r"[0-9]{8}", phone)):
                raise ValueError
        except (KeyError, ValueError, TypeError, AttributeError):
            return self.send_error(400)
        try:
            with sqlite3.connect(DATABASE) as db:
                db.execute("INSERT INTO orders (id,model,name,phone,address,visit,note) VALUES (?,?,?,?,?,?,?) "
                           "ON CONFLICT(id) DO NOTHING", (key, model, name, phone, address, visit, note))
        except sqlite3.Error:
            return self.send_error(503)
        self.reply(201, "application/json", json.dumps({"id":key}).encode())

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--setup-admin", action="store_true")
    args = parser.parse_args()
    DATABASE.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DATABASE) as db:
        db.execute("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, model TEXT, name TEXT, "
                   "phone TEXT, address TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP)")
        columns = {row[1] for row in db.execute("PRAGMA table_info(orders)")}
        for column in ("visit", "note"):
            if column not in columns:
                db.execute(f"ALTER TABLE orders ADD COLUMN {column} TEXT DEFAULT ''")
        admin.initialize(db)
        if args.setup_admin:
            admin.setup(db)
    if args.setup_admin:
        print("Admin password saved.")
        raise SystemExit(0)
    print("Ундарга · http://localhost:8080", flush=True)
    ThreadingHTTPServer(("127.0.0.1", 8080), Handler).serve_forever()
