import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve(process.cwd(), "public", "services");
fs.mkdirSync(OUT_DIR, { recursive: true });

// 8 real services matching src/data/services.ts
const CARDS = [
  {
    file: "litigation.webp",
    code: "01",
    area: "DIRECT TAX",
    lines: ["LITIGATION"],
    // Scales / balance icon
    icon: `
      <line x1="120" y1="34" x2="120" y2="196" />
      <line x1="56" y1="62" x2="184" y2="62" />
      <line x1="76" y1="196" x2="164" y2="196" />
      <path d="M56 62 L32 126 Q56 150 80 126 Z" />
      <path d="M184 62 L160 126 Q184 150 208 126 Z" />
    `,
  },
  {
    file: "advisory.webp",
    code: "02",
    area: "DIRECT TAX",
    lines: ["ADVISORY"],
    // Compass / strategy circle icon
    icon: `
      <circle cx="120" cy="116" r="76" />
      <polygon points="120,62 138,116 120,170 102,116" />
      <circle cx="120" cy="116" r="9" fill="#FFFFFF" />
    `,
  },
  {
    file: "compliance-support.webp",
    code: "03",
    area: "DIRECT TAX",
    lines: ["COMPLIANCE", "SUPPORT"],
    // Document + check shield icon
    icon: `
      <rect x="48" y="34" width="112" height="156" rx="10" />
      <line x1="76" y1="76" x2="132" y2="76" />
      <line x1="76" y1="108" x2="132" y2="108" />
      <circle cx="164" cy="154" r="36" fill="#0B1F44" />
      <polyline points="146,154 159,167 184,140" />
    `,
  },
  {
    file: "tax-audit.webp",
    code: "04",
    area: "DIRECT TAX",
    lines: ["TAX AUDIT"],
    // Magnifier + ledger lines icon
    icon: `
      <circle cx="104" cy="100" r="56" />
      <line x1="144" y1="140" x2="194" y2="190" stroke-width="10" />
      <line x1="78" y1="90" x2="130" y2="90" />
      <line x1="78" y1="114" x2="118" y2="114" />
    `,
  },
  {
    file: "bookkeeping.webp",
    code: "05",
    area: "ACCOUNTING & REPORTING",
    lines: ["BOOKKEEPING"],
    // Ledger book + spine icon
    icon: `
      <rect x="46" y="36" width="148" height="164" rx="10" />
      <line x1="84" y1="36" x2="84" y2="200" />
      <line x1="108" y1="82" x2="168" y2="82" />
      <line x1="108" y1="114" x2="168" y2="114" />
      <line x1="108" y1="146" x2="152" y2="146" />
    `,
  },
  {
    file: "consolidation-support.webp",
    code: "06",
    area: "ACCOUNTING & REPORTING",
    lines: ["CONSOLIDATION", "SUPPORT"],
    // Interlocking hierarchy / group structure icon
    icon: `
      <rect x="92" y="36" width="56" height="44" rx="6" />
      <rect x="34" y="148" width="52" height="44" rx="6" />
      <rect x="94" y="148" width="52" height="44" rx="6" />
      <rect x="154" y="148" width="52" height="44" rx="6" />
      <line x1="120" y1="80" x2="120" y2="148" />
      <polyline points="60,148 60,114 180,114 180,148" />
    `,
  },
  {
    file: "financial-reporting-advisory.webp",
    code: "07",
    area: "ACCOUNTING & REPORTING",
    lines: ["FINANCIAL REPORTING", "ADVISORY"],
    // Chart / rising bars icon
    icon: `
      <line x1="40" y1="190" x2="200" y2="190" />
      <rect x="54" y="128" width="32" height="62" rx="4" />
      <rect x="104" y="92" width="32" height="98" rx="4" />
      <rect x="154" y="54" width="32" height="136" rx="4" />
      <polyline points="56,96 118,56 172,34" />
    `,
  },
  {
    file: "ind-as-gaap.webp",
    code: "08",
    area: "ACCOUNTING & REPORTING",
    lines: ["IND AS & GAAP"],
    // Twin overlapping standard frames / globe grid icon
    icon: `
      <circle cx="120" cy="116" r="74" />
      <ellipse cx="120" cy="116" rx="34" ry="74" />
      <line x1="46" y1="116" x2="194" y2="116" />
      <line x1="58" y1="78" x2="182" y2="78" />
      <line x1="58" y1="154" x2="182" y2="154" />
    `,
  },
];

function escapeXml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildSvg(card) {
  const twoLines = card.lines.length > 1;
  const maxLineLen = Math.max(...card.lines.map((l) => l.length));
  const fontSize = maxLineLen > 14 ? 82 : twoLines ? 98 : 114;
  const line1Y = twoLines ? 730 : 815;
  const line2Y = 845;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="960" viewBox="0 0 1440 960">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1F44" />
      <stop offset="70%" stop-color="#0F2A5C" />
      <stop offset="100%" stop-color="#15397A" />
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.18" r="0.65">
      <stop offset="0%" stop-color="#8CC4FF" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#0B1F44" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="1440" height="960" fill="url(#bgGrad)" />
  <rect width="1440" height="960" fill="url(#glow)" />

  <!-- Subtle architectural frame -->
  <rect x="44" y="44" width="1352" height="872" rx="22" fill="none" stroke="#8CC4FF" stroke-opacity="0.28" stroke-width="3" />
  <line x1="96" y1="184" x2="1344" y2="184" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2" />

  <!-- Top metadata bar -->
  <text x="96" y="136" fill="#8CC4FF" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="5">${escapeXml(card.area)}</text>
  <text x="1344" y="136" text-anchor="end" fill="#FFFFFF" fill-opacity="0.88" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="3">${escapeXml(card.code)}</text>

  <!-- White line icon -->
  <g transform="translate(96, 250) scale(1.2)" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    ${card.icon}
  </g>

  <!-- Service title -->
  <text x="96" y="${line1Y}" fill="#FFFFFF" font-family="Impact, Arial Narrow, sans-serif" font-size="${fontSize}" letter-spacing="2">${escapeXml(card.lines[0])}</text>
  ${twoLines ? `<text x="96" y="${line2Y}" fill="#FFFFFF" font-family="Impact, Arial Narrow, sans-serif" font-size="${fontSize}" letter-spacing="2">${escapeXml(card.lines[1])}</text>` : ""}

  <!-- Brand footer accent -->
  <text x="1344" y="845" text-anchor="end" fill="#8CC4FF" fill-opacity="0.75" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="4">31STFILE</text>
</svg>`;
}

async function run() {
  for (const card of CARDS) {
    const svg = buildSvg(card);
    const outPath = path.join(OUT_DIR, card.file);
    await sharp(Buffer.from(svg))
      .resize(1440, 960)
      .webp({ quality: 90 })
      .toFile(outPath);
    const stats = fs.statSync(outPath);
    console.log(`Generated ${card.file} (${Math.round(stats.size / 1024)} KB)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
