"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  FileText,
  CarFront,
  Globe,
  Building2,
  ImageIcon,
  Plus,
  ArrowRight,
  Eye,
} from "lucide-react";

type MetricsResponse = {
  overview: {
    totalPosts: number;
    publishedPosts: number;
    draftPosts: number;
    totalCategories: number;
    totalViews: number;
    totalServices: number;
    publishedServices: number;
    draftServices: number;
  };
  recentPosts: Array<{
    _id: string;
    title: string;
    slug: string;
    status: string;
    views: number;
    date: string;
  }>;
  recentServices: Array<{
    _id: string;
    title: string;
    slug: string;
    status: string;
    showInMenu: boolean;
    faqCount: number;
    createdAt: string;
  }>;
};

async function fetchMetrics(): Promise<MetricsResponse> {
  const res = await fetch("/api/dashboard/metrics", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load metrics");
  return res.json();
}

const WORKSPACE_SHORTCUTS = [
  {
    step: "1",
    title: "Countries & Locations",
    description: "Manage GCC countries, regional settings, and country-level landing pages.",
    href: "/dashboard/locations/country",
    cta: "Manage Countries",
    icon: Globe,
  },
  {
    step: "2",
    title: "Cities & Airports",
    description: "Edit each city via dedicated tabs: info, airports, FAQs, and city page templates.",
    href: "/dashboard/locations/city",
    cta: "Manage Cities",
    icon: Building2,
  },
  {
    step: "3",
    title: "Services Catalog",
    description: "Configure chauffeur, event, airport, and country/city service pages.",
    href: "/dashboard/services",
    cta: "Manage Services",
    icon: CarFront,
  },
  {
    step: "4",
    title: "Posts & Media",
    description: "Publish editorial articles, manage categories, and upload media assets.",
    href: "/dashboard/posts",
    cta: "Manage Posts",
    icon: ImageIcon,
  },
];

export function DashboardHome() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard-metrics"],
    queryFn: fetchMetrics,
  });

  return (
    <div className="grid gap-6 px-4 lg:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">CMS Overview</h1>
          <p className="text-sm text-muted-foreground">
            Manage AB locations, services, editorial posts, and media from one workspace.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/dashboard/posts/new">
              <Plus className="mr-1.5 h-4 w-4" /> New Post
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/dashboard/locations/city">Manage Cities</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/dashboard/media">Media Library</Link>
          </Button>
        </div>
      </div>

      {error ? (
        <Card>
          <CardContent className="py-6 text-sm text-destructive">
            Failed to load dashboard metrics.
          </CardContent>
        </Card>
      ) : null}

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Posts"
          value={data?.overview.totalPosts}
          sub={`${data?.overview.publishedPosts ?? 0} published · ${data?.overview.draftPosts ?? 0} drafts`}
          icon={<FileText className="h-4 w-4 text-muted-foreground" />}
          loading={isLoading}
        />
        <MetricCard
          title="Total Services"
          value={data?.overview.totalServices}
          sub={`${data?.overview.publishedServices ?? 0} published · ${data?.overview.draftServices ?? 0} drafts`}
          icon={<CarFront className="h-4 w-4 text-muted-foreground" />}
          loading={isLoading}
        />
        <MetricCard
          title="Published Services"
          value={data?.overview.publishedServices}
          sub="Live across EN & AR"
          icon={<Globe className="h-4 w-4 text-muted-foreground" />}
          loading={isLoading}
        />
        <MetricCard
          title="Total Post Views"
          value={data?.overview.totalViews}
          sub={`${data?.overview.totalCategories ?? 0} categories`}
          icon={<Eye className="h-4 w-4 text-muted-foreground" />}
          loading={isLoading}
        />
      </div>

      {/* Quick Workflow Guide */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-semibold">Workspace Sections</h2>
          <p className="text-xs text-muted-foreground">
            Follow the sections below to navigate and edit website content.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {WORKSPACE_SHORTCUTS.map((item) => (
            <Card key={item.title} className="flex flex-col justify-between">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {item.step}
                  </span>
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardTitle className="text-base pt-2">{item.title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Button asChild variant="outline" size="sm" className="w-full justify-between">
                  <Link href={item.href}>
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Posts & Recent Services */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent Posts</CardTitle>
              <CardDescription className="text-xs">Latest blog &amp; editorial updates</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/posts">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="grid gap-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Views</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(data?.recentPosts ?? []).map((p) => (
                    <TableRow key={p._id}>
                      <TableCell className="max-w-[320px]">
                        <Link className="font-medium hover:underline line-clamp-1" href={`/dashboard/posts/${p._id}/edit`}>
                          {p.title}
                        </Link>
                        <div className="text-xs text-muted-foreground truncate">/{p.slug}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={p.status === "published" ? "outline" : "secondary"} className="capitalize">
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{p.views ?? 0}</TableCell>
                    </TableRow>
                  ))}
                  {!data?.recentPosts?.length ? (
                    <TableRow>
                      <TableCell colSpan={3} className="py-8 text-center text-sm text-muted-foreground">
                        No posts yet.
                      </TableCell>
                    </TableRow>
                  ) : null}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent Services</CardTitle>
              <CardDescription className="text-xs">Latest service pages in the catalog</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/services">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="grid gap-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">FAQs</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(data?.recentServices ?? []).map((s) => (
                    <TableRow key={s._id}>
                      <TableCell className="max-w-[320px]">
                        <Link className="font-medium hover:underline line-clamp-1" href={`/dashboard/services/${s._id}/edit`}>
                          {s.title}
                        </Link>
                        <div className="text-xs text-muted-foreground truncate">/{s.slug}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={s.status === "published" ? "outline" : "secondary"} className="capitalize">
                          {s.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{s.faqCount ?? 0}</TableCell>
                    </TableRow>
                  ))}
                  {!data?.recentServices?.length ? (
                    <TableRow>
                      <TableCell colSpan={3} className="py-8 text-center text-sm text-muted-foreground">
                        No services yet.
                      </TableCell>
                    </TableRow>
                  ) : null}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  sub,
  icon,
  loading,
}: {
  title: string;
  value: number | undefined;
  sub?: string;
  icon?: React.ReactNode;
  loading: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <>
            <div className="text-2xl font-semibold tabular-nums">{value ?? 0}</div>
            {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
          </>
        )}
      </CardContent>
    </Card>
  );
}
