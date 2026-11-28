// Local preview server for dist/, mimicking GitHub Pages.   Usage: npm start
// Serves the site under the same path as production (e.g. /Kova/) so links behave identically.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const { default: CONFIG } = await import(pathToFileURL(path.join(ROOT, "src", "config.js")));
const PREFIX = new URL(CONFIG.brand.siteUrl).pathname.replace(/\/?$/, "/"); // "/Kova/"
const PORT = Number(process.env.PORT) || 8000;

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain" };

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!url.startsWith(PREFIX)) { res.writeHead(302, { Location: PREFIX }); return res.end(); }
  let file = path.join(DIST, url.slice(PREFIX.length));
  if (!file.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith("/")) { res.writeHead(301, { Location: url + "/" }); return res.end(); }
    file = path.join(file, "index.html");
  }
  if (fs.existsSync(file)) send(res, 200, file);
  else send(res, 404, path.join(DIST, "404.html"));
}).listen(PORT, () => console.log(`Kova preview: http://localhost:${PORT}${PREFIX}`));
