import "dotenv/config";
import * as fs from "fs";
import * as path from "path";
import mongoose from "mongoose";

const COUNTRY_MD_MAP: Array<{ slugs: string[]; mdFile: string; nameAr: string }> = [
  { slugs: ["saudi-arabia"], mdFile: "02-Saudi-Arabia AR_EN.md", nameAr: "المملكة العربية السعودية" },
  { slugs: ["united-arab-emirates", "uae"], mdFile: "03-United-Arab-Emirates AR_EN.md", nameAr: "الإمارات العربية المتحدة" },
  { slugs: ["qatar"], mdFile: "04-Qatar AR_EN.md", nameAr: "دولة قطر" },
  { slugs: ["bahrain"], mdFile: "05-Bahrain AR_EN.md", nameAr: "مملكة البحرين" },
  { slugs: ["kuwait"], mdFile: "06-Kuwait AR_EN.md", nameAr: "دولة الكويت" },
  { slugs: ["oman"], mdFile: "07-Oman AR_EN.md", nameAr: "سلطنة عُمان" },
];

const COUNTRY_CODE_TO_SLUGS: Record<string, string[]> = {
  AE: ["united-arab-emirates", "uae"],
  SA: ["saudi-arabia"],
  QA: ["qatar"],
  BH: ["bahrain"],
  KW: ["kuwait"],
  OM: ["oman"],
};

const COMMON_UI_AR: Record<string, string> = {
  "airport transfer": "نقل المطار",
  "intercity": "نقل بين المدن",
  "city transfer": "نقل داخل المدينة",
  "corporate": "شركات",
  "diplomatic": "دبلوماسي",
  "event": "فعاليات",
  "vip": "كبار الشخصيات",
  "executive": "تنفيذي",
  "hourly": "بالساعة",
  "port transfer": "نقل الميناء",
  "submit request": "إرسال الطلب",
  "locations directory": "دليل المواقع",
  "request a proposal": "اطلب عرضًا",
  "book a transfer": "احجز رحلة نقل",
  "book now": "احجز الآن",
  "view the fleet": "استعرض الأسطول",
};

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
    .replace(/<[^>]+>/g, " ")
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

function jaccard(a: string, b: string): number {
  const ta = new Set(norm(a).split(" ").filter((w) => w.length > 1));
  const tb = new Set(norm(b).split(" ").filter((w) => w.length > 1));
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
      .replace(/^\[BUTTON\]\s*"?([^"]+)"?.*$/i, "$1")
      .replace(/^\[ACTION\]\s*"?([^"]+)"?.*$/i, "$1")
      .replace(/^Meta Description:\s*/i, "")
      .replace(/\s*->.*$/i, "")
      .trim();
    const ar = cleanCell(arRaw)
      .replace(/^الوصف التعريفي:\s*/i, "")
      .replace(/\s*->.*$/i, "")
      .trim();

    if (en && ar) {
      rows.push({ en, ar });
      // Split "Title: Description" rows like "Complete National Reach: Covering..."
      const colonEn = en.match(/^([^:]{3,60}):\s+(.+)$/);
      const colonAr = ar.match(/^([^:：]{3,80})[:：]\s+(.+)$/);
      if (colonEn && colonAr) {
        rows.push({ en: colonEn[1].trim(), ar: colonAr[1].trim() });
        rows.push({ en: colonEn[2].trim(), ar: colonAr[2].trim() });
      }
    }
  }
  return rows;
}

