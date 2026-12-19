import json
import mimetypes
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

HOST, PORT = "0.0.0.0", 8000
BASE_DIR = Path(__file__).parent

STATIC_FILES = {
    "/": "dashboard.html",
    "/dashboard.css": "dashboard.css",
    "/index.js": "index.js",
    "/data.json": "data.json",
}


def add_data(x: dict, ip_address: str):

    x = {
        "ip": ip_address,
        "connect": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        **x,
    }

    def append_data(x, result):
        dupe = False
        for idx, item in enumerate(result):
            if x["ip"] == item["ip"]:
                result[idx] = x
                dupe = True

        if not dupe:
            result.append(x)

        return result

    try:
        with open("data.json", "r", encoding="utf-8") as file:
            result = json.load(file)
    except (FileNotFoundError, json.JSONDecodeError):
        result = []

    result = append_data(x, result)

    with open("data.json", "w", encoding="utf-8") as file:
        json.dump(result, file, indent=4)


class Handler(BaseHTTPRequestHandler):
    def _send(self, code=200, body=None):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(body or {}).encode())

    def _send_file(self, filename):
        path = BASE_DIR / filename
        if not path.is_file():
            return self._send(404, {"error": "file not found"})

        body = path.read_bytes()
        mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"

        self.send_response(200)
        self.send_header("Content-Type", f"{mime}; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path in STATIC_FILES:
            self._send_file(STATIC_FILES[path])
        else:
            self._send(404, {"error": "not found", "path": path})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        client_ip = self.client_address[0]
        raw = self.rfile.read(length).decode()
        print(f"POST {self.path}\n{raw}")

        try:
            data = json.loads(raw) if raw else {}
            add_data(data, client_ip)
        except json.JSONDecodeError:
            data = {"raw": raw}

        self._send(200, {"received": data})


if __name__ == "__main__":
    server = HTTPServer((HOST, PORT), Handler)
    print(f"Listening on http://{HOST}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nKeyboard Interrupted")
