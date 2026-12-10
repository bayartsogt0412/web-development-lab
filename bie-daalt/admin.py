"""Local administrator console for Undarga."""
import getpass
import hashlib
import hmac
import secrets
import sqlite3
import time
from html import escape
from http.cookies import CookieError, SimpleCookie
from urllib.parse import parse_qs

STATES = ("Шинэ", "Баталгаажсан", "Суурилуулсан", "Цуцалсан")
MODELS = {"ro": "Aquasana OptimH₂O", "cl": "Aquasana Claryum"}
COOKIE = "undarga_session"
STYLE = """
*{box-sizing:border-box}body{margin:0;background:#f5f6ef;color:#163b34;font:16px/1.5 system-ui}
main{max-width:900px;margin:auto;padding:32px 18px}header,article,section{padding:20px;background:white;border-radius:14px;margin:12px 0}
h1,h2,p{margin:0 0 10px}h2{font-size:1.15rem}header,form.row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
button,input,select{font:inherit;padding:8px 12px;border:1px solid #8ba59d;border-radius:7px}
button{background:#154c40;color:white;cursor:pointer}article{overflow-wrap:anywhere}label{display:block}
"""

def digest(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600000)

def initialize(db):
    db.execute("CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY CHECK(id=1), salt BLOB, hash BLOB)")
    db.execute("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, csrf TEXT, expires INTEGER)")
    db.execute("CREATE TABLE IF NOT EXISTS login_attempts (at INTEGER)")
    if "status" not in {r[1] for r in db.execute("PRAGMA table_info(orders)")}:
        db.execute("ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'Шинэ'")

def setup(db):
    password = getpass.getpass("Admin password (12+ characters): ")
    if len(password) < 12 or password != getpass.getpass("Confirm password: "):
        raise SystemExit("Passwords must match and contain at least 12 characters.")
    salt = secrets.token_bytes(16)
    db.execute("INSERT OR REPLACE INTO admin VALUES (1,?,?)", (salt, digest(password,salt)))
    db.execute("DELETE FROM sessions")
    db.execute("DELETE FROM login_attempts")

def page(h, body, status=200):
    data = (f'<!doctype html><html lang="mn"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ундарга · Админ</title><style>{STYLE}</style><main>{body}</main></html>').encode()
    h.reply(status, "text/html; charset=utf-8", data)

def redirect(h, cookie=None):
    h.send_response(303)
    h.send_header("Location", "/admin")
    h.send_header("Cache-Control", "no-store")
    if cookie is not None:
        age = 3600 if cookie else 0
        h.send_header("Set-Cookie", f"{COOKIE}={cookie}; Path=/admin; Max-Age={age}; HttpOnly; SameSite=Strict")
    h.end_headers()

def handle(h, database, path):
    if h.headers.get("Host") not in ("localhost:8080","127.0.0.1:8080"):
        return h.send_error(403)
    form = {}
    if h.command == "POST":
        if h.headers.get("Origin") != "http://" + h.headers["Host"]:
            return h.send_error(403)
        if h.headers.get_content_type() != "application/x-www-form-urlencoded":
            return h.send_error(415)
        try:
            size = int(h.headers.get("Content-Length", 0))
            if not 0 < size <= 8192:
                return h.send_error(413)
            form = {k:v[0] for k,v in parse_qs(h.rfile.read(size).decode(), max_num_fields=4).items()}
        except ValueError:
            return h.send_error(400)
    cookies = SimpleCookie()
    try:
        cookies.load(h.headers.get("Cookie", ""))
    except CookieError:
        pass
    token = cookies[COOKIE].value if COOKIE in cookies else ""
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    now = int(time.time())
    with sqlite3.connect(database) as db:
        db.row_factory = sqlite3.Row
        if path == "/admin/login" and h.command == "POST":
            db.execute("DELETE FROM login_attempts WHERE at <= ?", (now-300,))
            if db.execute("SELECT count(*) FROM login_attempts").fetchone()[0] >= 8:
                return page(h, "Таван минутын дараа дахин оролдоно уу.", 429)
            admin = db.execute("SELECT * FROM admin").fetchone()
            if not admin or not hmac.compare_digest(admin["hash"], digest(form.get("password",""), admin["salt"])):
                db.execute("INSERT INTO login_attempts VALUES (?)",(now,))
                return page(h,'Нууц үг буруу. <a href="/admin">Дахин нэвтрэх</a>',401)
            db.execute("DELETE FROM login_attempts")
            db.execute("DELETE FROM sessions WHERE expires<=? OR token=?", (now, token_hash))
            new = secrets.token_urlsafe(32)
            db.execute("INSERT INTO sessions VALUES (?,?,?)",(hashlib.sha256(new.encode()).hexdigest(),secrets.token_hex(24),now+3600))
            db.commit()
            return redirect(h,new)
        session = db.execute("SELECT csrf FROM sessions WHERE token=? AND expires>?",(token_hash,now)).fetchone()
        if path in ("/admin","/admin/") and h.command == "GET" and not session:
            return page(h,'<section><h1>Ундарга · Админ</h1><form method="post" action="/admin/login"><label>Нууц үг <input type="password" name="password" autocomplete="current-password" required></label><p></p><button>Нэвтрэх</button></form></section>')
        if not session:
            return h.send_error(401)
        csrf = session["csrf"]
        hidden = f'<input type="hidden" name="csrf" value="{csrf}">'
        if h.command == "POST":
            if not secrets.compare_digest(form.get("csrf","").encode(),csrf.encode()):
                return h.send_error(403)
            if path == "/admin/logout":
                db.execute("DELETE FROM sessions WHERE token=?", (token_hash,))
                db.commit()
                return redirect(h,"")
            if path == "/admin/status" and form.get("status") in STATES:
                changed = db.execute("UPDATE orders SET status=? WHERE id=?", (form["status"],form.get("id","")))
                if not changed.rowcount:
                    return h.send_error(404)
                db.commit()
                return redirect(h)
            return h.send_error(400)
        if path not in ("/admin","/admin/"):
            return h.send_error(404)
        cards = []
        for row in db.execute("SELECT * FROM orders ORDER BY created DESC,rowid DESC"):
            r = {k:escape(str(row[k] or "")) for k in row.keys()}
            options = "".join(f'<option{" selected" if s==r["status"] else ""}>{s}</option>' for s in STATES)
            cards.append(f"""<article><h2>{r['name']} · {r['phone']}</h2>
<p>{MODELS.get(r['model'],r['model'])} · {r['address']}</p>
<p>Суурилуулах өдөр · {r['visit'] or 'Товлоогүй'}</p><p>{r['note']}</p>
<small>Бүртгэсэн · {r['created']} UTC</small>
<form class="row" method="post" action="/admin/status">{hidden}<input type="hidden" name="id" value="{r['id']}">
<label>Төлөв <select name="status">{options}</select></label><button>Хадгалах</button></form></article>""")
        page(h,f'<header><h1>Захиалга ({len(cards)})</h1><form action="/admin/logout" method="post">{hidden}<button>Гарах</button></form></header>' + ("".join(cards) or "<section>Одоогоор захиалга алга.</section>"))
