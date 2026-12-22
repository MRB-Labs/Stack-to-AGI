#!/usr/bin/env python3
"""Serve the site locally the way GitHub Pages does: /race answers with race.html.

The site's links carry no .html, and Python's own http.server does not add it,
so every tab would be a 404 under it. check-browsers.py and the atlas editor
use the same handler.

    python3 scripts/preview.py [port]          http://127.0.0.1:8765/
"""
import functools
import os
import pathlib
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = pathlib.Path(__file__).resolve().parent.parent


class PagesHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        found = super().translate_path(path)
        return found if os.path.exists(found) or not os.path.isfile(found + '.html') else found + '.html'


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print('http://127.0.0.1:%d/' % port, flush=True)
    ThreadingHTTPServer(('127.0.0.1', port), functools.partial(PagesHandler, directory=str(ROOT))).serve_forever()
