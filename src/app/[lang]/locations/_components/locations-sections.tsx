"use client";

import Image from "next/image";
import Link from "next/link";
import { localeBase } from "@/app/[lang]/dictionaries";
import {
  SKETCH_OFFICES,
  SKETCH_AIRPORTS,
  SKETCH_ROUTES,
  SKETCH_FAQS,
  SKETCH_COUNTRIES,
  SKETCH_CITIES,
  seg,
} from "./locations-sketch";

export function PartnerStatement({ lang = "en-US" }: { lang?: string }) {
  const isAr = lang.startsWith("ar");
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 border-b border-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
            {isAr ? "إطار تشغيلي موحّد" : "Unified operating framework"}
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
            {isAr
              ? "شريك إقليمي واحد في جميع أنحاء الخليج"
              : "One Regional Partner Across the Gulf"}
          </h2>
          <p className="text-lg md:text-xl font-light leading-relaxed text-gray-200">
            {isAr
              ? "تنقّل بين عواصم دول الخليج دون الحاجة إلى تغيير مزوّد خدمات النقل. توفّر AB لمديري سفر الشركات والمساعدين التنفيذيين فريق حسابات واحدًا ومنصة توجيه تشغيلي واحدة وفوترة موحّدة في المملكة العربية السعودية والإمارات العربية المتحدة وقطر. يحافظ هذا الإطار المتكامل على اتساق مستوى الخدمة للزوار رفيعي المستوى في كل مركز تجاري."
              : "Travel between Gulf capital cities without switching transport providers. AB provides corporate travel managers and executive assistants with one account team, one dispatch platform and unified billing across Saudi Arabia, the UAE and Qatar. This integrated framework maintains service consistency for high profile visitors across every commercial centre."}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-800 bg-[#1c1d21] shadow-2xl">
            <Image
              src="/locations/www.ab.limo-locations-images/image1.jpg"
              alt={
                isAr
                  ? "خريطة شبكة مواقع خدمات السائق الخاص من AB في السعودية والإمارات وقطر"
                  : "Chauffeur service locations GCC network map across Saudi Arabia UAE and Qatar"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function OfficesSection({ lang = "en-US" }: { lang?: string }) {
  const isAr = lang.startsWith("ar");
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 border-b border-gray-800">
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
          {isAr ? "المكاتب ومركز قيادة العمليات على مدار الساعة" : "Offices & 24/7 Operations Command"}
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
          {isAr
            ? "مكاتب إقليمية مُدارة في أنحاء دول مجلس التعاون الخليجي"
            : "Managed Regional Offices Across the GCC"}
        </h2>
        <p className="mt-5 text-lg text-gray-300 leading-relaxed">
          {isAr
            ? "يعمل في مكاتب AB مديرو عمليات وموظفو توجيه تشغيلي واختصاصيو بروتوكول متفرّغون، يتمتعون بمعرفة دقيقة بطرق المدن وأنظمة الدخول إلى صالات المطارات ومواقع الفعاليات الكبرى. تراقب فرق مخصّصة أحوال حركة المرور المحلية ومواعيد وصول الرحلات الجوية باستمرار لضمان الالتزام بالمواعيد في خدمة سيارات التنفيذيين."
            : "AB offices are staffed by full-time operations managers, dispatchers and protocol specialists who understand municipal routes, terminal access regulations and major event venues. Dedicated teams monitor local traffic conditions and flight arrivals continuously to maintain punctual executive car service."}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKETCH_OFFICES.map((office) => (
          <div
            key={office.name}
            className="p-8 rounded-xl bg-[#1c1d21] border border-gray-800 flex flex-col hover:border-gray-700 transition-colors"
          >
            <span className="self-start text-[11px] font-semibold tracking-wider uppercase text-abBlue mb-3">
              {isAr ? office.tagAr : office.tag}
            </span>
            <h3 className="text-2xl font-bold text-white">
              {isAr ? office.nameAr : office.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 flex-1">
              {isAr ? office.textAr : office.text}
            </p>

            <div className="mt-6 pt-6 border-t border-gray-800 flex flex-col gap-5 text-sm">
              {office.lines.map((ln, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  {ln.hasLabel && (
                    <span className="text-xs font-bold tracking-wider uppercase text-gray-400">
                      {isAr ? ln.labelAr : ln.label}
                    </span>
                  )}
                  <div className="flex items-start gap-2.5 text-gray-300">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="shrink-0 mt-0.5 text-abBlue"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-8-7.5-8-12a8 8 0 1116 0c0 4.5-8 12-8 12z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span className="leading-snug">
                      {seg(isAr ? ln.addressAr : ln.address).map((s, sIdx) =>
                        s.ph ? (
                          <mark
                            key={sIdx}
                            className="bg-transparent px-1.5 py-0.5 border border-dashed border-abBlue text-abBlue text-xs rounded"
                          >
                            {s.t}
                          </mark>
                        ) : (
                          <span key={sIdx}>{s.t}</span>
                        )
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-gray-300">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="shrink-0 text-abBlue"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    <span dir="ltr">
                      {seg(ln.phone).map((s, sIdx) =>
                        s.ph ? (
                          <mark
                            key={sIdx}
                            className="bg-transparent px-1.5 py-0.5 border border-dashed border-abBlue text-abBlue text-xs rounded"
                          >
                            {s.t}
                          </mark>
                        ) : (
                          <span key={sIdx}>{s.t}</span>
                        )
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface CoverageSectionProps {
  lang: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeTab: string;
  onSelectTab: (countryId: "sa" | "ae" | "qa" | "gcc") => void;
}

export function CoverageSection({
  lang,
  searchQuery,
  onSearchChange,
  activeTab,
  onSelectTab,
}: CoverageSectionProps) {
  const base = localeBase(lang);
  const isAr = lang.startsWith("ar");
  const q = searchQuery.trim().toLowerCase();

  // Filter countries and cities based on search query (matches EN or AR names/codes)
  const matchingCountries = SKETCH_COUNTRIES.map((ct) => {
    const list = SKETCH_CITIES.filter((c) => c.country === ct.id);
    const nameHit =
      !q ||
      ct.name.toLowerCase().includes(q) ||
      ct.nameAr.toLowerCase().includes(q);
    const hits = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameAr.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
    return {
      ct,
      list,
      shown: nameHit ? list : hits,
      ok: nameHit || hits.length > 0,
    };
  }).filter((m) => m.ok);

  const selectedCountry =
    matchingCountries.find((m) => m.ct.id === activeTab) ?? matchingCountries[0];

  return (
    <section id="countries" className="bg-[#1c1d21] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-20">
        {/* Section Header with Search Bar */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-gray-800">
          <div className="flex-1 basis-[360px]">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
              {isAr ? "تغطية شاملة" : "Comprehensive coverage"}
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
              {isAr ? "ابحث عن مدينتك" : "Find your city"}
            </h2>
            <p className="mt-3 text-base text-gray-300">
              {isAr
                ? "توفّر AB خدمات تنقّل بري تنفيذي مُدارة في جميع الدول الست الأعضاء في مجلس التعاون لدول الخليج العربية:"
                : "AB provides managed executive ground mobility across all six Gulf Cooperation Council (GCC) member states."}
            </p>
          </div>

          <div className="flex-1 basis-[380px] max-w-md">
            <label
              htmlFor="loc-search"
              className="block text-xs font-semibold tracking-wider uppercase text-gray-400 mb-2"
            >
              {isAr ? "ابحث باسم المدينة أو رمز المطار" : "Search city or airport code"}
            </label>
            <div className="relative">
              <input
                id="loc-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={isAr ? "جرّب الفجيرة أو MED" : "Try Fujairah or MED"}
                className="w-full bg-[#292a30] border border-gray-700 rounded-full px-5 pe-11 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-abBlue transition-colors"
              />
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
            </div>
          </div>
        </div>

        {matchingCountries.length > 0 && selectedCountry ? (
          <div>
            {/* Country Tabs */}
            <div
              role="tablist"
              aria-label={isAr ? "الدول" : "Countries"}
              className="mt-8 flex flex-wrap gap-3 border-b border-gray-800 pb-4"
            >
              {matchingCountries.map(({ ct, list }) => {
                const isSelected = ct.id === selectedCountry.ct.id;
                const countLabel = isAr
                  ? `${list.length} ${list.length >= 3 && list.length <= 10 ? "مدن" : "مدينة"}${ct.id === "gcc" ? " (شركاء)" : ""}`
                  : `${list.length} ${list.length === 1 ? "city" : "cities"}${ct.id === "gcc" ? " (partners)" : ""}`;

                return (
                  <button
                    key={ct.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectTab(ct.id)}
                    className={`flex items-baseline gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                      isSelected
                        ? "bg-abBlue text-white shadow-lg shadow-abBlue/20"
                        : "bg-[#292a30] text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    <span className="text-base">{isAr ? ct.nameAr : ct.name}</span>
                    <span
                      className={`text-xs uppercase tracking-wider ${
                        isSelected ? "text-white/80" : "text-gray-500"
                      }`}
                    >
                      {countLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panel Content */}
            <div className="mt-10 flex flex-wrap gap-12 items-start">
              {/* Left Column: Descriptions, bullets, directory link */}
              <div className="flex-1 basis-[380px] min-w-0">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {isAr ? selectedCountry.ct.titleAr : selectedCountry.ct.title}
                </h3>

                <div className="mt-5 flex flex-col gap-4 text-base text-gray-300 leading-relaxed">
                  {(isAr ? selectedCountry.ct.introAr : selectedCountry.ct.intro).map(
                    (para, idx) => (
                      <p key={idx}>{para}</p>
                    )
                  )}
                </div>

                {(isAr ? selectedCountry.ct.bulletsAr : selectedCountry.ct.bullets)
                  .length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {(isAr
                      ? selectedCountry.ct.bulletsAr
                      : selectedCountry.ct.bullets
                    ).map((b, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-gray-300 pb-3 border-b border-gray-800/80"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-abBlue shrink-0 mt-2" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(isAr ? selectedCountry.ct.outroAr : selectedCountry.ct.outro)
                  .length > 0 && (
                  <div className="mt-5 flex flex-col gap-4 text-sm text-gray-300 leading-relaxed">
                    {(isAr
                      ? selectedCountry.ct.outroAr
                      : selectedCountry.ct.outro
                    ).map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                {selectedCountry.ct.partnerLinks ? (
                  <div className="mt-8 flex flex-wrap gap-4">
                    {selectedCountry.ct.partnerLinks.map((pl) => (
                      <Link
                        key={pl.href}
                        href={`${base}${pl.href}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-abBlue hover:text-abServiceBlue transition-colors"
                      >
                        <span>{isAr ? pl.labelAr : pl.label}</span>
                        <span aria-hidden="true" className="rtl:rotate-180">
                          &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    href={`${base}${selectedCountry.ct.dirHref}`}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-abBlue hover:text-abServiceBlue transition-colors"
                  >
                    <span>
                      {isAr
                        ? selectedCountry.ct.dirLabelAr
                        : selectedCountry.ct.dirLabel}
                    </span>
                    <span aria-hidden="true" className="rtl:rotate-180">
                      &rarr;
                    </span>
                  </Link>
                )}
              </div>

              {/* Right Column: City cards grid */}
              <div className="flex-[1.3] basis-[460px] min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {selectedCountry.shown.map((city) => {
                  const isPartner = city.status === "On request via partners";
                  const isRegional = city.status === "Regional coverage";

                  return (
                    <Link
                      key={city.id}
                      href={`${base}${city.href}`}
                      className="group p-5 rounded-xl bg-[#292a30] border border-gray-800 hover:border-gray-700 hover:bg-[#2a2c35] transition-all flex flex-col justify-between min-h-[110px]"
                    >
                      <div className="flex justify-between items-baseline gap-3">
                        <span className="text-xl font-bold text-white group-hover:text-abBlue transition-colors">
                          {isAr ? city.nameAr : city.name}
                        </span>
                        <span className="text-xs tracking-wider text-gray-400 font-medium">
                          {isAr && city.codeAr ? city.codeAr : city.code}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isPartner
                              ? "border border-dashed border-abBlue"
                              : isRegional
                              ? "border border-abBlue"
                              : "bg-abBlue"
                          }`}
                        />
                        <span>{isAr ? city.statusAr : city.status}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-10 text-lg text-gray-400">
            {isAr
              ? "لم يتم العثور على نتائج لهذا البحث. يُرجى مراجعة دليل المناطق أدناه أو التواصل مع مركز التوجيه للتنسيق الإقليمي."
              : "No results found for that search query. Please review our full territory directory below or contact dispatch for regional coordination."}
          </p>
        )}
      </div>
    </section>
  );
}

export function AirportsSection({ lang = "en-US" }: { lang?: string }) {
  const isAr = lang.startsWith("ar");
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 border-b border-gray-800">
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
          {isAr ? "المطارات التي نخدمها" : "Airports served"}
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
          {isAr
            ? "البوابات التجارية وصالات الطيران الخاص"
            : "Commercial Gateways & Private Aviation Terminals"}
        </h2>
        <p className="mt-5 text-lg text-gray-300 leading-relaxed">
          {isAr
            ? "تشمل كل رحلة نقل من المطار وإليه خدمة الاستقبال والترحيب داخل مبنى الركاب، وتتبّع الرحلة الجوية، والمساعدة في حمل الأمتعة، و60 دقيقة من الانتظار المجاني تبدأ من لحظة الهبوط الفعلي للطائرة."
            : "Every airport transfer includes terminal meet-and-greet, flight tracking, luggage porter assistance, and 60 minutes of complimentary waiting time from actual flight touchdown."}
        </p>
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full text-start border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-xs tracking-wider uppercase text-gray-400">
              <th scope="col" className="py-4 px-5 w-36 font-semibold text-start">
                {isAr ? "رمز المطار" : "Airport code"}
              </th>
              <th scope="col" className="py-4 px-5 font-semibold text-start">
                {isAr ? "البوابة الجوية" : "Aviation gateway"}
              </th>
              <th scope="col" className="py-4 px-5 font-semibold text-start">
                {isAr ? "نطاق التغطية" : "What we cover"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/80">
            {SKETCH_AIRPORTS.map((ap) => (
              <tr
                key={ap.code}
                className="hover:bg-[#1c1d21]/60 transition-colors"
              >
                <th
                  scope="row"
                  className="py-4 px-5 font-bold text-white tracking-wider text-base text-start"
                >
                  {ap.code}
                </th>
                <td className="py-4 px-5 text-gray-200 text-sm font-medium">
                  {isAr ? ap.nameAr : ap.name}
                </td>
                <td className="py-4 px-5 text-gray-400 text-sm">
                  {isAr ? ap.scopeAr : ap.scope}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RoutesSection({ lang }: { lang: string }) {
  const base = localeBase(lang);
  const isAr = lang.startsWith("ar");

  return (
    <section className="max-w-7xl mx-auto px-8 py-20 border-b border-gray-800">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex-1 basis-[360px]">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
            {isAr ? "ممرات الطرق السريعة" : "Highway corridors"}
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
            {isAr
              ? "أبرز رحلات النقل بين مدن الخليج وممرات الطرق السريعة"
              : "Major GCC Intercity Transfers & Highway Corridors"}
          </h2>
        </div>
        <p className="flex-1 basis-[420px] text-base text-gray-300 leading-relaxed">
          {isAr
            ? "تجنّب طوابير إنهاء إجراءات السفر في المطارات ونقاط التفتيش الأمني وتأخيرات الأمتعة، مع خدمة نقل مباشرة بسائق خاص بين أبرز المناطق الحضرية في الخليج."
            : "Eliminate airport check-in queues, security lines, and baggage delays with direct intercity chauffeur transport between major Gulf metropolitan zones."}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {SKETCH_ROUTES.map((rt, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl bg-[#1c1d21] border border-gray-800 flex flex-col gap-3 hover:border-gray-700 transition-colors"
          >
            <span className="text-[11px] font-semibold tracking-wider uppercase text-gray-400">
              {isAr ? "نقطة الانطلاق" : "Departure point"}
            </span>
            <span className="text-xl font-bold text-white">
              {isAr ? rt.fromAr : rt.from}
            </span>

            <svg
              viewBox="0 0 120 12"
              className="w-full h-3 my-1 text-abBlue rtl:rotate-180"
              aria-hidden="true"
            >
              <path
                d="M2 6h112M108 1l6 5-6 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="3" cy="6" r="2.5" fill="currentColor" />
            </svg>

            <span className="text-[11px] font-semibold tracking-wider uppercase text-gray-400">
              {isAr ? "وجهة الوصول" : "Arrival destination"}
            </span>
            <span className="text-xl font-bold text-white">
              {isAr ? rt.toAr : rt.to}
            </span>

            {rt.description && (
              <p className="mt-1 text-xs text-gray-300 leading-relaxed flex-1">
                {isAr ? rt.descriptionAr : rt.description}
              </p>
            )}

            <div className="mt-2 pt-3 border-t border-gray-800 text-xs text-gray-400 flex items-center justify-between">
              <span>{isAr ? "المدة التقريبية:" : "Indicative travel time:"}</span>
              <mark className="bg-transparent px-2 py-0.5 border border-dashed border-abBlue text-abBlue text-xs rounded">
                {isAr
                  ? rt.durationAr || "[يُرجى التأكيد]"
                  : rt.duration || "[Confirm]"}
              </mark>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-gray-400">
        {isAr ? (
          <>
            اطّلع على سعة الأمتعة في المركبات وبرامج الرحلات متعددة المدن وجدولة السائق الخاص عبر صفحة خدمة{" "}
            <Link
              href={`${base}/services/intercity-transfers`}
              className="text-abBlue hover:underline font-semibold"
            >
              النقل بين المدن
            </Link>
            .
          </>
        ) : (
          <>
            Review vehicle luggage capacity, multi city itineraries and private driver scheduling on our dedicated{" "}
            <Link
              href={`${base}/services/intercity-transfers`}
              className="text-abBlue hover:underline font-semibold"
            >
              intercity transfers
            </Link>{" "}
            service page.
          </>
        )}
      </p>
    </section>
  );
}

export function FaqSection({
  lang = "en-US",
  openIndex,
  onToggle,
}: {
  lang?: string;
  openIndex: number;
  onToggle: (index: number) => void;
}) {
  const isAr = lang.startsWith("ar");
  return (
    <section className="bg-[#1c1d21] border-b border-gray-800">
      <div className="max-w-4xl mx-auto px-8 py-20">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-abBlue">
          {isAr ? "الأسئلة الشائعة" : "Frequently asked questions"}
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
          {isAr
            ? "خدمات السائق الخاص التنفيذية في دول مجلس التعاون الخليجي: الأسئلة الشائعة"
            : "Executive Chauffeur Service GCC: Frequently Asked Questions"}
        </h2>

        <div className="mt-10 divide-y divide-gray-800 border-y border-gray-800">
          {SKETCH_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => onToggle(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-2 text-start bg-transparent border-0 cursor-pointer"
                >
                  <span className="text-lg md:text-xl font-semibold text-white">
                    {isAr ? faq.qAr : faq.q}
                  </span>
                  <span className="text-2xl text-abBlue font-light shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 text-base text-gray-300 leading-relaxed max-w-3xl">
                    {seg(isAr ? faq.aAr : faq.a).map((s, sIdx) =>
                      s.ph ? (
                        <mark
                          key={sIdx}
                          className="bg-transparent px-1.5 py-0.5 border border-dashed border-abBlue text-abBlue text-sm rounded mx-1"
                        >
                          {s.t}
                        </mark>
                      ) : (
                        <span key={sIdx}>{s.t}</span>
                      )
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CoordinationSection({ lang }: { lang?: string }) {
  const currentLang = lang || "en-US";
  const base = localeBase(currentLang);
  const isAr = currentLang.startsWith("ar");
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 border-b border-gray-800">
      <div className="flex flex-wrap gap-8 lg:gap-16 items-start">
        <h2 className="flex-1 basis-[320px] text-3xl md:text-4xl font-bold text-white leading-tight">
          {isAr
            ? "مواقع خدمات السائق الخاص في دول مجلس التعاون الخليجي لتنسيق النقل البري"
            : "Chauffeur Service Locations GCC for Ground Transport Coordination"}
        </h2>
        <p className="flex-[1.4] basis-[440px] text-lg text-gray-300 leading-relaxed">
          {isAr ? (
            <>
              إن توحيد تنقلاتكم الإقليمية مع مزوّد واحد مُدار لخدمات النقل البري يبسّط جدولة الوفود والإشراف على البروتوكول والمطابقة المحاسبية. افتح اتفاقية مؤسسية للرحلات المتكررة عبر مدن متعددة من خلال إعداد{" "}
              <Link href={`${base}/contact`} className="text-abBlue hover:underline font-semibold">
                حسابات الشركات
              </Link>{" "}
              مع فريق الحسابات الإقليمي لدينا في الرياض.
            </>
          ) : (
            <>
              Consolidating your regional travel with one managed ground transportation provider
              simplifies delegation scheduling, protocol oversight and accounting reconciliation.
              Open an enterprise agreement for recurring transfers across multiple cities by setting up{" "}
              <Link href={`${base}/contact`} className="text-abBlue hover:underline font-semibold">
                corporate accounts
              </Link>{" "}
              with our regional accounts team in Riyadh.
            </>
          )}
        </p>
      </div>
    </section>
  );
}

export function ClosingCtaSection({ lang }: { lang: string }) {
  const base = localeBase(lang);
  const isAr = lang.startsWith("ar");

  return (
    <section className="bg-abBlack border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-8 py-20 flex flex-wrap items-end justify-between gap-8">
        <div className="flex-1 basis-[520px] min-w-0">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            {isAr
              ? "نسّق خدمات النقل البري الإقليمية في دول مجلس التعاون الخليجي مع AB"
              : "Coordinate Your Regional GCC Ground Transport With AB"}
          </h2>
          <p className="mt-4 text-base text-gray-300 max-w-2xl leading-relaxed">
            {isAr
              ? "تواصل مع فريق التوجيه التشغيلي المركزي في الرياض على الرقم +966 58 111 8720 أو تحدّث إلى مديري العمليات الإقليميين في دبي وأبوظبي والدوحة. ننسّق خدمة السيارات التنفيذية وحجوزات السائق الخاص ولوجستيات الأسطول في المملكة العربية السعودية والإمارات العربية المتحدة وقطر على مدار الساعة."
              : "Reach our central dispatch team in Riyadh on +966 58 111 8720 or speak to regional operations managers in Dubai, Abu Dhabi and Doha. We coordinate executive car service, private driver bookings, and fleet logistics across Saudi Arabia, the UAE and Qatar around the clock."}
          </p>
          <h3 className="mt-6 text-xl font-bold text-white">
            {isAr
              ? "إعداد حساب واحد · توجيه تشغيلي في عدة دول · معايير مضمونة"
              : "Single Account Setup · Multi-Country Dispatch · Guaranteed Standards"}
          </h3>
          <p className="mt-2 text-sm text-gray-400 max-w-2xl leading-relaxed">
            {isAr
              ? "أبرم اتفاقيات حسابات الشركات أو رتّب رحلات نقل مجدولة في المملكة العربية السعودية والإمارات العربية المتحدة وقطر مع تنسيق توجيه تشغيلي على مدار الساعة."
              : "Establish corporate account agreements or arrange scheduled transfers across Saudi Arabia, the United Arab Emirates and Qatar with around the clock dispatch coordination."}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-abBlue">
            {isAr ? "الرياض · دبي · أبوظبي · الدوحة" : "Riyadh · Dubai · Abu Dhabi · Doha"}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href={`${base}/contact`}
            className="inline-flex items-center min-h-[52px] px-8 bg-abBlue hover:bg-abServiceBlue text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-abBlue/20"
          >
            {isAr ? "اطلب عرضًا" : "Request a Proposal"}
          </Link>
          <Link
            href={`${base}/services/intercity-transfers`}
            className="inline-flex items-center min-h-[52px] px-8 rounded-full border border-white/50 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
          >
            {isAr ? "احجز رحلة نقل" : "Book a Transfer"}
          </Link>
        </div>
      </div>
    </section>
  );
}
