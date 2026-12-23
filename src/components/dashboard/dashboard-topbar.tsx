"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { LogOut, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { handleLogout } from "@/helpers/handelLogout";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/inbox": "Inbox",
  "/dashboard/conversations": "My Conversations",
  "/dashboard/agents": "Agents",
  "/dashboard/widget": "Widget & Site",
  "/dashboard/companies": "Companies",
  "/dashboard/settings": "Settings",
  "/dashboard/settings/company": "Company settings",
  "/dashboard/billing": "Billing",
  "/dashboard/analytics": "Analytics",
  "/dashboard/knowledge-base": "Knowledge base",
};

function pageTitle(pathname: string) {
  const match = Object.keys(PAGE_TITLES)
    .sort((a, b) => b.length - a.length)
    .find((path) => pathname === path || pathname.startsWith(`${path}/`));

  return match ? PAGE_TITLES[match] : "Dashboard";
}

function initials(name?: string | null) {
  return name
    ?.split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";
}

export function DashboardTopbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const name = session?.user?.superAdmin?.name ?? session?.user?.agent?.name;
  const email = session?.user?.superAdmin?.email ?? session?.user?.agent?.email;
  const role = session?.user?.userType === "superadmin" ? "SUPERADMIN" : session?.user?.agent?.role;

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-background px-4">
      <h1 className="font-display text-lg font-semibold text-ink">{pageTitle(pathname)}</h1>

      <div className="flex items-center gap-2">
        <ThemeToggle className="text-muted-foreground hover:bg-muted hover:text-ink" />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                className="rounded-full outline-none ring-offset-background transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label="Open account menu"
              >
                <Avatar className="h-8 w-8 border border-line">
                  <AvatarFallback className="text-xs">{initials(name)}</AvatarFallback>
                </Avatar>
              </button>
            }
          />
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{name}</p>
              <p className="text-xs text-muted-foreground">{email}</p>
              {role && <Badge variant="outline" className="mt-2 text-[10px]">{role}</Badge>}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/dashboard/settings/company")}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
