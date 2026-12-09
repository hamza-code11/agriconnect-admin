// src/app/(admin)/labours/layout.tsx
"use client";

import { Suspense } from "react";
import LaboursSkeleton from "@/components/admin/skeletons/labours/LaboursSkeleton";

export default function LaboursLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LaboursSkeleton />}>
      {children}
    </Suspense>
  );
}