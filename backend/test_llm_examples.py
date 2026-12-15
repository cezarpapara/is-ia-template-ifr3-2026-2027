"""Script de testare pentru integrarea LLM (Ollama) in aplicatia IS+IA.

Ruleaza 10 cazuri de test:
- 7 cazuri functionale pe cel putin 2 modele diferite
- 3 cazuri limita / erori (mesaj gol 422, model inexistent 503, sarcina inexistenta 404)
"""

import json
import os
import sys
import time
from pathlib import Path
import httpx

BASE_URL = os.getenv("API_URL", "http://localhost:8000")
TIMEOUT = 120.0

MODEL_A = "qwen2.5-coder:1.5b"
MODEL_B = "qwen2.5:1.5b"


def get_tests():
    return [
        {
            "id": 1,
            "type": "Chat Functional",
            "model": MODEL_A,
            "endpoint": "/api/ai/chat",
            "payload": {
                "message": "Ce este o cheie primara intr-o baza de date relationala?",
                "model": MODEL_A,
            },
            "expected_status": 200,
            "validate": lambda r: r.json().get("model") == MODEL_A and len(r.json().get("answer", "").strip()) > 10,
        },
        {
            "id": 2,
            "type": "Chat Functional",
            "model": MODEL_B,
            "endpoint": "/api/ai/chat",
            "payload": {
                "message": "Explica diferenta dintre o diagrama de clase si una de secventa UML.",
                "model": MODEL_B,
            },
            "expected_status": 200,
            "validate": lambda r: r.json().get("model") == MODEL_B and len(r.json().get("answer", "").strip()) > 10,
        },
        {
            "id": 3,
            "type": "Chat Functional (System Prompt)",
            "model": MODEL_A,
            "endpoint": "/api/ai/chat",
            "payload": {
                "message": "Cum optimizez o interogare SQL lenta?",
                "system": "Raspunde punctual in 3 idei in limba romana.",
                "model": MODEL_A,
            },
            "expected_status": 200,
            "validate": lambda r: r.json().get("model") == MODEL_A and len(r.json().get("answer", "").strip()) > 10,
        },
        {
            "id": 4,
            "type": "Chat Functional",
            "model": MODEL_B,
            "endpoint": "/api/ai/chat",
            "payload": {
                "message": "Care sunt avantajele utilizarii Docker in dezvoltare?",
                "model": MODEL_B,
            },
            "expected_status": 200,
            "validate": lambda r: r.json().get("model") == MODEL_B and len(r.json().get("answer", "").strip()) > 10,
        },
        {
            "id": 5,
            "type": "Subtasks Functional",
            "model": MODEL_A,
            "endpoint": "/api/ai/tasks/1/subtasks",
            "payload": {"model": MODEL_A},
            "expected_status": 200,
            "validate": lambda r: (
                r.json().get("task_id") == 1
                and r.json().get("model") == MODEL_A
                and isinstance(r.json().get("subtasks"), list)
                and len(r.json()["subtasks"]) >= 1
            ),
        },
        {
            "id": 6,
            "type": "Subtasks Functional",
            "model": MODEL_B,
            "endpoint": "/api/ai/tasks/2/subtasks",
            "payload": {"model": MODEL_B},
            "expected_status": 200,
            "validate": lambda r: (
                r.json().get("task_id") == 2
                and r.json().get("model") == MODEL_B
                and isinstance(r.json().get("subtasks"), list)
                and len(r.json()["subtasks"]) >= 1
            ),
        },
        {
            "id": 7,
            "type": "Subtasks Functional",
            "model": MODEL_A,
            "endpoint": "/api/ai/tasks/4/subtasks",
            "payload": {"model": MODEL_A},
            "expected_status": 200,
            "validate": lambda r: (
                r.json().get("task_id") == 4
                and r.json().get("model") == MODEL_A
                and isinstance(r.json().get("subtasks"), list)
                and len(r.json()["subtasks"]) >= 1
            ),
        },
        {
            "id": 8,
            "type": "Eroare validare (mesaj gol)",
            "model": MODEL_A,
            "endpoint": "/api/ai/chat",
            "payload": {"message": "    ", "model": MODEL_A},
            "expected_status": 422,
            "validate": lambda r: r.status_code == 422,
        },
        {
            "id": 9,
            "type": "Eroare model inexistent",


def run_tests():
    print(f"Pornire teste LLM catre {BASE_URL}...")
    client = httpx.Client(base_url=BASE_URL, timeout=TIMEOUT)

    try:
        status_res = client.get("/api/ai/status")
        print(f"Status AI: {status_res.status_code} -> {status_res.json()}")
    except Exception as exc:
        print(f"Eroare conectare la backend ({BASE_URL}): {exc}")
        sys.exit(1)

    tests = get_tests()
    results = []

    for test in tests:
        t_id = test["id"]
        t_type = test["type"]
        model = test["model"]
        endpoint = test["endpoint"]
        payload = test["payload"]
        exp_status = test["expected_status"]

        if "message" in payload:
            raw_msg = payload["message"]
            input_desc = f'message: "{raw_msg[:35]}..."' if len(raw_msg) > 35 else f'message: "{raw_msg}"'
        else:
            input_desc = f"taskId din URL ({endpoint})"

        print(f"\n--- Rulare Test {t_id}/10: {t_type} [{model}] ---")
        start_time = time.time()
        try:
            response = client.post(endpoint, json=payload)
            elapsed = time.time() - start_time
            status_code = response.status_code

            is_valid = status_code == exp_status and test["validate"](response)
            validation_str = "SUCCES" if is_valid else "ESEC"

            try:
                res_json = response.json()
                if "answer" in res_json:
                    ans = res_json["answer"].replace("\n", " ").strip()
                    summary = f'Raspuns ({res_json.get("model")}): "{ans[:60]}..."'
                elif "subtasks" in res_json:
                    subs = res_json["subtasks"]
                    summary = f'Model {res_json.get("model")}, {len(subs)} subsarcini: {subs[:2]}'
                elif "detail" in res_json:
                    summary = f'Eroare detail: {res_json["detail"]}'
                else:
                    summary = str(res_json)[:60]
            except Exception:
                summary = response.text[:60]

        except Exception as exc:
            elapsed = time.time() - start_time
            status_code = "ERR"
            validation_str = "ESEC"
            summary = f"Exceptie client: {exc}"

        print(f"Status HTTP: {status_code} (Asteptat: {exp_status}) | Timp: {elapsed:.2f}s | Validare: {validation_str}")
        print(f"Rezultat: {summary}")

        results.append({
            "nr": t_id,
            "tip": t_type,
            "model": model,
            "input": input_desc,
            "cod_http": status_code,
            "timp": f"{elapsed:.2f}s",
            "validare": validation_str,
            "rezultat": summary,
        })

    generate_markdown_report(results)


def generate_markdown_report(results: list[dict]):
    current_dir = Path(__file__).resolve().parent
    docs_dir = current_dir.parent / "docs"
    docs_dir.mkdir(parents=True, exist_ok=True)
    report_path = docs_dir / "TEST_RESULTS.md"

    passed_count = sum(1 for r in results if r["validare"] == "SUCCES")
    total_count = len(results)

    lines = [
        "# Rezultate Testare Modele LLM (Ollama)",
        "",
        f"- **Data rularii:** {time.strftime('%Y-%m-%d %H:%M:%S')}",
        f"- **Backend testat:** `{BASE_URL}`",
        f"- **Modele testate:** `{MODEL_A}`, `{MODEL_B}`, precum si test cu model inexistent",
        f"- **Rata de succes:** {passed_count}/{total_count} teste trecute cu succes ({passed_count/total_count*100:.1f}%)",
        "",
        "## Tabel Centralizator Cazuri de Test",
        "",
        "| Nr. | Tip test | Model | Input | Cod HTTP | Timp răspuns | Validare | Rezultat obținut |",
        "|---|---|---|---|---|---|---|---|",
    ]

    for r in results:
        input_clean = r["input"].replace("|", "\\|")
        res_clean = r["rezultat"].replace("|", "\\|").replace("\n", " ")
        lines.append(
            f"| {r['nr']} | {r['tip']} | `{r['model']}` | {input_clean} | {r['cod_http']} | {r['timp']} | **{r['validare']}** | {res_clean} |"
        )

    lines.extend([
        "",
        "## Descrierea Cazurilor de Test",
        "",
        f"1. **Test 1 (Chat Functional):** Întrebare tehnică despre baze de date adresată primului model (`{MODEL_A}`). Validează generarea unui răspuns coerent.",
        f"2. **Test 2 (Chat Functional):** Întrebare teoretică de modelare UML adresată celui de-al doilea model (`{MODEL_B}`). Validează comutarea dinamică a modelului în cerere.",
        f"3. **Test 3 (Chat Functional cu System Prompt):** Întrebare despre optimizare SQL cu `system` prompt configurat explicit pe `{MODEL_A}`.",
        f"4. **Test 4 (Chat Functional):** Întrebare despre tehnologii de containerizare adresată modelului `{MODEL_B}`.",
        f"5. **Test 5 (Subtasks Functional):** Propunere de 3-5 subsarcini structurate pentru o sarcină existentă (ID 1) folosind modelul `{MODEL_A}`.",
        f"6. **Test 6 (Subtasks Functional):** Propunere de subsarcini pentru o altă sarcină (ID 2) folosind modelul `{MODEL_B}`.",
        f"7. **Test 7 (Subtasks Functional):** Propunere de subsarcini pentru sarcina ID 4 folosind modelul `{MODEL_A}`.",
        "8. **Test 8 (Limită - Mesaj Gol):** Validare FastAPI/Pydantic la trimiterea unui mesaj format doar din spații albe către `/api/ai/chat`. Se verifică returnarea codului HTTP 422.",
        "9. **Test 9 (Limită - Model Inexistent):** Trimiterea unei cereri către un model necunoscut (`model-inexistent:99b`). Se verifică interceptarea și returnarea codului HTTP 503 cu mesaj descriptiv.",
        "10. **Test 10 (Limită - Sarcina Inexistentă):** Solicitare de subsarcini pentru un task ID inexistent (99999). Se verifică returnarea codului HTTP 404.",
    ])

    report_content = "\n".join(lines) + "\n"
    report_path.write_text(report_content, encoding="utf-8")
    print(f"\nRaportul a fost salvat cu succes in: {report_path}")


if __name__ == "__main__":
    run_tests()

            "model": "model-inexistent:99b",
            "endpoint": "/api/ai/chat",
            "payload": {"message": "Test cu model inexistent", "model": "model-inexistent:99b"},
            "expected_status": 503,
            "validate": lambda r: r.status_code == 503 and "nu este descarcat" in r.json().get("detail", ""),
        },
        {
            "id": 10,
            "type": "Eroare sarcina inexistenta",
            "model": MODEL_B,
            "endpoint": "/api/ai/tasks/99999/subtasks",
            "payload": {"model": MODEL_B},
            "expected_status": 404,
            "validate": lambda r: r.status_code == 404 and "nu exista" in r.json().get("detail", ""),
        },
    ]
