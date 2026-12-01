import {
  collectServiceTextPaths,
  readServiceTextPath,
  type ArticleTranslations,
  type TranslationMap,
} from "@/lib/arabic-content";
import { buildArabicTranslations } from "@/lib/article-translation";

export async function buildServiceTranslations(
  service: Record<string, unknown>,
  manual: TranslationMap | null | undefined
): Promise<ArticleTranslations> {
  return buildArabicTranslations(
    collectServiceTextPaths(service),
    (path) => readServiceTextPath(service, path),
    manual
  );
}
