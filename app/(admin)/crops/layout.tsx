// src/app/(admin)/crops/layout.tsx
"use client";

import { Suspense } from "react";
import CropsSkeleton from "@/components/admin/skeletons/crops/CropsSkeleton";

export default function CropsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<CropsSkeleton />}>
      {children}
    </Suspense>
  );
}
