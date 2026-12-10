import json
import re
from pydantic import ValidationError

from app.schemas import JobExtractResponse
from app.services.llm import LLMError, chat

SYSTEM_PROMPT = """Esti un extractor strict de date din anunturi de angajare.
Raspunde EXCLUSIV cu un obiect JSON valid, fara explicatii suplimentare.

Reguli stricte pentru campuri:
- "rol": titlul postului (string sau null)
- "companie": numele companiei angajatoare (string sau null). Pune null daca numele companiei nu este mentionat explicit. NU pune tehnologii, orase sau nume de echipe/departamente (ex: "our Professional Services team", "our engineering team").
- "tehnologii": lista de tehnologii, limbaje de programare, framework-uri, protocoale si unelte mentionate (lista de string-uri; NU include limbi straine umane aici)
- "limbi_straine": lista limbilor straine umane cerute sau mentionate pentru comunicare (ex: ["Engleza", "Franceza"] sau ["English", "French"]). Daca nu este mentionata nicio limba, pune []. NU include limbaje de programare (Java, SQL etc.).
- "tip_program": una dintre valorile "full-time", "part-time", "internship", "necunoscut"
- "mod_lucru": una dintre valorile "onsite", "hybrid", "remote", "necunoscut"
- "responsabilitati": lista scurta (max 6-8 puncte) cu responsabilitatile principale sau sarcinile concrete de la job (ex: "Develop, maintain, and document software components based on functional and technical specifications"). Pune [] daca nu sunt mentionate.
- "experienta_ani": numar intreg JSON (integer, EX: 3, FARA ghilimele si FARA semnul "+", niciodata "3+" sau "3 ani") reprezentand numarul minim de ani de experienta totala ceruti in text (cauta expresii ca "Minimum X years", "at least X years", "X+ years", "minim X ani").
  Reguli pentru "experienta_ani":
  - Returneaza STRICT un numar intreg (ex: 0, 1, 3, 5), NU string (nu pune "3+" sau "3 ani").
  - Verifica tot textul (inclusiv sectiunea Who You Are / Profile / Requirements), chiar daca in titlu scrie "Junior" sau "Middle".
  - Daca sunt mentionate doua praguri (ex: "Minimum 2 years of overall IT experience, including at least 1 year in Java"), alege experienta minima generala/totala (2).
  - Daca nu este mentionat niciun numar de ani nicaieri in anunt, pune 0.
- "salariu_mentionat": boolean JSON strict (true sau false, FARA ghilimele si FARA null).
  Pune true DOAR daca este mentionata explicit remuneratia/salariul candidatului (o suma concreta sau un interval salarial pentru post).
  Pune false daca:
  - sunt mentionate doar beneficii (tichete de masa, asigurare medicala, bonusuri nespecificate);
  - apar sume care reprezinta cifra de afaceri/veniturile companiei (ex: "revenues of €22.1 billion");
  - scrie doar "salariu motivant" sau "se discuta la interviu".
"""


def _normalize_parsed(data: object) -> object:
    if not isinstance(data, dict):
        return data

    # Normalizare companie (evita denumiri generice de echipa cand nu exista firma)
    comp = data.get("companie")
    if isinstance(comp, str):
        comp_clean = comp.strip()
        low_comp = comp_clean.lower()
        if (
            not comp_clean
            or low_comp in ("null", "none", "n/a", "nespecificat", "necunoscut")
            or low_comp.startswith("our ")
            or ("team" in low_comp and len(comp_clean.split()) <= 5)
        ):
            data["companie"] = None
        else:
            data["companie"] = comp_clean

    # Normalizare experienta_ani (daca vine ca string gen "3+" sau "2 ani", extrage primul intreg)
    exp = data.get("experienta_ani")
    if isinstance(exp, str):
        match = re.search(r"\d+", exp)
        data["experienta_ani"] = int(match.group()) if match else 0
    elif exp is None or isinstance(exp, bool):
        data["experienta_ani"] = 0

    # Normalizare boolean
    val = data.get("salariu_mentionat")
    if isinstance(val, str):
        low = val.strip().lower()
        if low in ("true", "da", "yes", "1"):
            data["salariu_mentionat"] = True
        elif low in ("false", "nu", "no", "0"):
            data["salariu_mentionat"] = False
    elif val is None and "salariu_mentionat" in data:
        data["salariu_mentionat"] = False

    # Normalizare liste daca modelul intoarce null
    for list_field in ("tehnologii", "limbi_straine", "responsabilitati"):
        if data.get(list_field) is None:
            data[list_field] = []

    # Normalizare tip_program la valorile permise de Literal
    allowed_programs = {"full-time", "part-time", "internship", "necunoscut"}
    program_aliases = {
        "full time": "full-time",
        "full_time": "full-time",
        "fulltime": "full-time",
        "part time": "part-time",
        "part_time": "part-time",
        "parttime": "part-time",
        "intern": "internship",
    }
    tp = data.get("tip_program")
    if tp is None:
        data["tip_program"] = "necunoscut"
    elif isinstance(tp, str):
        cleaned = tp.strip().lower()
        cleaned = program_aliases.get(cleaned, cleaned)
        data["tip_program"] = cleaned if cleaned in allowed_programs else "necunoscut"

    # Normalizare mod_lucru la valorile permise de Literal
    allowed_modes = {"remote", "hybrid", "onsite", "necunoscut"}
    mode_aliases = {
        "on-site": "onsite",
        "on site": "onsite",
        "birou": "onsite",
        "la birou": "onsite",
        "hibrid": "hybrid",
    }
    ml = data.get("mod_lucru")
    if ml is None:
        data["mod_lucru"] = "necunoscut"
    elif isinstance(ml, str):
        cleaned_mode = ml.strip().lower()
        cleaned_mode = mode_aliases.get(cleaned_mode, cleaned_mode)
        data["mod_lucru"] = cleaned_mode if cleaned_mode in allowed_modes else "necunoscut"

    return data


def extract_job(job_text: str) -> JobExtractResponse:
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": job_text},
    ]

    raw_response = chat(messages=messages, json_format=True)

    try:
        parsed = json.loads(raw_response)
    except json.JSONDecodeError as exc:
        raise LLMError(f"Modelul a întors un răspuns care nu este JSON valid: {raw_response}") from exc

    parsed = _normalize_parsed(parsed)

    try:
        return JobExtractResponse.model_validate(parsed)
    except ValidationError as exc:
        err = exc.errors()[0]
        loc = ".".join(str(x) for x in err.get("loc", []))
        raise LLMError(
            f"Răspunsul JSON nu respectă schema cerută ({loc}): {err['msg']}"
        ) from exc
