import json
import re
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models import ExtractedEvent
from app.schemas import EventExtractRequest, ExtractedEventResponse
from app.services import llm

router = APIRouter(prefix="/api/events", tags=["Evenimente extrase"])

ALLOWED_CATEGORIES = [
    "sedinta",
    "examen",
    "deadline",
    "eveniment_campus",
    "altele",
]

EXTRACT_EVENT_PROMPT = """Esti un asistent care extrage informatii structurate despre un eveniment sau o sarcina dintr-un mesaj text.
Raspunde DOAR cu un obiect JSON valid, fara text inainte sau dupa JSON, respectand exact aceasta structura:
{
  "title": "titlu scurt si clar (max 15 cuvinte)",
  "event_date": "AAAA-LL-ZZ sau null",
  "event_time": "HH:MM sau null",
  "location": "locatia sau sala, ori null",
  "category": "una dintre: sedinta, examen, deadline, eveniment_campus, altele"
}

Reguli:
- Foloseste doar informatiile prezente explicit in text; nu inventa date sau locatii.
- Daca o informatie lipseste sau este neclara, pune null.
- Daca categoria nu se potriveste exact cu cele permise, foloseste "altele".
- Raspunde in limba romana (fara diacritice nu este obligatoriu, dar pastreaza claritatea).

Exemple:
Text: "Predarea raportului de laborator este pe 2026-12-22 la ora 23:59 pe Teams."
JSON: {"title": "Predare raport laborator", "event_date": "2026-12-22", "event_time": "23:59", "location": "Teams", "category": "deadline"}

Text: "Avem curs de inteligenta artificiala."
JSON: {"title": "Curs inteligenta artificiala", "event_date": null, "event_time": null, "location": null, "category": "eveniment_campus"}
"""


def _normalize_optional_str(value: object, max_len: int) -> str | None:
    if value is None:
        return None
    text = str(value).strip()
    if not text or text.lower() in {"null", "none", "n/a", "necunoscut", "-"}:
        return None
    return text[:max_len]


def _normalize_date(value: object) -> str | None:
    cleaned = _normalize_optional_str(value, 20)
    if not cleaned:
        return None
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", cleaned):
        return cleaned
    return None


def _normalize_time(value: object) -> str | None:
    cleaned = _normalize_optional_str(value, 20)
    if not cleaned:
        return None
    if re.fullmatch(r"\d{2}:\d{2}", cleaned):
        return cleaned
    if re.fullmatch(r"\d{1}:\d{2}", cleaned):
        return f"0{cleaned}"
    return None


def parse_extracted_event(raw_answer: str, fallback_text: str) -> dict | None:
    """Valideaza si normalizeaza raspunsul JSON al modelului; intoarce None daca este invalid."""
    try:
        data = json.loads(raw_answer)
    except json.JSONDecodeError:
        return None

    if not isinstance(data, dict):
        return None

    raw_title = data.get("title")
    title = str(raw_title).strip() if raw_title is not None else ""
    if not title:
        fallback_words = fallback_text.strip().split()
        title = " ".join(fallback_words[:8]) if fallback_words else "Eveniment extras"
    title = title[:200]

    category = str(data.get("category") or "altele").strip().lower()
    if category not in ALLOWED_CATEGORIES:
        category = "altele"

    return {
        "title": title,
        "event_date": _normalize_date(data.get("event_date")),
        "event_time": _normalize_time(data.get("event_time")),
        "location": _normalize_optional_str(data.get("location"), 200),
        "category": category,
    }


@router.post("/extract", response_model=ExtractedEventResponse, status_code=201)
def extract_and_save_event(payload: EventExtractRequest, db: Session = Depends(get_db)):
    messages = [
        {"role": "system", "content": EXTRACT_EVENT_PROMPT},
        {"role": "user", "content": payload.text.strip()},
    ]

    try:
        raw_answer = llm.chat(messages, json_format=True)
    except llm.LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    parsed = parse_extracted_event(raw_answer, payload.text)
    if parsed is None:
        raise HTTPException(
            status_code=502,
            detail="Modelul nu a intors un raspuns JSON valid. Incercati din nou.",
        )

    event = ExtractedEvent(
        source_text=payload.text.strip(),
        title=parsed["title"],
        event_date=parsed["event_date"],
        event_time=parsed["event_time"],
        location=parsed["location"],
        category=parsed["category"],
        model_name=settings.ollama_model,
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("", response_model=list[ExtractedEventResponse])
def list_extracted_events(db: Session = Depends(get_db)):
    stmt = select(ExtractedEvent).order_by(ExtractedEvent.id.desc())
    return list(db.scalars(stmt).all())