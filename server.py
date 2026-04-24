import json
from http.server import BaseHTTPRequestHandler, HTTPServer


HOST = "127.0.0.1"
PORT = 8081


DATA = {
    "name": "WFF API",
    "status": "ok",
    "version": "1.0.0",
    "legal": {
        "entity": "SpA Chile",
        "model": "Moneda virtual interna (Coins), no convertible en dinero.",
        "note": "No es casa de apuestas."
    },
    "economics": {
        "rewards_pct": 65,
        "creators_pct": 6,
        "marketing_pct": 12,
        "ops_pct": 10,
        "taxes_pct": 22,
        "warning": "La suma actual es 115%. Ajustar antes de producción."
    }
}


class Handler(BaseHTTPRequestHandler):
    def _write_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        if self.path == "/api/health":
            return self._write_json({"status": "ok"})
        if self.path == "/api/info":
            return self._write_json(DATA)
        return self._write_json({"error": "Not found"}, status=404)


if __name__ == "__main__":
    server = HTTPServer((HOST, PORT), Handler)
    print(f"WFF API running on http://{HOST}:{PORT}")
    server.serve_forever()
