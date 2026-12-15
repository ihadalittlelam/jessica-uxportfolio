"""Shows the site on your own computer, with the same addresses as the live one.
Run: python3 preview.py   then open http://localhost:5173
(Add another number, like "python3 preview.py 5174", if 5173 is busy.)"""
import json, os, socket, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.path.split("?")[0]
        with open("vercel.json") as f:  # /work/, /process/ and so on all show the home page
            pages = {r["source"]: r["destination"] for r in json.load(f)["rewrites"]}
        if path.rstrip("/") + "/" in pages:
            self.path = pages[path.rstrip("/") + "/"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")  # always show your latest save
        super().end_headers()

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        with open("404.html", "rb") as f:
            page = f.read()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(page)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(page)

class Server(ThreadingHTTPServer):
    address_family = socket.AF_INET6  # with this, a busy port gives a clear "Address already in use"

port = int(os.environ.get("PORT") or (sys.argv[1] if len(sys.argv) > 1 else 5173))
with Server(("::", port), Handler) as server:
    print(f"Your site: http://localhost:{port}  (Ctrl C to stop)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
