import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const distAssetsDir = path.resolve(process.cwd(), "dist", "assets");

if (!fs.existsSync(distAssetsDir)) {
  console.error("dist/assets not found. Run `npm run build` first.");
  process.exit(1);
}

const files = fs.readdirSync(distAssetsDir);
const jsFiles = files.filter((f) => f.endsWith(".js"));

const ENTRY_GZIP_BUDGET_KB = 180;
const SINGLE_CHUNK_GZIP_BUDGET_KB = 200;

let failed = false;
let totalGzipBytes = 0;

for (const file of jsFiles) {
  const fullPath = path.join(distAssetsDir, file);
  const raw = fs.readFileSync(fullPath);
  const gz = zlib.gzipSync(raw);
  const gzKb = gz.length / 1024;
  totalGzipBytes += gz.length;

  // Secret leakage check on client bundle (API keys or server env bindings)
  const text = raw.toString("utf8");
  if (
    /AIza[0-9A-Za-z_-]{35}/.test(text) ||
    /process\.env\.GEMINI_API_KEY/.test(text) ||
    /VITE_GEMINI/.test(text)
  ) {
    console.error(`SECURITY FAIL: Potential secret or env binding found in ${file}`);
    failed = true;
  }

  if (file.startsWith("index-") && gzKb > ENTRY_GZIP_BUDGET_KB) {
    console.error(
      `BUDGET FAIL: Entry chunk ${file} is ${gzKb.toFixed(2)} KB gzipped (limit ${ENTRY_GZIP_BUDGET_KB} KB)`
    );
    failed = true;
  }

  if (gzKb > SINGLE_CHUNK_GZIP_BUDGET_KB) {
    console.error(
      `BUDGET FAIL: Chunk ${file} is ${gzKb.toFixed(2)} KB gzipped (limit ${SINGLE_CHUNK_GZIP_BUDGET_KB} KB)`
    );
    failed = true;
  }
}

const entryChunk = jsFiles.find((f) => f.startsWith("index-"));
if (!entryChunk) {
  console.error("Missing entry chunk index-*.js in dist/assets");
  process.exit(1);
}

const entryGzKb =
  zlib.gzipSync(fs.readFileSync(path.join(distAssetsDir, entryChunk))).length /
  1024;

if (failed) {
  process.exit(1);
}

console.log(
  `Bundle budget OK: entry ${entryChunk} = ${entryGzKb.toFixed(2)} KB gzipped, ${jsFiles.length} JS chunks total (${(totalGzipBytes / 1024).toFixed(2)} KB gzipped across all routes), 0 leaked secrets.`
);
