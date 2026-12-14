import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  getDictionary,
  hasLocale,
  defaultLocale,
  type Locale,
  localeBase,
} from "@/app/[lang]/dictionaries";
import { generateSeoMetadata } from "@/lib/seo";
import { SKETCH_SERVICES } from "./_components/services-sketch";
import ServicesDirectory from "./_components/ServicesDirectory";
import FAQSection from "@/components/services/sections/faq-section";
import type { PageSection } from "@/components/services/sections/section-types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  return generateSeoMetadata({
    title: dict.services.metadata.title,
    description: dict.services.metadata.description,
    path: "/services",
    lang,
    keywords: dict.services.metadata.keywords,
  });
}

const HUB_HERO_IMAGE = "/services/www.ab.limo-services-images/image1.jpg";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const base = localeBase(lang);
  const locale: Locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale);
  const hub = dict.services.servicesHub;

  const hubFaqSection: PageSection = {
    id: "services-hub-faq",
    type: "faq",
    variant: "default",
    order: 0,
    enabled: true,
    content: {
      eyebrow: hub.faq.eyebrow,
      heading: hub.faq.heading,
      description: hub.faq.description,
      items: hub.faq.items,
    },
    items: [],
    settings: { variant: "default" },
    appearance: { theme: "darker", padding: "lg", border: true, textAlign: "center" },
  };

  return (
    <main className="min-h-screen bg-[#292a30] text-white">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col overflow-hidden pt-24 pb-10">
        <Image
          src={HUB_HERO_IMAGE}
          alt=""
          aria-hidden="true"
          fill
          className="object-cover object-[62%_35%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#292a30] to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 flex-1 flex flex-col">
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-abBlue/10 border border-abBlue/30 self-start">
            <span className="w-2 h-2 rounded-full bg-abBlue animate-pulse"></span>
            <span className="text-abBlue text-xs font-bold tracking-widest uppercase">
              {hub.hero.badge}
            </span>
          </div>

          <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight max-w-4xl text-white">
            {hub.hero.title}
          </h1>

          <div className="mt-7 max-w-2xl flex flex-col gap-4 text-lg text-gray-300 leading-relaxed">
            {hub.hero.paragraphs.map((p, i) => (
              <p key={i} className="m-0">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href={`${base}/contact`}
              className="inline-flex items-center min-h-[52px] px-7 bg-abBlue hover:bg-abServiceBlue text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-abBlue/20"
            >
              {hub.hero.primaryCta}
            </Link>
            <Link
              href={`${base}/fleet`}
              className="inline-flex items-center min-h-[52px] px-7 border border-white/50 hover:bg-white/10 text-white text-sm font-semibold rounded-full transition-colors"
            >
              {hub.hero.secondaryCta}
            </Link>
          </div>

          <div className="mt-auto pt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SKETCH_SERVICES.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group flex flex-col gap-1 pt-3.5 min-h-[44px] border-t border-white/30 hover:border-white transition-colors"
              >
                <span className="text-xs tracking-[0.14em] text-abBlue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-snug text-white">
                  {hub.sections[i].name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Directory introduction */}
      <section className="max-w-7xl mx-auto px-8 pt-16 pb-4">
        <p className="m-0 text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
          {hub.directory.eyebrow}
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight max-w-3xl">
          {hub.directory.title}
        </h2>
        <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-gray-300">
          {hub.directory.description}
        </p>
        <div className="mt-7 flex flex-wrap gap-3.5">
          <Link
            href={`${base}/contact`}
            className="inline-flex items-center min-h-[52px] px-7 bg-abBlue hover:bg-abServiceBlue text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-abBlue/20"
          >
            {hub.directory.primaryCta}
          </Link>
          <Link
            href={`${base}/fleet`}
            className="inline-flex items-center min-h-[52px] px-7 border border-white/50 hover:bg-white/10 text-white text-sm font-semibold rounded-full transition-colors"
          >
            {hub.directory.secondaryCta}
          </Link>
        </div>
      </section>

      {/* Services with sticky list */}
      <div className="h-[72px]" />
      <ServicesDirectory lang={lang} hub={hub} />

      {/* Frequently asked questions */}
      <FAQSection section={hubFaqSection} />

      {/* Closing call to action */}
      <section className="bg-abBlack border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-8 py-20 flex flex-wrap items-end justify-between gap-8">
          <div className="flex-1 basis-[420px] min-w-0">
            <p className="m-0 text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
              {hub.cta.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">
              {hub.cta.heading}
            </h2>
            <p className="mt-4 text-gray-400">{hub.cta.description}</p>
            <p className="mt-3 text-gray-400">
              <a
                href="mailto:hello@ab.limo"
                className="text-white underline underline-offset-4 hover:text-abBlue transition-colors"
              >
                hello@ab.limo
              </a>
            </p>
            <a
              href="tel:+966581118720"
              className="mt-5 inline-flex items-center text-white text-lg font-semibold hover:text-abBlue transition-colors"
            >
              +966 58 111 8720
            </a>
          </div>
          <Link
            href={`${base}/contact`}
            className="inline-flex items-center min-h-[52px] px-8 rounded-full border border-white text-sm font-semibold text-white hover:bg-white hover:text-abBlack transition-colors"
          >
            {hub.cta.button}
          </Link>
        </div>
      </section>
    </main>
  );
}
