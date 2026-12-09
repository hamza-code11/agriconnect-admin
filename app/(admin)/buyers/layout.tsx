// src/app/(admin)/buyers/layout.tsx
"use client";

import { Suspense } from "react";
import BuyersSkeleton from "@/components/admin/skeletons/buyers/BuyersSkeleton";

export default function BuyersLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<BuyersSkeleton />}>
      {children}
    </Suspense>
  );
}
