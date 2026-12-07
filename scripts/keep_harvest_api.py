#!/usr/bin/env python3
"""Local Keep Harvest API — bridges the SPA to generic site intelligence.

  python3 scripts/keep_harvest_api.py
  POST http://127.0.0.1:8787/harvest
  {"name":"Iki","domain":"ikiapp.co","stack":"auto","langs":"PT-BR"}
"""
from __future__ import annotations

import json
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from keep_harvest.engine import harvest_brand  # noqa: E402

HOST = "127.0.0.1"
PORT = 8787


class Handler(BaseHTTPRequestHandler):
    def _cors(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _json(self, code: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self._cors()
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path in ("/", "/health"):
            self._json(200, {"ok": True, "service": "keep-harvest", "port": PORT})
            return
        self._json(404, {"ok": False, "error": "Not found"})

    def do_POST(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        length = int(self.headers.get("Content-Length") or 0)
        raw = self.rfile.read(length) if length else b"{}"
        try:
            data = json.loads(raw.decode("utf-8") or "{}")
        except json.JSONDecodeError:
            self._json(400, {"ok": False, "error": "JSON inválido"})
            return

        if path != "/harvest":
            self._json(404, {"ok": False, "error": "Not found"})
            return

        name = str(data.get("name") or "").strip()
        domain = str(data.get("domain") or "").strip()
        stack = str(data.get("stack") or "auto").strip()
        langs = str(data.get("langs") or "PT-BR").strip()
        limit = int(data.get("limit") or 60)
        if not domain:
            self._json(400, {"ok": False, "error": "domain é obrigatório"})
            return
        try:
            result = harvest_brand(
                name=name or domain,
                domain=domain,
                stack=stack,
                langs=langs,
                seeds=data.get("seeds"),
                limit=max(10, min(limit, 120)),
            )
            self._json(200, result)
        except ValueError as exc:
            self._json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:  # noqa: BLE001
            self._json(500, {"ok": False, "error": f"Harvest falhou: {exc}"})

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("[keep-harvest] " + (fmt % args) + "\n")


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Keep Harvest API on http://{HOST}:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
