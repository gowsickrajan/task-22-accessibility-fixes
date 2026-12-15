import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

/**
 * Create a lightweight static HTTP server for Task 22 local files.
 */
export function createStaticServer(rootDir = __dirname) {
  return http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    const safeRelative = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
    const resolvedPath = path.resolve(rootDir, safeRelative);

    // Prevent directory traversal outside the project folder.
    if (!resolvedPath.startsWith(path.resolve(rootDir))) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      res.end("Forbidden");
      return;
    }

    if (!fs.existsSync(resolvedPath) || fs.statSync(resolvedPath).isDirectory()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    fs.createReadStream(resolvedPath).pipe(res);
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT || 4173);
  const server = createStaticServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`Student Registration Page running at http://127.0.0.1:${port}`);
    console.log("Press Ctrl+C to stop.");
  });
}
