import type { Metadata } from "next";
import {
  getDictionary,
  hasLocale,
  defaultLocale,
  type Locale,
} from "@/app/[lang]/dictionaries";
import { generateSeoMetadata } from "@/lib/seo";
import LocationsPage from "./_components/LocationsPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const isAr = locale === "ar";

  return generateSeoMetadata({
    title: dict.locations.metadata.title,
    description: dict.locations.metadata.description,
    path: "/locations",
    lang,
    keywords: isAr
      ? "مواقع خدمات السائق الخاص في دول مجلس التعاون الخليجي, النقل البري في دول مجلس التعاون الخليجي, خدمة سائق خاص السعودية, خدمة سائق خاص الإمارات, خدمة سائق خاص قطر, نقل المطار الخليج, مواقع AB"
      : "chauffeur service locations GCC, ground transportation GCC, chauffeur service Saudi Arabia, chauffeur service UAE, chauffeur service Qatar, airport transfers Gulf, AB locations",
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return <LocationsPage lang={lang} />;
}
