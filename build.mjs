import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const rawMessage = process.env.MESSAGE;
const displayMessage = rawMessage?.trim()
  ? escapeHtml(rawMessage)
  : "<em>Set <code>MESSAGE</code> in your <code>.env</code> file (or build environment), then run <code>npm run build</code>.</em>";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Announcement</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: linear-gradient(160deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: #e2e8f0;
    }
    main {
      max-width: 36rem;
      padding: 2rem 1.5rem;
      text-align: center;
      line-height: 1.6;
      font-size: 1.25rem;
    }
    p {
      margin: 0;
      padding: 1.25rem 1.5rem;
      border-radius: 0.75rem;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(148, 163, 184, 0.25);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);
    }
    code { font-size: 0.95em; color: #94a3b8; }
  </style>
</head>
<body>
  <main>
    <p>${displayMessage}</p>
  </main>
</body>
</html>`;

const outDir = path.join(__dirname, "dist");
await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(path.join(outDir, "index.html"), html, "utf8");
console.log("Wrote dist/index.html");
