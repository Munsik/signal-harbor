"""Exercise the game at its GitHub project path. Use --serve for manual play."""
import re
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import urlopen

site = Path(__file__).resolve().parents[1] / "docs"
prefix = "/signal-harbor/"


class ProjectHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        url = unquote(urlsplit(path).path)
        if not url.startswith(prefix) or ".." in url.split("/"):
            return str(site / ".missing")
        return super().translate_path("/" + url[len(prefix):])

    def list_directory(self, path):
        self.send_error(404)

    def log_message(self, *args):
        pass


def handler(*args, **kwargs):
    return ProjectHandler(*args, **kwargs, directory=str(site))


def check(base):
    def get(name):
        url = urljoin(base, name)
        assert url.startswith(base), name
        with urlopen(url, timeout=5) as response:
            assert response.status == 200 and response.url == url
            return response.read()

    index = (site / "index.html").read_bytes()
    for language in ("en", "ko"):
        assert get("?lang=" + language) == index
    html = index.decode()
    links = set(re.findall(r'(?:src|href)="([^"]+)"', html))
    for file in site.rglob("*.css"):
        css = file.read_text()
        source = urljoin(base, file.relative_to(site).as_posix())
        for url in re.findall(r'url\(([^)]+)\)', css):
            links.add(urljoin(source, url.strip("\"' ")))
    for link in links:
        if not link.startswith(("data:", "https:", "#")):
            get(link)
    files = [p for p in site.rglob("*") if p.is_file() and not p.name.startswith(".")]
    for file in files:
        assert get(file.relative_to(site).as_posix()) == file.read_bytes()
    print(f"English and Korean URLs and {len(files)} files passed under {prefix}")


if __name__ == "__main__":
    serve = "--serve" in sys.argv
    with ThreadingHTTPServer(("127.0.0.1", 8781 if serve else 0), handler) as server:
        base = f"http://127.0.0.1:{server.server_port}{prefix}"
        if serve:
            print(base, flush=True)
            server.serve_forever()
        else:
            threading.Thread(target=server.serve_forever, daemon=True).start()
            try:
                check(base)
            finally:
                server.shutdown()
