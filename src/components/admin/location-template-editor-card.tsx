"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Save, Wand2, Plus } from "lucide-react";
import { SectionLibraryEditor } from "./section-library-editor";
import type { PageSection } from "@/components/services/sections/section-types";
import type { SectionInstance, SectionScope } from "@/components/section-library/types";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { buildCountryTemplate } from "@/components/section-library/presets/country-presets";
import { buildCityTemplate } from "@/components/section-library/presets/city-presets";
import { buildRouteTemplate } from "@/components/section-library/presets/route-presets";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CLIENT_CITY_DATA,
  preserveCityTemplateContent,
} from "@/components/section-library/presets/client-city-data";
import { buildArabicSections } from "@/lib/arabic-content";

type TemplateLang = "en-US" | "ar";

const TEMPLATE_LANGS: Array<{ value: TemplateLang; label: string }> = [
  { value: "en-US", label: "English" },
  { value: "ar", label: "العربية" },
];

async function loadDict(lang: TemplateLang): Promise<Dictionary> {
  return ((await import(
    /* webpackChunkName: "dict-template" */ `@/app/[lang]/dictionaries/${lang}.json`
  )) as { default: unknown }).default as Dictionary;
}

interface TemplateLocaleState {
  docId: string | null;
  sections: SectionInstance[] | null;
  loading: boolean;
  saving: boolean;
  dirty: boolean;
  loadedFor: string | null;
}

const emptyLocaleState: TemplateLocaleState = {
  docId: null,
  sections: null,
  loading: true,
  saving: false,
  dirty: false,
  loadedFor: null,
};

function buildTemplateSections(
  pageType: "country" | "city" | "route",
  refKey: string,
  dict: Dictionary
): SectionInstance[] {
  if (pageType === "country") return buildCountryTemplate(refKey, dict);
  if (pageType === "city") {
    const [countrySlug, citySlug] = refKey.split("/");
    if (!countrySlug || !citySlug) throw new Error("Invalid city refKey");
    return buildCityTemplate(countrySlug, citySlug, dict);
  }
  return buildRouteTemplate(refKey, dict);
}

interface LocationTemplateEditorCardProps {
  pageType: "country" | "city" | "route";
  /** country: `united-arab-emirates` · city: `united-arab-emirates/dubai` · route: country slug */
  refKey: string;
  scope: SectionScope;
  title: string;
  description?: string;
  /** Entity FAQs (country/city) — previewed read-only in context-bound FAQ sections. */
  faqContextItems?: Array<{ q: string; a: string }>;
}

