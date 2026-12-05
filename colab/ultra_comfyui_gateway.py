#!/usr/bin/env python3
"""Small authenticated gateway: exposes only the ComfyUI API routes used by ULTRA AI Studio."""
import hmac
import json
import os
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

UPSTREAM = os.environ.get("COMFYUI_INTERNAL_URL", "http://127.0.0.1:8188").rstrip("/")
SECRET = os.environ.get("COMFYUI_PROXY_KEY", "")
PORT = int(os.environ.get("ULTRA_GATEWAY_PORT", "8190"))

class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        print("[gateway] " + (fmt % args), flush=True)

    def send_json(self, status, payload):
        data = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def authorized(self):
        supplied = self.headers.get("x-ultra-proxy-key", "")
        return bool(SECRET) and hmac.compare_digest(supplied, SECRET)

    def do_GET(self):
        parts = urlsplit(self.path)
        path = parts.path
        if path == "/health":
            return self.send_json(200, {"ok": True, "service": "ultra-comfyui-gateway"})
        if not self.authorized():
            return self.send_json(401, {"error": "Unauthorized"})
        if not (path == "/view" or re.fullmatch(r"/history/[A-Za-z0-9-]{8,100}", path)):
            return self.send_json(404, {"error": "Route not allowed"})
        self.forward("GET")

    def do_POST(self):
        parts = urlsplit(self.path)
        if parts.path != "/prompt":
            return self.send_json(404, {"error": "Route not allowed"})
        if not self.authorized():
            return self.send_json(401, {"error": "Unauthorized"})
        self.forward("POST")

    def forward(self, method):
        parts = urlsplit(self.path)
        target = UPSTREAM + parts.path + (("?" + parts.query) if parts.query else "")
        length = int(self.headers.get("Content-Length", "0") or "0")
        body = self.rfile.read(length) if method == "POST" and length else None
        headers = {}
        content_type = self.headers.get("Content-Type")
        if content_type:
            headers["Content-Type"] = content_type
        request = Request(target, data=body, headers=headers, method=method)
        try:
            upstream = urlopen(request, timeout=300)
            status = upstream.status
            content_type = upstream.headers.get("Content-Type", "application/octet-stream")
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Connection", "close")
            self.close_connection = True
            content_length = upstream.headers.get("Content-Length")
            if content_length:
                self.send_header("Content-Length", content_length)
            self.end_headers()
            while True:
                chunk = upstream.read(1024 * 1024)
                if not chunk:
                    break
                self.wfile.write(chunk)
            upstream.close()
        except HTTPError as error:
            data = error.read()
            self.send_response(error.code)
            self.send_header("Content-Type", error.headers.get("Content-Type", "application/json"))
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except (URLError, TimeoutError, OSError) as error:
            self.send_json(502, {"error": "ComfyUI upstream unavailable", "detail": str(error)[:300]})

if __name__ == "__main__":
    if not SECRET:
        raise SystemExit("COMFYUI_PROXY_KEY is required; set it before starting the gateway.")
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print(f"Authenticated ULTRA gateway listening on port {PORT}", flush=True)
    server.serve_forever()
