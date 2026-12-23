"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OverviewSection } from "./overview-section";
import { AgentWorkloadTable } from "./agent-workload-table";
import { AnalyticsSection } from "./analytics-section";
import { PlatformSection } from "./platform-section";

type Role = "agent" | "superadmin";

interface DashboardShellProps {
  role: Role;
}

type TabKey = "overview" | "agents" | "analytics" | "platform";

const TABS: { key: TabKey; label: string; roles: Role[] }[] = [
  { key: "overview", label: "Overview", roles: ["agent"] },
  { key: "agents", label: "Agent workload", roles: ["agent"] },
  { key: "analytics", label: "Analytics", roles: ["agent"] },
  { key: "platform", label: "Platform", roles: ["superadmin"] },
];

export function DashboardShell({ role }: DashboardShellProps) {
  const visibleTabs = TABS.filter((t) => t.roles.includes(role));

  return (
    <div className="-mx-4 -mt-5">
      <Tabs defaultValue={visibleTabs[0]?.key ?? "overview"}>
        <div className="border-b border-line px-4">
          <TabsList className="h-12 w-full justify-start gap-0 rounded-none border-0 bg-transparent p-0">
            {visibleTabs.map((tab) => (
              <TabsTrigger
                key={tab.key}
                value={tab.key}
                className="relative h-full rounded-none px-4 text-sm font-medium text-muted-foreground hover:bg-transparent hover:text-ink data-[state=active]:bg-transparent data-[state=active]:text-ink data-[state=active]:after:absolute data-[state=active]:after:inset-x-4 data-[state=active]:after:bottom-0 data-[state=active]:after:h-0.5 data-[state=active]:after:bg-primary"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="px-4 pt-5">
          <p className="mb-5 text-sm text-muted-foreground">
            {role === "superadmin"
              ? "Platform-wide activity across every workspace."
              : "Live activity for your workspace."}
          </p>

          <TabsContent value="overview" className="mt-0">
            <OverviewSection />
          </TabsContent>
          <TabsContent value="agents" className="mt-0">
            <AgentWorkloadTable />
          </TabsContent>
          <TabsContent value="analytics" className="mt-0">
            <AnalyticsSection />
          </TabsContent>
          {role === "superadmin" && (
            <TabsContent value="platform" className="mt-0">
              <PlatformSection />
            </TabsContent>
          )}
        </div>
      </Tabs>
    </div>
  );
}
