"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AppShell from "@/components/admin/layout/app-shell/AppShell";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  useEffect(() => {
    // Agar loading nahi ho rahi aur user login nahi hai, toh login page pe bhej do
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  // Jab tak auth check ho raha hai, blank ya loader dikhao
  if (loading || !user) {
    return null;
    // Ya aap yahan ek <Spinner /> / <Loading /> component bhi return kar sakte hain
  }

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