const http = require("http");
const fs = require("fs");
const path = require("path");
const { handleApi, broadcastState, syncPlaybackProgress } = require("./lib/karaoke-engine");

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

const ROUTES = {
  "/": "index.html",
  "/tv": "tv.html",
  "/dj": "dj.html",
  "/cliente": "cliente.html",
};

setInterval(() => {
  syncPlaybackProgress();
  broadcastState();
}, 1000);

function serveStatic(res, pathname) {
  const mappedFile = ROUTES[pathname] || pathname.replace(/^\/+/, "");
  const safePath = path.normalize(path.join(PUBLIC_DIR, mappedFile));
  if (!safePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(safePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Archivo no encontrado");
    }
    const ext = path.extname(safePath);
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (urlObj.pathname.startsWith("/api/")) {
    return handleApi(req, res, urlObj);
  }
  return serveStatic(res, urlObj.pathname);
});

server.listen(PORT, () => {
  console.log(`NeonStage Karaoke activo en http://localhost:${PORT}`);
});
