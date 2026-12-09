// src/app/(admin)/labours/[id]/layout.tsx
"use client";

import { Suspense } from "react";
import LabourDetailSkeleton from "@/components/admin/skeletons/labours/LabourDetailSkeleton";

export default function LabourDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LabourDetailSkeleton />}>
      {children}
    </Suspense>
  );
}
