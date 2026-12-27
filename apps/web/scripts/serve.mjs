// Minimal static server for the export, used by Playwright and `npm run preview`.
// Behaves like GitHub Pages for this site: /dir/ serves /dir/index.html, 404.html otherwise.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
};

const isFile = (p) => {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
};

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(root, path);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (!isFile(file) && isFile(join(file, "index.html"))) {
    if (!url.pathname.endsWith("/")) return res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
    file = join(file, "index.html");
  }
  const status = isFile(file) ? 200 : 404;
  if (status === 404) file = join(root, "404.html");
  if (!isFile(file)) return res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`Serving ${root} at http://127.0.0.1:${port}/`));
