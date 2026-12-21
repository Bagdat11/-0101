import json
import os
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path
from typing import List

from fastapi import FastAPI, File, Form, Request, UploadFile
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "invite.json"
PHOTOS_DIR = BASE_DIR / "static" / "photos"

DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
PHOTOS_DIR.mkdir(parents=True, exist_ok=True)

TELEGRAM_BOT_TOKEN = os.getenv("TG_BOT_TOKEN", "8607713042:AAGSVXFF21lYlNedoV4AX1-xJBmeWE3K4wQ")
TELEGRAM_CHAT_ID = os.getenv("TG_CHAT_ID", "2075083659")

app = FastAPI()
app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

DEFAULT_DATA = {
    "name": "Жібек",
    "room1_title": "Сәлем, Жібек! 👋",
    "room1_text": "Бұл шағын 3D галереяны сен үшін арнайы жасадым. Ішіндегі бөлмелерді аралап көрші.",
    "room2_title": "Кездесуге шақыру",
    "room2_text": "Жібек, осы демалыста бірге уақыт өткізейік пе? Барасың ба?",
    "room3_title": "Қайда барайық?",
    "room3_text": "Екеуінің бірін таңда: коньки тебу ме, әлде боулинг ойнау ма?",
    "photos": [
        "/static/photos/1.jpg",
        "/static/photos/2.jpg",
        "/static/photos/3.jpg",
        "/static/photos/4.jpg",
        "/static/photos/5.jpg",
        "/static/photos/6.jpg",
    ],
}


class AnswerPayload(BaseModel):
    step: str
    choice: str


def save_invite(payload: dict) -> None:
    DATA_FILE.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


def load_invite() -> dict:
    if not DATA_FILE.exists():
        save_invite(DEFAULT_DATA)
        return dict(DEFAULT_DATA)
    raw = DATA_FILE.read_text(encoding="utf-8").strip()
    if not raw:
        save_invite(DEFAULT_DATA)
        return dict(DEFAULT_DATA)
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        save_invite(DEFAULT_DATA)
        return dict(DEFAULT_DATA)


def send_telegram(text: str) -> tuple[bool, str]:
    if not TELEGRAM_BOT_TOKEN or "ОСында" in TELEGRAM_BOT_TOKEN:
        return False, "token_missing"
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    data = urllib.parse.urlencode({"chat_id": TELEGRAM_CHAT_ID, "text": text}).encode("utf-8")
    req = urllib.request.Request(url, data=data)
    try:
        with urllib.request.urlopen(req, timeout=6) as resp:
            return resp.status == 200, "ok"
    except Exception as e:
        return False, str(e)


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    invite = load_invite()
    return templates.TemplateResponse(request=request, name="gift.html", context={"invite": invite})


@app.post("/api/answer")
async def api_answer(payload: AnswerPayload):
    invite = load_invite()
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    name = invite.get("name", "Жібек")
    msg = (
        f"💌 {name} жауап берді\n"
        f"• Бөлім: {payload.step}\n"
        f"• Таңдау: {payload.choice}\n"
        f"• Уақыты: {now}"
    )
    sent, detail = send_telegram(msg)
    return JSONResponse({"ok": True, "telegram_sent": sent, "detail": detail})


@app.get("/edit", response_class=HTMLResponse)
async def edit_page(request: Request):
    invite = load_invite()
    return templates.TemplateResponse(request=request, name="edit.html", context={"invite": invite})


@app.post("/edit")
async def edit_save(
    name: str = Form(...),
    room1_title: str = Form(...),
    room1_text: str = Form(...),
    room2_title: str = Form(...),
    room2_text: str = Form(...),
    room3_title: str = Form(...),
    room3_text: str = Form(...),
    photos: List[UploadFile] = File(default=[]),
):
    invite = load_invite()
    invite.update(
        {
            "name": name.strip() or "Жібек",
            "room1_title": room1_title.strip(),
            "room1_text": room1_text.strip(),
            "room2_title": room2_title.strip(),
            "room2_text": room2_text.strip(),
            "room3_title": room3_title.strip(),
            "room3_text": room3_text.strip(),
        }
    )

    saved_urls = list(invite.get("photos", DEFAULT_DATA["photos"]))
    for idx, upload in enumerate(photos[:6]):
        if upload and upload.filename:
            ext = Path(upload.filename).suffix.lower() or ".jpg"
            filename = f"{idx + 1}{ext}"
            (PHOTOS_DIR / filename).write_bytes(await upload.read())
            url = f"/static/photos/{filename}"
            if idx < len(saved_urls):
                saved_urls[idx] = url
            else:
                saved_urls.append(url)

    invite["photos"] = saved_urls
    save_invite(invite)
    return RedirectResponse(url="/", status_code=303)