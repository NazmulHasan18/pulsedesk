import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { RealtimeProvider } from "@/Providers/RealtimeProvider";

import React, { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <RealtimeProvider>
      <main className="flex min-h-screen bg-background">
        <DashboardSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardTopbar />
          <div className="min-w-0 flex-1 px-4 py-5">{children}</div>
        </div>
      </main>
    </RealtimeProvider>
  );
};

export default DashboardLayout;
