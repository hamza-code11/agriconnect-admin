// src/app/(admin)/profile/layout.tsx
"use client";

import { Suspense } from "react";
import ProfileSkeleton from "@/components/admin/skeletons/profile/ProfileSkeleton";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      {children}
    </Suspense>
  );
}
