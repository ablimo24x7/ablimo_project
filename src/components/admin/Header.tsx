"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserMenu } from "@/components/admin/UserMenu";
import { Separator } from "@/components/ui/separator";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  posts: "Posts",
  categories: "Categories",
  media: "Media Library",
  services: "Services",
  country: "Countries",
  city: "Cities",
  locations: "Locations",
  routes: "Routes",
  chat: "Chat Widget",
  users: "Users",
  settings: "Settings",
  permissions: "Permissions",
  new: "Create New",
  edit: "Edit",
};

function isObjectId(seg: string) {
  return /^[a-f0-9]{24}$/i.test(seg);
}

export function AdminHeader() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((seg, idx) => {
    const href = "/" + segments.slice(0, idx + 1).join("/");
    const label =
      SEGMENT_LABELS[seg] ?? (isObjectId(seg) ? "Details" : seg.replace(/-/g, " "));
    return { href, label, isLast: idx === segments.length - 1 };
  });

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 sm:px-6">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5" />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm overflow-x-auto">
        {crumbs.map((c, i) => (
          <div key={c.href} className="flex items-center gap-1.5 shrink-0">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
            {c.isLast ? (
              <span className="font-medium text-foreground capitalize">{c.label}</span>
            ) : (
              <Link
                href={c.href}
                className="text-muted-foreground hover:text-foreground transition-colors capitalize"
              >
                {c.label}
              </Link>
            )}
          </div>
        ))}
      </nav>
      <div className="flex-1" />
      <UserMenu />
    </header>
  );
}
