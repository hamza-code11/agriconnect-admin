// src/app/(admin)/users/layout.tsx
"use client";

import { Suspense } from "react";
import UsersSkeleton from "@/components/admin/skeletons/users/UsersSkeleton";

export default function UsersLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<UsersSkeleton />}>
      {children}
    </Suspense>
  );
}

