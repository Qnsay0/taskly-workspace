"use client";

import { SignOut } from "@/app/actions/auth";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  CalendarDays,
  CheckSquare2,
  FolderKanban,
  LayoutDashboard,
  Layers3,
  LogOut,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Zadania", href: "/dashboard/tasks", icon: CheckSquare2 },
  { title: "Grafik", href: "/dashboard/today", icon: CalendarDays },
  { title: "Projekty", href: "/dashboard/projects", icon: FolderKanban },
  {
    title: "Użytkownicy",
    href: "/admin/users",
    icon: Users,
    adminOnly: true,
  },
];

type SidebarProps = {
  role: "USER" | "ADMIN";
};

const Sidebar = ({ role }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <ShadcnSidebar collapsible="icon" variant="inset">
      <SidebarHeader className="p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-11 data-[active=true]:bg-transparent"
              isActive
              render={<Link href="/dashboard" />}
              size="lg"
              tooltip="Taskly"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-600 text-white shadow-sm">
                <Layers3 className="size-4" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                Taskly
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Nawigacja</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navigation
                .filter((item) => !item.adminOnly || role === "ADMIN")
                .map((item) => {
                  const isActive =
                    item.href === "/dashboard"
                      ? pathname === item.href
                      : pathname.startsWith(item.href);

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        className="h-10 rounded-lg"
                        isActive={isActive}
                        render={<Link href={item.href} />}
                        tooltip={item.title}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <SidebarMenu className="gap-1">
          <SidebarMenuItem>
            <SidebarMenuButton
              className="h-10 rounded-lg"
              render={<Link href="/dashboard/settings" />}
              tooltip="Ustawienia"
            >
              <Settings />
              <span>Ustawienia</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <form action={SignOut}>
              <SidebarMenuButton
                className="h-10 rounded-lg text-slate-500 hover:text-red-600"
                tooltip="Wyloguj się"
                type="submit"
              >
                <LogOut />
                <span>Wyloguj się</span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </ShadcnSidebar>
  );
};

export default Sidebar;
