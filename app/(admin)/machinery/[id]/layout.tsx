// src/app/(admin)/machinery/[id]/layout.tsx
"use client";

import { Suspense } from "react";
import MachineryDetailSkeleton from "@/components/admin/skeletons/machinery/MachineryDetailSkeleton";

export default function MachineryDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<MachineryDetailSkeleton />}>
      {children}
    </Suspense>
  );
}
