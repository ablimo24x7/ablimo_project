"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Users,
  ShieldCheck,
  Settings,
  Building2,
  CarFront,
  MessageSquare,
  ImageIcon,
  ExternalLink,
  Globe,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { usePermissions } from "@/hooks/use-permissions";

type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  requiresManage?: boolean;
  exact?: boolean;
  subItems?: { title: string; url: string }[];
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Locations & Network",
    items: [
      { title: "Countries", url: "/dashboard/locations/country", icon: Globe },
      { title: "Cities & Airports", url: "/dashboard/locations/city", icon: Building2 },
    ],
  },
  {
    label: "Services",
    items: [
      {
        title: "All Services",
        url: "/dashboard/services",
        icon: CarFront,
        subItems: [
          { title: "Country Services", url: "/dashboard/services/country" },
          { title: "City Services", url: "/dashboard/services/city" },
        ],
      },
    ],
  },
  {
    label: "Content & Media",
    items: [
      { title: "Posts", url: "/dashboard/posts", icon: FileText },
      { title: "Categories", url: "/dashboard/categories", icon: FolderTree },
      { title: "Media Library", url: "/dashboard/media", icon: ImageIcon },
    ],
  },
  {
    label: "Administration",
    items: [
      { title: "Chat Widget", url: "/dashboard/chat", icon: MessageSquare },
      { title: "Users", url: "/dashboard/users", icon: Users, requiresManage: true },
      { title: "Permissions", url: "/dashboard/settings/permissions", icon: ShieldCheck, requiresManage: true },
      { title: "Settings", url: "/dashboard/settings", icon: Settings, exact: true },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { canManage } = usePermissions();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-foreground text-background">
                <span className="font-bold text-sm">AB</span>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">AB Limo</span>
                <span className="truncate text-xs text-muted-foreground">CMS Workspace</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {navGroups.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !item.requiresManage || canManage
          );
          if (visibleItems.length === 0) return null;

          return (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {visibleItems.map((item) => {
                    const isActive = item.exact
                      ? pathname === item.url
                      : pathname === item.url || pathname.startsWith(`${item.url}/`);

                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          isActive={isActive}
                          render={<Link href={item.url} />}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {item.subItems && (
                          <SidebarMenuSub>
                            {item.subItems.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  render={<Link href={subItem.url} />}
                                  isActive={pathname === subItem.url}
                                >
                                  <span>{subItem.title}</span>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        )}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="/" target="_blank" rel="noopener noreferrer" />}>
              <ExternalLink />
              <span>View Live Website</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
