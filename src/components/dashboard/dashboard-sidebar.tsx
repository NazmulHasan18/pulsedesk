"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronsLeft, ChevronsRight, Menu, Circle } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { getNavSections } from "@/config/dashboard-nav";
import { Session } from "next-auth";
import { useSession } from "next-auth/react";
import { useInboxCounts } from "@/hooks/use-inbox";

interface DashboardSidebarProps {
  onLogout?: () => void;
  className?: string;
}

function getIdentity(session: Session | null) {
  if (session?.user.userType === "superadmin") {
    return {
      name: session?.user?.superAdmin?.name,
      email: session?.user?.superAdmin?.email,
      roleLabel: "SUPERADMIN" as const,
      subLabel: "Platform",
    };
  }
  return {
    name: session?.user?.agent?.name,
    email: session?.user?.agent?.email,
    roleLabel: session?.user?.agent?.role,
    subLabel: session?.user?.company?.name,
  };
}

export function DashboardSidebar({ className }: DashboardSidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [status, setStatus] = React.useState<"online" | "away">("online");

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  const sections = getNavSections(session);
  // Live: refreshed whenever a realtime event changes the inbox.
  const { data: inboxCounts } = useInboxCounts();
  const badgeFor = (href: string, fallback?: string | number) =>
    href === "/dashboard/inbox"
      ? inboxCounts?.waiting || undefined
      : href === "/dashboard/conversations"
        ? inboxCounts?.mine || undefined
        : fallback;
  const identity = getIdentity(session);
  const isAgentOnly = session?.user.userType === "agent" && session?.user?.agent?.role === "AGENT";

  const content = (
    <div className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Header */}
      <div className={cn("flex items-center gap-2 px-4 py-4", collapsed && "justify-center px-2")}>
        <button
          type="button"
          onClick={toggleCollapsed}
          className="group relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className={cn("transition-opacity", collapsed && "group-hover:opacity-0")}>P</span>
          {collapsed && (
            <ChevronsRight className="absolute h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
          )}
        </button>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden"
            >
              <p className="whitespace-nowrap text-sm font-semibold leading-none">PulseDesk</p>
              <p className="mt-0.5 whitespace-nowrap text-xs text-sidebar-foreground/60">
                {identity.subLabel}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {!collapsed && (
          <button
            type="button"
            onClick={toggleCollapsed}
            className="ml-auto hidden rounded-md p-1 text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring md:inline-flex"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      <Separator className="bg-sidebar-border" />

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {sections.map((section, idx) => (
          <div key={section.label ?? idx} className="mb-4">
            {section.label && !collapsed && (
              <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-sidebar-foreground/45">
                {section.label}
              </p>
            )}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const badge = badgeFor(item.href, item.badge);
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href || pathname.startsWith(item.href + "/");

                const link = (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      collapsed && "justify-center px-2",
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.title}</span>}
                    {!collapsed && badge != null && (
                      <Badge
                        variant="secondary"
                        className="ml-auto h-5 min-w-5 justify-center rounded-full px-1 text-[10px]"
                        aria-label={`${badge} ${item.href === "/dashboard/inbox" ? "waiting" : "open"}`}
                      >
                        {badge}
                      </Badge>
                    )}
                  </Link>
                );

                if (!collapsed) return link;

                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger>{link}</TooltipTrigger>
                    <TooltipContent side="right">{item.title}</TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* Availability toggle — only matters for chat-only agents */}
      {isAgentOnly && !collapsed && (
        <button
          onClick={() => setStatus((s) => (s === "online" ? "away" : "online"))}
          className="mx-2 mb-2 flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent"
        >
          <Circle
            className={cn("h-2 w-2 fill-current", status === "online" ? "text-signal" : "text-amber")}
          />
          {status === "online" ? "Available for chats" : "Away"}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile: sheet triggered by a floating menu button */}
      <div className="fixed left-3 top-3 z-40 md:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                size="icon"
                variant="outline"
                className="bg-background"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            }
          />

          <SheetContent side="left" className="w-64 p-0">
            {content}
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: persistent collapsible rail */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 200 }}
        transition={{ duration: 0.18, ease: "easeInOut" }}
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border md:flex",
          className,
        )}
      >
        {content}
      </motion.aside>
    </>
  );
}
