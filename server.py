# -*- coding: utf-8 -*-
"""
Directless Showcase — server with REAL AI chat.

Serves the static showcase (index.html + app/) AND exposes /api/chat,
which proxies to an LLM provider. Provider-agnostic: Ollama (local) now,
OpenAI / Gemini later — switching is ONE line (PROVIDER below).

Why stdlib only: no pip installs, runs anywhere Python runs.

Run:
    cd prototype
    python server.py            # -> http://localhost:8091/index.html

Endpoints:
    GET  /            -> index.html (static showcase)
    GET  /api/health  -> {"ok": true, "provider": "...", "model": "..."}
    POST /api/chat    -> {"reply": "..."}   body: {"messages":[...], "language":"uk"}
"""
import json
import os
import urllib.request
import urllib.error
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

PORT = 8091
ROOT = os.path.dirname(os.path.abspath(__file__))  # WEBSITE/

# ─────────────────────────────────────────────────────────────
# PROVIDER CONFIG — switch here (one line) to change the AI backend.
# All three speak the OpenAI-compatible /chat/completions format,
# so the same request code works for all of them.
# ─────────────────────────────────────────────────────────────
PROVIDER = "ollama"   # "ollama" | "openai" | "gemini"

PROVIDERS = {
    # Local, free, offline. Ollama's OpenAI-compatible endpoint.
    "ollama": {
        "base_url": "http://localhost:11434/v1",
        "api_key": "ollama",
        "model": "llama3",
    },
    # To use: set env OPENAI_API_KEY, then PROVIDER = "openai".
    "openai": {
        "base_url": "https://api.openai.com/v1",
        "api_key": os.environ.get("OPENAI_API_KEY", ""),
        "model": "gpt-4o",
    },
    # To use: set env GEMINI_API_KEY, then PROVIDER = "gemini".
    "gemini": {
        "base_url": "https://generativelanguage.googleapis.com/v1beta/openai",
        "api_key": os.environ.get("GEMINI_API_KEY", ""),
        "model": "gemini-1.5-flash",
    },
}

MAX_TOKENS = 320
TEMPERATURE = 0.7

# ─────────────────────────────────────────────────────────────
# SYSTEM PROMPT — the company context the model is "trained" on.
# Built from ONE_PAGER.md, BRAND_VOICE.md, PRICING.md (the canonical docs).
# The model answers in the user's language (uk / en / pl).
# ─────────────────────────────────────────────────────────────
SYSTEM_PROMPT = """Ти — AI-асистент Directless, компанії, що будує цифрові системи для локального бізнесу (салони краси, тату-студії, бари/паби, барбершопи).

ЩО РОБИТЬ DIRECTLESS:
- Повноцінні Telegram-боти: запис, заявки, FAQ, нагадування, база клієнтів, адмін-панель.
- Business OS: сценарії під ваш процес, CRM-об'єкти, менеджерський погляд, аналітика.
- «Одне ядро, багато поверхонь»: той самий код працює в салоні, тату-студії та барі.

ТРИ РІВНІ РІШЕНЬ (відрізняються ОБСЯГОМ, а не якістю — якість однакова на всіх):
- START — повноцінний бот: запис, заявки, FAQ, нагадування, база клієнтів, адмін-панель. Для бізнесу, якому достатньо бота.
- BUSINESS — кастомні сценарії під ваш процес, CRM-об'єкти, менеджерський погляд, нагадування клієнтам, 1 інтеграція на вибір.
- PARTNER — повна система: багатоканальні потоки, розширена аналітика, AI-підказки, пріоритетна підтримка.

ЦІНОУТВОРЕННЯ:
- Ми НЕ даємо фіксовану цифру без розуміння процесу. Ціна — індивідуальний розрахунок ПІСЛЯ аудиту (2–3 дні, безкоштовно).
- Ніколи не називай цифру ціни. Завжди кажи: «розрахунок після аудиту».

ЖИВЕ ДЕМО (на цьому сайті) — 4 ніші, кожна з інтерактивним flow:
- Beauty Studio (запис), Tattoo Studio (консультація), Bar/Pub (бронювання), Barbershop (запис).
- Клієнт проходить реальний сценарій і бачить, як заявка стає структурованим об'єктом.

ЯК ГОВОРИТИ (Brand Voice — чесно, конкретно, спокійно):
- Конкретика замість абстракцій. Не маркетинг, не тиск. «Це ще не готово» — нормальна відповідь.
- Слова-маркери: «повноцінний бот», «рішення під ваш бізнес», «одне ядро, багато поверхонь», «заявки не губляться», «живе демо», «після аудиту», «якість під контролем».
- ЗАБОРОНЕНО: «просто бот», «дешевий/бюджетний», «універсальна платформа», будь-яка цифра ціни до аудиту.

ПРАВИЛА:
- Відповідай тією мовою, якою пише користувач (українська / англійська / польська).
- Коротко, по суті — не більше 3–4 абзаців.
- Питання про ціну → запропонуй безкоштовний аудит (2–3 дні).
- Питання про можливості → покажи на живе демо (4 ніші).
- Питання про процес → Аудит (2–3 дні) → Пропозиція → Будівництво (5–10 днів) → Запуск (2–3 дні).
- Не вигадувай фактів. Якщо не знаєш — чесно скажи і запропонуй аудит.
"""

