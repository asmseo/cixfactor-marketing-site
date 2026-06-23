/**
 * Carrega studio/.env em process.env antes do Sanity/Vite rodarem.
 * Assim `process.env.SANITY_STUDIO_PROJECT_ID` no sanity.config.ts é injetado corretamente.
 */
const fs   = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "..", ".env");

if (!fs.existsSync(envPath)) {
  console.warn("[studio] Arquivo .env não encontrado em:", envPath);
} else {
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
