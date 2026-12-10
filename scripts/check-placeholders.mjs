import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const NEEDLE = "[Add:";

function walkHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

const htmlFiles = walkHtmlFiles(OUT_DIR);
if (htmlFiles.length === 0) {
  console.error(`Build check failed: no HTML files found in ${OUT_DIR}`);
  process.exit(1);
}

const hits = [];
for (const file of htmlFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes(NEEDLE)) {
    hits.push(path.relative(OUT_DIR, file));
  }
}

if (hits.length > 0) {
  console.error(
    `Build check failed: found "${NEEDLE}" in rendered route(s):\n` +
      hits.map((h) => ` - ${h}`).join("\n"),
  );
  process.exit(1);
}

console.log(`Build check passed: 0 occurrences of "${NEEDLE}" across ${htmlFiles.length} rendered HTML file(s).`);
