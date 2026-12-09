// src/app/(admin)/farmers/layout.tsx
"use client";

import { Suspense } from "react";
import FarmersSkeleton from "@/components/admin/skeletons/farmers/FarmersSkeleton";

export default function FarmersLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<FarmersSkeleton />}>
      {children}
    </Suspense>
  );
}
