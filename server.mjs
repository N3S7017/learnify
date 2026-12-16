import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { api } from './backend/local.js';
const root = fileURLToPath(new URL("./dist/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

// Serve only compiled assets. Never resolve a request against the project folder.
const files = new Map();
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const type = types[extname(file)];
  if (type) files.set("/" + relative(root, file).split(sep).join("/"), {
    type, body: readFileSync(file),
  });
}
if (!files.has("/index.html")) throw new Error("Run npm run build first.");

const server = createServer((req, res) => {
  if (req.url.startsWith('/api/')) return api(req,res);
  if (!["GET", "HEAD"].includes(req.method)) {
    return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  }
  const path = req.url.split("?")[0];
  const file = files.get(path) ?? (/^\/[a-z-]*\/?$/.test(path) && files.get("/index.html"));
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, {
    "Content-Type": file.type,
    "Content-Length": file.body.length,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": path.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
  });
  res.end(req.method === "HEAD" ? undefined : file.body);
});

const share = process.argv.includes("--public");
const port = share ? 0 : Number(process.env.PORT || 3000);
server.listen(port, "127.0.0.1", () => {
  const url = "http://127.0.0.1:" + server.address().port;
  console.log("Learnify running at " + url);
  if (!share) return;

  console.log("Keep this window open. Share the https://...trycloudflare.com link below.");
  const tunnel = spawn("cloudflared.exe", ["tunnel", "--url", url], { stdio: "inherit" });
  tunnel.once("error", error => {
    console.error("Cannot start Cloudflare Tunnel:", error.message);
    process.exitCode = 1;
    server.close();
  });
  tunnel.once("exit", code => {
    process.exitCode = code ?? 1;
    server.close();
  });
  process.once("SIGINT", () => tunnel.kill());
});
