#!/usr/bin/env python3
"""Lightweight local HTTP server for the self-contained CYGNE-DRAFT (V3.1) showcase."""

import http.server
import socketserver
import webbrowser
from pathlib import Path

SHOWCASE_DIR = Path(__file__).resolve().parent
PORT = 8766


class ShowcaseHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SHOWCASE_DIR), **kwargs)


def main():
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), ShowcaseHandler) as httpd:
        url = f"http://127.0.0.1:{PORT}/"
        print(f"Serving self-contained CYGNE-DRAFT (V3.1) Showcase at {url}")
        print("Press Ctrl+C to stop.")
        try:
            webbrowser.open(url)
        except Exception:
            pass
        httpd.serve_forever()


if __name__ == "__main__":
    main()
