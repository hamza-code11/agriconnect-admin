// src/app/(admin)/machinery/layout.tsx
"use client";

import { Suspense } from "react";
import MachinerySkeleton from "@/components/admin/skeletons/machinery/MachinerySkeleton";

export default function MachineryLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<MachinerySkeleton />}>
      {children}
    </Suspense>
  );
}
