"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plane,
  MessageSquare,
  FileText,
  LayoutTemplate,
  Route,
  ArrowLeft,
  Save,
} from "lucide-react";
import { toSlug } from "@/lib/slug";
import { TranslateButton } from "./TranslateButton";
import { LocationTemplateEditorCard } from "./location-template-editor-card";
import {
  AvailabilityBadge,
  type AirportRecord,
  type CityRecord,
  type CountryRecord,
} from "./location-editor";

const AIRPORT_TYPES = ["international", "domestic", "regional"] as const;

type CityStep = "details" | "airports" | "faqs" | "template";

function blankAirport(): AirportRecord {
  return {
    slug: "",
    name: "",
    nameAr: "",
    iata: "",
    aliases: [],
    type: "international",
    status: "published",
  };
}

function blankCity(): CityRecord {
  return {
    slug: "",
    name: "",
    nameAr: "",
    description: "",
    descriptionAr: "",
    aliases: [],
    status: "published",
    airports: [],
    faqs: [],
    faqsAr: [],
  };
}

interface LocationCitiesEditorProps {
  initialData: CountryRecord;
}

export function LocationCitiesEditor({ initialData }: LocationCitiesEditorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const countryId = initialData._id;

  const [cities, setCities] = React.useState<CityRecord[]>(initialData.cities ?? []);
  const initialCitySlug = searchParams.get("city");
  const initialIndex = React.useMemo(() => {
    if (!initialCitySlug) return 0;
    const idx = (initialData.cities ?? []).findIndex((c) => c.slug === initialCitySlug);
    return idx >= 0 ? idx : 0;
  }, [initialCitySlug, initialData.cities]);

  const [activeTab, setActiveTab] = React.useState<number | "route-template">(
    (initialData.cities ?? []).length > 0 ? initialIndex : "route-template"
  );
  const [cityStep, setCityStep] = React.useState<CityStep>("details");

  const mutation = useMutation({
    mutationFn: async (payload: CityRecord[]) => {
      if (!countryId) throw new Error("Country not found");
      const res = await fetch(`/api/locations/${countryId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cities: payload }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to save cities");
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success("Cities updated");
      queryClient.invalidateQueries({ queryKey: ["locations"] });
      queryClient.invalidateQueries({ queryKey: ["locations-meta"] });
      queryClient.invalidateQueries({ queryKey: ["location-cities"] });
      if (countryId) queryClient.invalidateQueries({ queryKey: ["location", countryId] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  // ── City helpers ────────────────────────────────────────
  const addCity = () => {
    const nextIndex = cities.length;
    setCities((prev) => [...prev, blankCity()]);
    setActiveTab(nextIndex);
    setCityStep("details");
  };

  const removeCity = (index: number) => {
    setCities((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length === 0) {
        setActiveTab("route-template");
      } else if (typeof activeTab === "number") {
        if (activeTab === index) {
          setActiveTab(Math.max(0, index - 1));
        } else if (activeTab > index) {
          setActiveTab(activeTab - 1);
        }
      }
      return next;
    });
  };

  const updateCity = (
    index: number,
    key: Exclude<keyof CityRecord, "airports" | "aliases" | "faqs" | "faqsAr">,
    value: string
  ) => {
    setCities((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        [key]: value,
        ...(key === "name" && !next[index]._id
          ? { slug: value.trim() ? toSlug(value) : next[index].slug }
          : {}),
      };
      return next;
    });
  };

  const updateCityAliases = (index: number, value: string) => {
    setCities((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        aliases: value
          .split(",")
          .map((a) => a.trim().toLowerCase())
          .filter(Boolean),
      };
      return next;
    });
  };

  // ── Airport helpers ─────────────────────────────────────
  const addAirport = (cityIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = { ...next[cityIndex], airports: [...next[cityIndex].airports, blankAirport()] };
      return next;
    });
  };

  const removeAirport = (cityIndex: number, airportIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = {
        ...next[cityIndex],
        airports: next[cityIndex].airports.filter((_, i) => i !== airportIndex),
      };
      return next;
    });
  };

  const updateAirport = (
    cityIndex: number,
    airportIndex: number,
    key: keyof AirportRecord,
    value: string
  ) => {
    setCities((prev) => {
      const next = [...prev];
      const airports = [...next[cityIndex].airports];
      airports[airportIndex] = {
        ...airports[airportIndex],
        [key]: value,
        ...(key === "name" && !airports[airportIndex]._id
          ? { slug: value.trim() ? toSlug(value) : airports[airportIndex].slug }
          : {}),
      };
      next[cityIndex] = { ...next[cityIndex], airports };
      return next;
    });
  };

  const updateAirportAliases = (cityIndex: number, airportIndex: number, value: string) => {
    setCities((prev) => {
      const next = [...prev];
      const airports = [...next[cityIndex].airports];
      airports[airportIndex] = {
        ...airports[airportIndex],
        aliases: value
          .split(",")
          .map((a) => a.trim().toLowerCase())
          .filter(Boolean),
      };
      next[cityIndex] = { ...next[cityIndex], airports };
      return next;
    });
  };

  // ── City FAQ helpers ─────────────────────────────────────
  const addCityFaq = (cityIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = { ...next[cityIndex], faqs: [...next[cityIndex].faqs, { q: "", a: "" }] };
      return next;
    });
  };

  const removeCityFaq = (cityIndex: number, faqIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = { ...next[cityIndex], faqs: next[cityIndex].faqs.filter((_, i) => i !== faqIndex) };
      return next;
    });
  };

  const updateCityFaq = (cityIndex: number, faqIndex: number, key: "q" | "a", value: string) => {
    setCities((prev) => {
      const next = [...prev];
      const faqs = [...next[cityIndex].faqs];
      faqs[faqIndex] = { ...faqs[faqIndex], [key]: value };
      next[cityIndex] = { ...next[cityIndex], faqs };
      return next;
    });
  };

  const moveCityFaq = (cityIndex: number, faqIndex: number, dir: -1 | 1) => {
    setCities((prev) => {
      const next = [...prev];
      const faqs = [...next[cityIndex].faqs];
      const target = faqIndex + dir;
      if (target < 0 || target >= faqs.length) return prev;
      [faqs[faqIndex], faqs[target]] = [faqs[target], faqs[faqIndex]];
      next[cityIndex] = { ...next[cityIndex], faqs };
      return next;
    });
  };

  // ── City Arabic FAQ helpers ──────────────────────────────
  const addCityFaqAr = (cityIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = { ...next[cityIndex], faqsAr: [...next[cityIndex].faqsAr, { q: "", a: "" }] };
      return next;
    });
  };

  const removeCityFaqAr = (cityIndex: number, faqIndex: number) => {
    setCities((prev) => {
      const next = [...prev];
      next[cityIndex] = { ...next[cityIndex], faqsAr: next[cityIndex].faqsAr.filter((_, i) => i !== faqIndex) };
      return next;
    });
  };

  const updateCityFaqAr = (cityIndex: number, faqIndex: number, key: "q" | "a", value: string) => {
    setCities((prev) => {
      const next = [...prev];
      const faqsAr = [...next[cityIndex].faqsAr];
      faqsAr[faqIndex] = { ...faqsAr[faqIndex], [key]: value };
      next[cityIndex] = { ...next[cityIndex], faqsAr };
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const invalidNameIdx = cities.findIndex((c) => !c.name.trim());
    if (invalidNameIdx >= 0) {
      setActiveTab(invalidNameIdx);
      setCityStep("details");
      toast.error(`City #${invalidNameIdx + 1} needs a name`);
      return;
    }
    const invalidSlugIdx = cities.findIndex((c) => !c.slug.trim());
    if (invalidSlugIdx >= 0) {
      setActiveTab(invalidSlugIdx);
      setCityStep("details");
      toast.error(`"${cities[invalidSlugIdx].name}" needs a slug`);
      return;
    }
    mutation.mutate(cities);
  };

  const activeCityIndex = typeof activeTab === "number" ? activeTab : -1;
  const activeCity = activeCityIndex >= 0 ? cities[activeCityIndex] : undefined;

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 px-4 lg:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight">
              Manage Cities{initialData.name ? ` — ${initialData.name}` : ""}
            </h1>
            <Badge variant="outline">{cities.length} {cities.length === 1 ? "city" : "cities"}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Select a city tab below to edit its details, airports, FAQs, and page sections.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Back
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href={`/dashboard/locations/${countryId}`}>Country Settings</Link>
          </Button>
          <Button type="submit" disabled={mutation.isPending}>
            <Save className="mr-1.5 h-4 w-4" />
            {mutation.isPending ? "Saving..." : "Save All Cities"}
          </Button>
        </div>
      </div>

      {/* City Tabs Strip */}
      <Card>
        <CardContent className="p-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Country Cities">
            {cities.map((city, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={`${city._id ?? "new"}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(idx)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors border ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-background text-muted-foreground border-border hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{city.name || `Unnamed City ${idx + 1}`}</span>
                  {city.airports.length > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                        isSelected
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {city.airports.length}
                    </span>
                  )}
                </button>
              );
            })}

            <Button type="button" size="sm" variant="outline" onClick={addCity} className="ml-1">
              <Plus className="mr-1 h-4 w-4" /> Add City
            </Button>

            <div className="flex-1" />

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "route-template"}
              onClick={() => setActiveTab("route-template")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors border ${
                activeTab === "route-template"
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-muted-foreground border-border hover:bg-muted hover:text-foreground"
              }`}
            >
              <Route className="h-4 w-4" />
              <span>Shared Route Template</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          {activeTab === "route-template" ? (
            <Card>
              <CardHeader>
                <CardTitle>Shared Route Page Template</CardTitle>
                <CardDescription>
                  Sections that render every city-to-city route page of {initialData.name || "this country"}.
                  One template serves every language — Arabic pages show it translated automatically on the frontend.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {initialData.slug ? (
                  <LocationTemplateEditorCard
                    pageType="route"
                    refKey={initialData.slug}
                    scope="route"
                    title="Route Page Template"
                    description="Shared by every city-to-city route page of this country"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    The shared route template is stored against the country&apos;s slug and appears here once the country exists.
                  </p>
                )}
              </CardContent>
            </Card>
          ) : activeCity ? (
            <div className="space-y-6">
              {/* Selected City Header & Step Switcher */}
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <CardTitle className="text-xl">
                          {activeCity.name || "Unnamed City"}
                        </CardTitle>
                        {activeCity.nameAr && (
                          <span className="text-sm text-muted-foreground" dir="rtl">
                            ({activeCity.nameAr})
                          </span>
                        )}
                        <Badge variant={activeCity.status === "published" ? "outline" : "secondary"} className="capitalize">
                          {activeCity.status || "published"}
                        </Badge>
                      </div>
                      <CardDescription className="mt-1">
                        URL: /locations/{initialData.slug}/{activeCity.slug || "..."}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {initialData.slug && activeCity.slug && (
                        <Button type="button" variant="outline" size="sm" asChild>
                          <Link
                            href={`/locations/${initialData.slug}/${activeCity.slug}`}
                            target="_blank"
                          >
                            <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> View Live
                          </Link>
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => removeCity(activeCityIndex)}
                      >
                        <Trash2 className="mr-1.5 h-4 w-4" /> Remove City
                      </Button>
                    </div>
                  </div>

                  {/* Stepper Navigation for the Selected City */}
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t">
                    <StepButton
                      step="1"
                      label="Basic Info & SEO"
                      icon={<FileText className="h-4 w-4" />}
                      active={cityStep === "details"}
                      onClick={() => setCityStep("details")}
                    />
                    <StepButton
                      step="2"
                      label={`Airports (${activeCity.airports.length})`}
                      icon={<Plane className="h-4 w-4" />}
                      active={cityStep === "airports"}
                      onClick={() => setCityStep("airports")}
                    />
                    <StepButton
                      step="3"
                      label={`FAQs (${activeCity.faqs.length})`}
                      icon={<MessageSquare className="h-4 w-4" />}
                      active={cityStep === "faqs"}
                      onClick={() => setCityStep("faqs")}
                    />
                    <StepButton
                      step="4"
                      label="Page Template"
                      icon={<LayoutTemplate className="h-4 w-4" />}
                      active={cityStep === "template"}
                      onClick={() => setCityStep("template")}
                    />
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* STEP 1: DETAILS */}
                  {cityStep === "details" && (
                    <div className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Label>City Name (English)</Label>
                            <TranslateButton
                              text={activeCity.name}
                              onTranslated={(v, dir) =>
                                dir === "ar"
                                  ? updateCity(activeCityIndex, "nameAr", v)
                                  : updateCity(activeCityIndex, "nameAr", "")
                              }
                            />
                          </div>
                          <Input
                            value={activeCity.name}
                            onChange={(e) => updateCity(activeCityIndex, "name", e.target.value)}
                            placeholder="e.g. Riyadh"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Arabic Name</Label>
                          <Input
                            value={activeCity.nameAr}
                            onChange={(e) => updateCity(activeCityIndex, "nameAr", e.target.value)}
                            dir="rtl"
                            placeholder="الاسم بالعربية"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>URL Slug</Label>
                          <Input
                            value={activeCity.slug}
                            onChange={(e) => updateCity(activeCityIndex, "slug", toSlug(e.target.value))}
                            placeholder="riyadh"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Status</Label>
                          <Select
                            value={activeCity.status || "published"}
                            onValueChange={(v) => v && updateCity(activeCityIndex, "status", v)}
                          >
                            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="published">Published</SelectItem>
                              <SelectItem value="draft">Draft</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Label>Description (English)</Label>
                          <TranslateButton
                            text={activeCity.description}
                            onTranslated={(v, dir) =>
                              dir === "ar"
                                ? updateCity(activeCityIndex, "descriptionAr", v)
                                : updateCity(activeCityIndex, "descriptionAr", "")
                            }
                          />
                        </div>
                        <Textarea
                          rows={3}
                          value={activeCity.description}
                          onChange={(e) => updateCity(activeCityIndex, "description", e.target.value)}
                          placeholder="City overview and service description"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Arabic Description</Label>
                        <Textarea
                          rows={3}
                          value={activeCity.descriptionAr}
                          onChange={(e) => updateCity(activeCityIndex, "descriptionAr", e.target.value)}
                          dir="rtl"
                          placeholder="الوصف بالعربية"
                        />
                      </div>

                      <div className="flex flex-wrap items-end gap-3">
                        <div className="flex-1 min-w-[240px] space-y-2">
                          <Label>Aliases (comma-separated)</Label>
                          <Input
                            value={(activeCity.aliases ?? []).join(", ")}
                            placeholder="e.g. Madinah, Madina"
                            onChange={(e) => updateCityAliases(activeCityIndex, e.target.value)}
                          />
                        </div>
                        <AvailabilityBadge
                          type="city"
                          slug={activeCity.slug}
                          aliases={activeCity.aliases ?? []}
                          countryCode={initialData.code}
                          exclude={countryId}
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <Button type="button" variant="outline" onClick={() => setCityStep("airports")}>
                          Next: Airports ({activeCity.airports.length}) →
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: AIRPORTS */}
                  {cityStep === "airports" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-semibold">Airports Serving {activeCity.name || "This City"}</h3>
                          <p className="text-xs text-muted-foreground">
                            Add commercial or private aviation terminals with IATA codes.
                          </p>
                        </div>
                        <Button type="button" size="sm" onClick={() => addAirport(activeCityIndex)}>
                          <Plus className="mr-1 h-4 w-4" /> Add Airport
                        </Button>
                      </div>

                      {activeCity.airports.length === 0 && (
                        <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                          No airports added for {activeCity.name || "this city"}. Click &ldquo;Add Airport&rdquo; if applicable.
                        </div>
                      )}

                      <div className="space-y-3">
                        {activeCity.airports.map((airport, airportIndex) => (
                          <div
                            key={`${airport._id ?? "new"}-${airportIndex}`}
                            className="rounded-lg border bg-muted/30 p-4"
                          >
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div className="space-y-2">
                                <Label>Airport Name</Label>
                                <Input
                                  value={airport.name}
                                  onChange={(e) =>
                                    updateAirport(activeCityIndex, airportIndex, "name", e.target.value)
                                  }
                                  placeholder="e.g. King Khalid International Airport"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>IATA Code</Label>
                                <Input
                                  className="uppercase"
                                  placeholder="RUH"
                                  maxLength={3}
                                  value={airport.iata}
                                  onChange={(e) =>
                                    updateAirport(
                                      activeCityIndex,
                                      airportIndex,
                                      "iata",
                                      e.target.value.toUpperCase()
                                    )
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Slug</Label>
                                <Input
                                  value={airport.slug}
                                  onChange={(e) =>
                                    updateAirport(
                                      activeCityIndex,
                                      airportIndex,
                                      "slug",
                                      toSlug(e.target.value)
                                    )
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Type</Label>
                                <Select
                                  value={airport.type}
                                  onValueChange={(v) =>
                                    v && updateAirport(activeCityIndex, airportIndex, "type", v)
                                  }
                                >
                                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                                  <SelectContent>
                                    {AIRPORT_TYPES.map((t) => (
                                      <SelectItem key={t} value={t} className="capitalize">
                                        {t}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="flex items-center gap-2 sm:col-span-2">
                                <div className="flex-1 space-y-2">
                                  <Label>Aliases (comma-separated)</Label>
                                  <Input
                                    value={(airport.aliases ?? []).join(", ")}
                                    placeholder="e.g. Doha Intl, Old Doha Airport"
                                    onChange={(e) =>
                                      updateAirportAliases(activeCityIndex, airportIndex, e.target.value)
                                    }
                                  />
                                </div>
                                <AvailabilityBadge
                                  type="airport"
                                  slug={airport.slug}
                                  aliases={airport.aliases ?? []}
                                  countryCode={initialData.code}
                                  citySlug={activeCity.slug || toSlug(activeCity.name)}
                                  exclude={countryId}
                                />
                              </div>
                            </div>
                            <div className="mt-3 flex items-center justify-end">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => removeAirport(activeCityIndex, airportIndex)}
                              >
                                <Trash2 className="mr-1 h-4 w-4 text-destructive" /> Remove Airport
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between pt-2">
                        <Button type="button" variant="outline" onClick={() => setCityStep("details")}>
                          ← Back: Basic Info
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setCityStep("faqs")}>
                          Next: FAQs ({activeCity.faqs.length}) →
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: FAQS */}
                  {cityStep === "faqs" && (
                    <div className="space-y-6">
                      {/* English FAQs */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-semibold">English FAQs</h3>
                            <p className="text-xs text-muted-foreground">
                              Use the translate button on any question or answer to populate Arabic FAQs.
                            </p>
                          </div>
                          <Button type="button" size="sm" variant="outline" onClick={() => addCityFaq(activeCityIndex)}>
                            <Plus className="mr-1 h-4 w-4" /> Add English FAQ
                          </Button>
                        </div>

                        {activeCity.faqs.length === 0 && (
                          <div className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">
                            No English FAQs yet for {activeCity.name || "this city"}.
                          </div>
                        )}

                        {activeCity.faqs.map((faq, faqIndex) => (
                          <div key={faqIndex} className="rounded-lg border bg-muted/30 p-4 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-muted-foreground">
                                FAQ {faqIndex + 1}
                              </span>
                              <div className="flex items-center gap-1">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 w-7 p-0"
                                  onClick={() => moveCityFaq(activeCityIndex, faqIndex, -1)}
                                  disabled={faqIndex === 0}
                                >
                                  <ChevronUp className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 w-7 p-0"
                                  onClick={() => moveCityFaq(activeCityIndex, faqIndex, 1)}
                                  disabled={faqIndex === activeCity.faqs.length - 1}
                                >
                                  <ChevronDown className="h-3 w-3" />
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 w-7 p-0"
                                  onClick={() => removeCityFaq(activeCityIndex, faqIndex)}
                                >
                                  <Trash2 className="h-3 w-3 text-destructive" />
                                </Button>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Input
                                placeholder="Question"
                                value={faq.q}
                                onChange={(e) =>
                                  updateCityFaq(activeCityIndex, faqIndex, "q", e.target.value)
                                }
                              />
                              <TranslateButton
                                text={faq.q}
                                onTranslated={(v, dir) =>
                                  dir === "ar"
                                    ? updateCityFaqAr(activeCityIndex, faqIndex, "q", v)
                                    : updateCityFaqAr(activeCityIndex, faqIndex, "q", "")
                                }
                              />
                            </div>
                            <div className="flex items-start gap-2">
                              <Textarea
                                rows={3}
                                placeholder="Answer"
                                value={faq.a}
                                onChange={(e) =>
                                  updateCityFaq(activeCityIndex, faqIndex, "a", e.target.value)
                                }
                                className="flex-1"
                              />
                              <TranslateButton
                                text={faq.a}
                                onTranslated={(v, dir) =>
                                  dir === "ar"
                                    ? updateCityFaqAr(activeCityIndex, faqIndex, "a", v)
                                    : updateCityFaqAr(activeCityIndex, faqIndex, "a", "")
                                }
                                className="mt-2"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Arabic FAQs */}
                      <div className="space-y-3 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold">Arabic FAQs (الأسئلة الشائعة)</h3>
                          <Button type="button" size="sm" variant="outline" onClick={() => addCityFaqAr(activeCityIndex)}>
                            <Plus className="mr-1 h-4 w-4" /> Add Arabic FAQ
                          </Button>
                        </div>

                        {activeCity.faqsAr.length === 0 && (
                          <div className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">
                            No Arabic FAQs yet.
                          </div>
                        )}

                        {activeCity.faqsAr.map((faq, faqIndex) => (
                          <div key={faqIndex} className="rounded-lg border bg-muted/30 p-4 space-y-3" dir="rtl">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-muted-foreground">
                                سؤال {faqIndex + 1}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-7 w-7 p-0"
                                onClick={() => removeCityFaqAr(activeCityIndex, faqIndex)}
                              >
                                <Trash2 className="h-3 w-3 text-destructive" />
                              </Button>
                            </div>
                            <Input
                              placeholder="السؤال"
                              value={faq.q}
                              onChange={(e) =>
                                updateCityFaqAr(activeCityIndex, faqIndex, "q", e.target.value)
                              }
                            />
                            <Textarea
                              rows={3}
                              placeholder="الإجابة"
                              value={faq.a}
                              onChange={(e) =>
                                updateCityFaqAr(activeCityIndex, faqIndex, "a", e.target.value)
                              }
                            />
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between pt-2">
                        <Button type="button" variant="outline" onClick={() => setCityStep("airports")}>
                          ← Back: Airports
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setCityStep("template")}>
                          Next: Page Template →
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: CITY PAGE TEMPLATE */}
                  {cityStep === "template" && (
                    <div className="space-y-4">
                      {activeCity._id && activeCity.slug && initialData.slug ? (
                        <LocationTemplateEditorCard
                          pageType="city"
                          refKey={`${initialData.slug}/${activeCity.slug}`}
                          scope="city"
                          title="City Page Template"
                          description={`Sections rendered on the ${activeCity.name || activeCity.slug} page`}
                          faqContextItems={activeCity.faqs}
                        />
                      ) : (
                        <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                          Save this city first using &ldquo;Save All Cities&rdquo; above to configure its custom page template sections.
                        </div>
                      )}

                      <div className="flex justify-start pt-2">
                        <Button type="button" variant="outline" onClick={() => setCityStep("faqs")}>
                          ← Back: FAQs
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center space-y-3">
                <p className="text-sm text-muted-foreground">
                  No cities added yet for {initialData.name || "this country"}.
                </p>
                <Button type="button" onClick={addCity}>
                  <Plus className="mr-1.5 h-4 w-4" /> Add Your First City
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Summary Sidebar */}
        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Network Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Total Cities</span>
                <span className="font-medium text-foreground">{cities.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Airports</span>
                <span className="font-medium text-foreground">
                  {cities.reduce((n, c) => n + c.airports.length, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total FAQs</span>
                <span className="font-medium text-foreground">
                  {cities.reduce((n, c) => n + c.faqs.length, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Country Slug</span>
                <span className="font-medium text-foreground break-all text-right">
                  /{initialData.slug}
                </span>
              </div>
              <div className="pt-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/dashboard/locations/${countryId}`}>Country Settings</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {activeCity && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Editing Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">1. Basic Info:</strong> Set English/Arabic city names, URL slug, and descriptions.
                </p>
                <p>
                  <strong className="text-foreground">2. Airports:</strong> Add IATA codes and terminal details.
                </p>
                <p>
                  <strong className="text-foreground">3. FAQs:</strong> Manage bilingual Q&amp;As for this city.
                </p>
                <p>
                  <strong className="text-foreground">4. Page Template:</strong> Customize the page sections rendered on the live site.
                </p>
                <p className="pt-1 text-foreground font-medium">
                  Remember to click &ldquo;Save All Cities&rdquo; when finished.
                </p>
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </form>
  );
}

function StepButton({
  step,
  label,
  icon,
  active,
  onClick,
}: {
  step: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors ${
        active
          ? "border-primary bg-primary/10 text-foreground"
          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
          active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
        }`}
      >
        {step}
      </span>
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  );
}
