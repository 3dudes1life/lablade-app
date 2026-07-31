
import { existsSync, readFileSync } from "node:fs";
const required = [
  "www/index.html",
  "www/assets/app.js",
  "www/assets/styles.css",
  "www/app-config.json",
  "www/manifest.webmanifest",
  "capacitor.config.json"
];
const missing = required.filter(file => !existsSync(file));
if (missing.length) {
  console.error("Missing required files:", missing.join(", "));
  process.exit(1);
}
const js = readFileSync("www/assets/app.js", "utf8");
if (!js.includes("wordpressApi") || !js.includes("ad_impression")) {
  console.error("Core live-feed or ad instrumentation code is missing.");
  process.exit(1);
}
console.log("✓ LA Blade V1 structure verified");
