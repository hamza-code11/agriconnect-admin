// src/app/(admin)/queries/layout.tsx
"use client";

import { Suspense } from "react";
import QueriesSkeleton from "@/components/admin/skeletons/queries/QueriesSkeleton";

export default function QueriesLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<QueriesSkeleton />}>
      {children}
    </Suspense>
  );
}