function findArabicMatch(
  enValue: string,
  rows: Array<{ en: string; ar: string }>
): string | null {
  const target = norm(enValue);
  if (!target) return null;

  if (COMMON_UI_AR[target]) return COMMON_UI_AR[target];

  for (const r of rows) {
    if (norm(r.en) === target) return r.ar;
  }

  for (let i = 0; i < rows.length; i++) {
    let combinedEn = norm(rows[i].en);
    let combinedAr = rows[i].ar;
    for (let j = i + 1; j < Math.min(i + 6, rows.length); j++) {
      combinedEn = `${combinedEn} ${norm(rows[j].en)}`.trim();
      combinedAr = `${combinedAr} ${rows[j].ar}`.trim();
      if (combinedEn === target) return combinedAr;
    }
  }

  let bestScore = 0;
  let bestRow: { en: string; ar: string } | null = null;
  for (const r of rows) {
    const score = jaccard(enValue, r.en);
    if (score > bestScore) {
      bestScore = score;
      bestRow = r;
    }
  }
  if (bestRow && bestScore >= 0.82 && Math.abs(norm(enValue).length - norm(bestRow.en).length) < 40) {
    return bestRow.ar;
  }

  return null;
}

const SKIP_KEYS = new Set([
  "_id", "id", "type", "variant", "icon", "iconPosition", "style",
  "href", "src", "image", "background", "skyline", "theme", "padding",
  "textAlign", "source", "columns", "settings", "appearance",
  "pickupDefault", "dropoffDefault", "iata", "slug", "code",
]);

function translateTemplateObject(
  node: unknown,
  rows: Array<{ en: string; ar: string }>,
  stats: { updated: number; alreadyAr: number; unmatched: number }
): unknown {
  if (typeof node === "string") {
    const t = node.trim();
    if (!t || t.length <= 2) return node;
    if (/[\u0600-\u06FF]/.test(t)) {
      stats.alreadyAr++;
      return node;
    }
    if (
      t.startsWith("http") ||
      t.startsWith("/") ||
      t.startsWith("#") ||
      !/[a-zA-Z]{2,}/.test(t)
    ) {
      return node;
    }
    const ar = findArabicMatch(t, rows);
    if (ar) {
      stats.updated++;
      return ar;
    }
    stats.unmatched++;
    return node;
  }
  if (Array.isArray(node)) {
    return node.map((item) => translateTemplateObject(item, rows, stats));
  }
  if (node && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_KEYS.has(k)) {
        out[k] = v;
      } else {
        out[k] = translateTemplateObject(v, rows, stats);
      }
    }
    return out;
  }
  return node;
}

