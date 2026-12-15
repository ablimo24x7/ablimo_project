import "dotenv/config";
import * as fs from "fs";
import * as path from "path";
import mongoose from "mongoose";
import {
  collectServiceTextPaths,
  readServiceTextPath,
  type TranslationMap,
} from "../src/lib/arabic-content";

const SERVICE_MD_MAP: Array<{ slug: string; mdFile: string }> = [
  { slug: "chauffeur-vip", mdFile: "03-Chauffeur-and-VIP AR_EN.md" },
  { slug: "airport-transfers", mdFile: "04-Airport-Transfers AR_EN.md" },
  { slug: "corporate-transportation", mdFile: "05-Corporate & Staff Transportation AR_EN.md" },
  { slug: "event-transportation", mdFile: "06-Event-Transportation AR_EN.md" },
  { slug: "bus-coach-hire", mdFile: "07-Bus-and-Coach-Hire AR_EN.md" },
  { slug: "workforce-mobility", mdFile: "08-Workforce-Mobility AR_EN.md" },
  { slug: "tourism-transportation", mdFile: "09-Tourism-Transportation AR_EN.md" },
  { slug: "religious-tourism", mdFile: "10-Religious-Tourism AR_EN.md" },
  { slug: "intercity-transfers", mdFile: "11-Intercity-Transfers AR_EN.md" },
];

function cleanCell(raw: string): string {
  return raw
    .replace(/\u200e|\u200f/g, "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\*\*/g, "")
    .replace(/\\([.*_`#\-()[\]])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function norm(s: string): string {
  return cleanCell(s)
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, "-")
    .replace(/\s*→\s*#?\S*/gi, "")
    .replace(/\s*←\s*#?\S*/gi, "")
    .replace(/->\s*\/\S+/g, "")
    .replace(/\[button\]\s*/gi, "")
    .replace(/\[action\]\s*/gi, "")
    .replace(/,\s*(and|or)\s+/g, " $1 ")
    .replace(/[,.;:!?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(s: string): string[] {
  return norm(s)
    .split(" ")
    .filter((w) => w.length > 1);
}

function jaccard(a: string, b: string): number {
  const ta = new Set(tokens(a));
  const tb = new Set(tokens(b));
  if (ta.size === 0 || tb.size === 0) return 0;
  let inter = 0;
  for (const w of ta) if (tb.has(w)) inter++;
  return inter / (ta.size + tb.size - inter);
}

function parseMdTable(filePath: string): Array<{ en: string; ar: string }> {
  const content = fs.readFileSync(filePath, "utf8");
  const rows: Array<{ en: string; ar: string }> = [];
  for (const line of content.split(/\r?\n/)) {
    if (!line.trim().startsWith("|")) continue;
    const parts = line.split("|").slice(1, -1);
    if (parts.length < 2) continue;
    const enRaw = parts[0].trim();
    const arRaw = parts[1].trim();
    if (!enRaw || !arRaw) continue;
    if (/^-+$/.test(enRaw.replace(/\s/g, ""))) continue;
    if (enRaw === "**English**" || enRaw === "English") continue;

    const en = cleanCell(enRaw)
      .replace(/\s*#\S+$/i, "")
      .replace(/\s*→.*$/i, "")
      .replace(/^Meta Description:\s*/i, "")
      .trim();
    const ar = cleanCell(arRaw)
      .replace(/\s*#\S+$/i, "")
      .replace(/\s*←.*$/i, "")
      .replace(/^الوصف التعريفي:\s*/i, "")
      .trim();

    if (en && ar) {
      rows.push({ en, ar });
      // Also add split if MD row has "[Tag]" at the end like "Executive Chauffeur Programmes [Executive]"
      const tagMatch = en.match(/^(.+?)\s*\[([^\]]+)\]$/);
      const arTagMatch = ar.match(/^(.+?)\s*\[([^\]]+)\]$/);
      if (tagMatch && arTagMatch) {
        rows.push({ en: tagMatch[1].trim(), ar: arTagMatch[1].trim() });
        rows.push({ en: tagMatch[2].trim(), ar: arTagMatch[2].trim() });
      }
    }
  }
  return rows;
}

function findArabicMatch(
  enValue: string,
  rows: Array<{ en: string; ar: string }>
): { ar: string; method: string } | null {
  const target = norm(enValue);
  if (!target) return null;

  // 1. Exact normalized match
  for (const r of rows) {
    if (norm(r.en) === target) {
      return { ar: r.ar, method: "exact" };
    }
  }

  // 2. Multi-sentence paragraph split across consecutive MD rows
  for (let i = 0; i < rows.length; i++) {
    let combinedEn = norm(rows[i].en);
    let combinedAr = rows[i].ar;
    for (let j = i + 1; j < Math.min(i + 6, rows.length); j++) {
      combinedEn = `${combinedEn} ${norm(rows[j].en)}`.trim();
      combinedAr = `${combinedAr} ${rows[j].ar}`.trim();
      if (combinedEn === target) {
        return { ar: combinedAr, method: `merged(${j - i + 1})` };
      }
    }
  }

  // 3. High-similarity single-row match (handles minor wording edits like "for each" vs "per")
  let bestScore = 0;
  let bestRow: { en: string; ar: string } | null = null;
  for (const r of rows) {
    const score = jaccard(enValue, r.en);
    if (score > bestScore) {
      bestScore = score;
      bestRow = r;
    }
  }
  if (bestRow && bestScore >= 0.82 && Math.abs(enValue.length - bestRow.en.length) < 35) {
    return { ar: bestRow.ar, method: `fuzzy(${bestScore.toFixed(2)})` };
  }

  return null;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGO_URI / MONGODB_URI not found");

  await mongoose.connect(uri, { dbName: "ABLimo" });
  const db = mongoose.connection.db!;
  const servicesColl = db.collection("services");

  const mdDir = path.resolve(process.cwd(), "Arabic-pages-translation-md");

  let totalMatched = 0;
  let totalUnmatched = 0;

  for (const item of SERVICE_MD_MAP) {
    const mdPath = path.join(mdDir, item.mdFile);
    if (!fs.existsSync(mdPath)) {
      console.log(`MISSING MD: ${item.mdFile}`);
      continue;
    }

    const service = await servicesColl.findOne({ slug: item.slug });
    if (!service) {
      console.log(`MISSING DB SERVICE: ${item.slug}`);
      continue;
    }

    const rows = parseMdTable(mdPath);
    const paths = collectServiceTextPaths(service);
    const existingAr: TranslationMap = { ...(service.translations?.ar ?? {}) };
    const newAr: TranslationMap = { ...existingAr };

    let matched = 0;
    let unmatched = 0;

    for (const p of paths) {
      const enVal = readServiceTextPath(service, p);
      if (!enVal || !enVal.trim()) continue;
      if (/^[\d\s+\-.,:%/]+$/.test(enVal.trim())) continue;

      const hit = findArabicMatch(enVal, rows);
      if (hit) {
        newAr[p] = hit.ar;
        matched++;
      } else {
        unmatched++;
      }
    }

    totalMatched += matched;
    totalUnmatched += unmatched;
    console.log(
      `=== ${item.slug} === (MD rows: ${rows.length}, matched: ${matched}, unmatched: ${unmatched})`
    );

    if (!dryRun && matched > 0) {
      await servicesColl.updateOne(
        { _id: service._id },
        { $set: { "translations.ar": newAr } }
      );
      console.log(`  -> Updated translations.ar in DB (${Object.keys(newAr).length} keys)`);
    }
  }

  console.log(`\nTOTAL matched: ${totalMatched}, TOTAL unmatched: ${totalUnmatched}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