export function LocationTemplateEditorCard({
  pageType,
  refKey,
  scope,
  title,
  description,
  faqContextItems,
}: LocationTemplateEditorCardProps) {
  const [activeLang, setActiveLang] = React.useState<TemplateLang>("en-US");
  const [localeStates, setLocaleStates] = React.useState<
    Record<TemplateLang, TemplateLocaleState>
  >({
    "en-US": { ...emptyLocaleState },
    ar: { ...emptyLocaleState },
  });
  const [buildingDefault, setBuildingDefault] = React.useState(false);

  const updateLocale = React.useCallback(
    (lang: TemplateLang, patch: Partial<TemplateLocaleState>) => {
      setLocaleStates((previous) => ({
        ...previous,
        [lang]: { ...previous[lang], ...patch },
      }));
    },
    []
  );

  // Slugs are edited character by character in the parent form — debounce
  // so template fetches don't fire on every keystroke.
  const [debouncedRefKey, setDebouncedRefKey] = React.useState(refKey);
  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedRefKey(refKey), 500);
    return () => clearTimeout(timer);
  }, [refKey]);

  const templateKey = `${pageType}:${debouncedRefKey}`;
  const storedLocaleState = localeStates[activeLang];
  const current =
    storedLocaleState.loadedFor === templateKey ? storedLocaleState : emptyLocaleState;
  const { docId, sections, loading, saving, dirty } = current;

  const loadedForRef = React.useRef<Record<TemplateLang, string | null>>({
    "en-US": null,
    ar: null,
  });
  const templateKeyRef = React.useRef(templateKey);
  React.useEffect(() => {
    templateKeyRef.current = templateKey;
  }, [templateKey]);
  const mountedRef = React.useRef(true);
  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  React.useEffect(() => {
    if (loadedForRef.current[activeLang] === templateKey) return;
    loadedForRef.current[activeLang] = templateKey;
    const requestLang = activeLang;
    const requestKey = templateKey;
    const run = async () => {
      updateLocale(requestLang, { loading: true });
      try {
        const res = await fetch(
          `/api/location-templates?pageType=${pageType}&refKey=${encodeURIComponent(
            debouncedRefKey
          )}&lang=${requestLang}`
        );
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        const doc = Array.isArray(data.items) ? data.items[0] : undefined;
        let loadedSections = doc
          ? ((Array.isArray(doc.template) ? doc.template : []) as SectionInstance[])
          : [];
        if (!doc && requestLang === "ar") {
          const englishRes = await fetch(
            `/api/location-templates?pageType=${pageType}&refKey=${encodeURIComponent(
              debouncedRefKey
            )}&lang=en-US`
          );
          if (!englishRes.ok) {
            throw new Error(`English template request failed (${englishRes.status})`);
          }
          const englishData = await englishRes.json();
          const englishDoc = Array.isArray(englishData.items)
            ? englishData.items[0]
            : undefined;
          if (englishDoc && Array.isArray(englishDoc.template)) {
            loadedSections = buildArabicSections(
              englishDoc.template as SectionInstance[],
              () => ""
            );
          }
        }
        if (doc && pageType === "city") {
          const [countrySlug, citySlug] = debouncedRefKey.split("/");
          if (countrySlug && CLIENT_CITY_DATA[citySlug]) {
            const dict = await loadDict(requestLang);
            const canonical = buildTemplateSections(pageType, debouncedRefKey, dict);
            loadedSections = preserveCityTemplateContent(canonical, loadedSections);
          }
        }
        if (!mountedRef.current || templateKeyRef.current !== requestKey) return;
        updateLocale(requestLang, {
          docId: doc ? doc._id : null,
          sections: loadedSections,
          dirty: false,
          loadedFor: requestKey,
        });
      } catch {
        if (!mountedRef.current || templateKeyRef.current !== requestKey) return;
        loadedForRef.current[requestLang] = null;
        updateLocale(requestLang, {
          docId: null,
          sections: [],
          dirty: false,
          loadedFor: requestKey,
        });
        toast.error(`Failed to load ${title} template`);
      } finally {
        if (mountedRef.current && templateKeyRef.current === requestKey) {
          updateLocale(requestLang, { loading: false });
        }
      }
    };
    void run();
  }, [activeLang, pageType, debouncedRefKey, templateKey, title, updateLocale]);

  const [presetState, setPresetState] = React.useState<{
    key: string;
    value: {
      name: string;
      description: string;
      icon: string;
      sections: SectionInstance[];
    } | null;
  } | null>(null);
  const presetKey = `${templateKey}:${activeLang}`;
  const preset =
    presetState?.key === presetKey ? presetState.value : null;
  React.useEffect(() => {
    let stale = false;
    const [refCountry, refCity] = debouncedRefKey.split("/");
    const validRef =
      pageType === "city" ? !!refCountry && !!refCity : !!debouncedRefKey;
    if (!validRef) {
      return;
    }
    void (async () => {
      try {
        const dict = await loadDict(activeLang);
        const sections = buildTemplateSections(pageType, debouncedRefKey, dict);
        if (stale) return;
        setPresetState({
          key: presetKey,
          value: {
            name: `Default ${pageType} template`,
            description: `Prefills the ${pageType} page with its standard sections`,
            icon: "Layout",
            sections,
          },
        });
      } catch {
        if (!stale) setPresetState({ key: presetKey, value: null });
      }
    })();
    return () => {
      stale = true;
    };
  }, [pageType, debouncedRefKey, activeLang, presetKey]);

  const buildDefault = async () => {
    if (debouncedRefKey !== refKey) return;
    setBuildingDefault(true);
    try {
      const dict = await loadDict(activeLang);
      const built = buildTemplateSections(pageType, debouncedRefKey, dict);
      updateLocale(activeLang, { sections: built, dirty: true });
      toast.info(
        docId
          ? "Default template loaded — review and Save to replace the stored one"
          : "Default template loaded — Save to create it"
      );
    } catch {
      toast.error("Failed to build the default template");
    } finally {
      setBuildingDefault(false);
    }
  };

  const save = async () => {
    if (debouncedRefKey !== refKey) {
      toast.error("Wait for the page reference to finish updating");
      return;
    }
    if (sections === null) return;
    if (!docId && sections.length === 0) {
      toast.error("Add sections (or load the default template) before saving");
      return;
    }
    updateLocale(activeLang, { saving: true });
    try {
      const url = docId
        ? `/api/location-templates/${docId}`
        : `/api/location-templates`;
      const body = docId
        ? { template: sections }
        : { pageType, refKey: debouncedRefKey, lang: activeLang, template: sections };
      const res = await fetch(url, {
        method: docId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error || `Save failed (${res.status})`);
      }
      const saved = await res.json();
      updateLocale(activeLang, {
        docId: saved && saved._id ? saved._id : docId,
        dirty: false,
        loadedFor: templateKey,
      });
      toast.success(`${title} saved`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      updateLocale(activeLang, { saving: false });
    }
  };

  return (
    <div className="rounded-lg border bg-muted/30 p-4 space-y-4">
      <Tabs
        value={activeLang}
        onValueChange={(value) => setActiveLang(value as TemplateLang)}
      >
        <TabsList>
          {TEMPLATE_LANGS.map((language) => (
            <TabsTrigger key={language.value} value={language.value}>
              {language.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {activeLang === "ar" && (
        <p className="text-xs text-muted-foreground" dir="rtl">
          Arabic copy is saved separately. If no Arabic template exists yet, the
          English section layout is used as a text-only starting point.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <Label className="text-sm font-semibold">{title}</Label>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={buildDefault}
            disabled={loading || buildingDefault || saving || debouncedRefKey !== refKey}
          >
            {buildingDefault ? (
              <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Wand2 className="mr-1 h-3.5 w-3.5" />
            )}
            {docId ? "Load default" : "Create from default"}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={save}
            disabled={loading || saving || sections === null || debouncedRefKey !== refKey || (!docId && !dirty && sections.length === 0)}
          >
            {saving ? (
              <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="mr-1 h-3.5 w-3.5" />
            )}
            {docId ? "Save changes" : "Create template"}
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground py-6">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading template…
        </div>
      ) : (
        <div className="space-y-3">
          {sections !== null && sections.length === 0 && (
            <div className="flex items-center justify-between rounded-md border border-dashed px-3 py-2 text-xs text-muted-foreground">
              <span>
                No template yet.
                {docId
                  ? " Add sections below or load the default."
                  : " Load the default to prefill it with this page's sections."}
              </span>
              {!docId && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7"
                  onClick={buildDefault}
                  disabled={buildingDefault}
                >
                  {buildingDefault ? (
                    <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Plus className="mr-1 h-3.5 w-3.5" />
                  )}
                  Load default
                </Button>
              )}
            </div>
          )}
          {activeLang === "ar" ? (
            <div dir="rtl">
              <SectionLibraryEditor
                sections={(sections ?? []) as PageSection[]}
                onChange={(next) =>
                  updateLocale(activeLang, {
                    sections: next as SectionInstance[],
                    dirty: true,
                  })
                }
                scope={scope}
                presets={preset ? [preset] : []}
                faqContextItems={faqContextItems}
                structureLocked
                textOnly
              />
            </div>
          ) : (
            <SectionLibraryEditor
              sections={(sections ?? []) as PageSection[]}
              onChange={(next) =>
                updateLocale(activeLang, {
                  sections: next as SectionInstance[],
                  dirty: true,
                })
              }
              scope={scope}
              presets={preset ? [preset] : []}
              faqContextItems={faqContextItems}
            />
          )}
        </div>
      )}
    </div>
  );
}