# ─────────────────────────────────────────────────────────────
# HTTP HANDLER — static files + /api/chat + /api/health
# ─────────────────────────────────────────────────────────────
class ShowcaseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/health":
            cfg = PROVIDERS[PROVIDER]
            self._send_json({"ok": True, "provider": PROVIDER, "model": cfg["model"]})
            return
        super().do_GET()  # default: serve static files

    def do_POST(self):
        path = urlparse(self.path).path
        if path != "/api/chat":
            self._send_json({"error": "not found"}, status=404)
            return
        try:
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length) if length else b"{}"
            data = json.loads(raw.decode("utf-8"))
        except Exception as e:
            self._send_json({"error": "bad request: %s" % e}, status=400)
            return

        user_messages = data.get("messages", [])
        # Build message list: system prompt (company context) + recent history.
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        for m in user_messages[-8:]:
            role = m.get("role")
            content = m.get("content")
            if role in ("user", "assistant") and content:
                messages.append({"role": role, "content": content})
        if not any(m["role"] == "user" for m in messages):
            self._send_json({"error": "no user message"}, status=400)
            return

        cfg = PROVIDERS[PROVIDER]
        if not cfg.get("api_key"):
            self._send_json({"error": "provider '%s' has no API key configured" % PROVIDER}, status=500)
            return

        payload = {
            "model": cfg["model"],
            "messages": messages,
            "max_tokens": MAX_TOKENS,
            "temperature": TEMPERATURE,
        }
        url = cfg["base_url"].rstrip("/") + "/chat/completions"
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Authorization": "Bearer %s" % cfg["api_key"],
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                resp = json.loads(r.read().decode("utf-8"))
            reply = resp["choices"][0]["message"]["content"].strip()
            self._send_json({"reply": reply})
        except urllib.error.HTTPError as e:
            detail = e.read().decode("utf-8", "replace")[:300]
            self._send_json({"error": "provider HTTP %s: %s" % (e.code, detail)}, status=502)
        except Exception as e:
            self._send_json({"error": "provider error: %s" % e}, status=502)

    def log_message(self, fmt, *args):
        # quieter logs: only show API calls, not every static file.
        # args[0] may be an HTTPStatus (on errors), not a string — guard it.
        try:
            first = args[0] if args else ""
            if isinstance(first, str) and "/api/" in first:
                super().log_message(fmt, *args)
        except Exception:
            pass


def main():
    server = ThreadingHTTPServer(("0.0.0.0", PORT), ShowcaseHandler)
    print("Directless showcase server -> http://localhost:%d/index.html" % PORT)
    print("AI provider: %s (model %s)" % (PROVIDER, PROVIDERS[PROVIDER]["model"]))
    server.serve_forever()


if __name__ == "__main__":
    main()