function extractFaqsFromMd(rows: Array<{ en: string; ar: string }>): Array<{ q: string; a: string }> {
  const faqs: Array<{ q: string; a: string }> = [];
  for (let i = 0; i < rows.length - 1; i++) {
    const enQ = rows[i].en;
    if (/^(Q\d+:|Frequently Asked|[A-Z].+\?)$/.test(enQ) && enQ.includes("?")) {
      const arQ = rows[i].ar.replace(/^س\d+:\s*/, "").trim();
      const arA = rows[i + 1].ar.replace(/^ج:\s*/, "").trim();
      if (arQ && arA && !arA.includes("؟")) {
        faqs.push({ q: arQ, a: arA });
      }
    }
  }
  return faqs;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGO_URI / MONGODB_URI not found");

  await mongoose.connect(uri, { dbName: "ABLimo" });
  const db = mongoose.connection.db!;
  const countriesColl = db.collection("countries");
  const tplsColl = db.collection("locationpagetemplates");

  const mdDir = path.resolve(process.cwd(), "Arabic-pages-translation-md");
  const mdFiles = fs.readdirSync(mdDir).filter((f) => f.endsWith(".md") && !f.includes("(1)"));

  let tplUpdated = 0;
  let totalFieldsUpdated = 0;

  // 1. Countries
  for (const cm of COUNTRY_MD_MAP) {
    const mdPath = path.join(mdDir, cm.mdFile);
    if (!fs.existsSync(mdPath)) continue;
    const rows = parseMdTable(mdPath);
    const faqsAr = extractFaqsFromMd(rows);
    const metaDescRow = rows.find((r) => r.ar.length > 40);

    // Update countries collection
    for (const slug of cm.slugs) {
      const countryDoc = await countriesColl.findOne({ slug });
      if (countryDoc) {
        const updateSet: Record<string, unknown> = { nameAr: cm.nameAr };
        if (metaDescRow && !countryDoc.descriptionAr) {
          updateSet.descriptionAr = metaDescRow.ar;
        }
        if (faqsAr.length > 0) {
          updateSet.faqsAr = faqsAr;
        }
        if (!dryRun) {
          await countriesColl.updateOne({ _id: countryDoc._id }, { $set: updateSet });
        }
      }

      // Update locationpagetemplates (lang: "ar")
      const tplDoc = await tplsColl.findOne({ pageType: "country", refKey: slug, lang: "ar", status: "published" });
      if (tplDoc) {
        const stats = { updated: 0, alreadyAr: 0, unmatched: 0 };
        const updatedTemplate = translateTemplateObject(tplDoc.template, rows, stats);
        totalFieldsUpdated += stats.updated;
        if (stats.updated > 0) {
          tplUpdated++;
          console.log(`COUNTRY ${slug}: updated=${stats.updated}, alreadyAr=${stats.alreadyAr}, unmatched=${stats.unmatched}`);
          if (!dryRun) {
            await tplsColl.updateOne({ _id: tplDoc._id }, { $set: { template: updatedTemplate } });
          }
        }
      }
    }
  }

  // 2. Cities (08-AE-Dubai .. 48-OM-Nizwa)
  for (const file of mdFiles) {
    const m = file.match(/^\d+-(AE|SA|QA|BH|KW|OM)-(.+?)\s+AR_EN\.md$/);
    if (!m) continue;
    const countryCode = m[1];
    const rawCitySlug = m[2].toLowerCase();
    const countrySlugs = COUNTRY_CODE_TO_SLUGS[countryCode] || [];
    const mdPath = path.join(mdDir, file);
    const rows = parseMdTable(mdPath);
    const faqsAr = extractFaqsFromMd(rows);

    for (const cSlug of countrySlugs) {
      const tplDoc = await tplsColl.findOne({
        pageType: "city",
        refKey: `${cSlug}/${rawCitySlug}`,
        lang: "ar",
        status: "published",
      });
      if (tplDoc) {
        const stats = { updated: 0, alreadyAr: 0, unmatched: 0 };
        const updatedTemplate = translateTemplateObject(tplDoc.template, rows, stats);
        totalFieldsUpdated += stats.updated;
        if (stats.updated > 0) {
          tplUpdated++;
          console.log(`CITY ${cSlug}/${rawCitySlug}: updated=${stats.updated}, alreadyAr=${stats.alreadyAr}, unmatched=${stats.unmatched}`);
          if (!dryRun) {
            await tplsColl.updateOne({ _id: tplDoc._id }, { $set: { template: updatedTemplate } });
          }
        }
      }

      // Also update city's faqsAr & descriptionAr in countries collection
      const countryDoc = await countriesColl.findOne({ slug: cSlug });
      if (countryDoc && Array.isArray(countryDoc.cities)) {
        const cityIdx = countryDoc.cities.findIndex((c: { slug?: string }) => c.slug === rawCitySlug);
        if (cityIdx >= 0) {
          const cityObj = countryDoc.cities[cityIdx];
          const setFields: Record<string, unknown> = {};
          if (faqsAr.length > 0) {
            setFields[`cities.${cityIdx}.faqsAr`] = faqsAr;
          }
          if (!cityObj.descriptionAr && cityObj.description) {
            const descAr = findArabicMatch(cityObj.description, rows);
            if (descAr) setFields[`cities.${cityIdx}.descriptionAr`] = descAr;
          }
          if (Object.keys(setFields).length > 0 && !dryRun) {
            await countriesColl.updateOne({ _id: countryDoc._id }, { $set: setFields });
          }
        }
      }
    }
  }

  console.log(`\nDONE: ${tplUpdated} templates updated, ${totalFieldsUpdated} fields translated${dryRun ? " (DRY RUN)" : ""}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
