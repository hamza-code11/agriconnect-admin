"use client";

import { useState } from "react";
import AppShell from "@/components/admin/layout/app-shell/AppShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <AppShell
      isSidebarOpen={isSidebarOpen}
      onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      onCloseSidebar={() => setIsSidebarOpen(false)}
    >
      {children}
    </AppShell>
  );
}