# Diagrame UML — LOGIXBOX.RO ECU Lab (draw.io)

Diagramele descriu aplicația din acest repository (FastAPI + PostgreSQL + React + Ollama).
Diagramele originale din template au fost mutate în `template-original/`, doar pentru comparație.

| Fișier | Diagrama | Unde se vede în cod |
|---|---|---|
| `01-cazuri-de-utilizare.drawio` | cazuri de utilizare | paginile din `frontend/src/App.jsx` (`/`, `/sarcini`, `/asistent`) și endpoint-urile din `backend/app/routers/` — fiecare caz are endpoint-ul sau funcția scrise sub nume |
| `02-clase.drawio` | clase (pachete `app.models`, `app.schemas`, `app.services.llm`, `app.config`, `app.database`) | `models.py` (`Project`, `Task`, `Comment`, compoziții cu `cascade="all, delete-orphan"`), `schemas.py` (`TaskStatus`), `services/llm.py`, `config.py` |
| `03-stari-modul-ecu.drawio` | stări (`Task.status`) | `ALLOWED_TRANSITIONS` + `check_transition()` în `routers/tasks.py` (400 la tranziție nepermisă); `TRANSITIONS` în `frontend/src/api.js` |
| `04-activitati-tiparire-fisa.drawio` | activități, cu culoare (swimlanes) | `handlePrintReport()` în `TasksPage.jsx` → `api.getComments()` → `list_comments()` în `routers/tasks.py` |
| `05-secventa-analiza-ia.drawio` | secvență (funcționalitatea cu model de limbaj) | `handleExplain()` → `api.explainTask()` → `ai_explain_task()` în `routers/ai.py` → `llm.chat()` → Ollama `/api/chat` |
| `06-componente-si-desfasurare.drawio` | componente (pagina 1) și desfășurare (pagina 2) | structura `frontend/src` și `backend/app`; containerele din `compose.yaml` + Ollama pe gazdă |

## Decizii de modelare (pe scurt)

- **Compoziție** (romb plin) între `Project`–`Task` și `Task`–`Comment`, nu simplă asociere: în cod,
  ștergerea părintelui șterge copiii (`cascade="all, delete-orphan"`, `ondelete="CASCADE"`).
- **«extend»** pentru filtrare și pentru adăugarea unei note: sunt opționale, pornesc doar dacă
  utilizatorul alege un filtru / are jurnalul deschis. **«include»** pentru verificarea tranziției
  și încărcarea notelor: se execută de fiecare dată (`check_transition`, `getComments`).
- **break** în diagrama de secvență pentru 404 (funcția se oprește cu `HTTPException`), **alt** pentru
  răspunsul Ollama vs. `LLMError` → 503.
- Activitățile modelează `catch` din `handlePrintReport`: orice eroare la citirea jurnalului duce la
  `taskComments = []`, iar fișa se tipărește oricum.

## Export PNG

În draw.io: **File → Export as → PNG**, zoom 200%, același nume (ex. `02-clase.png`).
Fișierul `06-…` are 2 pagini (Componente, Desfășurare): exportați fiecare pagină.
